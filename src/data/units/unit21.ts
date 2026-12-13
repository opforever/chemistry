import { BookUnit } from '../../types/book';

export const unit21: BookUnit = {
  unitNumber: 21,
  domain: 'Domain E · Organic Chemistry',
  title: 'Organic Synthesis',
  subtitle: 'Functional-Group Progression Web, Multi-Functional Reactivity Prediction, Chain Extensions (+1 C) & Route Analysis',
  overview:
    'In the **official FBISE Assessment Framework**, **five of the six SLOs in Unit 21 (`C-11-E-58` through `C-11-E-62`) are Summative Theory**, whereas **SLO `C-11-E-63` (Retrosynthesis, Textbook Section 21.3) is designated Formative ONLY** and is cleanly excluded here. Organic Synthesis is the capstone of Units 15–20—directly examined on the Model Paper in **MCQs 22 & 46** and woven throughout Section B conversions. Instead of memorizing isolated reactions, you will master the **Organic Functional-Group Progression Grid** (`C-11-E-58`), use the **8-reagent diagnostic suite** (`Br₂`, `AgNO₃`, `I₂/NaOH`, `2,4-DNPH`, `Tollens’`, `Fehling’s`, `K₂Cr₂O₇`, `Na₂CO₃`) to identify functional groups (`C-11-E-59`), predict reactions of unfamiliar polyfunctional molecules like burnt-sugar oxo-aldehydes and selective herbicides (`C-11-E-60`), devise clean 2–4 step carbon-extending routes (`C-11-E-61`), and audit reaction types, solvents, and real byproducts (`C-11-E-62`, catching textbook typos like `RBr + KCN -> RCN + HBr` and unbalanced carbonate equations!).',
  slos: [
    {
      code: 'C-11-E-58',
      statement: 'Explain the concept of organic synthesis and functional group interconversions.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-59',
      statement: 'Identify organic functional groups using the reactions in this progression grid.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-60',
      statement: 'Predict the properties and the reactions of organic molecules based on functional group presence.',
      cognitive: 'A',
    },
    {
      code: 'C-11-E-61',
      statement: 'Devise a multi-step synthetic route for preparing organic molecules.',
      cognitive: 'A',
    },
    {
      code: 'C-11-E-62',
      statement: 'Analyze a given synthetic route in terms of type of reaction and reagents used for each step of it, and possible by-products.',
      cognitive: 'A',
    },
  ],
  excludedFormativeOrPba: [
    'C-11-E-63 (Formative Only): Explain the concept of retro-synthesis and its applications in organic synthesis (Textbook Sec 21.3, Concept Assessment 21.4 & Ex Q11 excluded from Summative Theory).',
  ],
  sections: [
    {
      id: '21.1',
      sectionCode: 'Section 21.1',
      title: 'The Organic Interconversion Progression Web & Functional-Group Diagnostic Grid',
      sloRefs: ['C-11-E-58', 'C-11-E-59'],
      blocks: [
        {
          type: 'lecture',
          title: 'Connecting All Ten Functional Groups Through One Logic Map—Why Halogenoalkanes Sit at the Center',
          paragraphs: [
            '**Organic synthesis** (`C-11-E-58`) is the systematic construction of a target molecule from cheap, abundant raw materials (such as crude-oil alkanes/alkenes or plant esters) via controlled **functional-group interconversions (FGIs)**. Look at **Figure 21.1** below: rather than memorizing forty disconnected equations, notice that **halogenoalkanes ($\\text{R–X}$)** and **alcohols ($\\text{R–OH}$)** sit right at the crossroads connecting every other class:\n• **Entering the Hub from Inert Alkanes:** Free-radical substitution ($\\text{Cl}_2/\\text{Br}_2 + h\\nu$) activates an alkane into $\\text{R–X}$; cracking alkanes gives nucleophilic $\\text{C=C}$ alkenes.\n• **Leaving the Hub into Nitrogen, Oxygen & Carbonyl Families:**\n  - $\\text{R–X} + \\text{NaOH}_{(aq)} \\xrightarrow{\\Delta} \\text{R–OH}$ (substitution to alcohol) vs. $\\text{R–X} + \\text{NaOH}_{(alc)} \\xrightarrow{\\Delta} \\text{alkene}$ (elimination!).\n  - $\\text{R–X} + \\text{NH}_{3\\text{ (excess, alc)}} \\xrightarrow{\\Delta,\\;P} 1^\\circ\\text{ amine}$.\n  - $\\text{R–X} + \\text{KCN}_{(alc)} \\xrightarrow{\\Delta} \\text{R–CN}$ ($+1\\text{ C}$ chain extension!) $\\longrightarrow \\text{RCOOH}$ (acid hydrolysis) OR $\\text{RCH}_2\\text{NH}_2$ ($\\text{LiAlH}_4$ reduction!).\n• **Redox Ladder:** $1^\\circ\\text{ Alcohol} \\underset{\\text{NaBH}_4}{\\overset{\\text{K}_2\\text{Cr}_2\\text{O}_7\\text{ (distill)}}{\\rightleftharpoons}} \\text{Aldehyde} \\underset{\\text{LiAlH}_4\\text{ ONLY}}{\\overset{\\text{K}_2\\text{Cr}_2\\text{O}_7\\text{ (reflux)}}{\\rightleftharpoons}} \\text{Carboxylic Acid} \\xrightleftharpoons[\\text{H}^+/\\text{OH}^-]{\\text{R}^\\prime\\text{OH, conc. H}_2\\text{SO}_4} \\text{Ester}$.',
            'Equally vital (`C-11-E-59`) is identifying *which* functional group(s) are present in an unknown compound using our **eight rapid diagnostic reagents** (`Sec 21.1.3`):\n1. **Aqueous $\\text{Br}_2(aq)$ (or $\\text{Br}_2/\\text{CCl}_4$):** Reddish-brown decolorizes rapidly without HBr fumes $\\rightarrow$ **$\\text{C=C}$ or $\\text{C}\\equiv\\text{C}$ unsaturation**.\n2. **Aqueous $\\text{AgNO}_3$ in Ethanol:** White $\\text{AgCl}$ (sol. dil. $\\text{NH}_3$), cream $\\text{AgBr}$ (sol. conc. $\\text{NH}_3$), yellow $\\text{AgI}$ (insoluble) $\\rightarrow$ **$–\\text{Cl}, –\\text{Br}, –\\text{I}$ halogenoalkane** (inert aryl halides stay clear).\n3. **2,4-DNPH (Brady’s reagent):** Bright yellow/orange precipitate $\\rightarrow$ **$\\text{C=O}$ carbonyl** (aldehyde or ketone).\n4. **Fehling’s / Tollens’ Reagents (warm):** Brick-red $\\text{Cu}_2\\text{O}$ ppt / gleaming silver mirror $\\rightarrow$ **aldehyde ($–\\text{CHO}$)** (ketones fail).\n5. **Alkaline Iodine ($\\text{I}_2 + \\text{NaOH}_{(aq)}$, warm):** Pale yellow $\\text{CHI}_3$ ppt $\\rightarrow$ **$\\text{CH}_3\\text{CO–R}$** or **$\\text{CH}_3\\text{CH(OH)–R}$**.\n6. **Warm Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$:** Orange $\\to$ green $\\rightarrow$ **$1^\\circ/2^\\circ$ alcohol or aldehyde** ($3^\\circ$ alcohol and ketone stay orange!).\n7. **Aqueous $\\text{Na}_2\\text{CO}_3$ or $\\text{NaHCO}_3$:** Immediate $\\text{CO}_2(g)$ effervescence (turns limewater milky) $\\rightarrow$ **carboxylic acid ($–\\text{COOH}$)**!\n8. **Sodium Metal ($\\text{Na}_{(s)}$):** $\\text{H}_{2(g)}$ bubbles from BOTH alcohols ($–\\text{OH}$) and carboxylic acids ($–\\text{COOH}$), so always use carbonate—NOT sodium—to tell $-\\text{COOH}$ apart from $-\\text{OH}$!',
          ],
          analogyTitle: 'Railway Interchange vs. Customs Checkpoint',
          analogyPoints: [
            '**Halogenoalkane ($\\text{R–X}$) = Grand Central Terminal:** Nearly every synthetic pathway routes through $\\text{R–X}$ before branching into alcohols, amines, nitriles, alkenes, or acids.',
            '**Eight Diagnostic Reagents = Passport Scanners:** Each scanner responds strictly to one local motif—even inside a huge unfamiliar biomolecule!',
          ],
          keyTakeaways: [
            '**Tell $-\\text{COOH}$ from $-\\text{OH}$:** Use **$\\text{Na}_2\\text{CO}_3 / \\text{NaHCO}_3$** (only $-\\text{COOH}$ fizzes $\\text{CO}_2$); sodium metal fizzes with *both*!',
            '**Chain-Lengthening Gateways:** Only **$S_N$ with ethanolic $\\text{KCN}$** (on $\\text{R–X}$) and **cyanohydrin $\\text{HCN}$ addition** (on $\\text{C=O}$) add $+1$ carbon atom smoothly.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 21.1',
          diagramId: 'u21-functional-group-web',
          title: 'Master Organic Functional-Group Interconversion Web (Summative Progression Grid)',
          caption: 'A crystal-clear replacement for the blurry textbook flowchart: trace every FGI between alkanes, alkenes, RX, alcohols, carbonyls, nitriles, amines, acids, and esters.',
        },
        {
          type: 'table',
          tableNo: 'Table 21.1',
          title: 'Exercise Q3 Worked Matrix · Matching Compounds A–E Against Six Reagents',
          headers: ['Reagent & Condition', 'Positive Observation', 'Positive Compounds from A ($\\text{PrOH}$), B ($2\\text{-BuOH}$), C ($\\text{MeCHO}$), D ($\\text{Me}_2\\text{CO}$), E ($\\text{But-2-ene}$)', 'Why'],
          rows: [
            ['Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$, boil', 'Green $\\text{Cr}^{3+}$ solution', '**A, B, C**', '$1^\\circ$ alc (A), $2^\\circ$ alc (B), aldehyde (C) oxidize; ketone (D) & alkene (E) do not.'],
            ['Acidified $\\text{KMnO}_4$, boil', 'Ethanoic acid formed', '**C, E**', 'Ethanal (C) oxidizes to $\\text{CH}_3\\text{COOH}$; symmetrical but-2-ene (E) cleaves across $\\text{C=C}$ into $2\\,\\text{CH}_3\\text{COOH}$!'],
            ['$\\text{H}_2(g) + \\text{Pt}$ catalyst', 'Hydrogen absorbed', '**C, D, E**', 'Carbonyl $\\text{C=O}$ (C, D $\\to$ alcohols) and alkene $\\text{C=C}$ (E $\\to$ butane) undergo catalytic hydrogenation.'],
            ['Fehling’s reagent, warm', 'Brick-red $\\text{Cu}_2\\text{O}$ ppt', '**C** only', 'Only aldehyde $\\text{CH}_3\\text{CHO}$ reduces alkaline $\\text{Cu}^{2+}$.'],
            ['2,4-DNPH', 'Orange/yellow ppt', '**C, D**', 'Aldehyde (C) and ketone (D) both contain $\\text{C=O}$.'],
            ['$\\text{Br}_2$ in inert solvent', 'Solution decolorized', '**E** only', 'Electrophilic addition occurs rapidly across $\\text{C=C}$ double bond.'],
          ],
          caption: 'Textbook Section 21.1.3 & Exercise Q3 synthesis test—notice how even symmetrical alkene cleavage gives ethanoic acid!',
        },
      ],
    },
    {
      id: '21.2',
      sectionCode: 'Section 21.2',
      title: 'Predicting Polyfunctional Reactivity, Devising Multi-Step Routes & Auditing Byproducts',
      sloRefs: ['C-11-E-60', 'C-11-E-61', 'C-11-E-62'],
      blocks: [
        {
          type: 'lecture',
          title: 'Local-Site Independence in Unfamiliar Molecules & Carbon-Counting Synthesis Strategy',
          paragraphs: [
            '**Principle 1 · Local-Site Reactivity in Unfamiliar Polyfunctional Molecules (`C-11-E-60`, Textbook Ex Q1-iv & Q1-ix):**\nSuppose an exam gives you an unfamiliar molecule you have *never seen before*, such as **burnt sugar pyruvaldehyde** ($\\text{CH}_3\\text{–C(=O)–CHO}$) or selective herbicides **Y** ($\\text{Cl–C}_6\\text{H}_3(\\text{CH}_3)\\text{–OCH}_2\\text{CO}_2\\text{H}$) and **Z** ($\\text{Cl}_2\\text{C}_6\\text{H}_3\\text{–OCH}_2\\text{CH}_2\\text{OH}$). Never panic at the big skeleton—simply **diagnose each functional group independently**!\n• In **$\\text{CH}_3\\text{–CO–CHO}$**, group $Q$ ($\\text{CH}_3\\text{CO–}$) is a **methyl ketone** and group $R$ ($–\\text{CHO}$) is an **aldehyde**. Both contain $\\text{C=O}$, so **both $Q$ and $R$ react with 2,4-DNPH**; however, **only $R$ ($–\\text{CHO}$) reduces Fehling’s/Tollens’** (while $Q$ passes alkaline iodoform!).\n• Comparing **herbicides Y ($–\\text{COOH}$) and Z ($–\\text{CH}_2\\text{OH}$)**: aryl chlorine ($\\text{Ar–Cl}$) is inert to $\\text{AgNO}_3$, and **$\\text{Na}(s)$ fizzes with BOTH** carboxylic acid Y and alcohol Z! Only **$\\text{Na}_2\\text{CO}_3(aq)$** distinguishes Y (brisk $\\text{CO}_2$ effervescence!) from Z (no reaction!). And watch out for **cross-group reactivity**: a $\\text{C=C}$ double bond decolorizes $\\text{Br}_2(aq)$, while a benzene $-\\text{OH}$ phenol couples with diazonium salts or decolorizes $\\text{Br}_2(aq)$ giving white precipitate!',
            '**Principle 2 · Carbon-Counting Multi-Step Design (`C-11-E-61`, `C-11-E-62`):**\nWhenever devising a synthesis route, **count carbons in the starting material vs. the product first**:\n1. **Same Carbon Count ($\\Delta\\text{C}=0$):** Route directly through FGIs (`alkane -> RX -> alcohol -> aldehyde/ketone/acid`, or `ester`). For instance, **but-1-ene $\\rightarrow$ 2-oxobutanoic acid** (`Ex Q10`) or **1-bromobutane $\\rightarrow$ butanoic acid** (`Ex Q8`: `NaOH(aq)` $\\to$ butan-1-ol $\\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+,\\text{ reflux}}$ butanoic acid) vs. `NaOH(ethanol)` $\\to$ **but-1-ene** (monomer!).\n2. **Plus One Carbon ($\\Delta\\text{C}=+1$ via Nitrile or Cyanohydrin!):**\n   - *Case A (Alkyl route):* Convert alcohol/alkane to $\\text{R–Br/R–Cl}$, displace halide with **ethanolic $\\text{KCN}$ (heat)** $\\rightarrow \\text{R–CN}$, then **dilute acid reflux** $\\rightarrow \\text{RCOOH}$ (e.g., **Methane $\\to$ Ethanoic acid**; **Ethanol $\\to$ Propanoic acid**, Ex Q5!) OR **$\\text{LiAlH}_4$/dry ether** $\\rightarrow \\text{RCH}_2\\text{NH}_2$ (e.g., $1,4$-dibromobutane $+\\;2\\,\\text{KCN} \\rightarrow \\text{NC(CH}_2)_4\\text{CN} \\xrightarrow{\\text{H}_2/\\text{Ni}} \\text{H}_2\\text{N(CH}_2)_6\\text{NH}_2$ **nylon-6,6 diamine monomer**, Ex Q1-iii!).\n   - *Case B ($\\alpha$-Hydroxy acid route, **Model Paper MCQs 22 & 46!**):* React an aldehyde or ketone with **$\\text{HCN}$ ($\\text{KCN/NaCN}$ catalyst)** $\\rightarrow$ **cyanohydrin**, then reflux with **dilute $\\text{H}_2\\text{SO}_4/\\text{HCl}$** to hydrolyze $-\\text{CN} \\to -\\text{COOH}$: e.g., **ethanal $\\to$ 2-hydroxypropanoic acid (lactic acid)** or **propanone $\\to$ 2-hydroxy-2-methylpropanoic acid ($(\\text{CH}_3)_2\\text{C(OH)COOH}$)**!\n3. **Analyzing Reaction Types & True Byproducts (`C-11-E-62`):** Always check **solvent** ($\\text{aq. NaOH}$ substitution vs. $\\text{alc. NaOH}$ elimination), **work-up acid/base**, and **stoichiometric inorganic salts** ($\\text{KBr}$ from $\\text{KCN}$, **$\\text{NH}_4\\text{Cl}$** from $\\text{RCN} + \\text{H}_2\\text{O} + \\text{HCl}$, $\\text{SO}_2 + \\text{HCl}$ from $\\text{SOCl}_2$).',
          ],
          keyTakeaways: [
            '**Rule 1 (Multi-Functional Prediction):** Predict behavior at **each functional group independently** (checking whether acid/alkali/reductant hits multiple sites simultaneously!).',
            '**Rule 2 (Carbon Arithmetic):** Compare carbon count **before** choosing reagents—**$+1\\text{ C}$** demands $\\text{KCN}/\\text{RX}$ or $\\text{HCN}/\\text{C=O}$!',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 21.2',
          diagramId: 'u21-multistep-analysis',
          title: 'Multi-Step Chain Extensions (+1 C) & Polyfunctional Molecule Prediction Toolkit',
          caption: 'Master the nylon-6,6 nitrile extension, ethanol → propanoic acid, ethanal → lactic acid, and polyfunctional spot-tests.',
        },
        {
          type: 'notebook',
          title: 'Organic Synthesis & Route Analysis — Exam Notebook',
          items: [
            {
              kind: 'definition',
              term: 'Chain Extension Strategies (+1 Carbon)',
              text: '**1.** $\\text{R–Br} \\xrightarrow{\\text{KCN(alc), }\\Delta} \\text{R–CN} \\xrightarrow{\\text{H}_3\\text{O}^+,\\,\\Delta} \\text{R–COOH}$ (or $\\xrightarrow{\\text{LiAlH}_4} \\text{RCH}_2\\text{NH}_2$). **2.** $\\text{R}_1\\text{R}_2\\text{C=O} \\xrightarrow{\\text{HCN/KCN}} \\text{R}_1\\text{R}_2\\text{C(OH)CN} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R}_1\\text{R}_2\\text{C(OH)COOH}$.',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_4 \\xrightarrow{\\text{Cl}_2,\\;h\\nu} \\text{CH}_3\\text{Cl}',
              condition: '\\text{KCN(alc), }\\Delta',
              right: '\\text{CH}_3\\text{CN} \\xrightarrow{2\\text{H}_2\\text{O}+\\text{HCl},\\,\\Delta} \\text{CH}_3\\text{COOH} + \\text{NH}_4\\text{Cl}',
              highlight: '1 C (methane) → 2 C (ethanoic acid)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{PBr}_3\\text{ / KBr+H}_2\\text{SO}_4} \\text{C}_2\\text{H}_5\\text{Br}',
              condition: '\\text{KCN(alc), }\\Delta',
              right: '\\text{C}_2\\text{H}_5\\text{CN} \\xrightarrow{\\text{dil. H}_2\\text{SO}_4,\\,\\Delta} \\text{C}_2\\text{H}_5\\text{COOH}',
              highlight: '2 C (ethanol) → 3 C (propanoic acid)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{Br(CH}_2)_4\\text{Br} + 2\\,\\text{KCN}',
              condition: '\\text{EtOH},\\;\\Delta\\text{; then }4\\,\\text{H}_2/\\text{Ni}',
              right: '\\text{H}_2\\text{N(CH}_2)_6\\text{NH}_2\\text{ (hexane-1,6-diamine)}',
              highlight: '4 C → 6 C (+2 C nylon-6,6 monomer!)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CHO} + \\text{HCN}',
              condition: '\\text{KCN cat.; then dil. H}_2\\text{SO}_4',
              right: '\\text{CH}_3\\text{CH(OH)COOH}\\text{ (lactic acid)}',
              highlight: '2 C aldehyde → 3 C α-hydroxy acid',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert — Four Balancing & Reaction Bugs in Chapter 21!',
          alerts: [
            {
              label: '1. Textbook Page 2 Impossible Byproduct ("RBr + KCN -> RCN + HBr")',
              issue: 'Page 2 section 21.1.1 prints `RBr + KCN -> RCN + HBr`!',
              correction: 'Potassium cyanide supplies $\\text{K}^+$, so the inorganic salt byproduct is **$\\text{KBr}$** (`RBr + KCN -> RCN + KBr`), NOT $\\text{HBr}$!',
            },
            {
              label: '2. Textbook Page 3 & 6 Salt/Stoichiometry Errors ("+ NH3" in HCl & "CH3COOH + Na2CO3")',
              issue: 'Page 3 Step 3 writes `CH3CN + 2 H2O --(HCl)--> CH3COOH + NH3` (ignoring that $\\text{HCl}$ neutralizes basic $\\text{NH}_3$!), and Page 6 writes `CH3COOH + Na2CO3 -> CH3COONa + H2O + CO2` with unbalanced Na atoms!',
              correction: 'Under acidic hydrolysis, ammonium ion is trapped as **$\\text{NH}_4\\text{Cl}$** ($\\text{CH}_3\\text{CN} + 2\\,\\text{H}_2\\text{O} + \\text{HCl} \\rightarrow \\text{CH}_3\\text{COOH} + \\text{NH}_4\\text{Cl}$; free $\\text{NH}_3$ evolves only in *alkaline* hydrolysis!). And sodium carbonate takes **2 mol acid**: **$2\\,\\text{CH}_3\\text{COOH} + \\text{Na}_2\\text{CO}_3 \\rightarrow 2\\,\\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2$**.',
            },
            {
              label: '3. Textbook Section 21.3 (Retrosynthesis) — Formative Scope Exclusion!',
              issue: 'Section 21.3, Concept Assessment 21.4, and Exercise Q11 teach **Retrosynthetic Analysis** (`C-11-E-63`).',
              correction: 'Per the official FBISE Assessment Framework, **SLO `C-11-E-63` is Formative ONLY** and is NOT tested in Summative HSSC-I board exams.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 21.1 · Concept Assessment 21.1(a–b) & Propene → Lactic Acid Route',
          problem:
            '**(a)** *(Concept Assessment 21.1a)* Identify organic products **A, B, C, D** in:\n$$\\text{C}_2\\text{H}_5\\text{COOC}_3\\text{H}_7 \\xrightarrow{\\text{boil with NaOH}_{(aq)}} \\mathbf{A}\\text{ (salt)} \\xrightarrow{\\text{excess HCl}} \\mathbf{B} \\xrightarrow{\\text{PCl}_5} \\mathbf{C} \\xrightarrow{\\text{conc. NH}_3} \\mathbf{D}$$\n**(b)** *(Concept Assessment 21.1b)* Outline a 3-step conversion of **benzene** into **benzenediazonium chloride** and then an **orange azo dye**.\n**(c)** *(Exercise Q6a)* Synthesize **lactic acid** ($\\text{CH}_3\\text{CH(OH)COOH}$) from **propene** ($\\text{CH}_3\\text{CH=CH}_2$).',
          steps: [
            '**(a) Stepwise Sequence Analysis:**\n• Boiling propyl propanoate ($\\text{C}_2\\text{H}_5\\text{COOC}_3\\text{H}_7$) with $\\text{NaOH}_{(aq)}$ gives propan-1-ol + **A = sodium propanoate ($\\text{C}_2\\text{H}_5\\text{COONa}$)**.\n• Acidifying A with excess $\\text{HCl}$ frees **B = propanoic acid ($\\text{C}_2\\text{H}_5\\text{COOH}$)**.\n• Treating B with $\\text{PCl}_5$ replaces $-\\text{OH}$ with $-\\text{Cl}$ giving **C = propanoyl chloride ($\\text{C}_2\\text{H}_5\\text{COCl}$)** (+ $\\text{POCl}_3 + \\text{HCl}$).\n• Reacting C with conc. $\\text{NH}_3$ yields **D = propanamide ($\\text{C}_2\\text{H}_5\\text{CONH}_2$)** (+ $\\text{NH}_4\\text{Cl}$).',
            '**(b) Benzene $\\rightarrow$ Benzenediazonium Chloride $\\rightarrow$ Orange Dye:**\n1. *Nitration:* $\\text{C}_6\\text{H}_6 + \\text{conc. HNO}_3 \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\;55^\\circ\\text{C}} \\text{C}_6\\text{H}_5\\text{NO}_2 + \\text{H}_2\\text{O}$.\n2. *Reduction:* $\\text{C}_6\\text{H}_5\\text{NO}_2 + 6[\\text{H}] \\xrightarrow{\\text{Sn/conc. HCl, heat; then NaOH}} \\text{C}_6\\text{H}_5\\text{NH}_2 + 2\\,\\text{H}_2\\text{O}$.\n3. *Diazotization ($0\\text{–}5^\\circ\\text{C}$):* $\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\,\\text{HCl} \\xrightarrow{<10^\\circ\\text{C}} [\\text{C}_6\\text{H}_5\\text{N}_2]^+\\text{Cl}^- + \\text{NaCl} + 2\\,\\text{H}_2\\text{O}$.\n4. *Coupling:* Add to **phenol in $\\text{NaOH}_{(aq)}$** ($<10^\\circ\\text{C}$) $\\rightarrow$ orange-red 4-hydroxyazobenzene dye.',
            '**(c) Propene $\\rightarrow$ Lactic Acid (Markovnikov + Oxidation + Substitution/Hydrolysis, 3 C $\\to$ 3 C):**\n1. *Acid-catalyzed hydration (Markovnikov):* $\\text{CH}_3\\text{CH=CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}_3\\text{PO}_4,\\;\\Delta} \\text{CH}_3\\text{CH(OH)CH}_3$ (propan-2-ol).\n2. *Alternative cleaner oxidation path from propene via propan-1,2-diol OR via propene $\\to$ 2-bromopropanoic acid:* Even simpler from **propan-2-ol**: actually from **propene** $\\xrightarrow{\\text{cold dil. KMnO}_4}$ **propane-1,2-diol** ($\\text{CH}_3\\text{CH(OH)CH}_2\\text{OH}$), or start with **propene $\\xrightarrow{\\text{Br}_2}$ 1,2-dibromopropane $\\xrightarrow{\\text{H}_2\\text{O/Ag}_2\\text{O}}$** or from **ethanol** ($2\\text{ C}$) $\\to$ ethanal $\\xrightarrow{\\text{HCN/KCN}}$ cyanohydrin $\\xrightarrow{\\text{H}_3\\text{O}^+}$ lactic acid! Wait—using propene ($3\\text{ C}$): convert propene $\\xrightarrow{\\text{cold dil. KMnO}_4}$ **propane-1,2-diol**? Careful: dichromate oxidizes *both* $-\\text{CH(OH)}-$ and $-\\text{CH}_2\\text{OH}$! Instead, use **1-bromopropane** or **ozonolysis** of propene ($\\text{O}_3$, $\\text{Zn}/\\text{H}_2\\text{O}$) $\\longrightarrow \\mathbf{\\text{CH}_3\\text{CHO}}$ ($+\\;\\text{HCHO}$) $\\xrightarrow{\\text{HCN, KCN}}$ $\\text{CH}_3\\text{CH(OH)CN} \\xrightarrow{\\text{H}_3\\text{O}^+,\\;\\Delta} \\mathbf{\\text{CH}_3\\text{CH(OH)COOH}}$! That avoids unwanted $2^\\circ$ oxidation cleanly!',
          ],
          answer: 'A = sodium propanoate, B = propanoic acid, C = propanoyl chloride, D = propanamide; Propene → Ethanal (ozonolysis) → Cyanohydrin → Lactic acid.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 21 Master Summary — Organic Synthesis (SLOs C-11-E-58 to E-62)',
    headers: ['Synthesis Goal', 'Key Reagent & Conditions', 'Product, Reaction Type & Trap Check'],
    rows: [
      [
        '$+1$ Carbon Chain Extension',
        '$\\text{R–Br} + \\text{KCN}_{(alc)}$ ($\\Delta$) OR $\\text{RCHO} + \\text{HCN}/\\text{KCN}$',
        'Yields nitrile ($+\\text{KBr}$, NOT $\\text{HBr}$) or cyanohydrin $\\to$ $\\text{RCOOH}$ / $\\alpha$-OH acid.',
      ],
      [
        'Halogenoalkane Solvent Switch',
        '$\\text{NaOH}_{(aq)}$ vs. $\\text{NaOH}_{(alc)}$ (heat under reflux)',
        'Aqueous = $S_N$ (**alcohol**); Ethanolic = $\\beta$-elimination (**alkene**).',
      ],
      [
        'Polyfunctional Diagnostics',
        '2,4-DNPH, Fehling’s, $\\text{I}_2/\\text{NaOH}$, $\\text{Br}_2(aq)$, $\\text{Na}_2\\text{CO}_3(aq)$',
        'Analyze every functional group locally; use **$\\text{Na}_2\\text{CO}_3$** (not $\\text{Na}$) to tell $-\\text{COOH}$ from $-\\text{OH}$.',
      ],
      [
        'Acid vs. Base Hydrolysis',
        '$\\text{RCN}$ or $\\text{RCOOR}^\\prime$ + dil. $\\text{HCl}$ vs. dil. $\\text{NaOH}$',
        'Acid nitrile gives $\\text{NH}_4\\text{Cl}$ salt; alkali gives $\\text{RCOO}^-\\text{Na}^+$ requiring acidification!',
      ],
    ],
  },
  quiz: [
    {
      id: 'u21-q1',
      question: '*(FBISE Model Paper MCQ 22 & Textbook Ex Q1-i)* **Propanone** reacts with **$\\text{HCN}$ ($\\text{KCN}$ catalyst)**, and the resulting cyanohydrin is heated under reflux with **dilute hydrochloric acid**. What is the final organic product?',
      options: [
        '$\\text{CH}_3\\text{CH(OH)CO}_2\\text{H}$',
        '$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CO}_2\\text{H}$',
        '$(\\text{CH}_3)_2\\text{CHCONH}_2$',
        '$(\\text{CH}_3)_2\\text{C(OH)CO}_2\\text{H}$',
      ],
      correctIndex: 3,
      explanation: 'Propanone + HCN forms $(\\text{CH}_3)_2\\text{C(OH)CN}$; dilute acid hydrolysis converts $-\\text{CN}$ into $-\\text{CO}_2\\text{H}$, giving 2-hydroxy-2-methylpropanoic acid, $(\\text{CH}_3)_2\\text{C(OH)CO}_2\\text{H}$.',
    },
    {
      id: 'u21-q2',
      question: '*(Textbook Ex Q1-iii)* **Hexane-1,6-diamine** ($\\text{H}_2\\text{N(CH}_2)_6\\text{NH}_2$, monomer of nylon-6,6) is synthesized in two steps: `Compound X --(ethanolic KCN, heat)--> NC(CH2)4CN --(reduction)--> H2N(CH2)6NH2`. What is **Compound X**?',
      options: [
        '$\\text{BrCH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Br}$ ($1,4$-dibromobutane)',
        '$\\text{CH}_2=\\text{CH–CH=CH}_2$',
        '$\\text{HOCH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH}$',
        '$\\text{HO}_2\\text{CCH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{CO}_2\\text{H}$',
      ],
      correctIndex: 0,
      explanation: 'Two nucleophilic displacements of $-\\text{Br}$ by $: \\text{CN}^-$ on 1,4-dibromobutane replace both bromines with nitrile groups ($+2\\text{ C}$), forming $\\text{NC(CH}_2)_4\\text{CN}$, which reduces to the $6$-carbon diamine.',
    },
    {
      id: 'u21-q3',
      question: '*(Textbook Ex Q1-iv)* Burnt sugar contains **pyruvaldehyde** ($\\text{CH}_3\\text{–C(=O)–CHO}$), possessing ketone group **$Q$** ($\\text{CH}_3\\text{CO–}$) and aldehyde group **$R$** ($\\text{–CHO}$). Which groups react positively with **(i) 2,4-DNPH** and **(ii) Fehling’s reagent**?',
      options: [
        '2,4-DNPH: $Q$ and $R$; Fehling’s: $Q$ and $R$',
        '2,4-DNPH: $R$ only; Fehling’s: $Q$ and $R$',
        '2,4-DNPH: **$Q$ and $R$**; Fehling’s: **$R$ only**',
        '2,4-DNPH: $Q$ only; Fehling’s: $R$ only',
      ],
      correctIndex: 2,
      explanation: 'Both ketone ($Q$) and aldehyde ($R$) contain $\\text{C=O}$ carbonyl groups and react with 2,4-DNPH, whereas only the aldehyde ($R$) reduces mild Fehling’s $\\text{Cu}^{2+}$ to brick-red $\\text{Cu}_2\\text{O}$.',
    },
    {
      id: 'u21-q4',
      question: '*(Textbook Ex Q1-ix)* Herbicide **Y** has a carboxylic acid side chain ($–\\text{OCH}_2\\text{CO}_2\\text{H}$) attached to an aryl chloride ring, while herbicide **Z** has a primary alcohol side chain ($–\\text{OCH}_2\\text{CH}_2\\text{OH}$) attached to a dichloroaryl ring. Which single reagent cleanly distinguishes **Y** from **Z**?',
      options: [
        'Acidified $\\text{AgNO}_3(aq)$',
        'Fehling’s solution',
        'Sodium metal ($\\text{Na}$)',
        'Aqueous sodium carbonate ($\\text{Na}_2\\text{CO}_3(aq)$)',
      ],
      correctIndex: 3,
      explanation: 'Both Y and Z evolve $\\text{H}_2$ with sodium metal, and neither aryl chloride reacts quickly with $\\text{AgNO}_3$. Only carboxylic acid Y reacts with $\\text{Na}_2\\text{CO}_3(aq)$ to evolve effervescent $\\text{CO}_2$ gas.',
    },
    {
      id: 'u21-q5',
      question: '*(Textbook Ex Q1-viii)* **1,2-Dibromoethane ($\\text{BrCH}_2\\text{CH}_2\\text{Br}$)** is converted into **butanedioic acid ($\\text{HO}_2\\text{CCH}_2\\text{CH}_2\\text{CO}_2\\text{H}$)** in two steps via intermediate **X**. Which reagent pair accomplishes Step 1 and Step 2?',
      options: [
        'Step 1: $\\text{HCN}(g)$; Step 2: $\\text{HCl}_{(aq)}$',
        'Step 1: $\\text{HCO}_2\\text{Na}_{(aq)}$; Step 2: $\\text{HCl}_{(aq)}$',
        'Step 1: **$\\text{KCN}$ (aq/alcoholic, heat)**; Step 2: **dilute $\\text{H}_2\\text{SO}_4(aq)$ (heat)**',
        'Step 1: $\\text{NaOH}_{(aq)}$; Step 2: $\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}_2\\text{SO}_4(aq)$',
      ],
      correctIndex: 2,
      explanation: 'Ethanolic $\\text{KCN}$ substitutes both $-\\text{Br}$ atoms to extend the 2-carbon chain to the 4-carbon dinitrile $\\text{NCCH}_2\\text{CH}_2\\text{CN}$; hot dilute acid then hydrolyzes both $-\\text{CN}$ groups to butanedioic acid. (Option D only gives 2-carbon ethanedioic acid!)',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 4,
      question: '*(Textbook Ex Q5 & SLOs C-11-E-61, E-62)* Outline a clean three-stage synthesis converting **ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)** into **propanoic acid ($\\text{C}_2\\text{H}_5\\text{COOH}$)** ($\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Step I}} \\mathbf{K} \\xrightarrow{\\text{Step II}} \\mathbf{L} \\xrightarrow{\\text{Step III}} \\text{C}_2\\text{H}_5\\text{COOH}$), stating the structures of **K** and **L**, reagents/conditions, reaction types, and inorganic byproducts.',
      modelAnswer: [
        '**(i) Intermediates K and L (1 mark):** **K = bromoethane ($\\text{CH}_3\\text{CH}_2\\text{Br}$)** (or chloroethane); **L = propanenitrile ($\\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{N}$)**.',
        '**(ii) Steps, Reagents, Reaction Types & Byproducts (3 marks):**\n• *Step I (Nucleophilic substitution):* $\\text{C}_2\\text{H}_5\\text{OH} + \\text{KBr} + \\text{conc. H}_2\\text{SO}_4$ (or $\\text{PBr}_3$, heat) $\\rightarrow \\text{C}_2\\text{H}_5\\text{Br} + \\text{KHSO}_4 + \\text{H}_2\\text{O}$ (turns poor $-\\text{OH}$ leaving group into good $-\\text{Br}$ leaving group).\n• *Step II (Nucleophilic substitution, $+1\\text{ C}$ chain extension):* $\\text{C}_2\\text{H}_5\\text{Br} + \\text{KCN}_{\\text{(in ethanol)}} \\xrightarrow{\\text{reflux}} \\text{C}_2\\text{H}_5\\text{CN} + \\mathbf{\\text{KBr}}$ (byproduct).\n• *Step III (Acid hydrolysis):* $\\text{C}_2\\text{H}_5\\text{CN} + 2\\,\\text{H}_2\\text{O} + \\text{HCl} \\xrightarrow{\\text{reflux}} \\text{C}_2\\text{H}_5\\text{COOH} + \\mathbf{\\text{NH}_4\\text{Cl}}$ (byproduct).',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '*(Textbook Ex Q8 & SLOs C-11-E-59, E-60, E-61, E-62)* Starting from **1-bromobutane ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Br}$)**: **(a)** Route 1 heats it under reflux with **$\\text{NaOH}_{(aq)}$** to form **W**, which is then refluxed with acidified **$\\text{K}_2\\text{Cr}_2\\text{O}_7$** to yield **Y**. **(b)** Route 2 heats 1-bromobutane under reflux with **ethanolic $\\text{NaOH}$** to form **X**, which undergoes vigorous oxidation with hot concentrated **acidified $\\text{KMnO}_4$** to yield organic acid **Z** (+ a gas). Identify **W, X, Y, Z**, name the reaction types, state which compound polymerizes, and give one chemical test to distinguish **W** from **Y**.',
      modelAnswer: [
        '**(a) Route 1 — W & Y (2 marks):** Aqueous $\\text{NaOH}$ performs **nucleophilic substitution** giving **W = `butan-1-ol`** ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH}$). Refluxing this $1^\\circ$ alcohol with $\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+$ gives complete **oxidation** to **Y = `butanoic acid`** ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$).',
        '**(b) Route 2 — X, Z & Polymer (2 marks):** Ethanolic $\\text{NaOH}$ performs **$\\beta$-elimination** giving **X = `but-1-ene`** ($\\text{CH}_3\\text{CH}_2\\text{CH=CH}_2$)—and **X (but-1-ene)** is the unsaturated monomer that undergoes **addition polymerization**! Vigorous oxidative cleavage of the terminal $=\\text{CH}_2$ with hot conc. $\\text{KMnO}_4/\\text{H}^+$ oxidizes $=\\text{CH}_2 \\rightarrow \\text{CO}_{2(g)} + \\text{H}_2\\text{O}$ and cleaves the 3-carbon fragment to **Z = `propanoic acid`** ($\\text{CH}_3\\text{CH}_2\\text{COOH}$).',
        '**(c) Distinguishing W vs. Y (2 marks):** Add **aqueous $\\text{Na}_2\\text{CO}_3$ or $\\text{NaHCO}_3$**: **Y (butanoic acid)** produces brisk **$\\text{CO}_2$ effervescence** ($2\\,\\text{C}_3\\text{H}_7\\text{COOH} + \\text{Na}_2\\text{CO}_3 \\rightarrow 2\\,\\text{C}_3\\text{H}_7\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$), whereas **W (butan-1-ol)** shows no reaction.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Functional Group Interconversions (FGI)', subterm: 'organic synthesis progression web', sectionId: '21.1' },
    { term: 'Diagnostic Qualitative Suite', subterm: 'Br2, AgNO3, 2,4-DNPH, Tollens, Iodoform, Na2CO3', sectionId: '21.1' },
    { term: 'Polyfunctional Molecule Prediction', subterm: 'local functional-group reactivity independence', sectionId: '21.2' },
    { term: 'Carbon-Chain Extension Synthesis', subterm: 'nitrile KCN and cyanohydrin HCN +1 C routes', sectionId: '21.2' },
    { term: 'Retrosynthesis Exclusion Notice', subterm: 'Formative SLO C-11-E-63 excluded from summative text', sectionId: '21.2' },
  ],
};
