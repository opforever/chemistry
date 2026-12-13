import { BookUnit } from '../../types/book';

export const unit20: BookUnit = {
  unitNumber: 20,
  domain: 'Domain E · Organic Chemistry',
  title: 'Nitrogen Compounds — Amines',
  subtitle: '1° & 2° Amines, Basicity Trends (2° > 1° > NH₃ ≫ Phenylamine), Five Syntheses, Diazonium Salts & Azo Dyes',
  overview:
    'In the **official FBISE Assessment Framework**, **all four SLOs of Unit 20 (`C-11-E-54` through `C-11-E-57`) are 100% Summative Theory**—directly featured on the Model Paper as **MCQ 53** and **Section B Question 4 (OR)**! Amines are organic derivatives of ammonia ($\\text{NH}_3$) carrying a reactive **nitrogen lone pair** on an $sp^3$-hybridized pyramidal center, making them both **Brønsted bases** and **nucleophiles**. In this chapter you will see *why aliphatic methylamines are stronger bases than ammonia* while **phenylamine (aniline)** is vastly weaker due to $\\pi$-ring lone-pair delocalization, learn how $1^\\circ$ and $2^\\circ$ amines differ chemically with acyl halides and nitrous acid, master all **five routes to primary amines** (including `RX + excess ethanolic NH₃`, nitrile/nitro/amide reductions, and the carbon-dropping Hofmann degradation), and trace **diazotization below $10^\\circ\\text{C}$** into industrial **phenylazo dyes**—while dodging major textbook errata (`C2H5-NH-C2H5` mislabeled "Dimethyl amine" and the unbalanced Hofmann $\\text{CO}_2/\\text{HBr}$ equation!).',
  slos: [
    {
      code: 'C-11-E-54',
      statement: 'Define primary and secondary amines and explain their basic properties and reactivity.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-55',
      statement: 'Identify the differences between primary and secondary amines in terms of their structure and chemical properties.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-56',
      statement: 'Describe the preparation methods of primary and secondary amines including nucleophilic reactions (halogenoalkanes + NH₃) and reduction of nitriles, amides, and nitro compounds.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-57',
      statement: 'Explain the properties and reactivity of phenylamine and azo compounds, including their uses as dyes and pigments.',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [],
  sections: [
    {
      id: '20.1',
      sectionCode: 'Section 20.1',
      title: 'Classification, Structure, Hydrogen Bonding & Base Strength Hierarchy of Amines',
      sloRefs: ['C-11-E-54', 'C-11-E-55'],
      blocks: [
        {
          type: 'lecture',
          title: 'The Nitrogen Lone Pair as a Base & Nucleophile: 1° vs. 2° Amines vs. Ammonia vs. Phenylamine',
          paragraphs: [
            '**Amines** are organic nitrogen bases formed by replacing one, two, or three hydrogen atoms of ammonia ($\\text{NH}_3$) with alkyl or aryl groups (`C-11-E-54`, `C-11-E-55`). Classify them strictly by counting how many **carbon groups bond directly to the nitrogen atom**:\n• **Primary ($1^\\circ$) Amine ($\\text{R–NH}_2$):** *One* carbon bonded to $\\text{N}$ (two $\\text{N–H}$ bonds remain): e.g., *methylamine* ($\\text{CH}_3\\text{NH}_2$), *ethylamine / aminoethane* ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$), and *phenylamine* ($\\text{C}_6\\text{H}_5\\text{NH}_2$).\n• **Secondary ($2^\\circ$) Amine ($\\text{R–NH–R}^\\prime$):** *Two* carbons bonded to $\\text{N}$ (one $\\text{N–H}$ bond remains, **Model Paper MCQ 53!**): e.g., *dimethylamine* ($\\text{CH}_3\\text{NHCH}_3$), *ethylmethylamine* ($\\text{CH}_3\\text{CH}_2\\text{NHCH}_3$), and *diethylamine* ($\\text{C}_2\\text{H}_5\\text{NHC}_2\\text{H}_5$).\n• **Tertiary ($3^\\circ$) Amine ($\\text{R}_3\\text{N}$):** *Three* carbons bonded to $\\text{N}$ (zero $\\text{N–H}$ bonds; cannot hydrogen-bond to each other!).\nNotice the **geometry**: nitrogen uses three $sp^3$ orbitals for $\\sigma$-bonds and holds an unshared **lone pair** in the fourth $sp^3$ lobe, giving a **trigonal pyramidal** shape ($\\approx 107^\\circ$) ready to accept protons (Brønsted–Lowry base: $\\text{RNH}_2 + \\text{HCl} \\rightarrow \\text{RNH}_3^+\\text{Cl}^-$) or attack $\\text{C}^{\\delta+}$ centers (nucleophile!).',
            'Why do **aliphatic amines act as stronger bases than ammonia**, whereas **phenylamine is vastly weaker** (`C-11-E-54`, `C-11-E-57`)? Aqueous base strength rises as $\\text{p}K_b$ *drops*:\n$$\\mathbf{2^\\circ\\text{ Amine } (\\text{p}K_b\\approx 3.3) > 1^\\circ\\text{ Amine } (3.38) > \\text{NH}_3\\;(4.76) \\gg \\text{Phenylamine } (\\text{C}_6\\text{H}_5\\text{NH}_2,\\;9.38)}$$\nThree clear electronic rules govern this ranking:\n1. **Methylamine > Ammonia:** An alkyl group exerts a **positive inductive ($+I$) electron-donating effect** toward nitrogen, increasing electron density on the nitrogen lone pair (making proton pickup easier) AND dispersing the positive charge on the resulting alkylammonium ion ($\\text{CH}_3\\text{NH}_3^+$) more effectively than three hydrogens in $\\text{NH}_4^+$.\n2. **Secondary ($2^\\circ$) > Primary ($1^\\circ$) Amine:** A $2^\\circ$ amine ($\\text{R}_2\\text{NH}$) carries **two $+I$ alkyl donors** pushing negative charge onto nitrogen, further boosting its electron-pair availability toward $\\text{H}^+$.\n3. **Why Phenylamine (Aniline) is a Weak Base ($\\text{p}K_b = 9.38$):** Because the $-\\text{NH}_2$ nitrogen sits directly on the benzene ring, its $p$-orbital lone pair **delocalizes into the benzene $\\pi$-electron cloud** by resonance! Since the lone pair is spread across ortho/para ring carbons (leaving partial positive charge on nitrogen!), it is **far less available** to capture $\\text{H}^+$—so aniline dissolves in strong $\\text{HCl}_{(aq)}$ as phenylammonium chloride ($\\text{C}_6\\text{H}_5\\text{NH}_3^+\\text{Cl}^-$), yet barely turns moist litmus blue and is practically insoluble in neutral water!',
            '**Structural & Chemical Differences Between $1^\\circ$ and $2^\\circ$ Amines (`C-11-E-55`):**\n• **Boiling Point & Solubility:** $1^\\circ$ amines possess two $\\text{N–H}$ bonds vs. only one in $2^\\circ$ amines, allowing slightly stronger intermolecular hydrogen bonding ($1^\\circ > 2^\\circ > 3^\\circ >$ alkanes of similar $M_r$), yet lower boiling points than alcohols because $\\text{N}$ ($3.04$) is less electronegative than $\\text{O}$ ($3.44$). Low-molar-mass $1^\\circ$ and $2^\\circ$ amines form hydrogen bonds with water and dissolve readily with a fishy odor.\n• **Acylation with Acid Chlorides ($\\text{CH}_3\\text{COCl}$):** Both attack $\\text{C=O}$ nucleophilically, but **$1^\\circ$ amines form $2^\\circ$ (N-alkyl) amides** ($\\text{CH}_3\\text{COCl} + \\text{C}_2\\text{H}_5\\text{NH}_2 \\to \\text{CH}_3\\text{CONHC}_2\\text{H}_5 + \\text{HCl}$), whereas **$2^\\circ$ amines form $3^\\circ$ (N,N-dialkyl) amides** ($\\text{CH}_3\\text{COCl} + \\text{R}_2\\text{NH} \\to \\text{CH}_3\\text{CONR}_2 + \\text{HCl}$).\n• **Nitrous Acid Test ($\\text{NaNO}_2 + \\text{HCl}$):** $1^\\circ$ aliphatic amines evolve brisk **colorless $\\text{N}_2(g)$ bubbles** forming alcohols; $1^\\circ$ aromatic amines below $10^\\circ\\text{C}$ yield **stable diazonium salts**; whereas **$2^\\circ$ amines form a yellow oily N-nitrosoamine layer** ($\\text{R}_2\\text{N–N=O}$) without liberating nitrogen gas!',
          ],
          analogyTitle: 'Bank Account Cash vs. Tied-Up Stock',
          analogyPoints: [
            '**Alkylamine ($2^\\circ / 1^\\circ$):** Alkyl groups deposit extra electron cash into Nitrogen’s checking account—making the lone pair eager to bond with $\\text{H}^+$.',
            '**Phenylamine:** The benzene ring locks Nitrogen’s lone pair into shared resonance equity—making aniline a dramatically weaker base than ammonia.',
          ],
          keyTakeaways: [
            '**Basicity Hierarchy:** **$2^\\circ$ aliphatic $> 1^\\circ$ aliphatic $> \\text{NH}_3 \\gg$ phenylamine** ($+I$ donation boosts; aryl resonance weakens).',
            '**Diagnostic Difference ($1^\\circ$ vs. $2^\\circ$):** Nitrous acid ($\\text{NaNO}_2/\\text{HCl}$) liberates $\\text{N}_2$ gas from $1^\\circ$ aliphatic amines, forms diazonium ions ($<10^\\circ\\text{C}$) from $1^\\circ$ arylamines, and forms a **yellow oily N-nitrosoamine** from $2^\\circ$ amines.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 20.1',
          diagramId: 'u20-amine-structure-basicity',
          title: 'Amine sp³ Geometry, Aqueous Basicity Scale & 1° vs. 2° Structural/Chemical Comparison',
          caption: 'Compare how two +I groups boost basicity in diethylamine/dimethylamine while π-ring delocalization crushes phenylamine basicity.',
        },
      ],
    },
    {
      id: '20.2',
      sectionCode: 'Section 20.2',
      title: 'Five Syntheses of Amines, Phenylamine Properties & Diazonium Azo-Dye Chemistry',
      sloRefs: ['C-11-E-56', 'C-11-E-57'],
      blocks: [
        {
          type: 'lecture',
          title: 'Preparing Pure Ethylamine Five Ways & Turning Phenylamine into Vivid Orange-Red Azo Pigments',
          paragraphs: [
            'How do chemists synthesize **primary and secondary amines** (`C-11-E-56`, **Model Paper Sec B Q4 OR**: five syntheses of aminoethane / ethylamine)?\n1. **Nucleophilic Substitution of Halogenoalkanes with Ammonia ($1^\\circ$ & $2^\\circ$ Amines):** Heating bromoethane or iodoethane with **excess ethanolic $\\text{NH}_3$ under pressure in a sealed tube ($100^\\circ\\text{C}$)** initially yields alkylammonium halide salts ($\\text{C}_2\\text{H}_5\\text{Br} + 2\\,\\text{NH}_3 \\rightarrow \\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{NH}_4\\text{Br}$, or adding $\\text{KOH}_{(aq)}$ afterward liberates free amine from $\\text{C}_2\\text{H}_5\\text{NH}_3^+\\text{Br}^-$). Reacting **excess $\\text{NH}_3$** suppresses over-alkylation, whereas using stoichiometric/excess $\\text{C}_2\\text{H}_5\\text{Br}$ intentionally produces **$2^\\circ$ diethylamine**, $3^\\circ$ triethylamine, and quaternary ammonium salts ($[(\\text{C}_2\\text{H}_5)_4\\text{N}]^+\\text{Br}^-$).\n2. **Reduction of Nitriles (Clean $+1\\text{ C}$ Route to Pure $1^\\circ$ Amines!):** Reduce ethanenitrile ($\\text{CH}_3\\text{C}\\equiv\\text{N}$) using **$\\text{LiAlH}_4$ in dry ether** (or $\\text{Na}/\\text{C}_2\\text{H}_5\\text{OH}$, OR catalytic **$\\text{H}_2 / \\text{Ni}$ at $300^\\circ\\text{C}$** or $\\text{Rh–Al}_2\\text{O}_3$):\n$$\\text{CH}_3\\text{C}\\equiv\\text{N} + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4/\\text{ether} \\text{ or } \\text{H}_2/\\text{Ni},\\;\\Delta} \\text{CH}_3\\text{CH}_2\\text{NH}_2\\quad\\text{(ZERO } 2^\\circ/3^\\circ\\text{ byproduct!)}$$\n3. **Reduction of Nitro Compounds:** Both aliphatic nitroalkanes (**nitroethane**, $\\text{C}_2\\text{H}_5\\text{NO}_2 \\to \\text{C}_2\\text{H}_5\\text{NH}_2$) and aromatic **nitrobenzene** ($\\text{C}_6\\text{H}_5\\text{NO}_2 \\to \\text{C}_6\\text{H}_5\\text{NH}_2$) reduce cleanly using **tin ($\\text{Sn}$) or iron ($\\text{Fe}$) + concentrated $\\text{HCl}$** under reflux (followed by **$\\text{NaOH}_{(aq)}$** to release the free amine from its ammonium chloride salt!), OR by catalytic hydrogenation (**$\\text{H}_2/\\text{Pd}$ or $\\text{Pt}$**):\n$$\\text{C}_6\\text{H}_5\\text{NO}_2 + 6[\\text{H}] \\xrightarrow{\\text{Sn/conc. HCl, heat; then NaOH}} \\text{C}_6\\text{H}_5\\text{NH}_2\\text{ (phenylamine)} + 2\\,\\text{H}_2\\text{O}$$\n4. **Reduction of Amides (Same Carbon Chain):** $\\text{CH}_3\\text{CONH}_2 + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4/\\text{ether}} \\text{CH}_3\\text{CH}_2\\text{NH}_2 + \\text{H}_2\\text{O}$.\n5. **Hofmann Bromamide Degradation (Step-Down $-1\\text{ C}$ Synthesis!):** Heating propanamide with $\\text{Br}_2$ in excess $\\text{KOH}_{(aq)}$ knocks out the carbonyl carbon as carbonate, yielding **ethylamine**: $\\text{CH}_3\\text{CH}_2\\text{CONH}_2 + \\text{Br}_2 + 4\\,\\text{KOH} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{NH}_2 + \\text{K}_2\\text{CO}_3 + 2\\,\\text{KBr} + 2\\,\\text{H}_2\\text{O}$.',
            '**Phenylamine (Aniline) Reactivity, Diazotization & Azo Dyes (`C-11-E-57`):**\nWhile delocalization of nitrogen’s lone pair weakens phenylamine’s basicity, it **strongly activates the benzene ring** at positions $2$, $4$, and $6$: shaking phenylamine with aqueous bromine decolorizes $\\text{Br}_2$ instantly and throws down a white precipitate of **2,4,6-tribromophenylamine** (no catalyst needed!). Most importantly, treating ice-cold phenylamine with **sodium nitrite ($\\text{NaNO}_2$) and dilute $\\text{HCl}$** (generating unstable nitrous acid *in situ*) **strictly below $10^\\circ\\text{C}$ ($0\\text{–}5^\\circ\\text{C}$)** produces **benzenediazonium chloride**:\n$$\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\,\\text{HCl} \\xrightarrow{0\\text{–}5^\\circ\\text{C}\\;(<10^\\circ\\text{C})} [\\text{C}_6\\text{H}_5\\text{–N}^+\\equiv\\text{N}]\\,\\text{Cl}^- + \\text{NaCl} + 2\\,\\text{H}_2\\text{O}$$\nWhy keep the flask packed in **ice below $10^\\circ\\text{C}$**? Even though the aryl $\\pi$-system stabilizes $[\\text{C}_6\\text{H}_5\\text{N}_2]^+$ far better than unstable aliphatic diazonium ions, warming **above $10^\\circ\\text{C}$** decomposes it rapidly into phenol and $\\text{N}_{2(g)}$! Mixing the ice-cold diazonium solution with an **alkaline solution of phenol in $\\text{NaOH}_{(aq)}$** triggers an **electrophilic coupling reaction** linking both benzene rings via a conjugated **azo bridge ($\\text{–N=N–}$)** to give a brilliant **orange-red precipitate of 4-hydroxyazobenzene** ($\\text{C}_6\\text{H}_5\\text{–N=N–C}_6\\text{H}_4\\text{–OH}$). Because the extended $\\pi$-conjugation across both rings and the $-\\text{N=N}-$ bridge absorbs visible wavelengths, **azo compounds** serve worldwide as bright, light-fast **textile dyes, leather/paint pigments, cosmetics colorants, pH indicators (methyl orange), and antibacterial/antifungal agents**!',
          ],
          keyTakeaways: [
            '**Pure $1^\\circ$ Amine Choice:** Nitrile reduction ($\\text{RCN} + 4[\\text{H}]$) avoids multi-alkylated $2^\\circ/3^\\circ$ mixtures cleanly.',
            '**Ice-Bath Control:** Diazotize phenylamine at **$0\\text{–}5^\\circ\\text{C}$ ($<10^\\circ\\text{C}$)** using $\\text{NaNO}_2 + \\text{HCl}$, then couple with phenol in **$\\text{NaOH}_{(aq)}$** to precipitate **orange-red azo dye**.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 20.2',
          diagramId: 'u20-amine-prep-azo-dyes',
          title: 'Five Syntheses of Ethylamine & Ice-Cold Diazotization to Orange-Red Azo Dyes',
          caption: 'Master all five preparations of ethylamine (Model Paper Sec B Q4 OR) and the exact 0–5°C coupling sequence.',
        },
        {
          type: 'notebook',
          title: 'Amines, Diazonium Salts & Azo Coupling — Exam Notebook',
          items: [
            {
              kind: 'definition',
              term: 'Basicity Trend (Aqueous Solution)',
              text: '$2^\\circ\\text{ amine } (\\text{R}_2\\text{NH}) > 1^\\circ\\text{ amine } (\\text{RNH}_2) > \\text{NH}_3 \\gg \\text{C}_6\\text{H}_5\\text{NH}_2$. Alkyl $+I$ donation concentrates charge on $\\text{N}$, whereas benzene $\\pi$-delocalization ties up phenylamine’s lone pair.',
            },
            {
              kind: 'chem-eq',
              left: '\\text{C}_2\\text{H}_5\\text{Br} + 2\\,\\text{NH}_3\\text{ (excess, alc.)}',
              condition: '\\text{Sealed tube, } 100^\\circ\\text{C}',
              right: '\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{NH}_4\\text{Br}',
              highlight: 'Avoids over-alkylation mixture (then KOH frees amine)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{C}\\equiv\\text{N} + 4[\\text{H}]',
              condition: '\\text{LiAlH}_4/\\text{ether or H}_2/\\text{Ni}\\;(300^\\circ\\text{C})',
              right: '\\text{CH}_3\\text{CH}_2\\text{NH}_2',
              highlight: 'Clean 1° amine (+1 C vs. starting RX)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{C}_6\\text{H}_5\\text{NO}_2 + 6[\\text{H}]',
              condition: '\\text{Sn / conc. HCl, }\\Delta\\text{; then NaOH}',
              right: '\\text{C}_6\\text{H}_5\\text{NH}_2 + 2\\,\\text{H}_2\\text{O}',
            },
            {
              kind: 'chem-eq',
              left: '\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\,\\text{HCl}',
              condition: '0\\text{–}5^\\circ\\text{C } (<10^\\circ\\text{C})',
              right: '[\\text{C}_6\\text{H}_5\\text{N}_2]^+\\text{Cl}^- + \\text{NaCl} + 2\\,\\text{H}_2\\text{O}',
              highlight: 'Benzenediazonium chloride (>10°C gives phenol + N₂↑)',
            },
            {
              kind: 'chem-eq',
              left: '[\\text{C}_6\\text{H}_5\\text{N}_2]^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH} + \\text{NaOH}',
              condition: '<10^\\circ\\text{C (Coupling)}',
              right: '\\text{C}_6\\text{H}_5\\text{–N=N–C}_6\\text{H}_4\\text{OH} + \\text{NaCl} + \\text{H}_2\\text{O}',
              highlight: 'Orange-red phenylazo dye (conjugated –N=N–)',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook & Model Paper Errata Alert — Critical Errors in Chapter 20!',
          alerts: [
            {
              label: '1. Textbook Page 2 Mislabeled Diethylamine ("Dimethyl amine") & Chiral Amine Typo',
              issue: 'Page 2 draws $\\text{CH}_3\\text{–CH}_2\\text{–NH–CH}_2\\text{–CH}_3$ (five-atom diethylamine!) and labels it **`Dimethyl amine`**, then labels a chiral tertiary amine with two identical `R₂` groups (`R₂, R₂, R₃`)!',
              correction: '$\\text{CH}_3\\text{–CH}_2\\text{–NH–CH}_2\\text{–CH}_3$ is **diethylamine** (*N-ethylethanamine*), NOT dimethylamine! Optical activity in quaternary ammonium ions requires four *different* groups ($R_1, R_2, R_3, R_4$; free $3^\\circ$ amines invert too rapidly at $25^\\circ\\text{C}$ to resolve).',
            },
            {
              label: '2. Textbook Page 4 Unbalanced Hofmann Equation ("+ CO2 + HBr" in KOH!) & `pK` Symbol',
              issue: 'Section 20.3(d) prints `CH3CONH2 + Br2 --(KOH)--> CH3NH2 + CO2 + HBr` (acidic $\\text{CO}_2$ and $\\text{HBr}$ cannot exist free in strong $\\text{KOH}$!) and Section 20.4 prints `pK` instead of **`pK_b`**.',
              correction: 'Balanced Hofmann bromamide equation: **$\\text{CH}_3\\text{CONH}_2 + \\text{Br}_2 + 4\\,\\text{KOH} \\rightarrow \\text{CH}_3\\text{NH}_2 + \\text{K}_2\\text{CO}_3 + 2\\,\\text{KBr} + 2\\,\\text{H}_2\\text{O}$**. And remember $\\text{p}K_b(\\text{NH}_3) = 4.76 > \\text{p}K_b(\\text{CH}_3\\text{NH}_2) = 3.38$.',
            },
            {
              label: '3. Textbook Page 5 Diazonium Ion Bonding & Model Paper Sec B Q4 OR Formula Typo',
              issue: 'Page 5 writes `R–N⁺≡NCl⁻` (making $\\text{Cl}^-$ look bonded to N instead of a counter-ion!), and **Model Paper Sec B Q4 OR** misprints *"nitroethane (`C2H5NH2`)"*!',
              correction: 'Write benzenediazonium chloride as an **ionic salt**: **$[\\text{C}_6\\text{H}_5\\text{–N}^+\\equiv\\text{N}]\\,\\text{Cl}^-$**, prepared from $\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + \\text{HCl}$ ($<10^\\circ\\text{C}$). And **nitroethane** is **$\\text{C}_2\\text{H}_5\\text{NO}_2$**, which reduces to aminoethane ($\\text{C}_2\\text{H}_5\\text{NH}_2$)!',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 20.1 · Five Routes to Ethylamine & Aniline-to-Azo Dye Conversion (Model Paper Sec B Q4 OR)',
          problem:
            '**(a)** *(FBISE Model Paper Sec B Q4 OR)* Outline **four distinct reactions** (reagents, conditions, balanced equations) for synthesizing **aminoethane (ethylamine, $\\text{C}_2\\text{H}_5\\text{NH}_2$)** starting from: (i) nitroethane ($\\text{C}_2\\text{H}_5\\text{NO}_2$), (ii) ethanenitrile ($\\text{CH}_3\\text{CN}$), (iii) bromoethane ($\\text{C}_2\\text{H}_5\\text{Br}$), and (iv) ethanamide ($\\text{CH}_3\\text{CONH}_2$) OR propanamide ($\\text{CH}_3\\text{CH}_2\\text{CONH}_2$).\n**(b)** Starting from **nitrobenzene**, show how to prepare an **orange-red azo dye** and state why temperature must stay below $10^\\circ\\text{C}$.',
          steps: [
            '**(a) Four Syntheses of Ethylamine ($\\text{C}_2\\text{H}_5\\text{NH}_2$):**\n(i) *From nitroethane:* $\\text{C}_2\\text{H}_5\\text{NO}_2 + 6[\\text{H}] \\xrightarrow{\\text{Sn or Fe + conc. HCl, heat; then NaOH}} \\text{C}_2\\text{H}_5\\text{NH}_2 + 2\\,\\text{H}_2\\text{O}$.\n(ii) *From ethanenitrile:* $\\text{CH}_3\\text{CN} + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4\\text{ in dry ether (or H}_2\\text{/Ni, }300^\\circ\\text{C})} \\text{CH}_3\\text{CH}_2\\text{NH}_2$.\n(iii) *From bromoethane:* $\\text{C}_2\\text{H}_5\\text{Br} + 2\\,\\text{NH}_{3\\text{ (excess, ethanol)}} \\xrightarrow{100^\\circ\\text{C, sealed tube}} \\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{NH}_4\\text{Br}$.\n(iv) *From ethanamide:* $\\text{CH}_3\\text{CONH}_2 + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4\\text{ / ether}} \\text{CH}_3\\text{CH}_2\\text{NH}_2 + \\text{H}_2\\text{O}$ *(or Hofmann degradation of propanamide with $\\text{Br}_2 + 4\\,\\text{KOH}$)*.',
            '**(b) Nitrobenzene $\\rightarrow$ Phenylazo Dye:**\n1. Reduce nitrobenzene with $\\text{Sn}/\\text{conc. HCl}$ (then $\\text{NaOH}_{(aq)}$) $\\rightarrow$ **phenylamine** ($\\text{C}_6\\text{H}_5\\text{NH}_2$).\n2. React with **$\\text{NaNO}_2 + 2\\,\\text{HCl}$ in an ice bath at $0\\text{–}5^\\circ\\text{C}$ ($<10^\\circ\\text{C}$)** $\\rightarrow$ **benzenediazonium chloride** ($[\\text{C}_6\\text{H}_5\\text{N}_2]^+\\text{Cl}^-$). *Above $10^\\circ\\text{C}$ the diazonium ion rapidly hydrolyzes to phenol and releases $\\text{N}_2$ gas!*\n3. Pour into cold alkaline **phenol in $\\text{NaOH}_{(aq)}$** $\\rightarrow$ **orange-red precipitate of 4-hydroxyazobenzene** ($\\text{C}_6\\text{H}_5\\text{–N=N–C}_6\\text{H}_4\\text{OH}$).',
          ],
          answer: 'Ethylamine prepared by nitro/nitrile/amide reduction or ethanolic NH₃; orange-red azo dye formed via ice-cold diazotization + alkaline phenol coupling.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 20 Master Summary — Amines & Azo Compounds (SLOs C-11-E-54 to E-57)',
    headers: ['Concept / Reaction', 'Reagent & Conditions', 'Key Explanation / Product'],
    rows: [
      [
        'Classification & Structure',
        '$1^\\circ$ ($\\text{RNH}_2$), $2^\\circ$ ($\\text{R}_2\\text{NH}$), $3^\\circ$ ($\\text{R}_3\\text{N}$)',
        '$sp^3$ trigonal pyramidal nitrogen with reactive lone pair; H-bonds in $1^\\circ$ & $2^\\circ$.',
      ],
      [
        'Base Strength Order',
        '$2^\\circ > 1^\\circ > \\text{NH}_3 \\gg \\text{C}_6\\text{H}_5\\text{NH}_2$',
        '$+I$ alkyl donors raise lone-pair availability; aryl $\\pi$-ring delocalization drops phenylamine basicity.',
      ],
      [
        'Preparations of Amines',
        '$\\text{RX} + \\text{NH}_3$ (pressure); $\\text{RCN}/\\text{RNO}_2/\\text{RCONH}_2$ reduction',
        'Excess $\\text{NH}_3$ minimizes polyalkylation; $\\text{LiAlH}_4$ or $\\text{Sn}/\\text{HCl}$ gives pure $1^\\circ$ amine.',
      ],
      [
        'Diazotization & Azo Dye',
        '$\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2/\\text{HCl}$ ($0\\text{–}5^\\circ\\text{C}$) + phenol/$\\text{NaOH}$',
        'Ice-cold $[\\text{C}_6\\text{H}_5\\text{N}_2]^+\\text{Cl}^-$ couples with phenoxide $\\rightarrow$ **orange-red azo dye**.',
      ],
    ],
  },
  quiz: [
    {
      id: 'u20-q1',
      question: '*(FBISE Model Paper MCQ 53)* Which statement accurately describes a **secondary ($2^\\circ$) amine**?',
      options: [
        'Nitrogen is bonded to one alkyl group and two hydrogen atoms.',
        'Nitrogen is bonded directly to **two alkyl/aryl groups** and one hydrogen atom ($\\text{R–NH–R}^\\prime$).',
        'Nitrogen is bonded to three alkyl groups with zero hydrogen atoms.',
        'It contains an $\\text{–NH}_2$ group attached to a carbonyl carbon.',
      ],
      correctIndex: 1,
      explanation: 'Amine degree depends on the number of carbon groups bonded directly to nitrogen: $1^\\circ$ has $1$ carbon ($\\text{RNH}_2$), $2^\\circ$ has $2$ carbons ($\\text{R}_2\\text{NH}$), and $3^\\circ$ has $3$ carbons ($\\text{R}_3\\text{N}$).',
    },
    {
      id: 'u20-q2',
      question: 'Which sequence lists aqueous base strength in the **correct descending order** (strongest base $\\rightarrow$ weakest base)?',
      options: [
        '$\\text{C}_6\\text{H}_5\\text{NH}_2 > \\text{NH}_3 > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_2\\text{NH}$',
        '$\\text{NH}_3 > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > \\text{C}_6\\text{H}_5\\text{NH}_2$',
        '$(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3 \\gg \\text{C}_6\\text{H}_5\\text{NH}_2$',
        '$\\text{CH}_3\\text{NH}_2 > \\text{C}_6\\text{H}_5\\text{NH}_2 > (\\text{CH}_3)_2\\text{NH} > \\text{NH}_3$',
      ],
      correctIndex: 2,
      explanation: 'Two $+I$ methyl groups in dimethylamine raise electron density on nitrogen even more than one in methylamine ($2^\\circ > 1^\\circ > \\text{NH}_3$), whereas phenylamine’s lone pair delocalizes into the benzene ring.',
    },
    {
      id: 'u20-q3',
      question: 'Why must **excess concentrated ethanolic ammonia** be used when preparing ethylamine from bromoethane in a sealed tube?',
      options: [
        'To lower the boiling point of bromoethane',
        'To prevent ethylamine from attacking remaining bromoethane to form $2^\\circ$, $3^\\circ$, and quaternary ammonium products',
        'To oxidize bromoethane into an amide first',
        'Because ammonia does not react in a 1:1 ratio',
      ],
      correctIndex: 1,
      explanation: 'Ethylamine is itself a strong nucleophile; large excess ammonia maximizes the collision probability of $\\text{NH}_3$ with $\\text{C}_2\\text{H}_5\\text{Br}$, suppressing further alkylation.',
    },
    {
      id: 'u20-q4',
      question: 'Why must the reaction temperature be kept **below $10^\\circ\\text{C}$ ($0\\text{–}5^\\circ\\text{C}$)** during diazotization of phenylamine with $\\text{NaNO}_2$ and $\\text{HCl}$?',
      options: [
        'Because phenylamine freezes above $10^\\circ\\text{C}$',
        'Because benzenediazonium chloride decomposes rapidly above $10^\\circ\\text{C}$ to yield phenol and nitrogen gas',
        'Because $\\text{HCl}$ only ionizes in ice water',
        'To prevent formation of the orange-red azo dye prematurely',
      ],
      correctIndex: 1,
      explanation: 'Even aryl diazonium ions are thermally unstable; above $10^\\circ\\text{C}$ they lose $\\text{N}_{2(g)}$ and react with water to form phenol.',
    },
    {
      id: 'u20-q5',
      question: 'When **benzenediazonium chloride** is added to an alkaline solution of **phenol ($\\text{C}_6\\text{H}_5\\text{OH}$ in $\\text{NaOH}$)** below $10^\\circ\\text{C}$, what is observed?',
      options: [
        'Brisk effervescence of hydrogen gas',
        'A white precipitate of benzoic acid',
        'An **orange-red precipitate** of an azo dye (4-hydroxyazobenzene)',
        'A gleaming silver mirror',
      ],
      correctIndex: 2,
      explanation: 'Electrophilic coupling joins the diazonium ion to the activated para position of phenoxide, producing the brightly colored orange-red conjugated azo dye.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 4,
      question: '*(FBISE Model Paper Sec B Q4 OR · SLOs C-11-E-54, E-56)* **(a)** Explain why **methylamine** is a stronger base than **ammonia**, whereas **phenylamine (aniline)** is a much weaker base than ammonia. **(b)** Write balanced equations with reagents and conditions to prepare **ethylamine** from (i) **nitroethane ($\\text{C}_2\\text{H}_5\\text{NO}_2$)** and (ii) **ethanenitrile ($\\text{CH}_3\\text{CN}$)**.',
      modelAnswer: [
        '**(a) Basicity Comparison (2 marks):**\n• In **methylamine ($\\text{CH}_3\\text{NH}_2$)**, the methyl group exerts a **$+I$ electron-donating inductive effect**, increasing electron density on the nitrogen lone pair and stabilizing $\\text{CH}_3\\text{NH}_3^+$ relative to $\\text{NH}_4^+$, making proton acceptance stronger than in $\\text{NH}_3$.\n• In **phenylamine ($\\text{C}_6\\text{H}_5\\text{NH}_2$)**, the nitrogen lone pair **delocalizes into the benzene ring’s $\\pi$-electron cloud** via resonance, making it far less available to bond with $\\text{H}^+$.',
        '**(b) Syntheses of Ethylamine (2 marks):**\n(i) $\\text{C}_2\\text{H}_5\\text{NO}_2 + 6[\\text{H}] \\xrightarrow{\\text{Sn or Fe + conc. HCl, heat; then NaOH}_{(aq)}} \\text{C}_2\\text{H}_5\\text{NH}_2 + 2\\,\\text{H}_2\\text{O}$.\n(ii) $\\text{CH}_3\\text{CN} + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4\\text{ in dry ether (or H}_2\\text{/Ni, }300^\\circ\\text{C})} \\text{CH}_3\\text{CH}_2\\text{NH}_2$.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '*(SLOs C-11-E-55, E-57)* **(a)** State three ways **primary ($1^\\circ$)** and **secondary ($2^\\circ$)** amines differ in structure, physical properties, and chemical reactivity (include reactions with $\\text{CH}_3\\text{COCl}$ and $\\text{HNO}_2$). **(b)** Describe the two-step laboratory conversion of **phenylamine** into an **orange-red azo dye**, giving reagents, temperature control, balanced equations, and two industrial uses.',
      modelAnswer: [
        '**(a) $1^\\circ$ vs. $2^\\circ$ Amines (3 marks):**\n1. *Structure & H-bonding:* $1^\\circ$ ($\\text{RNH}_2$) has $1$ alkyl group + $2\\text{ N–H}$ bonds; $2^\\circ$ ($\\text{R}_2\\text{NH}$) has $2$ alkyl groups + $1\\text{ N–H}$ bond ($2^\\circ$ has stronger $+I$ basicity in water, whereas $1^\\circ$ forms slightly more extensive intermolecular H-bonds).\n2. *With $\\text{CH}_3\\text{COCl}$:* $1^\\circ$ yields an $N$-alkylamide ($\\text{CH}_3\\text{CONHR}$); $2^\\circ$ yields an $N,N$-dialkylamide ($\\text{CH}_3\\text{CONR}_2$).\n3. *With $\\text{HNO}_2$ ($\\text{NaNO}_2/\\text{HCl}$):* $1^\\circ$ aliphatic liberates $\\text{N}_2(g)$ forming an alcohol (and $1^\\circ$ aromatic below $10^\\circ\\text{C}$ yields a diazonium salt), whereas $2^\\circ$ gives an insoluble **yellow oily N-nitrosoamine ($\\text{R}_2\\text{N–N=O}$)** with no gas.',
        '**(b) Azo Dye Synthesis & Uses (3 marks):**\n• *Step 1 (Diazotization at $0\\text{–}5^\\circ\\text{C}$):* $\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\,\\text{HCl} \\xrightarrow{<10^\\circ\\text{C}} [\\text{C}_6\\text{H}_5\\text{N}_2]^+\\text{Cl}^- + \\text{NaCl} + 2\\,\\text{H}_2\\text{O}$.\n• *Step 2 (Coupling with alkaline phenol):* $[\\text{C}_6\\text{H}_5\\text{N}_2]^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH} + \\text{NaOH}_{(aq)} \\xrightarrow{<10^\\circ\\text{C}} \\text{C}_6\\text{H}_5\\text{–N=N–C}_6\\text{H}_4\\text{OH}_{(s)} + \\text{NaCl} + \\text{H}_2\\text{O}$ (orange-red precipitate).\n• *Uses:* Textile/leather dyes, paint pigments, pH indicators, and antimicrobial agents.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Amines Classification & Geometry', subterm: '1°/2°/3° amines, sp3 pyramidal ~107°', sectionId: '20.1' },
    { term: 'Basicity of Amines vs. Phenylamine', subterm: '2° > 1° > NH3 >> C6H5NH2 (delocalization)', sectionId: '20.1' },
    { term: 'Syntheses of Primary Amines', subterm: 'RX+NH3, nitrile/nitro/amide reduction, Hofmann', sectionId: '20.2' },
    { term: 'Benzenediazonium Chloride', subterm: 'NaNO2 + HCl below 10°C thermal stability', sectionId: '20.2' },
    { term: 'Phenylazo Dyes (Coupling Reaction)', subterm: 'orange-red 4-hydroxyazobenzene with alkaline phenol', sectionId: '20.2' },
  ],
};
