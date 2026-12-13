export type TextSegment =
  | { kind: 'text'; value: string }
  | { kind: 'inline-math'; value: string }
  | { kind: 'block-math'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'italic'; value: string }
  | { kind: 'code'; value: string };

/**
 * Deterministic tokenizer for inline/block LaTeX ($...$, $$...$$) and lightweight
 * editorial inline formatting (**bold**, *italic*, `code`).
 */
export function parseRichMathText(input: string): TextSegment[] {
  if (!input) return [];
  const segments: TextSegment[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf.length > 0) {
      segments.push({ kind: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    // Escaped dollar sign
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({ kind: 'block-math', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === '$') {
      const end = findClosingSingleDollar(input, i + 1);
      if (end !== -1) {
        flushText();
        segments.push({ kind: 'inline-math', value: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    // Inline code `...`
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1);
      if (end !== -1) {
        flushText();
        segments.push({ kind: 'code', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // Bold **...**
    if (input[i] === '*' && input[i + 1] === '*') {
      const end = input.indexOf('**', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({ kind: 'bold', value: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }

    // Italic *...*
    if (input[i] === '*') {
      const end = input.indexOf('*', i + 1);
      if (end !== -1 && end > i + 1) {
        flushText();
        segments.push({ kind: 'italic', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    textBuf += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

function findClosingSingleDollar(str: string, start: number): number {
  for (let j = start; j < str.length; j++) {
    if (str[j] === '\\') {
      j += 1;
      continue;
    }
    if (str[j] === '$') {
      return j;
    }
  }
  return -1;
}
