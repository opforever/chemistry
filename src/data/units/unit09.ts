import { BookUnit } from '../../types/book';

export const unit09: BookUnit = {
  unitNumber: 9,
  domain: 'Domain B · Structure, Bonding & Chemical Equilibria',
  title: 'Acids, Bases and Salts',
  subtitle: 'Brønsted–Lowry Conjugate Pairs, Lewis Coordinate Adducts, Water Autoionization (Kw), pH/Ka/pKa of Strong & Weak Electrolytes, Buffer Action, Salt Hydrolysis, Solubility Product (Ksp), and Common Ion Effect',
  overview:
    'Aqueous equilibrium governs everything from stomach acid and coral reefs to blood buffering and mineral precipitation. Strictly aligned with the FBISE Summative Assessment Framework (SLOs `C-11-B-130` through `C-11-B-144`), this chapter systematically builds from **Brønsted–Lowry conjugate acid–base pairs** and **Lewis coordinate covalent adducts** to quantitative **$\\text{pH}$, $K_a$, $\\text{p}K_a$, and $K_w$ calculations**, **acidic buffer design**, **conjugate-pair salt hydrolysis**, and **solubility product ($K_{sp}$) equilibria with common-ion suppression**. In strict compliance with SLO `C-11-B-133` (*"$K_b$ and $K_w = K_a \\times K_b$ will not be tested"*), weak-base $K_b$ algebra is omitted from exam drills while **PBA-only titration & indicator topics (`C-11-B-145`, `C-11-B-146`)** are excluded—and major textbook numerical mistakes (including Example 9.5’s $10\\times$ square-root blunder) are permanently corrected.',
  slos: [
    { code: 'C-11-B-130', statement: 'Define conjugate acid-base pairs.', cognitive: 'K' },
    { code: 'C-11-B-131', statement: 'Identify conjugate acid-base pairs in reactions.', cognitive: 'U' },
    { code: 'C-11-B-132', statement: 'Apply the concept of conjugate acid and conjugate base on salt hydrolysis.', cognitive: 'A' },
    { code: 'C-11-B-133', statement: 'Define mathematically the terms pH, $K_a$, $\\text{p}K_a$, and $K_w$ and use them in calculations. ($K_b$ and the equation $K_w = K_a \\times K_b$ will not be tested).', cognitive: 'A' },
    { code: 'C-11-B-134', statement: 'Calculate $[\\text{H}^+]$ and $\\text{pH}$ values for: (a) strong acid (b) strong alkalis (c) weak acids (d) weak alkalis (qualitative/pH concept without $K_b$ derivation).', cognitive: 'A' },
    { code: 'C-11-B-135', statement: 'Distinguish that Lewis acids accept lone pair, and Lewis bases donate lone pair to make a coordinate covalent bond.', cognitive: 'U' },
    { code: 'C-11-B-136', statement: 'Calculate the pH of buffer solutions given appropriate data.', cognitive: 'A' },
    { code: 'C-11-B-137', statement: 'Comprehend and apply solubility product ($K_{sp}$).', cognitive: 'U' },
    { code: 'C-11-B-138', statement: 'Construct an expression for $K_{sp}$.', cognitive: 'A' },
    { code: 'C-11-B-139', statement: 'Calculate $K_{sp}$ from concentrations/solubility and vice versa.', cognitive: 'A' },
    { code: 'C-11-B-140', statement: 'Apply common ion effect to describe why solubility changes in a common-ion solution.', cognitive: 'A' },
    { code: 'C-11-B-141', statement: 'Perform calculations using $K_{sp}$ values and concentration of a common ion.', cognitive: 'A' },
    { code: 'C-11-B-142', statement: 'Use hydrolysis to explain why aqueous solutions of some salts are acidic or basic.', cognitive: 'U' },
    { code: 'C-11-B-143', statement: 'Calculate $[\\text{H}_3\\text{O}^+]$ given $K_a$ and molar concentration of weak acids.', cognitive: 'A' },
    { code: 'C-11-B-144', statement: 'Calculate concentrations of ions of slightly soluble salts.', cognitive: 'A' },
  ],
  excludedFormativeOrPba: [
    'SLO C-11-B-145 (Acid–base titrations, standard solutions, $M_1V_1/n_1 = M_2V_2/n_2$ molarity and percentage purity/strength calculations — Section 9.5) — PBA (Practical-Based Assessment) ONLY; excluded from Theory Summative.',
    'SLO C-11-B-146 (Selecting suitable indicators such as methyl orange, phenolphthalein, bromothymol blue for acid–alkali titrations — Section 9.5.1 & Table 9.1) — PBA ONLY; excluded from Theory Summative.',
    'Assessment Scope Guardrail under SLO C-11-B-133: Base dissociation constant $K_b$, $\\text{p}K_b$, and $K_w = K_a \\times K_b$ (including Textbook Exercise Q2(vi, vii), Q5(c), and basic-buffer $K_b$ calculations) WILL NOT be tested in FBISE Summative exams.',
  ],
  sections: [
    {
      id: '9.1',
      sectionCode: 'Section 9.1',
      title: 'Brønsted–Lowry Conjugate Acid–Base Pairs & Lewis Electron-Pair Theory',
      sloRefs: ['C-11-B-130', 'C-11-B-131', 'C-11-B-135'],
      blocks: [
        {
          type: 'lecture',
          title: 'Proton-Baton Passing (Brønsted–Lowry) vs. Lone-Pair Handshakes (Lewis)',
          paragraphs: [
            'Arrhenius defined acids as $\\text{H}^+$ producers in water and bases as $\\text{OH}^-$ producers—which failed to explain why gaseous $\\text{NH}_3$ neutralizes $\\text{HCl}(g)$ with zero water present! In 1923, Johannes Brønsted and Thomas Lowry shifted the focus to a single **proton ($\\text{H}^+$)**: a **Brønsted–Lowry acid is a proton ($\\text{H}^+$) donor**, and a **Brønsted–Lowry base is a proton ($\\text{H}^+$) acceptor**. Every time an acid donates *one* $\\text{H}^+$, whatever remains behind is its **conjugate base** (ready to grab an $\\text{H}^+$ back in the reverse reaction). Likewise, every time a base accepts *one* $\\text{H}^+$, it turns into its **conjugate acid**.',
            'Memorize the golden rule for identifying **conjugate acid–base pairs** (`C-11-B-130, B-131`): **two species in a conjugate pair MUST differ by EXACTLY ONE proton ($\\text{H}^+$)**—meaning both atoms *and* charge shift by $+1\\,\\text{H}$ and $+1$ charge! For instance, $\\text{H}_2\\text{SO}_4 / \\text{HSO}_4^-$ is a conjugate pair, and $\\text{HSO}_4^- / \\text{SO}_4^{2-}$ is a conjugate pair, but **$\\text{H}_2\\text{SO}_4 / \\text{SO}_4^{2-}$ is NOT a conjugate pair** (they differ by $2\\,\\text{H}^+$)! Water ($\\text{H}_2\\text{O}$), $\\text{HCO}_3^-$, and $\\text{HSO}_4^-$ are **amphoteric (amphiprotic)**: $\\text{H}_2\\text{O}$ acts as a base toward $\\text{HCl}$ (forming $\\text{H}_3\\text{O}^+$) yet acts as an acid toward $\\text{NH}_3$ (forming $\\text{OH}^-$). Crucially, **strength is inversely paired**: a strong acid ($\\text{HCl}$) has an **extremely weak** conjugate base ($\\text{Cl}^-$), whereas a weak acid ($\\text{CH}_3\\text{COOH}$) produces a **relatively strong** conjugate base ($\\text{CH}_3\\text{COO}^-$)!',
            'Still, even Brønsted–Lowry cannot explain $\\text{BF}_3 + \\text{NH}_3 \\rightarrow \\text{F}_3\\text{B}\\leftarrow\\text{NH}_3$, where *no proton moves anywhere*! Enter **G. N. Lewis (1923)** (`C-11-B-135`): instead of tracking $\\text{H}^+$, Lewis tracked the **electron pair**! A **Lewis base is an electron-pair (lone-pair) donor**, and a **Lewis acid is an electron-pair acceptor**. When they meet, the Lewis base donates *both* electrons of its lone pair into an empty orbital on the Lewis acid, forging a **coordinate covalent (dative) bond** ($\\text{Base:}\\rightarrow\\text{Acid}$)!',
            'Spot Lewis species instantly in exams: **(1) Lewis acids** have an incomplete octet ($\\text{BF}_3, \\text{AlCl}_3, \\text{BeCl}_2$), empty valence $d$-orbitals, or positive charge ($\\text{H}^+, \\text{Fe}^{3+}, \\text{Ag}^+, \\text{Cu}^{2+}$); **(2) Lewis bases** possess at least one non-bonding lone pair ($\\text{NH}_3, \\text{H}_2\\text{O}, \\text{OH}^-, \\text{Cl}^-, \\text{CN}^-$). Notice the hierarchy: every Arrhenius base is a Brønsted base, and every Brønsted base is a Lewis base—making the **Lewis theory the most general acid–base definition in chemistry**!',
          ],
          keyTakeaways: [
            '**Conjugate Acid–Base Pair:** Always differs by **one $\\text{H}^+$ only** ($\\text{Acid} \\rightleftharpoons \\text{H}^+ + \\text{Conjugate Base}$).',
            '**Inverse Strength Law:** Stronger acid $\\Rightarrow$ weaker conjugate base; weaker base $\\Rightarrow$ stronger conjugate acid.',
            '**Lewis Acid–Base:** $\\text{Lewis Base}$ (lone-pair donor) $+$ $\\text{Lewis Acid}$ (lone-pair acceptor) $\\rightarrow$ **coordinate covalent bond** (no $\\text{H}^+$ transfer needed!).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 9.1',
          diagramId: 'u9-conjugate-lewis',
          title: 'Brønsted–Lowry Conjugate Pairs ($\\pm 1\\,\\text{H}^+$), Amphoteric Water & Lewis Coordinate Covalent Adduct',
          caption: 'Conjugate pairs link species differing by one proton, while Lewis reactions forge a coordinate covalent bond ($\\text{H}_3\\text{N}:\\rightarrow\\text{BF}_3$) purely through lone-pair donation.',
        },
        {
          type: 'notebook',
          title: 'Definitions & Pair Identification Rules',
          items: [
            {
              kind: 'definition',
              term: 'Conjugate Acid–Base Pair (SLO C-11-B-130)',
              text: 'Two chemical species related by the gain or loss of a **single proton ($\\text{H}^+$)**. Removing one $\\text{H}^+$ from an acid yields its **conjugate base**; adding one $\\text{H}^+$ to a base yields its **conjugate acid**.',
            },
            {
              kind: 'definition',
              term: 'Lewis Acid & Lewis Base (SLO C-11-B-135)',
              text: 'A **Lewis acid** is an electron-pair acceptor (electron-deficient molecule or cation); a **Lewis base** is an electron-pair donor possessing a lone pair. Reaction produces a **coordinate covalent bond** (e.g., $\\text{H}_3\\text{N}: + \\text{BF}_3 \\rightarrow \\text{H}_3\\text{N}\\rightarrow\\text{BF}_3$; $\\text{H}^+ + :\\text{OH}_2 \\rightarrow \\text{H}_3\\text{O}^+$).',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{COOH}(aq) + \\text{H}_2\\text{O}(l)',
              condition: 'Conjugate Pairs ($\\pm 1\\,\\text{H}^+$)',
              right: '\\text{CH}_3\\text{COO}^-(aq) + \\text{H}_3\\text{O}^+(aq)',
              highlight: 'Pairs: $(\\text{CH}_3\\text{COOH}/\\text{CH}_3\\text{COO}^-)$ and $(\\text{H}_3\\text{O}^+/\\text{H}_2\\text{O})$',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 9.1 · Identifying Conjugate Pairs & Lewis Roles',
          problem:
            '(a) Identify the two conjugate acid–base pairs in $\\text{HCO}_3^-(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_2\\text{CO}_3(aq) + \\text{OH}^-(aq)$.\n(b) Classify each reactant as Lewis acid or Lewis base in $\\text{AlCl}_3 + \\text{Cl}^- \\rightarrow [\\text{AlCl}_4]^-$ and $\\text{Ag}^+ + 2\\text{NH}_3 \\rightarrow [\\text{Ag}(\\text{NH}_3)_2]^+$.',
          steps: [
            '**Step 1 (Track the $\\text{H}^+$):** Going forward, $\\text{H}_2\\text{O}$ loses one $\\text{H}^+$ to become $\\text{OH}^-$, while $\\text{HCO}_3^-$ gains one $\\text{H}^+$ to become $\\text{H}_2\\text{CO}_3$.',
            '**Step 2 (Conjugate Pairs):** $\\text{Base}_1 = \\text{HCO}_3^-$, $\\text{Conjugate Acid}_1 = \\text{H}_2\\text{CO}_3$; $\\text{Acid}_2 = \\text{H}_2\\text{O}$, $\\text{Conjugate Base}_2 = \\text{OH}^-$.',
            '**Step 3 (Lewis Electron Pairs):** In $\\text{AlCl}_3 + \\text{Cl}^-$, Al has only $6\\,\\text{e}^-$ (incomplete octet) so **$\\text{AlCl}_3$ is the Lewis acid** accepting a lone pair from **$\\text{Cl}^-$ (Lewis base)** to form a coordinate covalent bond.',
            '**Step 4 (Transition-Ion Complex):** In $[\\text{Ag}(\\text{NH}_3)_2]^+$, **$\\text{Ag}^+$ is the Lewis acid** (vacant orbitals) and **$\\text{NH}_3$ is the Lewis base** (nitrogen lone-pair donor).',
          ],
          answer: 'Pairs: $(\\text{H}_2\\text{CO}_3/\\text{HCO}_3^-)$ & $(\\text{H}_2\\text{O}/\\text{OH}^-)$; Lewis acids: $\\text{AlCl}_3, \\text{Ag}^+$; Lewis bases: $\\text{Cl}^-, \\text{NH}_3$.',
        },
      ],
    },
    {
      id: '9.2',
      sectionCode: 'Section 9.2',
      title: 'Autoionization of Water ($K_w$), $\\text{pH}/\\text{pOH}$, Strong Acids/Alkalis & Weak Acid Equilibria ($K_a, \\text{p}K_a$)',
      sloRefs: ['C-11-B-133', 'C-11-B-134', 'C-11-B-143'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why Neutral Water Has $\\text{pH} = 7$, How Logs Compress Power-of-10 Scales & Solving Weak Acids Cleanly',
          paragraphs: [
            'Even ultra-pure distilled water conducts a tiny electric current because water molecules collide and exchange protons (**autoionization**): $2\\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{OH}^-(aq)$. Because pure liquid $[\\text{H}_2\\text{O}]$ is constant ($55.5\\text{ M}$), we fold it into the **ionic product of water, $K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}$ at $25\\,^\\circ\\text{C}$** ($298\\text{ K}$). In pure neutral water, $[\\text{H}_3\\text{O}^+] = [\\text{OH}^-] = 1.0 \\times 10^{-7}\\text{ mol dm}^{-3}$. Because autoionization is **endothermic**, $K_w$ increases if temperature rises (warm neutral water has $\\text{pH} < 7$ even though $[\\text{H}^+] = [\\text{OH}^-]$—never confuse neutral with $\\text{pH} = 7$ at non-$25\\,^\\circ\\text{C}$ temperatures!).',
            'Writing exponents like $1.8 \\times 10^{-5}\\text{ M}$ constantly is clumsy, so Søren Sørensen invented the **$\\text{p}$-scale** ($\\text{p}X = -\\log_{10} X$). At $25\\,^\\circ\\text{C}$, taking $-\\log_{10}$ across $K_w = [\\text{H}^+][\\text{OH}^-] = 10^{-14}$ creates the priceless identity **$\\text{pH} + \\text{pOH} = 14.00$**! Notice the inversion: **smaller $\\text{pH}$ means higher $[\\text{H}^+]$ (more acidic)**, and every **1-unit drop in $\\text{pH}$ multiplies $[\\text{H}^+]$ by $10\\times$**!',
            'Now apply this systematically to the four electrolyte categories in SLO `C-11-B-134`: **(a) Strong monoprotic acids** ($\\text{HCl}, \\text{HNO}_3, \\text{HClO}_4$) ionize $100\\%$, so $[\\text{H}^+] = C_{\\text{acid}}$. Watch **diprotic $\\text{H}_2\\text{SO}_4$**: treating complete dissociation as $\\text{H}_2\\text{SO}_4 \\rightarrow 2\\text{H}^+ + \\text{SO}_4^{2-}$ gives **$[\\text{H}^+] = 2C_{\\text{acid}}$** (used in Concept Assessment 9.2!). **(b) Strong alkalis** ($\\text{NaOH}, \\text{KOH}$) give $[\\text{OH}^-] = C_{\\text{base}}$ (or $2C$ for $\\text{Ba(OH)}_2$): calculate **$\\text{pOH} = -\\log[\\text{OH}^-]$**, then convert via **$\\text{pH} = 14 - \\text{pOH}$** (or $[\\text{H}^+] = K_w / [\\text{OH}^-]$)!',
            '**(c) Weak acids** ($\\text{HA}$: $\\text{HF}, \\text{CH}_3\\text{COOH}, \\text{HCOOH}, \\text{HCN}$) ionize only partially: $\\text{HA}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{A}^-(aq)$, governed by the **acid dissociation constant $K_a = \\frac{[\\text{H}_3\\text{O}^+][\\text{A}^-]}{[\\text{HA}]}$** and **$\\text{p}K_a = -\\log_{10} K_a$**. Stronger weak acids have **larger $K_a$ and smaller $\\text{p}K_a$**. Letting $x = [\\text{H}_3\\text{O}^+] = [\\text{A}^-]$ at equilibrium in an ICE table gives $K_a = \\frac{x^2}{C - x}$. Whenever $C / K_a \\ge 400$ (less than $5\\%$ ionization, $x \\ll C$), approximate $C - x \\approx C$ to obtain the master shortcut **($\\text{SLO C-11-B-143}$)**: **$[\\text{H}_3\\text{O}^+] = \\sqrt{K_a \\times C}$**, then $\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$. Finally, for **(d) weak alkalis** (like aqueous $\\text{NH}_3$), remember qualitatively that incomplete proton acceptance produces far lower $[\\text{OH}^-]$ (and milder basic $\\text{pH} \\approx 9\\text{–}11$) than equimolar $\\text{NaOH}$ ($\\text{pH} \\approx 13$)—and per **SLO `C-11-B-133`**, **$K_b$ and $K_w = K_a \\times K_b$ will NOT be tested**!',
          ],
          keyTakeaways: [
            '**At $25\\,^\\circ\\text{C}$:** $K_w = [\\text{H}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}$ and $\\text{pH} + \\text{pOH} = 14.00$.',
            '**Strong Acid / Alkali:** Full ionization ($100\\%$); watch stoichiometry ($\\text{H}_2\\text{SO}_4 \\rightarrow 2\\text{H}^+$ gives $2\\times$ concentration).',
            '**Weak Acid Shortcut (SLO B-143):** $[\\text{H}_3\\text{O}^+] = \\sqrt{K_a C}$ when $C/K_a \\ge 400$; $\\text{p}K_a = -\\log K_a$ (smaller $\\text{p}K_a$ = stronger acid).',
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert: Example 9.5’s $10\\times$ Square-Root Blunder, Table Numbering & Exam Scope Guardrail',
          alerts: [
            {
              label: 'MASSIVE Arithmetic Error in Textbook Example 9.5 (pp. 12–13)',
              issue: 'For $1.0\\text{ M HF}$ ($K_a = 7.2 \\times 10^{-4}$), the textbook sets up $x^2 / 1.0 = 7.2 \\times 10^{-4}$ correctly, then prints **$x = \\sqrt{7.2 \\times 10^{-4}} = 0.268\\text{ M}$** ($\\text{pH} = 0.57$)!',
              correction: '$0.268^2 = 0.0718 = 7.2 \\times 10^{-2}$ (wrong by $10\\times$!). The true square root is **$\\sqrt{0.00072} = 0.0268\\text{ M}$** ($2.68\\%$ ionization $\\le 5\\%$, so **$\\text{pH} = -\\log(0.0268) = 1.57$**; exact quadratic gives $0.0265\\text{ M},\\; \\text{pH} = 1.58$).',
            },
            {
              label: 'Table Numbering, Spelling & Exercise Gaps',
              issue: 'Page 12 mislabels Table 9.2 as *"Table 8.2"*; p. 17 skips Table 9.4 straight to *"Table 9.5"*; p. 14 misspells *"Diethlyamine"* and *"Hendersen"-Hasselbalch*; p. 21 Exercise MCQ starts at `(ii)` skipping `(i)`.',
              correction: 'Tables in this chapter are numbered cleanly ($9.1\\text{–}9.3$), and all IUPAC/author spellings are standardized.',
            },
            {
              label: 'Assessment Scope Guardrail (SLO C-11-B-133)',
              issue: 'Textbook Section 9.7 (p. 14 Table 9.3 $K_b$) and Exercise Q2(vi, vii) & Q5(c) drill $K_b / \\text{p}K_b$ and $K_w = K_a \\times K_b$.',
              correction: 'The FBISE Assessment Framework explicitly instructs: *"($K_b$ and the equation $K_w = K_a \\times K_b$ will not be tested)."* Focus exam practice exclusively on $K_w, \\text{pH}, K_a, \\text{p}K_a$ and qualitative comparison of weak alkalis.',
            },
          ],
        },
        {
          type: 'notebook',
          title: 'Core Aqueous Equilibrium Equations ($25\\,^\\circ\\text{C}$)',
          items: [
            {
              kind: 'equation',
              label: 'Ionic Product of Water & pH–pOH Bridge',
              latex: 'K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1.0 \\times 10^{-14} \\qquad \\text{pH} = -\\log_{10}[\\text{H}_3\\text{O}^+] \\qquad \\text{pH} + \\text{pOH} = 14.00',
            },
            {
              kind: 'equation',
              label: 'Weak Acid Dissociation Constant ($K_a$), $\\text{p}K_a$ & $[\\text{H}_3\\text{O}^+]$ Solver',
              latex: 'K_a = \\frac{[\\text{H}_3\\text{O}^+][\\text{A}^-]}{[\\text{HA}]} \\qquad \\text{p}K_a = -\\log_{10} K_a \\qquad [\\text{H}_3\\text{O}^+] = \\sqrt{K_a\\,C} \\quad (\\text{when } C/K_a \\ge 400)',
              note: 'Inverse relations: $10^{-\\text{pH}} = [\\text{H}_3\\text{O}^+]$ and $10^{-\\text{p}K_a} = K_a$. Only $K_a, \\text{p}K_a, K_w, \\text{pH}$ are tested under SLO C-11-B-133.',
            },
          ],
        },
        {
          type: 'table',
          tableNo: 'Table 9.1',
          title: 'Representative Weak Acids Ranked by Acid Strength ($25\\,^\\circ\\text{C}$)',
          headers: ['Weak Acid', 'Formula', 'Conjugate Base', '$K_a$', '$\\text{p}K_a$', 'Relative Strength'],
          rows: [
            ['Hydrofluoric acid', '$\\text{HF}$', '$\\text{F}^-$', '$7.2 \\times 10^{-4}$', '$3.14$', 'Strongest of these four'],
            ['Formic acid', '$\\text{HCOOH}$', '$\\text{HCOO}^-$', '$1.8 \\times 10^{-4}$', '$3.74$', 'Moderate weak acid'],
            ['Acetic acid', '$\\text{CH}_3\\text{COOH}$', '$\\text{CH}_3\\text{COO}^-$', '$1.8 \\times 10^{-5}$', '$4.74$', 'Classic vinegar weak acid'],
            ['Hydrocyanic acid', '$\\text{HCN}$', '$\\text{CN}^-$', '$4.9 \\times 10^{-10}$', '$9.31$', 'Very weak ($\\text{CN}^-$ is strong conj. base)'],
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 9.2 · Strong Alkali, Diprotic Acid (CA 9.2) & Corrected Weak Acid HF (Ex 9.5)',
          problem:
            '(a) Calculate $[\\text{H}^+]$ and $\\text{pH}$ of a solution containing $1.95\\text{ g}$ of $\\text{H}_2\\text{SO}_4$ ($M = 98.08\\text{ g mol}^{-1}$) dissolved in $1.0\\text{ dm}^3$ (assuming complete diprotic dissociation).\n(b) Calculate $\\text{pH}$ of $0.050\\text{ M NaOH}$ at $25\\,^\\circ\\text{C}$.\n(c) Correctly calculate $[\\text{H}_3\\text{O}^+]$ and $\\text{pH}$ of $1.0\\text{ M HF}$ ($K_a = 7.2 \\times 10^{-4}$, fixing Textbook Ex 9.5).',
          steps: [
            '**Part (a) Diprotic Strong Acid:** Molarity $C = 1.95 / 98.08 = 0.01988\\text{ M}$. Since each $\\text{H}_2\\text{SO}_4$ releases $2\\,\\text{H}^+$, $[\\text{H}^+] = 2 \\times 0.01988 = \\mathbf{0.0398\\text{ M}} \\implies \\text{pH} = -\\log(0.0398) = \\mathbf{1.40}$.',
            '**Part (b) Strong Alkali:** $\\text{NaOH} \\rightarrow \\text{Na}^+ + \\text{OH}^-$ gives $[\\text{OH}^-] = 0.050\\text{ M}$. Thus $\\text{pOH} = -\\log(0.050) = 1.30$, so **$\\text{pH} = 14.00 - 1.30 = 12.70$** (and $[\\text{H}^+] = 1.0\\times 10^{-14} / 0.050 = 2.0 \\times 10^{-13}\\text{ M}$).',
            '**Part (c) Weak Acid (Corrected Ex 9.5):** $\\text{HF} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_3\\text{O}^+ + \\text{F}^-$. Check validity: $C/K_a = 1.0 / (7.2 \\times 10^{-4}) = 1389 > 400$, so $1.0 - x \\approx 1.0$.',
            'Solve $x^2 = K_a \\cdot C = 7.2 \\times 10^{-4} \\implies x = [\\text{H}_3\\text{O}^+] = \\sqrt{7.2 \\times 10^{-4}} = \\mathbf{0.0268\\text{ M}}$ (NOT $0.268\\text{ M}$!). Hence $\\text{pH} = -\\log(0.0268) = \\mathbf{1.57}$.',
          ],
          answer: '(a) $[\\text{H}^+] = 0.0398\\text{ M},\\;\\text{pH} = 1.40$; (b) $\\text{pH} = 12.70$; (c) $[\\text{H}_3\\text{O}^+] = 0.0268\\text{ M},\\;\\text{pH} = 1.57$.',
        },
      ],
    },
    {
      id: '9.3',
      sectionCode: 'Section 9.3',
      title: 'Buffer Solutions, Mechanism of pH Resistance & Henderson–Hasselbalch Equation',
      sloRefs: ['C-11-B-136'],
      blocks: [
        {
          type: 'lecture',
          title: 'Chemical Shock Absorbers: How Buffers Fight Both Acids and Bases Without Breaking',
          paragraphs: [
            'Drop $1\\text{ cm}^3$ of $1\\text{ M HCl}$ into a liter of pure water and the $\\text{pH}$ crashes violently from $7.0$ to $3.0$ ($10{,}000\\times$ acidity spike!). Yet human blood ($\\text{pH } 7.35\\text{–}7.45$, anchored by the carbonic acid–bicarbonate buffer $\\text{H}_2\\text{CO}_3 / \\text{HCO}_3^-$) stays steady even after a sour lemon or vigorous sprint. A **buffer solution** resists drastic changes in $\\text{pH}$ when small amounts of strong acid or strong base are added (or upon moderate dilution).',
            'How does a buffer accomplish this two-way defense? By containing **high, comparable concentrations of BOTH members of a weak conjugate pair** inside the same beaker! An **acidic buffer** mixes a **weak acid ($\\text{HA}$, e.g., $\\text{CH}_3\\text{COOH}$)** with its **soluble salt ($\\text{NaA}$, e.g., $\\text{CH}_3\\text{COONa}$, supplying conjugate base $\\text{A}^-$)**. (1) If strong **acid ($\\text{H}_3\\text{O}^+$)** is added, the huge reserve of conjugate base **$\\text{CH}_3\\text{COO}^-$ mops up $\\text{H}_3\\text{O}^+$** to form neutral weak acid $\\text{CH}_3\\text{COOH} + \\text{H}_2\\text{O}$—preventing free $[\\text{H}^+]$ from spiking! (2) If strong **base ($\\text{OH}^-$)** is added, the huge reserve of intact **$\\text{CH}_3\\text{COOH}$ neutralizes $\\text{OH}^-$** into $\\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$—preventing free $[\\text{OH}^-]$ from spiking!',
            'Why can a strong acid like $\\text{HCl} + \\text{NaCl}$ **NEVER** form a buffer? Because $\\text{HCl}$ has zero intact molecules left ($100\\%$ ionized), and $\\text{Cl}^-$ is such an ultra-weak conjugate base that it refuses to capture added $\\text{H}^+$!',
            'To compute a buffer’s $\\text{pH}$ quantitatively (`C-11-B-136`), rearrange $K_a = \\frac{[\\text{H}_3\\text{O}^+][\\text{A}^-]}{[\\text{HA}]}$ for $[\\text{H}_3\\text{O}^+]$ and take $-\\log_{10}$ to derive the **Henderson–Hasselbalch Equation**: **$\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{Salt}]}{[\\text{Acid}]}$**. Notice two genius insights straight from this formula: **(i) Maximum buffer capacity** happens when $[\\text{Salt}] = [\\text{Acid}]$, where $\\log(1) = 0$ and **$\\text{pH} = \\text{p}K_a$**! **(ii) Pure dilution** scales $[\\text{Salt}]$ and $[\\text{Acid}]$ identically, leaving their ratio—and the buffer $\\text{pH}$—almost unchanged!',
          ],
          keyTakeaways: [
            '**Buffer Recipe:** Needs BOTH a weak conjugate acid AND its conjugate base in comparable amounts (never $\\text{HCl} + \\text{NaCl}$!).',
            '**Henderson–Hasselbalch:** $\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{Conjugate Base / Salt}]}{[\\text{Weak Acid}]}$ (equimolar mixture gives $\\text{pH} = \\text{p}K_a$).',
            '**Ratio Rule:** Even if volumes change upon mixing two solutions, $n_{\\text{salt}}/n_{\\text{acid}}$ equals $[\\text{Salt}]/[\\text{Acid}]$ because total volume cancels!',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 9.2',
          diagramId: 'u9-ph-weak-buffer',
          title: '$K_w / \\text{pH}$ Scale, Strong vs. Weak Acid Ionization Pathways & Acidic Buffer Action',
          caption: 'Bottom-left summarizes $[\\text{H}_3\\text{O}^+]$ formulas including Example 9.5’s corrected $0.0268\\text{ M HF}$ root; bottom-right traces how $\\text{CH}_3\\text{COO}^-$ and $\\text{CH}_3\\text{COOH}$ neutralize added $\\text{H}^+$ and $\\text{OH}^-$.',
        },
        {
          type: 'notebook',
          title: 'Buffer Equations & Design Rules',
          items: [
            {
              kind: 'definition',
              term: 'Buffer Solution',
              text: 'A solution containing appreciable concentrations of a weak conjugate acid–base pair (typically a weak acid $\\text{HA}$ plus its salt $\\text{NaA}$) that resists significant change in $\\text{pH}$ upon addition of small quantities of strong acid or strong base.',
            },
            {
              kind: 'equation',
              label: 'Henderson–Hasselbalch Equation (Acidic Buffer)',
              latex: '\\text{pH} = \\text{p}K_a + \\log_{10}\\!\\left(\\frac{[\\text{Salt}]}{[\\text{Acid}]}\\right) = \\text{p}K_a + \\log_{10}\\!\\left(\\frac{n_{\\text{conjugate base}}}{n_{\\text{weak acid}}}\\right)',
              note: 'Equimolar salt & acid ($[\\text{Salt}]=[\\text{Acid}]$) yields $\\text{pH} = \\text{p}K_a$ (highest buffering capacity; effective range $\\text{p}K_a \\pm 1$).',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 9.3 · Calculating Buffer pH (Including Textbook Exercise Q7)',
          problem:
            '(a) Calculate the $\\text{pH}$ of a buffer prepared by mixing $0.35\\text{ M CH}_3\\text{COOH}$ ($K_a = 1.8 \\times 10^{-5}$) and $0.70\\text{ M CH}_3\\text{COONa}$.\n(b) *(Exercise Q7)* Calculate the $\\text{pH}$ of $1.0\\text{ dm}^3$ buffer containing $1.0\\text{ mol}$ formic acid ($\\text{HCOOH},\\; K_a = 1.8 \\times 10^{-4}$) and $1.0\\text{ mol}$ sodium formate ($\\text{HCOONa}$).',
          steps: [
            '**Part (a) Step 1 (Find $\\text{p}K_a$):** $\\text{p}K_a = -\\log_{10}(1.8 \\times 10^{-5}) = 5 - \\log_{10}(1.8) = 5 - 0.2553 = 4.7447 \\approx 4.74$.',
            '**Part (a) Step 2 (Apply Henderson–Hasselbalch):** $\\text{pH} = 4.74 + \\log_{10}\\!\\left(\\frac{0.70}{0.35}\\right) = 4.74 + \\log_{10}(2) = 4.74 + 0.301 = \\mathbf{5.04}$. (Slightly above $\\text{p}K_a$ because conjugate base salt exceeds acid $2:1$.)',
            '**Part (b) Exercise Q7:** $\\text{p}K_a = -\\log_{10}(1.8 \\times 10^{-4}) = 3.7447$. With equal concentrations ($1.0\\text{ M}$ each), $\\log_{10}(1.0/1.0) = 0 \\implies \\mathbf{\\text{pH} = 3.745}$ (or $3.74$).',
          ],
          answer: '(a) $\\text{pH} = 5.04$; (b) $\\text{pH} = 3.745$ ($3.74$).',
        },
      ],
    },
    {
      id: '9.4',
      sectionCode: 'Section 9.4',
      title: 'Salt Hydrolysis via Conjugate Acid–Base Theory',
      sloRefs: ['C-11-B-132', 'C-11-B-142'],
      blocks: [
        {
          type: 'lecture',
          title: 'Predicting Whether Any Salt Is Acidic, Neutral, or Basic Without Memorizing Tables',
          paragraphs: [
            'Most students assume every salt gives $\\text{pH} = 7$ just because $\\text{NaCl}$ does. Dissolve baking soda ($\\text{NaHCO}_3$) or washing soda ($\\text{Na}_2\\text{CO}_3$) in water, however, and litmus turns bright blue ($\\text{pH} > 7$); dissolve $\\text{NH}_4\\text{Cl}$ or $\\text{AlCl}_3$ and litmus turns pink ($\\text{pH} < 7$)! Why? Because **salt hydrolysis** occurs whenever a salt’s cation or anion is a sufficiently strong **conjugate acid or conjugate base** to exchange a proton with $\\text{H}_2\\text{O}$ (`C-11-B-132, B-142`)!',
            'Apply our **Conjugate Inverse-Strength Rule** cleanly to every ion in three steps: **(Step 1) Split the salt** into cation and anion; **(Step 2) Ask where each ion came from**; **(Step 3) Check whether it can hydrolyze water**:',
            '• **Spectator Ions from Strong Parents NEVER Hydrolyze:** Cations of strong alkalis ($\\text{Na}^+, \\text{K}^+, \\text{Ca}^{2+}, \\text{Ba}^{2+}$) have zero acidic character, and conjugate-base anions of strong acids ($\\text{Cl}^-, \\text{Br}^-, \\text{I}^-, \\text{NO}_3^-, \\text{ClO}_4^-$) are impossibly weak bases—too weak to steal $\\text{H}^+$ from water. Hence $\\text{NaCl}, \\text{KNO}_3, \\text{Na}_2\\text{SO}_4$ give **neutral solutions ($\\text{pH} = 7$)**.',
            '• **Acidic Salts (Strong Acid $+$ Weak Base, e.g., $\\text{NH}_4\\text{Cl}, \\text{AlCl}_3, \\text{FeCl}_3, \\text{CuSO}_4$):** $\\text{Cl}^-$ is an inert spectator, while **$\\text{NH}_4^+$ is the conjugate acid of the weak base $\\text{NH}_3$**—strong enough to donate $\\text{H}^+$ to water: $\\text{NH}_4^+(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{NH}_3(aq) + \\text{H}_3\\text{O}^+(aq)$. Likewise, tiny highly charged metal cations like $[\\text{Al}(\\text{H}_2\\text{O})_6]^{3+}$ polarize coordinated water O–H bonds so strongly that they release $\\text{H}_3\\text{O}^+$, making **$\\text{pH} < 7$**!',
            '• **Basic Salts (Weak Acid $+$ Strong Base, e.g., $\\text{CH}_3\\text{COONa}, \\text{Na}_2\\text{CO}_3, \\text{KCN}, \\text{NaF}$):** $\\text{Na}^+$ is an inert spectator, while **$\\text{CH}_3\\text{COO}^-$ is the relatively strong conjugate base of weak acid $\\text{CH}_3\\text{COOH}$**—strong enough to pluck $\\text{H}^+$ off water: $\\text{CH}_3\\text{COO}^-(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{CH}_3\\text{COOH}(aq) + \\text{OH}^-(aq)$ (and $\\text{CO}_3^{2-} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HCO}_3^- + \\text{OH}^-$). Liberated $\\text{OH}^-$ pushes **$\\text{pH} > 7$**!',
          ],
          keyTakeaways: [
            '**Conjugate Origin Test:** Spectators from strong acids/bases ($\\text{Na}^+, \\text{K}^+, \\text{Cl}^-, \\text{NO}_3^-$) do NOT hydrolyze water.',
            '**Cation Hydrolysis $\\Rightarrow$ Acidic ($\\text{pH} < 7$):** Conjugate acid of weak base ($\\text{NH}_4^+$) or high-charge hydrated metal ($\\text{Al}^{3+}, \\text{Fe}^{3+}$) produces $\\text{H}_3\\text{O}^+$.',
            '**Anion Hydrolysis $\\Rightarrow$ Basic ($\\text{pH} > 7$):** Conjugate base of weak acid ($\\text{CH}_3\\text{COO}^-, \\text{CO}_3^{2-}, \\text{CN}^-, \\text{F}^-$) produces $\\text{OH}^-$.',
          ],
        },
        {
          type: 'table',
          tableNo: 'Table 9.2',
          title: 'Conjugate Acid–Base Analysis of Aqueous Salt Solutions ($25\\,^\\circ\\text{C}$)',
          headers: ['Salt Type & Examples', 'Hydrolyzing Ion (Conjugate Role)', 'Balanced Hydrolysis Reaction', 'Resulting $\\text{pH}$'],
          rows: [
            ['Strong Acid + Strong Base ($\\text{NaCl}, \\text{KNO}_3$)', 'None (both ions are negligible spectators)', 'No hydrolysis ($[\\text{H}_3\\text{O}^+] = [\\text{OH}^-]$)', 'Neutral ($\\text{pH} = 7$)'],
            ['Strong Acid + Weak Base ($\\text{NH}_4\\text{Cl}, \\text{NH}_4\\text{NO}_3$)', '$\\text{NH}_4^+$ (conjugate acid of weak base $\\text{NH}_3$)', '$\\text{NH}_4^+ + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_3 + \\text{H}_3\\text{O}^+$', 'Acidic ($\\text{pH} < 7$)'],
            ['Small High-Charge Cation ($\\text{AlCl}_3, \\text{FeCl}_3$)', '$[\\text{Al}(\\text{H}_2\\text{O})_6]^{3+}$ (polarizes O–H bond)', '$[\\text{Al}(\\text{H}_2\\text{O})_6]^{3+} + \\text{H}_2\\text{O} \\rightleftharpoons [\\text{Al}(\\text{H}_2\\text{O})_5\\text{OH}]^{2+} + \\text{H}_3\\text{O}^+$', 'Acidic ($\\text{pH} < 7$)'],
            ['Weak Acid + Strong Base ($\\text{CH}_3\\text{COONa}, \\text{Na}_2\\text{CO}_3$)', '$\\text{CH}_3\\text{COO}^-$ or $\\text{CO}_3^{2-}$ (strong conj. base)', '$\\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{COOH} + \\text{OH}^-$', 'Basic ($\\text{pH} > 7$)'],
          ],
        },
      ],
    },
    {
      id: '9.5',
      sectionCode: 'Section 9.5',
      title: 'Solubility Product ($K_{sp}$), Ionic Concentrations, Precipitation ($Q_{sp}$) & Common Ion Effect',
      sloRefs: ['C-11-B-137', 'C-11-B-138', 'C-11-B-139', 'C-11-B-140', 'C-11-B-141', 'C-11-B-144'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why "Insoluble" Salts Still Dissolve Slightly—and How a Common Ion Slams the Door Shut',
          paragraphs: [
            'Salts like $\\text{AgCl}$, $\\text{PbCl}_2$, $\\text{BaSO}_4$, and $\\text{Ca}_3(\\text{PO}_4)_2$ are called "sparingly soluble" rather than totally insoluble: in a saturated beaker with solid sitting on the bottom, a tiny fraction dissolves in dynamic equilibrium with ions re-crystallizing: $\\text{A}_x\\text{B}_y(s) \\rightleftharpoons x\\,\\text{A}^{m+}(aq) + y\\,\\text{B}^{n-}(aq)$. Just like Section 8.2, **pure solids $(s)$ are omitted**, leaving the **solubility product constant, $K_{sp} = [\\text{A}^{m+}]^x [\\text{B}^{n-}]^y$** (`C-11-B-137, B-138`). Always double-check stoichiometric powers: for $\\text{CaF}_2(s) \\rightleftharpoons \\text{Ca}^{2+} + 2\\text{F}^-$, if **molar solubility** is $s\\text{ mol dm}^{-3}$, then $[\\text{Ca}^{2+}] = s$ AND **$[\\text{F}^-] = 2s$**, so **$K_{sp} = (s)(2s)^2 = 4s^3$** (`C-11-B-139, B-144`)! Skipping either the $2$ inside or the $^2$ exponent outside is the #1 exam blunder!',
            'To predict whether mixing two clear ion solutions causes a solid **precipitate** (`C-11-B-137`), compute the instantaneous **ion product $Q_{sp}$** using the *initial mixed* concentrations: if **$Q_{sp} < K_{sp}$**, the solution is unsaturated (no precipitate); if **$Q_{sp} = K_{sp}$**, it is just saturated; if **$Q_{sp} > K_{sp}$**, the solution is supersaturated and **precipitation occurs** until $Q_{sp}$ drops back down to $K_{sp}$! (In Textbook CA 9.5(iii), Indus River water with $[\\text{Ca}^{2+}] = [\\text{PO}_4^{3-}] = 10^{-9}\\text{ M}$ has $Q_{sp} = (10^{-9})^3(10^{-9})^2 = 10^{-45} \\ll K_{sp}(1.2\\times 10^{-29})$—so zero $\\text{Ca}_3(\\text{PO}_4)_2$ precipitates!)',
            'Now connect $K_{sp}$ directly to **Le Chatelier’s Principle** via the **Common Ion Effect** (`C-11-B-140, B-141`): **the suppression of the ionization or solubility of a weak electrolyte or sparingly soluble salt upon adding a strong electrolyte that shares a common ion**! Imagine a saturated solution of $\\text{AgCl}(s) \\rightleftharpoons \\text{Ag}^+(aq) + \\text{Cl}^-(aq)$ ($K_{sp} = 1.8 \\times 10^{-10}$). In pure water, molar solubility is $s = \\sqrt{1.8\\times 10^{-10}} = 1.34 \\times 10^{-5}\\text{ M}$. Now dissolve $\\text{AgCl}$ in **$0.10\\text{ M NaCl}$**: the flooding excess of $\\text{Cl}^-$ drives the equilibrium **hard to the LEFT**, precipitating $\\text{AgCl}(s)$ while $K_{sp}$ stays strictly constant at $25\\,^\\circ\\text{C}$!',
            'How do we calculate common-ion solubility numerically (`C-11-B-141`)? Let the tiny dissolved concentration of $\\text{AgCl}$ in $0.10\\text{ M NaCl}$ be $s\\text{’}$. Then $[\\text{Ag}^+] = s\\text{’}$, while $[\\text{Cl}^-] = 0.10 + s\\text{’} \\approx 0.10\\text{ M}$ (since $s\\text{’} \\ll 0.10$). Substituting into $K_{sp} = [\\text{Ag}^+][\\text{Cl}^-]$ gives $1.8\\times 10^{-10} = s\\text{’}(0.10) \\implies \\mathbf{s\\text{’} = 1.8 \\times 10^{-9}\\text{ M}}$—a **7,400-fold drop in solubility**! The same common-ion trick explains why bubbling $\\text{HCl}(g)$ into saturated brine precipitates pure $\\text{NaCl}(s)$ (industrial salt purification) and why adding $\\text{Na}_2\\text{CO}_3$ suppresses $\\text{H}_2\\text{CO}_3 \\rightleftharpoons 2\\text{H}^+ + \\text{CO}_3^{2-}$ (CA 9.6(ii)).',
          ],
          keyTakeaways: [
            '**$K_{sp}$ Formula Patterns:** $1:1\\;(\\text{AgCl}) \\Rightarrow s^2$; $1:2\\;(\\text{PbCl}_2, \\text{CaF}_2) \\Rightarrow 4s^3$; $3:2\\;(\\text{Ca}_3(\\text{PO}_4)_2) \\Rightarrow 108s^5$.',
            '**Precipitation Rule:** Precipitate forms **ONLY when $Q_{sp} > K_{sp}$** ($Q_{sp}$ uses actual initial mixed ion concentrations).',
            '**Common Ion Numerical (`B-141`):** Keep $K_{sp}$ constant, substitute the strong electrolyte’s common-ion concentration $[\\text{Ion}_c] + x \\approx [\\text{Ion}_c]$, and solve for the suppressed salt solubility $s\\text{’}$.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 9.3',
          diagramId: 'u9-ksp-common-ion',
          title: 'Solubility Product ($K_{sp}$), $Q_{sp}$ Precipitation Threshold & Common-Ion Suppression',
          caption: 'Pure solids are omitted from $K_{sp}$; adding a common ion like $\\text{Cl}^-$ from $\\text{NaCl}$ keeps $K_{sp}$ constant while slashing $[\\text{Ag}^+]$ by over $7{,}000\\times$.',
        },
        {
          type: 'notebook',
          title: 'Solubility Product & Common-Ion Formulas',
          items: [
            {
              kind: 'definition',
              term: 'Solubility Product ($K_{sp}$) & Common Ion Effect',
              text: '**$K_{sp}$** is the equilibrium constant for a sparingly soluble ionic solid dissolving into its aqueous ions at a fixed temperature (solid omitted). The **Common Ion Effect** is the decrease in solubility of an ionic solid (or decrease in ionization of a weak electrolyte) caused by adding a second, soluble solute sharing a common ion.',
            },
            {
              kind: 'equation',
              label: 'General $K_{sp}$ & $s$ Relation for $\\text{M}_a\\text{X}_b(s) \\rightleftharpoons a\\,\\text{M}^{b+} + b\\,\\text{X}^{a-}$',
              latex: 'K_{sp} = [\\text{M}^{b+}]^a[\\text{X}^{a-}]^b = (a\\,s)^a\\,(b\\,s)^b = a^a\\,b^b\\,s^{(a+b)}',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 9.4 · $K_{sp}$ of $\\text{PbCl}_2$ (Exercise Q8) & Quantitative Common-Ion Solubility (SLO B-141)',
          problem:
            '(a) *(Exercise Q8)* A saturated solution of $\\text{PbCl}_2$ at $25\\,^\\circ\\text{C}$ contains $[\\text{Pb}^{2+}] = 1.6 \\times 10^{-2}\\text{ mol dm}^{-3}$. Calculate $[\\text{Cl}^-]$ and $K_{sp}$ of $\\text{PbCl}_2$.\n(b) *(SLO C-11-B-141)* Calculate the molar solubility of $\\text{CaF}_2$ ($K_{sp} = 4.0 \\times 10^{-11}$) in **(i) pure water** and **(ii) $0.10\\text{ M NaF}$ solution**.',
          steps: [
            '**Part (a) $\\text{PbCl}_2$:** $\\text{PbCl}_2(s) \\rightleftharpoons \\text{Pb}^{2+}(aq) + 2\\text{Cl}^-(aq)$. By $1:2$ stoichiometry, $[\\text{Cl}^-] = 2[\\text{Pb}^{2+}] = 2(1.6 \\times 10^{-2}) = \\mathbf{3.2 \\times 10^{-2}\\text{ mol dm}^{-3}}$.',
            'Thus $K_{sp} = [\\text{Pb}^{2+}][\\text{Cl}^-]^2 = (1.6 \\times 10^{-2})(3.2 \\times 10^{-2})^2 = (1.6 \\times 10^{-2})(1.024 \\times 10^{-3}) = \\mathbf{1.64 \\times 10^{-5}}$.',
            '**Part (b)(i) $\\text{CaF}_2$ in Pure Water:** $\\text{CaF}_2(s) \\rightleftharpoons \\text{Ca}^{2+} + 2\\text{F}^- \\implies K_{sp} = (s)(2s)^2 = 4s^3 = 4.0 \\times 10^{-11} \\implies s^3 = 1.0 \\times 10^{-11} = 10 \\times 10^{-12} \\implies \\mathbf{s = 2.15 \\times 10^{-4}\\text{ M}}$.',
            '**Part (b)(ii) $\\text{CaF}_2$ in $0.10\\text{ M NaF}$:** $\\text{NaF}$ dissociates completely, giving $[\\text{F}^-]_{\\text{total}} = 0.10 + 2s\\text{’} \\approx 0.10\\text{ M}$ while $[\\text{Ca}^{2+}] = s\\text{’}$. Plug into $K_{sp}$: $4.0 \\times 10^{-11} = (s\\text{’})(0.10)^2 = 0.010\\,s\\text{’} \\implies \\mathbf{s\\text{’} = 4.0 \\times 10^{-9}\\text{ mol dm}^{-3}}$ (over $50{,}000\\times$ less soluble!).',
          ],
          answer: '(a) $[\\text{Cl}^-] = 3.2\\times 10^{-2}\\text{ M},\\;K_{sp} = 1.64\\times 10^{-5}$; (b) $2.15\\times 10^{-4}\\text{ M}$ in pure water vs. $4.0\\times 10^{-9}\\text{ M}$ in $0.10\\text{ M NaF}$.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Unit 9 Master Synthesis · Summative Reference for Acids, Bases, Buffers, Salts & $K_{sp}$',
    headers: ['Topic & SLO', 'Core Principle / Formula', 'Diagnostic Sign / Trap to Avoid'],
    rows: [
      ['Conjugate Pairs (`B-130/131`)', '$\\text{Acid} \\rightleftharpoons \\text{H}^+ + \\text{Conj. Base}$ (differ by $1\\,\\text{H}^+$)', 'Stronger acid $\\Rightarrow$ weaker conj. base; $\\text{H}_2\\text{SO}_4/\\text{SO}_4^{2-}$ differ by $2\\,\\text{H}^+$ (not a pair)'],
      ['Lewis Theory (`B-135`)', 'Lewis Base (e⁻-pair donor) $+$ Acid (acceptor) $\\rightarrow$ coordinate bond', 'Look for incomplete octet/cations ($\\text{BF}_3, \\text{AlCl}_3, \\text{Ag}^+$) vs. lone pairs ($\\text{NH}_3, \\text{H}_2\\text{O}$)'],
      ['$K_w, \\text{pH}, K_a, \\text{p}K_a$ (`B-133/134/143`)', '$\\text{pH}+\\text{pOH}=14$; Strong: $[\\text{H}^+]=nC$; Weak: $[\\text{H}_3\\text{O}^+]=\\sqrt{K_a C}$', 'Fix Ex 9.5: $\\sqrt{7.2\\times 10^{-4}} = 0.0268\\text{ M}$! ($K_b$ & $K_w=K_a K_b$ NOT tested)'],
      ['Acidic Buffers (`B-136`)', '$\\text{pH} = \\text{p}K_a + \\log_{10}([\\text{Salt}]/[\\text{Acid}])$', 'Equimolar $[\\text{Salt}]=[\\text{Acid}] \\implies \\text{pH} = \\text{p}K_a$; dilution leaves ratio unchanged'],
      ['Salt Hydrolysis (`B-132/142`)', 'Only ions from weak parents hydrolyze $\\text{H}_2\\text{O}$', '$\\text{NH}_4^+, \\text{Al}^{3+} \\Rightarrow$ acidic ($\\text{pH}<7$); $\\text{CH}_3\\text{COO}^-, \\text{CO}_3^{2-} \\Rightarrow$ basic ($\\text{pH}>7$)'],
      ['$K_{sp}$ & Common Ion (`B-137..141, 144`)', '$K_{sp}=[\\text{M}^{b+}]^a[\\text{X}^{a-}]^b$; Precipitate iff $Q_{sp} > K_{sp}$', 'Remember $4s^3$ for $\\text{PbCl}_2$; common ion lowers $s\\text{’}$ while $K_{sp}$ stays constant at fixed $T$'],
    ],
  },
  quiz: [
    {
      id: 'u9-q1',
      question: '(SLO C-11-B-131) In $\\text{HSO}_4^-(aq) + \\text{HCO}_3^-(aq) \\rightleftharpoons \\text{SO}_4^{2-}(aq) + \\text{H}_2\\text{CO}_3(aq)$, which two species form a correct Brønsted–Lowry conjugate acid–base pair?',
      options: [
        '$\\text{HSO}_4^-$ (acid) and $\\text{H}_2\\text{CO}_3$ (conjugate base)',
        '$\\text{HSO}_4^-$ (acid) and $\\text{SO}_4^{2-}$ (conjugate base)',
        '$\\text{H}_2\\text{SO}_4$ (acid) and $\\text{SO}_4^{2-}$ (conjugate base)',
        '$\\text{HCO}_3^-$ (acid) and $\\text{H}_2\\text{CO}_3$ (conjugate base)',
      ],
      correctIndex: 1,
      explanation:
        'A conjugate pair must differ by exactly ONE proton ($\\text{H}^+$). $\\text{HSO}_4^-$ donates one $\\text{H}^+$ to form $\\text{SO}_4^{2-}$, making $(\\text{HSO}_4^- / \\text{SO}_4^{2-})$ a true conjugate pair. ($\\text{H}_2\\text{CO}_3$ is the conjugate *acid* of $\\text{HCO}_3^-$, and $\\text{H}_2\\text{SO}_4 / \\text{SO}_4^{2-}$ differ by $2\\,\\text{H}^+$.)',
    },
    {
      id: 'u9-q2',
      question: '(SLO C-11-B-135) When gaseous boron trifluoride reacts with ammonia ($\\text{BF}_3 + \\text{NH}_3 \\rightarrow \\text{F}_3\\text{B}\\leftarrow\\text{NH}_3$), which statement accurately classifies the roles and bond formed?',
      options: [
        '$\\text{BF}_3$ donates a proton and $\\text{NH}_3$ accepts it via an ionic bond.',
        '$\\text{BF}_3$ accepts a lone pair (Lewis acid) from $\\text{NH}_3$ (Lewis base) to form a coordinate covalent bond.',
        '$\\text{NH}_3$ accepts a lone pair (Lewis acid) from $\\text{BF}_3$ (Lewis base) to form a hydrogen bond.',
        'No acid–base reaction occurs because neither molecule contains $\\text{H}^+$ or $\\text{OH}^-$.',
      ],
      correctIndex: 1,
      explanation:
        'Boron in $\\text{BF}_3$ has an incomplete sextet ($6\\,\\text{e}^-$) and empty $2p$ orbital, making it a **Lewis acid** (electron-pair acceptor), while $\\text{NH}_3$ donates its nitrogen lone pair (**Lewis base**) to forge a **coordinate covalent bond**.',
    },
    {
      id: 'u9-q3',
      question: '(SLO C-11-B-134 · CA 9.2) What is the $\\text{pH}$ of an aqueous solution containing $1.95\\text{ g}$ of $\\text{H}_2\\text{SO}_4$ ($M = 98.08\\text{ g mol}^{-1}$) per $\\text{dm}^3$ at $25\\,^\\circ\\text{C}$, assuming complete diprotic ionization?',
      options: ['$1.70$', '$1.40$', '$2.00$', '$0.70$'],
      correctIndex: 1,
      explanation:
        'Molarity of $\\text{H}_2\\text{SO}_4 = 1.95 / 98.08 = 0.01988\\text{ M}$. Complete diprotic ionization yields $[\\text{H}^+] = 2 \\times 0.01988 = 0.0398\\text{ M}$, so $\\text{pH} = -\\log_{10}(0.0398) = 1.40$. (Forgetting the $2\\times$ diprotic factor wrongly gives $1.70$.)',
    },
    {
      id: 'u9-q4',
      question: '(SLO C-11-B-134 · Exercise MCQ ix) When $25\\text{ cm}^3$ of $1.0\\text{ M HNO}_3$ is mixed with $50\\text{ cm}^3$ of $0.50\\text{ M KOH}$ at $25\\,^\\circ\\text{C}$, what is the resulting $\\text{pH}$?',
      options: ['$0.0$', '$1.0$', '$7.0$', '$13.0$'],
      correctIndex: 2,
      explanation:
        'Millimoles of $\\text{H}^+ = 25\\text{ cm}^3 \\times 1.0\\text{ M} = 25\\text{ mmol}$; millimoles of $\\text{OH}^- = 50\\text{ cm}^3 \\times 0.50\\text{ M} = 25\\text{ mmol}$. Exact neutralization yields neutral $\\text{KNO}_3(aq)$ with $\\text{pH} = 7.0$.',
    },
    {
      id: 'u9-q5',
      question: '(SLO C-11-B-143 · Corrected Ex 9.5) A $1.0\\text{ M}$ aqueous solution of hydrofluoric acid ($\\text{HF}$) has $K_a = 7.2 \\times 10^{-4}$ at $25\\,^\\circ\\text{C}$. What are $[\\text{H}_3\\text{O}^+]$ and $\\text{pH}$?',
      options: [
        '$[\\text{H}_3\\text{O}^+] = 0.268\\text{ M},\\; \\text{pH} = 0.57$',
        '$[\\text{H}_3\\text{O}^+] = 0.0268\\text{ M},\\; \\text{pH} = 1.57$',
        '$[\\text{H}_3\\text{O}^+] = 7.2 \\times 10^{-4}\\text{ M},\\; \\text{pH} = 3.14$',
        '$[\\text{H}_3\\text{O}^+] = 0.00268\\text{ M},\\; \\text{pH} = 2.57$',
      ],
      correctIndex: 1,
      explanation:
        'Using $[\\text{H}_3\\text{O}^+] = \\sqrt{K_a C} = \\sqrt{7.2 \\times 10^{-4} \\times 1.0} = \\mathbf{0.0268\\text{ M}}$ ($2.68\\% < 5\\%$ check passes!), giving $\\text{pH} = -\\log(0.0268) = 1.57$. Textbook Example 9.5 miscalculates the square root by $10\\times$ as $0.268\\text{ M}$!',
    },
    {
      id: 'u9-q6',
      question: '(SLO C-11-B-133) Four monoprotic weak acids have $K_a$ values: Acid W ($1.8\\times 10^{-5}$), Acid X ($\\text{p}K_a = 3.14$), Acid Y ($4.9\\times 10^{-10}$), Acid Z ($\\text{p}K_a = 3.74$). Which is the STRONGEST acid?',
      options: ['Acid W', 'Acid X', 'Acid Y', 'Acid Z'],
      correctIndex: 1,
      explanation:
        'Stronger acids have **larger $K_a$** and **smaller $\\text{p}K_a$**. Converting all to $\\text{p}K_a$: W $= 4.74$, **X $= 3.14$ (smallest $\\text{p}K_a$, $K_a = 7.2\\times 10^{-4}$)**, Y $= 9.31$, Z $= 3.74$. Thus Acid X is strongest.',
    },
    {
      id: 'u9-q7',
      question: '(SLO C-11-B-136) A buffer solution contains $0.20\\text{ M CH}_3\\text{COOH}$ ($\\text{p}K_a = 4.74$) and $2.0\\text{ M CH}_3\\text{COONa}$. What is the $\\text{pH}$ of this buffer at $25\\,^\\circ\\text{C}$?',
      options: ['$3.74$', '$4.74$', '$5.74$', '$6.74$'],
      correctIndex: 2,
      explanation:
        'By Henderson–Hasselbalch: $\\text{pH} = \\text{p}K_a + \\log_{10}([\\text{Salt}]/[\\text{Acid}]) = 4.74 + \\log_{10}(2.0 / 0.20) = 4.74 + \\log_{10}(10) = 4.74 + 1.00 = 5.74$.',
    },
    {
      id: 'u9-q8',
      question: '(SLO C-11-B-132) Which aqueous salt solution has $\\text{pH} > 7$ at $25\\,^\\circ\\text{C}$, and WHY?',
      options: [
        '$\\text{NH}_4\\text{Cl}$, because $\\text{Cl}^-$ abstracts $\\text{H}^+$ from water to form $\\text{HCl}$ and $\\text{OH}^-$.',
        '$\\text{CH}_3\\text{COONa}$, because $\\text{CH}_3\\text{COO}^-$ (conjugate base of weak acid $\\text{CH}_3\\text{COOH}$) hydrolyzes water to form $\\text{OH}^-$.',
        '$\\text{KNO}_3$, because $\\text{K}^+$ reacts vigorously with $\\text{H}_2\\text{O}$ to generate $\\text{KOH}$.',
        '$\\text{AlCl}_3$, because $\\text{Al}^{3+}$ behaves as a strong Brønsted base.',
      ],
      correctIndex: 1,
      explanation:
        '$\\text{CH}_3\\text{COO}^-$ is the relatively strong conjugate base of weak acid $\\text{CH}_3\\text{COOH}$, so $\\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{COOH} + \\text{OH}^-$ raises $[\\text{OH}^-]$ ($\\text{pH} > 7$). Meanwhile $\\text{NH}_4\\text{Cl}$ and $\\text{AlCl}_3$ are acidic ($\\text{pH}<7$), and $\\text{KNO}_3$ is neutral ($\\text{pH}=7$).',
    },
    {
      id: 'u9-q9',
      question: '(SLO C-11-B-139 · Exercise Q8) In a saturated solution of $\\text{PbCl}_2$ at $25\\,^\\circ\\text{C}$, $[\\text{Pb}^{2+}] = 1.6 \\times 10^{-2}\\text{ mol dm}^{-3}$. What is the $K_{sp}$ of $\\text{PbCl}_2$?',
      options: ['$2.56 \\times 10^{-4}$', '$5.12 \\times 10^{-4}$', '$4.10 \\times 10^{-6}$', '$1.64 \\times 10^{-5}$'],
      correctIndex: 3,
      explanation:
        'From $\\text{PbCl}_2(s) \\rightleftharpoons \\text{Pb}^{2+} + 2\\text{Cl}^-$, $[\\text{Cl}^-] = 2[\\text{Pb}^{2+}] = 3.2 \\times 10^{-2}\\text{ M}$. Therefore $K_{sp} = [\\text{Pb}^{2+}][\\text{Cl}^-]^2 = (1.6 \\times 10^{-2})(3.2 \\times 10^{-2})^2 = 1.638 \\times 10^{-5} \\approx 1.64 \\times 10^{-5}$.',
    },
    {
      id: 'u9-q10',
      question: '(SLO C-11-B-141) What is the molar solubility of $\\text{AgCl}$ ($K_{sp} = 1.8 \\times 10^{-10}$) in a $0.10\\text{ M NaCl}$ solution at $25\\,^\\circ\\text{C}$?',
      options: ['$1.34 \\times 10^{-5}\\text{ M}$', '$1.8 \\times 10^{-9}\\text{ M}$', '$1.8 \\times 10^{-11}\\text{ M}$', '$1.8 \\times 10^{-10}\\text{ M}$'],
      correctIndex: 1,
      explanation:
        'From the common ion effect, $\\text{NaCl}$ fixes $[\\text{Cl}^-] = 0.10 + s\\text{’} \\approx 0.10\\text{ M}$ and $[\\text{Ag}^+] = s\\text{’}$. Solving $K_{sp} = s\\text{’}(0.10) = 1.8 \\times 10^{-10}$ gives $s\\text{’} = 1.8 \\times 10^{-9}\\text{ M}$ (vastly lower than pure-water solubility $1.34 \\times 10^{-5}\\text{ M}$).',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 3,
      question:
        '(SLO C-11-B-132) Using the Brønsted–Lowry conjugate acid–base concept, explain why an aqueous solution of $\\text{NH}_4\\text{Cl}$ turns blue litmus red whereas an aqueous solution of $\\text{Na}_2\\text{CO}_3$ turns red litmus blue.',
      modelAnswer: [
        '**1. Inverse Conjugate Rule:** Strong acids/bases yield negligibly reactive spectator conjugate ions, whereas weak acids/bases produce conjugate ions strong enough to hydrolyze water.',
        '**2. $\\text{NH}_4\\text{Cl}$ (Acidic, $\\text{pH} < 7$):** Dissociates into $\\text{NH}_4^+$ and $\\text{Cl}^-$. Chloride ($\\text{Cl}^-$, conjugate base of strong acid $\\text{HCl}$) does not hydrolyze water. However, **$\\text{NH}_4^+$ is the conjugate acid of the weak base $\\text{NH}_3$**, so it donates $\\text{H}^+$ to water: $\\text{NH}_4^+(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{NH}_3(aq) + \\text{H}_3\\text{O}^+(aq)$, generating excess $\\text{H}_3\\text{O}^+$ that turns blue litmus red.',
        '**3. $\\text{Na}_2\\text{CO}_3$ (Basic, $\\text{pH} > 7$):** $\\text{Na}^+$ is an inert spectator, while **$\\text{CO}_3^{2-}$ is the strong conjugate base of the very weak acid $\\text{HCO}_3^-$**. It abstracts $\\text{H}^+$ from water: $\\text{CO}_3^{2-}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{HCO}_3^-(aq) + \\text{OH}^-(aq)$, liberating $\\text{OH}^-$ that turns red litmus blue.',
      ],
    },
    {
      type: 'SRQ',
      marks: 3,
      question:
        '(SLO C-11-B-135) Distinguish between a Lewis acid and a Lewis base. Illustrate with two chemical equations showing coordinate covalent bond formation.',
      modelAnswer: [
        '**1. Definitions:** A **Lewis acid** is a species that **accepts an electron pair** (due to an incomplete octet, vacant $d$-orbitals, or positive charge), whereas a **Lewis base** is a species that **donates a lone pair of electrons** to form a **coordinate covalent bond**.',
        '**2. Example 1 (Molecular Adduct):** $\\text{H}_3\\text{N}:\\text{ (Lewis base)} + \\text{BF}_3\\text{ (Lewis acid)} \\rightarrow \\text{H}_3\\text{N}\\rightarrow\\text{BF}_3$ (N donates both shared electrons into boron’s empty $2p$ orbital).',
        '**3. Example 2 (Ion–Molecule Adduct):** $\\text{H}^+\\text{ (Lewis acid)} + :\\text{OH}_2\\text{ (Lewis base)} \\rightarrow \\text{H}_3\\text{O}^+$ (oxygen donates a lone pair to $\\text{H}^+$, forming a coordinate covalent O–H bond).',
      ],
    },
    {
      type: 'SRQ',
      marks: 3,
      question:
        '(SLO C-11-B-136) Explain how a $\\text{CH}_3\\text{COOH}/\\text{CH}_3\\text{COONa}$ buffer resists pH drop when small $\\text{HCl}$ is added, AND calculate the pH of a buffer containing $0.10\\text{ M CH}_3\\text{COOH}$ ($K_a = 1.8\\times 10^{-5}$) and $0.20\\text{ M CH}_3\\text{COONa}$.',
      modelAnswer: [
        '**1. Mechanism on Adding $\\text{HCl}$:** Added $\\text{H}_3\\text{O}^+$ reacts immediately with the large reservoir of conjugate base acetate ions from completely dissociated $\\text{CH}_3\\text{COONa}$: $\\text{CH}_3\\text{COO}^-(aq) + \\text{H}_3\\text{O}^+(aq) \\rightarrow \\text{CH}_3\\text{COOH}(aq) + \\text{H}_2\\text{O}(l)$. Because strong $\\text{H}_3\\text{O}^+$ is converted into weakly ionized $\\text{CH}_3\\text{COOH}$, $[\\text{H}_3\\text{O}^+]$ and pH stay nearly constant.',
        '**2. Calculate $\\text{p}K_a$:** $\\text{p}K_a = -\\log_{10}(1.8\\times 10^{-5}) = 4.745$.',
        '**3. Henderson–Hasselbalch:** $\\text{pH} = \\text{p}K_a + \\log_{10}\\!\\left(\\frac{[\\text{CH}_3\\text{COONa}]}{[\\text{CH}_3\\text{COOH}]}\\right) = 4.745 + \\log_{10}\\!\\left(\\frac{0.20}{0.10}\\right) = 4.745 + 0.301 = \\mathbf{5.05}$.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question:
        '(SLO C-11-B-141) (a) Construct the $K_{sp}$ expression for sparingly soluble $\\text{Ca}_3(\\text{PO}_4)_2(s)$ and verify whether a precipitate will form in Indus River water *(CA 9.5(iii))* where $[\\text{Ca}^{2+}] = 1.0\\times 10^{-9}\\text{ M}$, $[\\text{PO}_4^{3-}] = 1.0\\times 10^{-9}\\text{ M}$, and $K_{sp} = 1.2\\times 10^{-29}$.\n(b) Calculate the molar solubility of $\\text{BaSO}_4$ ($K_{sp} = 1.1\\times 10^{-10}$) in (i) pure water and (ii) $0.050\\text{ M Na}_2\\text{SO}_4$, and explain the difference using Le Chatelier’s Principle.',
      modelAnswer: [
        '**Part (a) $\\text{Ca}_3(\\text{PO}_4)_2$ Expression & $Q_{sp}$ Test:** Dissociation: $\\text{Ca}_3(\\text{PO}_4)_2(s) \\rightleftharpoons 3\\text{Ca}^{2+}(aq) + 2\\text{PO}_4^{3-}(aq)$, hence **$K_{sp} = [\\text{Ca}^{2+}]^3[\\text{PO}_4^{3-}]^2$**. Compute ion product: $Q_{sp} = (1.0\\times 10^{-9})^3(1.0\\times 10^{-9})^2 = \\mathbf{1.0\\times 10^{-45}}$. Since $Q_{sp}\\,(10^{-45}) \\ll K_{sp}\\,(1.2\\times 10^{-29})$, the river water is unsaturated and **NO precipitate forms**.',
        '**Part (b)(i) $\\text{BaSO}_4$ in Pure Water:** $\\text{BaSO}_4(s) \\rightleftharpoons \\text{Ba}^{2+}(aq) + \\text{SO}_4^{2-}(aq)$ gives $K_{sp} = s^2 = 1.1\\times 10^{-10} \\implies \\mathbf{s = \\sqrt{1.1\\times 10^{-10}} = 1.05\\times 10^{-5}\\text{ mol dm}^{-3}}$.',
        '**Part (b)(ii) $\\text{BaSO}_4$ in $0.050\\text{ M Na}_2\\text{SO}_4$ (Common Ion):** Strong electrolyte $\\text{Na}_2\\text{SO}_4$ supplies $[\\text{SO}_4^{2-}] = 0.050 + s\\text{’} \\approx 0.050\\text{ M}$, while $[\\text{Ba}^{2+}] = s\\text{’}$. Since $K_{sp}$ remains fixed at $25\\,^\\circ\\text{C}$: $1.1\\times 10^{-10} = s\\text{’}(0.050) \\implies \\mathbf{s\\text{’} = 2.2\\times 10^{-9}\\text{ mol dm}^{-3}}$.',
        '**Le Chatelier Explanation:** Adding common ion $\\text{SO}_4^{2-}$ increases product-side stress, shifting $\\text{BaSO}_4(s) \\rightleftharpoons \\text{Ba}^{2+} + \\text{SO}_4^{2-}$ to the **left** toward solid $\\text{BaSO}_4$, cutting molar solubility by nearly $4{,}800\\times$.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Acids and bases', subterm: 'Brønsted–Lowry conjugate pairs', sectionId: '9.1' },
    { term: 'Acids and bases', subterm: 'Lewis electron-pair adducts', sectionId: '9.1' },
    { term: 'Autoionization of water (Kw)', sectionId: '9.2' },
    { term: 'Buffer solutions', subterm: 'Henderson–Hasselbalch equation & mechanism', sectionId: '9.3' },
    { term: 'Common ion effect', subterm: 'Solubility suppression & Le Chatelier shift', sectionId: '9.5' },
    { term: 'Conjugate acid–base pairs', sectionId: '9.1' },
    { term: 'Coordinate covalent adduct (Lewis)', sectionId: '9.1' },
    { term: 'Hydrolysis of salts', subterm: 'Acidic, neutral & basic classification', sectionId: '9.4' },
    { term: 'Ka and pKa scale', sectionId: '9.2' },
    { term: 'pH and pOH calculations', sectionId: '9.2' },
    { term: 'Solubility product constant (Ksp)', subterm: 'Expression & Qsp precipitation test', sectionId: '9.5' },
    { term: 'Weak acid [H3O+] approximation', sectionId: '9.2' },
  ],
};
