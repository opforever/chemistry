import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const CHROME_PATH = '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell';

async function generatePdfFromUrl(targetUrl: string): Promise<Buffer> {
  if (!fs.existsSync(CHROME_PATH)) {
    throw new Error('Headless Chromium binary not found for server-side PDF rendering.');
  }

  const child = spawn(
    CHROME_PATH,
    [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--remote-debugging-port=0',
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] },
  );

  let wsUrl = '';
  const stderrChunks: string[] = [];

  try {
    wsUrl = await new Promise<string>((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Timed out waiting for headless Chromium DevTools endpoint.'));
      }, 15000);

      child.stderr.on('data', (chunk: Buffer) => {
        const text = chunk.toString('utf8');
        stderrChunks.push(text);
        const match = text.match(/DevTools listening on (ws:\/\/[^\s]+)/);
        if (match) {
          clearTimeout(timeout);
          resolve(match[1]);
        }
      });

      child.on('exit', (code) => {
        clearTimeout(timeout);
        reject(new Error(`Chromium exited early with code ${code}: ${stderrChunks.join('')}`));
      });
    });

    const listRes = await fetch(wsUrl.replace('ws://', 'http://').replace(/\/devtools\/browser\/.*/, '/json/list'));
    const targets = (await listRes.json()) as Array<{ type: string; webSocketDebuggerUrl: string }>;
    const pageTarget = targets.find((t) => t.type === 'page') ?? targets[0];
    if (!pageTarget?.webSocketDebuggerUrl) {
      throw new Error('No page target available in headless Chromium.');
    }

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise<void>((resolve, reject) => {
      ws.addEventListener('open', () => resolve(), { once: true });
      ws.addEventListener('error', () => reject(new Error('Failed to open DevTools WebSocket.')), { once: true });
    });

    let nextId = 1;
    const sendCdp = (method: string, params: Record<string, unknown> = {}): Promise<Record<string, unknown>> => {
      const id = nextId++;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          ws.removeEventListener('message', onMsg);
          reject(new Error(`CDP call ${method} timed out.`));
        }, 120000);

        const onMsg = (ev: MessageEvent) => {
          const msg = JSON.parse(String(ev.data)) as { id?: number; result?: Record<string, unknown>; error?: { message: string } };
          if (msg.id === id) {
            clearTimeout(timer);
            ws.removeEventListener('message', onMsg);
            if (msg.error) {
              reject(new Error(msg.error.message));
            } else {
              resolve(msg.result ?? {});
            }
          }
        };
        ws.addEventListener('message', onMsg);
        ws.send(JSON.stringify({ id, method, params }));
      });
    };

    await sendCdp('Page.enable');
    await sendCdp('Runtime.enable');
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: 1200,
      height: 1600,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await sendCdp('Page.navigate', { url: targetUrl });

    // Wait for React mount, KaTeX rendering, and 2-pass A4 book pagination
    const startWait = Date.now();
    while (Date.now() - startWait < 90000) {
      const evalRes = await sendCdp('Runtime.evaluate', {
        expression: 'document.documentElement.dataset.bookReady === "true"',
        returnByValue: true,
      });
      const resultObj = evalRes.result as { value?: boolean } | undefined;
      if (resultObj?.value === true) {
        break;
      }
      await new Promise((r) => setTimeout(r, 200));
    }

    // Small settle delay for web fonts & SVGs
    await new Promise((r) => setTimeout(r, 400));

    const pdfResult = await sendCdp('Page.printToPDF', {
      printBackground: true,
      preferCSSPageSize: true,
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
      displayHeaderFooter: false,
    });

    ws.close();
    const base64Data = pdfResult.data as string | undefined;
    if (!base64Data) {
      throw new Error('Chromium returned empty PDF payload.');
    }
    return Buffer.from(base64Data, 'base64');
  } finally {
    try {
      child.kill('SIGKILL');
    } catch {
      // ignore cleanup error
    }
  }
}

async function startServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/export-pdf', async (req, res) => {
    try {
      const unitParam = typeof req.query.unit === 'string' ? req.query.unit : 'all';
      const modeParam = typeof req.query.mode === 'string' ? req.query.mode : 'both';
      const safeUnit = unitParam === 'all' || /^\d{1,2}$/.test(unitParam) ? unitParam : 'all';
      const safeMode = ['both', 'lecture', 'notes'].includes(modeParam) ? modeParam : 'both';

      const targetUrl = `http://127.0.0.1:${PORT}/?view=print&unit=${encodeURIComponent(safeUnit)}&mode=${encodeURIComponent(safeMode)}`;
      const pdfBuffer = await generatePdfFromUrl(targetUrl);

      const fileName =
        safeUnit === 'all'
          ? 'Chemistry_XI_Master_Textbook_Complete.pdf'
          : `Chemistry_XI_Unit_${safeUnit}.pdf`;

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
      res.setHeader('Content-Length', String(pdfBuffer.length));
      res.send(pdfBuffer);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'PDF generation failed';
      res.status(500).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use('/src/assets', express.static(path.resolve(distPath, 'src/assets')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Chemistry XI Textbook server listening on http://localhost:${PORT}`);
  });
}

startServer();
