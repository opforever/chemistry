import { BookUnit } from '../../types/book';

export const unit16: BookUnit = {
  unitNumber: 16,
  domain: 'Domain E · Organic Chemistry',
  title: 'Hydrocarbons',
  subtitle: 'Alkanes, Cycloalkanes, Alkenes, Free-Radical Substitution, Electrophilic Addition, Conjugation & Organic Redox',
  overview:
    'In the **official FBISE Assessment Framework**, Unit 16 carries **sixteen high-weightage Summative Theory SLOs (`C-11-E-13` to `C-11-E-22` and `C-11-E-24` to `C-11-E-29`)** worth 7 marks on the Model Paper—including Section B Question 2 and six MCQs! Only one SLO (**`C-11-E-23`: Stereoisomerism & structural isomerism overview, textbook Section 16.9**) is marked **Formative** and is therefore strictly excluded from this Theory Summative edition. You will master hydrocarbon classification (`C-11-E-13`), alkane/cycloalkane nomenclature (`C-11-E-14`), $sp^3$ ethane vs. strained $60^\\circ$ cyclopropane (`C-11-E-15`), paraffin inertness (`C-11-E-16`), homolytic free-radical chlorination of methane & ethane (`C-11-E-17..18`), **organic redox reactions** (`C-11-E-19`, tested in Model Paper MCQ 30!), ethene bonding & reactivity (`C-11-E-21..22`), alkene syntheses (`C-11-E-24`), all **eight classic alkene reactions** including ozonolysis & Ziegler–Natta polymerization (`C-11-E-25`), conjugated $\\pi$-delocalization (`C-11-E-26`), and carbocation $+I$ inductive stability behind **Markovnikov’s Rule** (`C-11-E-28..29`), while catching major textbook typos (`σ` printed as `δ`, `2-bromoethane`, and unbalanced ozonolysis).',
  slos: [
    { code: 'C-11-E-13', statement: 'Classify hydrocarbons as aliphatic and aromatic.', cognitive: 'U' },
    { code: 'C-11-E-14', statement: 'Describe nomenclature of alkanes and cycloalkanes.', cognitive: 'U' },
    { code: 'C-11-E-15', statement: 'Explain the shapes of alkanes and cycloalkanes exemplified by ethane and cyclopropane.', cognitive: 'U' },
    { code: 'C-11-E-16', statement: 'Explain unreactive nature of alkanes towards polar reagents.', cognitive: 'U' },
    { code: 'C-11-E-17', statement: 'Define homolytic and heterolytic fission, free radical initiation, propagation, and termination.', cognitive: 'U' },
    { code: 'C-11-E-18', statement: 'Describe the mechanism of free radical substitution in alkanes exemplified by methane and ethane.', cognitive: 'U' },
    { code: 'C-11-E-19', statement: 'Identify organic redox reactions.', cognitive: 'U' },
    { code: 'C-11-E-20', statement: 'Explain the nomenclature of alkenes.', cognitive: 'U' },
    { code: 'C-11-E-21', statement: 'Explain shape of ethene molecule in terms of structure and bonding.', cognitive: 'U' },
    { code: 'C-11-E-22', statement: 'Describe the structure and reactivity of alkenes as exemplified by ethene.', cognitive: 'U' },
    { code: 'C-11-E-24', statement: 'Explain dehydration of alcohols and dehydrohalogenation of RX for the preparation of ethene.', cognitive: 'U' },
    {
      code: 'C-11-E-25',
      statement: 'Describe the chemistry of alkenes by the following reactions of ethene: hydrogenation, hydrohalogenation, hydration, halogenation, halohydration, epoxidation, ozonolysis, polymerization.',
      cognitive: 'U',
    },
    { code: 'C-11-E-26', statement: 'Explain the concept of conjugation in alkenes having alternate double bonds.', cognitive: 'U' },
    { code: 'C-11-E-27', statement: 'Use the IUPAC naming system for alkenes.', cognitive: 'U' },
    { code: 'C-11-E-28', statement: 'Describe the mechanism of electrophilic addition in alkenes, using bromine/ethene and hydrogen bromide/propene as examples.', cognitive: 'U' },
    {
      code: 'C-11-E-29',
      statement: 'Explain the inductive effects of alkyl groups on the stability of primary, secondary and tertiary cations formed during electrophilic addition (Markovnikov addition).',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [
    'C-11-E-23 (Formative — Section 16.9): Explain with suitable examples the terms isomerism, stereoisomerism (optical enantiomers, diastereomers, meso, racemic, cis–trans geometric) and structural isomerism.',
  ],
  sections: [
    {
      id: '16.1',
      sectionCode: 'Section 16.1',
      title: 'Classification of Hydrocarbons, Alkane/Cycloalkane Shapes, Inertness & Organic Redox',
      sloRefs: ['C-11-E-13', 'C-11-E-14', 'C-11-E-15', 'C-11-E-16', 'C-11-E-19'],
      blocks: [
        {
          type: 'lecture',
          title: 'From Paraffin Tetrahedra to Strained Triangles—And How Organic Oxidation Works',
          paragraphs: [
            'Hydrocarbons contain **carbon and hydrogen only**, split into two master branches (`C-11-E-13`): **(1) Aliphatic hydrocarbons** (*Greek aleiphar* = fatty, including **open-chain saturated alkanes** $\\text{C}_n\\text{H}_{2n+2}$, **open-chain unsaturated alkenes/alkynes**, and **alicyclic closed-ring cycloalkanes** $\\text{C}_n\\text{H}_{2n}$ whose properties resemble open-chain aliphatics), and **(2) Aromatic hydrocarbons (arenes)** (*fragrant*, containing at least one planar benzene ring with $sp^2$ carbons and delocalized $\\pi$-electrons, such as benzene or `(1-methylethyl)benzene`).',
            'When naming **cycloalkanes** (`C-11-E-14`), attach the prefix `cyclo-` before the alkane parent name: **cyclopropane, cyclobutane, cyclopentane, cyclohexane**. If there is only *one* substituent on the ring, omit `1-` (`methylcyclohexane`). If two or more substituents appear, assign $\\text{C}_1$ alphabetically when symmetrical (`1-ethyl-2-methylcyclohexane`, NOT `2-ethyl-1-methylcyclohexane` or `1-ethylmethylcyclohexane`, Textbook Ex Q1(vi) Option D!) so the remaining substituents get the lowest possible locants.',
            'Why are ethane and cyclopropane both $sp^3$ hybridized yet dramatically different in reactivity (`C-11-E-15`)?\n• **Ethane ($\\text{C}_2\\text{H}_6$):** Both carbons are **$sp^3$ hybridized** ($4$ $\\sigma$-bonds: one $sp^3\\text{–}sp^3$ $\\text{C–C}$ and six $sp^3\\text{–}1s$ $\\text{C–H}$). Every bond angle sits cleanly at the ideal tetrahedral **$109.5^\\circ$** with free $\\text{C–C}$ rotation; ethane is **non-planar**.\n• **Cyclopropane ($\\text{C}_3\\text{H}_6$):** All three carbons are also **$sp^3$ hybridized**, yet geometry forces the carbon triangle’s internal $\\angle\\text{C–C–C} = \\mathbf{60^\\circ}$—a huge **$49.5^\\circ$ compression** below the natural $109.5^\\circ$! Because $sp^3$ lobes cannot point straight at each other at $60^\\circ$, they overlap off-axis as weak **"bent" (banana) bonds**, creating severe **angle/ring strain** (while external $\\angle\\text{H–C–H}$ opens to $\\sim 115^\\circ$). Consequently, cyclopropane is far less stable and springs open easily compared to unstrained alkanes.',
            'Why are open-chain alkanes nicknamed **paraffins** (*Latin: parum affinis* = *"little affinity"*) (`C-11-E-16`)? Two decisive factors make them **unreactive toward polar acids, alkalis, $\\text{KMnO}_4$, and nucleophiles/electrophiles** at room temperature:\n1. **Non-Polar $\\text{C–H}$ & $\\text{C–C}$ Bonds:** Carbon ($\\text{EN}=2.55$) and hydrogen ($\\text{EN}=2.20$) differ by barely $\\Delta\\text{EN}=0.35$, while $\\text{C–C}$ has $\\Delta\\text{EN}=0$. With no significant $\\delta^+/\\delta^-$ poles, ionic reagents find no electrostatic handle to attack.\n2. **High Strength of Tightly Held $\\sigma$-Bonds:** Alkanes have *zero $\\pi$-bonds*. Every valence electron sits deep along the internuclear axis in strong $\\sigma$-bonds ($\\text{C–H} \\approx 413\\text{ kJ mol}^{-1}$, $\\text{C–C} \\approx 347\\text{ kJ mol}^{-1}$), inaccessible to mild reagents.',
            'How do chemists spot **redox reactions in organic chemistry** without computing formal oxidation states on every carbon (`C-11-E-19`)? Apply these four fast diagnostic rules (**Model Paper MCQ 30!**):\n• **Organic Oxidation ($[\\text{O}]$):** *(a) Gain of oxygen* ($\\text{CH}_4 + \\frac{1}{2}\\text{O}_2 \\to \\text{CH}_3\\text{OH}$), *(b) Loss of hydrogen* ($\\text{CH}_3\\text{CH}_2\\text{OH} \\to \\text{CH}_3\\text{CHO} + \\text{H}_2$), *(c) Increase in $\\text{C–O}$ bond order* ($\\text{CH}_3\\text{OH} + [\\text{O}] \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+} \\text{HCHO} + \\text{H}_2\\text{O}$), or *(d) Bonding carbon to a more electronegative atom* ($\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{h\\nu} \\text{CH}_3\\text{Cl} + \\text{HCl}$).\n• **Organic Reduction ($[\\text{H}]$):** *(a) Gain of hydrogen* ($\\text{HCHO} + 2[\\text{H}] \\xrightarrow{\\text{LiAlH}_4} \\text{CH}_3\\text{OH}$), *(b) Loss of oxygen*, *(c) Decrease in $\\text{C–O}$ bonds* ($\\text{CH}_3\\text{CONH}_2 \\xrightarrow{\\text{LiAlH}_4} \\text{CH}_3\\text{CH}_2\\text{NH}_2$), or *(d) Bonding carbon to a less electronegative atom*.',
          ],
          analogyTitle: 'Straight Beams vs. Bent Triangles',
          analogyPoints: [
            '**Ethane = Relaxed 109.5° Steel Girder:** Orbital lobes collide head-on at ideal angle—maximally strong and calm.',
            '**Cyclopropane = Forced 60° Plastic Ruler Bent Into a Triangle:** Stored elastic tension makes its bent $\\sigma$-bonds eager to snap open!',
          ],
          keyTakeaways: [
            '**Alkanes = Paraffins:** Inert to polar reagents due to non-polar $\\text{C–H}$ ($\\Delta\\text{EN}=0.35$) and strong localized $\\sigma$-bonds (no $\\pi$-bonds).',
            '**Cyclopropane Strain:** Internal $\\angle\\text{C–C–C}=60^\\circ$ forces off-axis bent $\\sigma$-bonds.',
            '**Organic Oxidation Clue:** Watch for **gain of $\\text{O}$ / halogen** OR **loss of $\\text{H}_2$** (e.g., $\\text{CH}_3\\text{CH}_2\\text{OH} \\to \\text{CH}_3\\text{CHO}$ is oxidation; $\\text{C}_2\\text{H}_4 + \\text{H}_2 \\to \\text{C}_2\\text{H}_6$ is reduction!).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 16.1',
          diagramId: 'u16-classification-shapes',
          title: 'Hydrocarbon Classification Tree & 3D Orbital Geometries of Ethane, Cyclopropane & Ethene',
          caption: 'Compare sp³ unstrained ethane (109.5°), angle-strained cyclopropane (60°), and sp² trigonal planar ethene (120° with reactive π-cloud).',
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert — Unit 16 Notation & Naming Glitches',
          alerts: [
            {
              label: 'Textbook Pages 8, 14 & 18 Print `delta` (`δ`) Instead of `sigma` (`σ`)!',
              issue: 'In Section 16.5, Figure 16.5, the Conjugation diagram (p. 14), and Key Points (p. 18), the textbook repeatedly prints `sigma (δ) bond` and `δ bond`.',
              correction: 'That is a Symbol-font printing bug! Always write **$\\sigma$** (Greek *sigma*, head-on orbital overlap) for single bonds and reserve **$\\delta^+/\\delta^-$** (Greek *delta*) strictly for partial electrostatic charges!',
            },
            {
              label: 'Textbook Page 3–4 Nomenclature Typo (`diynes` & Missing Parentheses)',
              issue: 'Page 3 prints `5-methylhexa-1,3-diynes` (plural `s` instead of singular `diyne`), and p. 4 omits parentheses in `1-methylethylbenzene`.',
              correction: 'Write **`5-methylhexa-1,3-diyne`** (keeping `-a-` before consonant `di-` is valid, singular!) and **`(1-methylethyl)benzene`** (or *isopropylbenzene*). Also in Exercise Q1(vi), the cyclohexyl ring carrying ethyl and methyl on adjacent carbons is **`1-ethyl-2-methylcyclohexane`** (alphabetical $\\text{e}$ gets C1!).',
            },
          ],
        },
      ],
    },
    {
      id: '16.2',
      sectionCode: 'Section 16.2',
      title: 'Free-Radical Substitution Mechanism in Methane and Ethane',
      sloRefs: ['C-11-E-17', 'C-11-E-18'],
      blocks: [
        {
          type: 'lecture',
          title: 'How UV Light Awakens Paraffins: Initiation, Self-Sustaining Propagation & Termination',
          paragraphs: [
            'Alkanes shrug off boiling acid, yet shine **ultraviolet light ($h\\nu$)** onto a mixture of methane or ethane and chlorine gas and an explosive **free-radical substitution** ensues (`C-11-E-17`, `C-11-E-18`)! Why UV light specifically? Because a $\\text{Cl–Cl}$ bond ($243\\text{ kJ mol}^{-1}$) is far weaker than $\\text{C–H}$ ($413\\text{ kJ mol}^{-1}$) or $\\text{C–C}$ ($347\\text{ kJ mol}^{-1}$). A UV photon supplies just enough energy to trigger **homolytic fission** of $\\text{Cl–Cl}$—never $\\text{C–H}$ first! (**Model Paper MCQ 19**: What happens first? *The $\\text{Cl–Cl}$ bond is split homolytically!*)',
            'Let us trace all three mechanistic stages for **ethane ($\\text{C}_2\\text{H}_6$) and methane ($\\text{CH}_4$)** (`C-11-E-18`):',
            '**Stage 1 · Initiation (0 radicals $\\to$ 2 radicals):**\n$\\text{Cl–Cl} \\xrightarrow{h\\nu} \\text{Cl}^\\bullet + \\text{Cl}^\\bullet$ (one electron goes to each $\\text{Cl}$ via single-barbed fishhook arrows).',
            '**Stage 2 · Propagation (1 radical $\\to$ 1 new radical; chain reaction!):**\nWhy is this stage called *propagation*? Because **every step consumes one radical and generates a fresh radical**, allowing one initial photon to convert thousands of alkane molecules in a self-perpetuating loop:\n• *Step 2a (H-abstraction):* $\\text{CH}_3\\text{CH}_3 + \\text{Cl}^\\bullet \\rightarrow \\text{CH}_3\\dot{\\text{C}}\\text{H}_2 + \\text{HCl}$  *(or for methane: $\\text{CH}_4 + \\text{Cl}^\\bullet \\rightarrow \\cdot\\text{CH}_3 + \\text{HCl}$, **Model Paper MCQ 55!**)*.\n• *Step 2b (Halogen abstraction):* $\\text{CH}_3\\dot{\\text{C}}\\text{H}_2 + \\text{Cl}_2 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{Cl} + \\text{Cl}^\\bullet$  *(or $\\cdot\\text{CH}_3 + \\text{Cl}_2 \\rightarrow \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$)*. Notice the regenerated $\\text{Cl}^\\bullet$ dives right back into Step 2a! And with **excess $\\text{Cl}_2$**, chloroethane itself suffers further propagation steps ($\\text{C}_2\\text{H}_5\\text{Cl} + \\text{Cl}^\\bullet \\rightarrow \\cdot\\text{C}_2\\text{H}_4\\text{Cl} + \\text{HCl}$, Textbook Ex Q1(iii) Option B!) all the way to $1,1,1,2,2,2\\text{-hexachloroethane}$ ($\\text{C}_2\\text{Cl}_6$).',
            '**Stage 3 · Termination (2 radicals $\\to$ 0 radicals; chain stops):**\nTwo radicals collide and pair their odd electrons into a neutral covalent bond:\n• $\\text{Cl}^\\bullet + \\text{Cl}^\\bullet \\rightarrow \\text{Cl}_2$\n• $\\text{CH}_3\\dot{\\text{C}}\\text{H}_2 + \\text{Cl}^\\bullet \\rightarrow \\text{CH}_3\\text{CH}_2\\text{Cl}$\n• $\\text{CH}_3\\dot{\\text{C}}\\text{H}_2 + \\dot{\\text{C}}\\text{H}_2\\text{CH}_3 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_3$ (**butane**!). Trace **butane** from ethane chlorination (and trace **ethane** from methane chlorination) serves as forensic proof that alkyl free radicals exist in the flask!',
          ],
          keyTakeaways: [
            '**First Step Under UV (`hν`):** Homolytic cleavage of the weaker $\\text{Cl–Cl}$ bond ($243\\text{ kJ mol}^{-1}$), NOT the $\\text{C–H}$ bond ($413\\text{ kJ mol}^{-1}$).',
            '**Never Write $\\text{H}^\\bullet$ in Alkane Propagation:** $\\text{Cl}^\\bullet$ pulls H *with* one electron to make **$\\text{HCl}$ + alkyl radical**; $\\text{R–Cl}$ is formed when alkyl radical attacks $\\text{Cl}_2$, regenerating $\\text{Cl}^\\bullet$.',
            '**Termination Evidence:** Coupling of two ethyl radicals forms trace **butane**; two methyl radicals form trace **ethane**.',
          ],
        },
        {
          type: 'notebook',
          title: 'Free-Radical Substitution & Organic Redox — Exam Notebook',
          items: [
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_3 + \\text{Cl}^\\bullet',
              condition: '\\text{Propagation 1}',
              right: '\\text{CH}_3\\dot{\\text{C}}\\text{H}_2 + \\text{HCl}',
              highlight: 'Never produces H· + C₂H₅Cl!',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\dot{\\text{C}}\\text{H}_2 + \\text{Cl}_2',
              condition: '\\text{Propagation 2}',
              right: '\\text{CH}_3\\text{CH}_2\\text{Cl} + \\text{Cl}^\\bullet',
            },
            {
              kind: 'chem-eq',
              left: '2\\,\\text{CH}_3\\dot{\\text{C}}\\text{H}_2',
              condition: '\\text{Termination}',
              right: '\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_3',
              highlight: 'Trace butane proves ethyl radicals formed',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{OH}',
              condition: '\\text{Oxidation }[\\text{O}]\\;(-2\\text{H})',
              right: '\\text{CH}_3\\text{CHO}',
              highlight: 'Model Paper MCQ 30: Oxidation increases C–O bonds / removes H',
            },
          ],
        },
      ],
    },
    {
      id: '16.3',
      sectionCode: 'Section 16.3',
      title: 'Alkenes: IUPAC Naming, Ethene Structure, Preparation & Conjugated Dienes',
      sloRefs: ['C-11-E-20', 'C-11-E-21', 'C-11-E-22', 'C-11-E-24', 'C-11-E-26', 'C-11-E-27'],
      blocks: [
        {
          type: 'lecture',
          title: 'Planar Geometry, Exposed π-Electrons, Eliminative Syntheses & Conjugated Resonance Highways',
          paragraphs: [
            'Replace a $\\text{C–C}$ single bond with a $\\text{C=C}$ double bond and you enter **alkenes** (historically *olefins*, "oil-formers", general acyclic monoene formula $\\text{C}_n\\text{H}_{2n}$) (`C-11-E-20`, `C-11-E-27`). **IUPAC Alkene Naming Rules:** (1) Choose the longest continuous chain **containing the $\\text{C=C}$ bond** (even if another chain without $\\text{C=C}$ has more carbons!). (2) Number from the end giving the double bond the **lowest possible locant** (e.g., $\\text{CH}_2=\\text{C(CH}_3\\text{)–CH}_2\\text{–CH(CH}_3\\text{)–CH}_3 \\Rightarrow$ **`2,4-dimethylpent-1-ene`**, Model Paper Sec B Q3 OR!). (3) For multiple double bonds, replace `-ane` with `-adiene`, `-atriene` (`hexa-1,3,5-triene`, keeping the `a`!).',
            'Why is **ethene ($\\text{C}_2\\text{H}_4$)** vastly more reactive than ethane, and even more reactive than ethyne (`C-11-E-21`, `C-11-E-22`)? Both carbons in ethene undergo **$sp^2$ hybridization**: three planar $sp^2$ orbitals at **$120^\\circ$** form **five strong $\\sigma$-bonds** (four $\\text{C–H}$ $sp^2\\text{–}s$ bonds + one $\\text{C–C}$ $sp^2\\text{–}sp^2$ bond). Because $sp^2$ orbitals keep all six atoms coplanar, **ethene is a completely planar molecule** (`C-11-E-11`). Perpendicular to that plane, two unhybridized $2p$ orbitals overlap sideways to create **one weak, exposed $\\pi$-bond** sitting *above and below* the molecular plane. Electrophiles attack these accessible, loosely held $\\pi$-electrons readily! Why is ethene more reactive than ethyne toward electrophiles? Ethene’s longer $\\text{C=C}$ bond ($134\\text{ pm}$ vs. ethyne’s tight $120\\text{ pm}$ $\\text{C}\\equiv\\text{C}$) leaves ethene’s $\\pi$-cloud more diffuse and exposed, while $sp^2$ carbon holds electrons less tightly than $50\\%$ $s$-character $sp$ carbon.',
            'How do chemists synthesize alkenes from alcohols and halogenoalkanes (`C-11-E-24`)? Both methods are **1,2-elimination reactions** (removing small groups from adjacent carbons to forge a $\\pi$-bond):\n1. **Dehydration of Alcohols:** Pass alcohol vapors over heated **alumina ($\\text{Al}_2\\text{O}_3$, $350^\\circ\\text{C}$)** or heat with excess **concentrated $\\text{H}_2\\text{SO}_4$ ($170^\\circ\\text{C}$) / $\\text{H}_3\\text{PO}_4$** ($\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Al}_2\\text{O}_3,\\,\\Delta} \\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O}$). Dehydrating *butan-1-ol* yields *but-1-ene* ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH} \\to \\text{CH}_3\\text{CH}_2\\text{CH}=\\text{CH}_2 + \\text{H}_2\\text{O}$); *propan-1-ol* yields **propene** (Textbook Ex Q1(vii)!).\n2. **Dehydrohalogenation of Halogenoalkanes:** Heat a bromo- or chloroalkane with **alcoholic (ethanolic) $\\text{NaOH}$ or $\\text{KOH}$**—never *aqueous* alkali, which gives nucleophilic substitution to an alcohol instead! ($\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{NaOH}_{(alc)} \\xrightarrow{\\Delta} \\text{CH}_2=\\text{CH}_2 + \\text{NaBr} + \\text{H}_2\\text{O}$).',
            'Finally, examine **conjugation in polyenes** (`C-11-E-26`): Whenever double and single bonds **alternate strictly** ($\\text{C=C–C=C–C=C}$, as in **penta-1,3-diene** or **hexa-1,3,5-triene**), every carbon in the alternating stretch is $sp^2$ hybridized with an aligned unhybridized $2p$ orbital. Sideways overlap fuses across all adjacent carbons, turning isolated $\\pi$-bonds into a **continuous delocalized $\\pi$-electron highway**! Delocalization spreads electron density over multiple nuclei, **lowering potential energy and markedly increasing thermodynamic stability** relative to **cumulated** ($\\text{C=C=C}$, like buta-1,2-diene) or **isolated** ($\\text{C=C–CH}_2\\text{–C=C}$, like penta-1,4-diene) dienes (Concept Assessment 16.5 & Ex Q1(iv): `hepta-1,3,5-triene` is conjugated and most stable!).',
          ],
          keyTakeaways: [
            '**Ethene Shape:** $sp^2$, trigonal planar ($\\approx 120^\\circ$), all $6$ atoms coplanar; **5 $\\sigma$-bonds + 1 exposed $\\pi$-bond**.',
            '**Elimination Reagent Alert:** **Aqueous** $\\text{NaOH}$ gives *alcohol* ($S_N$); **hot ethanolic** $\\text{NaOH/KOH}$ gives *alkene* (elimination)!',
            '**Conjugation Rule:** Look strictly for **alternate double–single–double** bonds (e.g., `1,3-diene` or `1,3,5-triene`), never `1,2-diene` or `1,4-diene`.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 16.2',
          diagramId: 'u16-alkene-reactions-conjugation',
          title: 'The Eight Classic Reactions of Ethene & Conjugated π-Orbital Delocalization Bridge',
          caption: 'All 8 reactions in SLO C-11-E-25 at a glance, alongside continuous p-orbital overlap in hexa-1,3,5-triene.',
        },
      ],
    },
    {
      id: '16.4',
      sectionCode: 'Section 16.4',
      title: 'Reactions of Alkenes, Electrophilic Addition Mechanisms & Markovnikov Carbocation Stability',
      sloRefs: ['C-11-E-25', 'C-11-E-28', 'C-11-E-29'],
      blocks: [
        {
          type: 'lecture',
          title: 'Eight Alkene Conversions, Cyclic Bromonium Ions & Why Secondary Carbocations Beat Primary',
          paragraphs: [
            'Because alkenes carry a nucleophilic $\\pi$-bond that readily converts into two stronger $\\sigma$-bonds, their flagship reaction class is **electrophilic addition** (`C-11-E-25`). Master all **eight reactions of ethene** plus the diagnostic Baeyer/bromine tests:\n1. **Hydrogenation:** $\\text{CH}_2=\\text{CH}_2 + \\text{H}_2 \\xrightarrow{\\text{Ni/Pt},\\,\\Delta} \\text{CH}_3\\text{CH}_3$ (industrial hardening of liquid vegetable oils into solid **margarine**!).\n2. **Hydrohalogenation:** $\\text{CH}_2=\\text{CH}_2 + \\text{HX} \\to \\text{CH}_3\\text{CH}_2\\text{X}$ (unsymmetrical alkenes obey Markovnikov’s Rule).\n3. **Acid-Catalyzed Hydration (Industrial Ethanol):** Two-step sulfuric acid route—cold conc. $\\text{H}_2\\text{SO}_4$ adds across ethene to **ethyl hydrogen sulfate** ($\\text{CH}_3\\text{CH}_2\\text{OSO}_3\\text{H}$), then boiling with $\\text{H}_2\\text{O}$ hydrolyzes it to **ethanol** ($\\text{CH}_3\\text{CH}_2\\text{OH}$) and regenerates catalytic $\\text{H}_2\\text{SO}_4$ (industrial direct route: steam + $\\text{H}_3\\text{PO}_4/\\text{SiO}_2$ at $300^\\circ\\text{C}, 60\\text{ atm}$).\n4. **Halogenation (Diagnostic Test 1 for $\\text{C=C}$):** Ethene rapidly decolorizes reddish-brown **$\\text{Br}_2$ in $\\text{CCl}_4$** at room temperature to give colorless *trans*-1,2-dibromoethane ($\\text{BrCH}_2\\text{–CH}_2\\text{Br}$). On `but-1-ene`, $\\text{Br}_2$ adds exclusively at $\\text{C}_1$ and $\\text{C}_2$ giving **`CH3–CH2–CHBr–CH2Br`** (**Model Paper MCQ 48!**).\n5. **Halohydration:** Adding $\\text{Br}_2 + \\text{H}_2\\text{O}$ (aqueous $\\text{HOBr}$) places $-\\text{Br}$ on one carbon and $-\\text{OH}$ on the other, giving **2-bromoethanol (bromohydrin)** + $\\text{HBr}$. *(Plus **cold dilute acidified $\\text{KMnO}_4$**, **Model Paper MCQ 29**, oxidizes an alkene to a **vicinal diol**, e.g., ethane-1,2-diol!)*\n6. **Epoxidation:** Peroxyacetic acid ($\\text{CH}_3\\text{CO}_3\\text{H}$) inserts one oxygen across $\\text{C=C}$ to form **epoxyethane (oxirane)** + acetic acid.\n7. **Ozonolysis (Structure Detective):** Bubbling $\\text{O}_3$ at $-78^\\circ\\text{C}$ in $\\text{CH}_2\\text{Cl}_2$ forms an unstable *molozonide* $\\to$ *ozonide*, which **$\\text{Zn/H}_2\\text{O}$** cleaves cleanly at the double bond into **two carbonyl fragments** ($\\text{C=O}$)! Trick to solve **Model Paper MCQ 44** (*$\\text{C}_5\\text{H}_{10}$ gives propanone + ethanal*): erase the two carbonyl oxygens and weld the two $\\text{C=}$ ends back together! $\\text{(CH}_3)_2\\text{C=O} + \\text{O=CHCH}_3 \\longrightarrow \\text{(CH}_3)_2\\text{C=CHCH}_3$ = **`2-methylbut-2-ene`**!\n8. **Addition Polymerization:** High temperature/pressure ($400^\\circ\\text{C}, 1000\\text{ atm}$, trace $\\text{O}_2$) gives branched LDPE, whereas the **Ziegler–Natta catalyst** ($\\text{TiCl}_4 + \\text{Al(C}_2\\text{H}_5)_3$, 1963 Nobel Prize) eliminates branching to produce tough, high-melting, crystalline **poly(ethene)** (HDPE).',
            'Now trace the **two flagship electrophilic addition mechanisms** (`C-11-E-28`, `C-11-E-29`):\n• **Mechanism 1 — $\\text{Br}_2$ + Ethene:** Although $\\text{Br}_2$ is normally non-polar, approaching ethene’s electron-rich $\\pi$-cloud repels electrons in $\\text{Br–Br}$, inducing a temporary dipole $\\text{Br}^{\\delta+}\\text{–Br}^{\\delta-}$. The $\\pi$-bond attacks $\\text{Br}^{\\delta+}$, expelling $:\\text{Br}^-$ and forming a bridged **3-membered cyclic bromonium ion**. Next, $:\\text{Br}^-$ attacks a carbon from the *opposite face*, snapping the ring open cleanly into *trans*-1,2-dibromoethane.\n• **Mechanism 2 — $\\text{HBr}$ + Propene & Markovnikov’s Rule (`C-11-E-29`, Model Paper MCQ 49 & Sec B Q2!):** When unsymmetrical $\\text{H}^{\\delta+}\\text{–Br}^{\\delta-}$ adds to unsymmetrical propene ($\\text{CH}_3\\text{CH=CH}_2$), the $\\pi$-bond attacks $\\text{H}^{\\delta+}$ to generate a carbocation intermediate:\n  - *Route A:* $\\text{H}^+$ bonds to $=\\text{CH}_2$ (the carbon already carrying **more hydrogens**) $\\Rightarrow$ **secondary ($2^\\circ$) carbocation** $\\text{CH}_3\\text{–}\\overset{+}{\\text{C}}\\text{H–CH}_3$.\n  - *Route B:* $\\text{H}^+$ bonds to $=\\text{CH–}$ (fewer hydrogens) $\\Rightarrow$ **primary ($1^\\circ$) carbocation** $\\text{CH}_3\\text{–CH}_2\\text{–}\\overset{+}{\\text{C}}\\text{H}_2$.\n  **Why does Route A dominate (~90% `2-bromopropane`)?** Because **alkyl groups ($\\text{–CH}_3$) are electron-donating via the positive inductive ($+I$) effect** (through $\\sigma$-bonds, since $sp^3$ alkyl carbon pushes density toward an electron-starved $sp^2$ carbocation center). A $2^\\circ$ carbocation enjoys **two $+I$ alkyl donors** dispersing its positive charge, whereas a $1^\\circ$ carbocation has only **one**! Therefore stability increases sharply: **$\\text{CH}_3^+ < 1^\\circ < 2^\\circ < 3^\\circ$**. The more stable $2^\\circ$ carbocation forms faster via a lower-energy transition state, yielding **`2-bromopropane`** as the major product—the deeper mechanistic foundation of **Markovnikov’s Rule**!',
          ],
          keyTakeaways: [
            '**Ozonolysis Reverse-Engineering Trick:** Place the two carbonyl `=O` heads face-to-face, delete both `O` atoms, and join `C=C` directly!',
            '**Why $2^\\circ > 1^\\circ$ Carbocation:** Two electron-releasing ($+I$) alkyl groups disperse positive charge better than one $\\Rightarrow$ lower $E_a$ $\\Rightarrow$ major **Markovnikov** product.',
            '**Cyclic Halonium Ion:** Explains why $\\text{Br}_2 + \\text{C}_2\\text{H}_4$ proceeds by *anti*-addition (and why aqueous $\\text{Br}_2$ yields bromohydrin).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 16.3',
          diagramId: 'u16-markovnikov-bromonium',
          title: 'Cyclic Bromonium Mechanism (Br₂ + Ethene) & Carbocation +I Stability (HBr + Propene)',
          caption: 'Both mechanisms obey true electron-source-to-electrophile curved arrows; alkyl +I donation explains why 2° carbocations outpace 1° carbocations.',
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert — Hydrobromination Typo (p. 10), Halonium Typo (p. 19) & Unbalanced Ozonolysis (p. 12)',
          alerts: [
            {
              label: 'Textbook Page 10 Major Product Name Error ("2-bromoethane")',
              issue: 'Top of page 10 writes: *"favours the formation of secondary carbocation over primary carbocation... thus suggests more yield of **2-bromoethane than 1-bromoethane**"*!',
              correction: 'Propene has **three carbons**, NOT two! The competing products are **`2-bromopropane`** (major) and **`1-bromopropane`** (minor). (`2-bromoethane` does not even exist as a structural isomer distinct from 1-bromoethane!)',
            },
            {
              label: 'Textbook Page 12 Ozonolysis Stoichiometry & Page 19 "holonium ion"',
              issue: 'Page 12 writes $\\text{Ozonide} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{Zn}} 2\\,\\text{HCHO} + 2\\,\\text{H}_2\\text{O}_2$ ($5\\text{ O}$ on left vs. $6\\text{ O}$ on right!), and p. 19 misspells *halonium* as `holonium`.',
              correction: 'Only **1 mol $\\text{H}_2\\text{O}$** reacts per mole of ozonide to yield **1 mol $\\text{H}_2\\text{O}_2$**, which $\\text{Zn}$ reduces to $\\text{ZnO} + \\text{H}_2\\text{O}$. Overall balanced equation: $\\text{CH}_2=\\text{CH}_2 + \\text{O}_3 + \\text{Zn} \\xrightarrow{\\text{H}_2\\text{O}} 2\\,\\text{HCHO} + \\text{ZnO}$. And spell it **halonium** (specifically **bromonium**) ion!',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 16.1 · Ozonolysis Retro-Analysis & Markovnikov Predictions (SLO C-11-E-25 & E-29)',
          problem:
            '**(a)** An alkene $X$ ($\\text{C}_5\\text{H}_{10}$) undergoes ozonolysis followed by $\\text{Zn}/\\text{H}_2\\text{O}$ to yield **propanone** and **ethanal** (Model Paper MCQ 44). Identify $X$ and predict its major product with $\\text{HBr}$.\n**(b)** Predict the major product when $\\text{HCl}$ reacts with `2-methylbut-2-ene` and with `3,3-dimethylbut-1-ene` (Concept Assessment 16.3, note rearrangement/no-rearrangement textbook level).',
          steps: [
            '**Part (a) Ozonolysis Reconstruction:** Propanone is $\\text{(CH}_3)_2\\text{C=O}$; ethanal is $\\text{O=CH–CH}_3$. Remove both carbonyl oxygens and connect the two $\\text{C=}$ termini: $\\text{(CH}_3)_2\\text{C=CH–CH}_3$. Longest chain $= 4\\text{ C}$, double bond at $\\text{C}_2$, methyl at $\\text{C}_2 \\Rightarrow$ **`2-methylbut-2-ene`**! Adding $\\text{HBr}$ to `2-methylbut-2-ene` protonates $=\\text{CH–}$ (more H) to form the ultra-stable **$3^\\circ$ carbocation** $\\text{(CH}_3)_2\\overset{+}{\\text{C}}\\text{–CH}_2\\text{CH}_3 \\xrightarrow{\\text{Br}^-}$ **`2-bromo-2-methylbutane`**.',
            '**Part (b)(i) `2-methylbut-2-ene` + $\\text{HCl}$:** Proton attaches to $\\text{C}_3$ ($1\\text{ H}$) rather than $\\text{C}_2$ ($0\\text{ H}$) $\\to$ $3^\\circ$ carbocation $\\Rightarrow$ **`2-chloro-2-methylbutane`**.',
            '**Part (b)(ii) `3,3-dimethylbut-1-ene` + $\\text{HCl}$:** Under standard Markovnikov addition ($\\text{C}_1$ has $2\\text{ H}$ vs. $\\text{C}_2$ has $1\\text{ H}$), $\\text{H}^+$ adds to $\\text{C}_1$ to give the $2^\\circ$ carbocation $\\text{(CH}_3)_3\\text{C–}\\overset{+}{\\text{C}}\\text{H–CH}_3$ $\\Rightarrow$ **`2-chloro-3,3-dimethylbutane`** *(advanced note: a hydride/methyl shift can yield 2-chloro-2,3-dimethylbutane, though at FBISE HSSC-I Markovnikov level `2-chloro-3,3-dimethylbutane` is the direct $2^\\circ$ Markovnikov product)*.',
          ],
          answer: '(a) $X =$ `2-methylbut-2-ene`; $+\,\\text{HBr} \\to$ `2-bromo-2-methylbutane` · (b) `2-chloro-2-methylbutane`; `2-chloro-3,3-dimethylbutane`.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 16 Master Summary — Hydrocarbons (Summative SLOs C-11-E-13..22, E-24..29)',
    headers: ['Subtopic', 'Key Structure / Reagent / Rule', 'Major Product / Mechanistic Insight'],
    rows: [
      [
        'Alkanes & Cycloalkanes',
        '$sp^3$ ($109.5^\\circ$) vs. cyclopropane ($60^\\circ$ bent bonds); $\\text{Cl}_2 + h\\nu$',
        'Unreactive to polar reagents; UV triggers **homolytic $\\text{Cl–Cl}$ cleavage** $\\to$ free-radical substitution.',
      ],
      [
        'Organic Redox',
        'Oxidation = $+\\text{O}/\\text{Cl}$ or $-\\text{H}_2$; Reduction = $+\\text{H}_2$ or $-\\text{O}$',
        '$\\text{CH}_3\\text{CH}_2\\text{OH} \\to \\text{CH}_3\\text{CHO}$ is oxidation; $\\text{R–CHO} \\xrightarrow{\\text{LiAlH}_4} \\text{RCH}_2\\text{OH}$ is reduction.',
      ],
      [
        'Ethene Prep & Structure',
        'Alcohol $+\\,\\text{Al}_2\\text{O}_3/\\text{conc. H}_2\\text{SO}_4\\,(\\Delta)$ or $\\text{RX} + \\text{NaOH}_{(alc)}\\,(\\Delta)$',
        'Planar $sp^2$ ($120^\\circ$), $5\\sigma + 1$ exposed $\\pi$-bond; **conjugation** (alternate $= / - / =$) lowers energy.',
      ],
      [
        'Alkene Reactions (8)',
        '$\\text{H}_2$/Ni; $\\text{HX}$; $\\text{H}_2\\text{O}/\\text{H}^+$; $\\text{Br}_2$/$\\text{CCl}_4$; $\\text{Br}_2+\\text{H}_2\\text{O}$; peracid; $\\text{O}_3$/Zn; Ziegler–Natta',
        'Gives alkane, RX, alcohol, *trans*-dibromide, bromohydrin, epoxide, **cleaved carbonyls**, HDPE.',
      ],
      [
        'Markovnikov & $+I$ Effect',
        'Electrophilic addition of $\\text{HX}$ to unsymmetrical alkene',
        'Carbocation stability **$3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^+$** via alkyl $+I$ e⁻ donation $\\to$ **2-bromopropane** major.',
      ],
    ],
  },
  quiz: [
    {
      id: 'u16-q1',
      question: '*(FBISE Model Paper MCQ 19)* Chlorine reacts with methane in the presence of ultraviolet light. What happens **first** in the reaction mechanism?',
      options: [
        'The $\\text{Cl–Cl}$ bond is split homolytically.',
        'The $\\text{Cl–Cl}$ bond is split heterolytically.',
        'The $\\text{C–H}$ bond is split homolytically.',
        'The $\\text{C–H}$ bond is split heterolytically.',
      ],
      correctIndex: 0,
      explanation: 'Because the $\\text{Cl–Cl}$ bond ($243\\text{ kJ mol}^{-1}$) is much weaker than $\\text{C–H}$ ($413\\text{ kJ mol}^{-1}$), UV light initiates the chain by homolytically cleaving $\\text{Cl}_2$ into two $\\text{Cl}^\\bullet$ radicals.',
    },
    {
      id: 'u16-q2',
      question: '*(FBISE Model Paper MCQ 55)* Which equation represents a valid **propagation step** in the free-radical chlorination of methane?',
      options: [
        '$\\text{Cl}_2 \\rightarrow 2\\,\\text{Cl}^\\bullet$',
        '$\\text{Cl}^\\bullet + \\text{CH}_4 \\rightarrow \\text{HCl} + \\cdot\\text{CH}_3$',
        '$\\text{Cl}^\\bullet + \\text{Cl}^\\bullet \\rightarrow \\text{Cl}_2$',
        '$\\cdot\\text{CH}_3 + \\cdot\\text{CH}_3 \\rightarrow \\text{C}_2\\text{H}_6$',
      ],
      correctIndex: 1,
      explanation: 'A propagation step starts with one free radical and produces one new free radical: $\\text{Cl}^\\bullet$ abstracts $\\text{H}$ from $\\text{CH}_4$ to form $\\text{HCl}$ and $\\cdot\\text{CH}_3$.',
    },
    {
      id: 'u16-q3',
      question: '*(FBISE Model Paper MCQ 30)* Which reaction represents **oxidation** in organic chemistry?',
      options: [
        '$\\text{CH}_3\\text{CH}_2\\text{OH} \\rightarrow \\text{CH}_3\\text{CH}_3$',
        '$\\text{CH}_3\\text{CH}_2\\text{OH} \\rightarrow \\text{CH}_3\\text{CHO}$',
        '$\\text{C}_6\\text{H}_6 \\rightarrow \\text{C}_6\\text{H}_{12}$',
        '$\\text{CH}_3\\text{CHO} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{OH}$',
      ],
      correctIndex: 1,
      explanation: 'Converting ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) to ethanal ($\\text{CH}_3\\text{CHO}$) removes two hydrogens and increases the $\\text{C–O}$ bond order from $1$ to $2$, which is oxidation.',
    },
    {
      id: 'u16-q4',
      question: '*(FBISE Model Paper MCQ 44)* An alkene $X$ ($\\text{C}_5\\text{H}_{10}$) on ozonolysis followed by $\\text{Zn}/\\text{H}_2\\text{O}$ yields **propanone** and **ethanal**. What is $X$?',
      options: ['Pent-1-ene', 'Pent-2-ene', '2-Methylbut-1-ene', '2-Methylbut-2-ene'],
      correctIndex: 3,
      explanation: 'Join the carbonyl carbons of propanone $(\\text{CH}_3)_2\\text{C=O}$ and ethanal $\\text{O=CHCH}_3$: $(\\text{CH}_3)_2\\text{C=CHCH}_3$ = 2-methylbut-2-ene.',
    },
    {
      id: 'u16-q5',
      question: '*(FBISE Model Paper MCQ 48)* What is the structure of the product formed between **but-1-ene** and **bromine ($\\text{Br}_2$)**?',
      options: [
        '$\\text{CH}_2\\text{Br–CH}_2\\text{–CH}_2\\text{–CH}_2\\text{Br}$',
        '$\\text{CH}_2\\text{Br–CH}_2\\text{–CHBr–CH}_3$',
        '$\\text{CH}_3\\text{–CHBr–CH}_2\\text{–CH}_2\\text{Br}$',
        '$\\text{CH}_3\\text{–CH}_2\\text{–CHBr–CH}_2\\text{Br}$',
      ],
      correctIndex: 3,
      explanation: 'Bromine adds across the $\\text{C}_1=\\text{C}_2$ double bond of $\\text{CH}_3\\text{–CH}_2\\text{–CH=CH}_2$, placing bromine atoms on $\\text{C}_1$ and $\\text{C}_2$ to give 1,2-dibromobutane.',
    },
    {
      id: 'u16-q6',
      question: '*(FBISE Model Paper MCQ 49)* When propene reacts with $\\text{HBr}$, the major product is `2-bromopropane`. Why?',
      options: [
        'Because a primary carbocation is formed, which is more stable',
        'Because a secondary carbocation is formed, which is more stable than a primary carbocation',
        'Because hydrogen always attaches to the carbon with fewer hydrogens',
        'Because the reaction avoids carbocation formation altogether',
      ],
      correctIndex: 1,
      explanation: 'Protonating $\\text{C}_1$ yields a secondary carbocation stabilized by two electron-donating ($+I$) methyl/alkyl groups, making it more stable than a primary carbocation.',
    },
    {
      id: 'u16-q7',
      question: 'Which compound exhibits **conjugated** $\\pi$-bond delocalization and therefore enhanced stability?',
      options: ['Buta-1,2-diene', 'Penta-1,4-diene', 'Penta-1,3-diene', 'Cyclopropane'],
      correctIndex: 2,
      explanation: 'Penta-1,3-diene ($\\text{CH}_2=\\text{CH–CH}=\\text{CH–CH}_3$) has alternating double–single–double bonds, allowing adjacent $2p$ orbitals to overlap into a delocalized $\\pi$-bridge.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 4,
      question: '*(FBISE Model Paper Sec B Q2 · SLO C-11-E-29)* During the electrophilic addition reaction of propene with hydrogen bromide, two carbocations can be formed.\nExplain why the **secondary carbocation** is more stable than the **primary carbocation**. Name the major product and write the name and statement of the rule involved.',
      modelAnswer: [
        '**Why Secondary Carbocation Is More Stable (2 marks):** Alkyl groups (e.g., $\\text{–CH}_3$) exert a **positive inductive ($+I$) electron-donating effect** through $\\sigma$-bonds toward a positively charged $sp^2$ carbon. A **secondary ($2^\\circ$) carbocation** ($\\text{CH}_3\\text{–}\\overset{+}{\\text{C}}\\text{H–CH}_3$) is bonded to **two** electron-releasing alkyl groups, dispersing its positive charge far more effectively than a **primary ($1^\\circ$) carbocation** ($\\text{CH}_3\\text{CH}_2\\overset{+}{\\text{C}}\\text{H}_2$), which has only **one** alkyl donor. Thus the $2^\\circ$ carbocation has lower potential energy and forms faster.',
        '**Major Product, Rule Name & Statement (2 marks):**\n• *Major product:* **`2-bromopropane`** ($\\text{CH}_3\\text{CH(Br)CH}_3$).\n• *Rule name:* **Markovnikov’s Rule**.\n• *Statement:* When an unsymmetrical reagent ($\\text{H}^{\\delta+}\\text{–Br}^{\\delta-}$) adds across an unsymmetrical alkene ($\\text{CH}_3\\text{CH=CH}_2$), the positive electrophilic part ($\\text{H}^+$) attaches predominantly to the doubly bonded carbon atom bearing the **greater number of hydrogen atoms** (forming the more stable carbocation intermediate).',
      ],
    },
    {
      type: 'SRQ',
      marks: 4,
      question: '*(SLOs C-11-E-15, E-16)* Explain why **alkanes** are chemically unreactive toward acids, bases, and aqueous oxidizing agents, and contrast the bond angles and stability of **ethane** versus **cyclopropane**.',
      modelAnswer: [
        '**Low Reactivity of Alkanes (2 marks):** (1) **Non-polar bonds:** Electronegativity difference between $\\text{C}$ ($2.55$) and $\\text{H}$ ($2.20$) is tiny ($\\Delta\\text{EN}=0.35$), so $\\text{C–H}$ and $\\text{C–C}$ bonds lack reactive partial charges for polar/ionic attack. (2) **Strong $\\sigma$-bonds & no $\\pi$-bonds:** All valence electrons occupy tightly held $\\sigma$-orbitals along the internuclear axes.',
        '**Ethane vs. Cyclopropane (2 marks):** Both molecules use **$sp^3$ hybridized** carbons. In **ethane**, all tetrahedral angles are unstrained at **$109.5^\\circ$** with strong head-on $\\sigma$-overlap. In **cyclopropane**, the triangular ring compresses $\\angle\\text{C–C–C}$ to **$60^\\circ$**, forcing weak off-axis **"bent" $\\sigma$-bonds** and severe **ring/angle strain**, making cyclopropane far more reactive.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '*(SLOs C-11-E-24, E-25, E-28)* **(a)** Describe two laboratory/industrial methods for preparing **ethene** with balanced equations and specific conditions. **(b)** Draw and explain the **two-step electrophilic addition mechanism** of $\\text{Br}_2$ in $\\text{CCl}_4$ with ethene, and write balanced equations for (i) epoxidation and (ii) reductive ozonolysis of ethene.',
      modelAnswer: [
        '**(a) Preparation of Ethene (2 marks):**\n1. *Dehydration of ethanol:* Pass ethanol vapor over heated $\\text{Al}_2\\text{O}_3$ ($350^\\circ\\text{C}$) or heat with conc. $\\text{H}_2\\text{SO}_4$ ($170^\\circ\\text{C}$): $\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Al}_2\\text{O}_3,\\,\\Delta} \\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O}$.\n2. *Dehydrohalogenation of bromoethane:* Heat with **alcoholic** $\\text{NaOH}$: $\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{NaOH}_{(alc)} \\xrightarrow{\\Delta} \\text{CH}_2=\\text{CH}_2 + \\text{NaBr} + \\text{H}_2\\text{O}$.',
        '**(b) Mechanism ($\\text{Br}_2$/Ethene) & Reactions (4 marks):**\n• *Step 1:* Approach of ethene’s $\\pi$-cloud polarizes $\\text{Br}_2 \\to \\text{Br}^{\\delta+}\\text{–Br}^{\\delta-}$; the $\\pi$-bond attacks $\\text{Br}^{\\delta+}$, forming a **cyclic bromonium ion** $+ :\\text{Br}^-$.\n• *Step 2:* Nucleophilic $:\\text{Br}^-$ attacks a carbon from the opposite side, yielding *trans*-1,2-dibromoethane ($\\text{BrCH}_2\\text{–CH}_2\\text{Br}$).\n• *Epoxidation:* $\\text{CH}_2=\\text{CH}_2 + \\text{CH}_3\\text{CO}_3\\text{H} \\rightarrow \\text{C}_2\\text{H}_4\\text{O}\\text{ (epoxyethane)} + \\text{CH}_3\\text{COOH}$.\n• *Ozonolysis:* $\\text{CH}_2=\\text{CH}_2 + \\text{O}_3 \\xrightarrow{-78^\\circ\\text{C}} \\text{ozonide} \\xrightarrow{\\text{Zn}/\\text{H}_2\\text{O}} 2\\,\\text{HCHO} + \\text{ZnO}$.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Hydrocarbons Classification', subterm: 'aliphatic, alicyclic and aromatic', sectionId: '16.1' },
    { term: 'Cyclopropane Ring Strain', subterm: '60° angle vs 109.5° tetrahedral sp3', sectionId: '16.1' },
    { term: 'Organic Redox Reactions', subterm: 'oxidation vs reduction diagnostics', sectionId: '16.1' },
    { term: 'Free-Radical Substitution (Alkanes)', subterm: 'initiation, propagation, termination', sectionId: '16.2' },
    { term: 'Ethene Structure & Preparations', subterm: 'dehydration and dehydrohalogenation', sectionId: '16.3' },
    { term: 'Conjugation in Alkenes', subterm: 'delocalized pi orbitals in trienes', sectionId: '16.3' },
    { term: 'Ozonolysis & Epoxidation', subterm: 'locating C=C double bonds', sectionId: '16.4' },
    { term: 'Markovnikov’s Rule & Carbocations', subterm: '+I inductive stability 3° > 2° > 1°', sectionId: '16.4' },
  ],
};
