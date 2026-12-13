import { BookUnit } from '../../types/book';

export const unit18: BookUnit = {
  unitNumber: 18,
  domain: 'Domain E · Organic Chemistry',
  title: 'Alcohols (Hydroxy Compounds)',
  subtitle: '1°/2°/3° & Polyhydric Classification, Acidity vs. Water, Six Syntheses, O–H / C–O Cleavage, Oxidation & Iodoform Test',
  overview:
    'In the **official FBISE Assessment Framework**, **all ten SLOs of Unit 18 (`C-11-E-34` through `C-11-E-43`) are 100% Summative Theory**—and command one of the heaviest single-chapter weightages on the Model Paper (**8 marks total**: MCQs 7, 29, 45, 47, the four-part diagnostic scenario MCQs 77–80, and Section B Question 6!). Alcohols ($\\text{R–OH}$) bridge hydrocarbons, halogenoalkanes, and carbonyl compounds because the hydroxyl oxygen both participates in $\\text{O–H}$ proton cleavage and provides an unreactive $\\text{–OH}$ group that converts into good leaving groups ($\\text{R–X}$, alkenes, ethers, esters) or oxidizes cleanly based on **$\\alpha$-hydrogen count**. This chapter resolves *why alcohols are weaker acids than water* (`C-11-E-43`), contrasts selective $\\text{NaBH}_4$ vs. powerful $\\text{LiAlH}_4$ reductions (`C-11-E-34`), teaches temperature-switched $\\text{H}_2\\text{SO}_4$ dehydration ($140^\\circ\\text{C}$ ether vs. $180^\\circ\\text{C}$ alkene, `C-11-E-38`), and arms you for every unknown-identification scenario via **acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$** (`C-11-E-37, E-41`), the **Lucas test** (`C-11-E-35`), and the **alkaline iodoform reaction** (`C-11-E-42`), while exposing major textbook blunders (`R–OH + Na -> R–OH`, `NaBH4` on acids, and *"tertiary alcohols can be oxidized"*).',
  slos: [
    {
      code: 'C-11-E-34',
      statement: 'State the reactions (reagents and conditions) by which alcohols can be produced: (a) steam + alkene (H₃PO₄), (b) cold dilute acidified KMnO₄ → diol, (c) RX + NaOH(aq), (d) aldehyde/ketone + NaBH₄/LiAlH₄, (e) carboxylic acid + LiAlH₄, (f) ester hydrolysis (acid/alkali + heat); and combustion of hydroxy compounds.',
      cognitive: 'K',
    },
    {
      code: 'C-11-E-35',
      statement: 'Describe substitution to halogenoalkanes using HX (or Lucas reagent ZnCl₂/HCl), KBr + H₂SO₄/H₃PO₄, PCl₃/heat, PCl₅, or SOCl₂.',
      cognitive: 'U',
    },
    { code: 'C-11-E-36', statement: 'Describe the reaction of hydroxy organic compounds with Na(s).', cognitive: 'U' },
    {
      code: 'C-11-E-37',
      statement: 'Describe oxidation with acidified K₂Cr₂O₇ or KMnO₄ to aldehydes (by distillation) or carboxylic acids (by refluxing) for 1° alcohols, ketones for 2° alcohols, and zero oxidation for 3° alcohols.',
      cognitive: 'U',
    },
    { code: 'C-11-E-38', statement: 'Describe the dehydration of alcohols to alkenes using a heated catalyst (e.g., Al₂O₃) or concentrated acid.', cognitive: 'U' },
    { code: 'C-11-E-39', statement: 'Describe ester formation with carboxylic acids and concentrated H₂SO₄ or H₃PO₄ catalyst as exemplified by ethanol.', cognitive: 'U' },
    { code: 'C-11-E-40', statement: 'Classify alcohols as primary, secondary, and tertiary alcohols, including polyhydric examples with more than one –OH group.', cognitive: 'U' },
    { code: 'C-11-E-41', statement: 'State characteristic distinguishing reactions of alcohols, e.g., mild oxidation with acidified K₂Cr₂O₇ (orange to green color change).', cognitive: 'U' },
    {
      code: 'C-11-E-42',
      statement: 'Deduce the presence of a CH₃CH(OH)– group in an alcohol CH₃CH(OH)–R from its reaction with alkaline I₂(aq) to form yellow CHI₃ precipitate and RCO₂⁻.',
      cognitive: 'A',
    },
    { code: 'C-11-E-43', statement: 'Explain the acidity of alcohols compared with water.', cognitive: 'U' },
  ],
  excludedFormativeOrPba: [],
  sections: [
    {
      id: '18.1',
      sectionCode: 'Section 18.1',
      title: 'Classification, Acidity Compared with Water & Six Synthetic Routes',
      sloRefs: ['C-11-E-34', 'C-11-E-40', 'C-11-E-43'],
      blocks: [
        {
          type: 'lecture',
          title: 'From Propane-1,2-diol to Inductive +I Acidity Trends and Hydride Selectivity',
          paragraphs: [
            '**Alcohols** contain one or more **hydroxyl ($\\text{–OH}$)** functional groups attached to an $sp^3$ saturated carbon atom (`C-11-E-40`). Monohydric alcohols ($1\\text{ –OH}$) are classified by how many alkyl groups attach to the $\\alpha$-carbon carrying $\\text{–OH}$:\n• **Primary ($1^\\circ$) Alcohol ($\\text{RCH}_2\\text{OH}$):** $\\alpha$-carbon joins $0$ or $1$ alkyl group (*methanol*, *ethanol*, *butan-1-ol*).\n• **Secondary ($2^\\circ$) Alcohol ($\\text{R}_2\\text{CHOH}$):** $\\alpha$-carbon joins $2$ alkyl groups (*propan-2-ol*, *butan-2-ol*).\n• **Tertiary ($3^\\circ$) Alcohol ($\\text{R}_3\\text{COH}$):** $\\alpha$-carbon joins $3$ alkyl groups (*2-methylpropan-2-ol*).\n**Polyhydric alcohols** carry two or more $\\text{–OH}$ groups: *ethane-1,2-diol* (ethylene glycol antifreeze) and *propane-1,2,3-triol* (glycerol). Notice **Model Paper MCQ 77**: in **propane-1,2-diol** ($\\text{HO–CH}_2\\text{–CH(OH)–CH}_3$), the $\\text{–OH}$ on $\\text{C}_1$ ($\\text{–CH}_2\\text{OH}$) is **primary ($1^\\circ$)** while the $\\text{–OH}$ on $\\text{C}_2$ ($\\text{–CH(OH)–}$) is **secondary ($2^\\circ$)**!',
            'Why are aliphatic alcohols **weaker Brønsted acids than pure water** ($\\text{p}K_a(\\text{H}_2\\text{O}) = 15.7$ vs. $\\text{CH}_3\\text{CH}_2\\text{OH} \\approx 16$, $3^\\circ \\approx 18$) (`C-11-E-43`)? Compare $\\text{H–O–H}$ with $\\text{R}\\rightarrow\\text{O–H}$:\n1. **Before ionization ($+I$ reduces $\\text{O–H}$ polarity):** An alkyl group ($\\text{R–}$) exerts a **positive inductive ($+I$) electron-donating effect** toward oxygen. Pushing negative electron density onto oxygen lowers oxygen’s pull on the $\\text{O–H}$ bonding electrons, making the $\\text{O–H}$ bond **less polarized** than in water and holding $\\text{H}^+$ more tightly.\n2. **After ionization (destabilized alkoxide ion):** Removing $\\text{H}^+$ yields an alkoxide ion $\\text{R}\\rightarrow\\ddot{\\text{O}}:^-$. Because the $+I$ alkyl group piles *even more* electron density onto an already negatively charged oxygen, **$\\text{RO}^-$ is less stable (and therefore a stronger conjugate base)** than $\\text{OH}^-$, shifting dissociation equilibrium $\\text{ROH} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{RO}^- + \\text{H}_3\\text{O}^+$ to the left! Consequently, acidity follows **$\\text{H}_2\\text{O} > \\text{CH}_3\\text{OH} > 1^\\circ > 2^\\circ > 3^\\circ$**.',
            'Master all **six Summative preparations of alcohols** (`C-11-E-34 a–f`, tested in **Model Paper MCQs 7, 29 & Sec B Q6**):\n• **(a) Direct Hydration of Alkenes:** $\\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O}_{(g)} \\xrightarrow{\\text{H}_3\\text{PO}_4/\\text{SiO}_2,\\;300^\\circ\\text{C},\\;60\\text{–}70\\text{ atm}} \\text{CH}_3\\text{CH}_2\\text{OH}$ (unsymmetrical alkenes follow Markovnikov!).\n• **(b) Dihydroxylation to a Vicinal Diol (**Model Paper MCQ 29 & Sec B Q6!**):** Shake or bubble alkene into **cold, dilute, acidified aqueous potassium manganate(VII) ($\\text{KMnO}_4$)**! Purple $\\text{MnO}_4^-$ is decolorized to colorless $\\text{Mn}^{2+}$ as two $\\text{–OH}$ groups add across $\\text{C=C}$: $5\\,\\text{CH}_2=\\text{CH}_2 + 2\\,\\text{MnO}_4^- + 2\\,\\text{H}_2\\text{O} + 6\\,\\text{H}^+ \\rightarrow 5\\,\\text{HOCH}_2\\text{CH}_2\\text{OH} + 2\\,\\text{Mn}^{2+}$. *(If alkaline/neutral cold $\\text{KMnO}_4$ is used in Baeyer’s test, brown $\\text{MnO}_2$ precipitates.)*\n• **(c) Hydrolysis of Halogenoalkanes:** $\\text{R–Br} + \\text{NaOH}_{(aq)} \\xrightarrow{\\Delta} \\text{R–OH} + \\text{NaBr}$.\n• **(d) Reduction of Aldehydes & Ketones (**Model Paper MCQ 7!**):** Both mild **$\\text{NaBH}_4$** (in aqueous ethanol/methanol) and powerful **$\\text{LiAlH}_4$** (in dry ether) reduce aldehydes to $1^\\circ$ alcohols and ketones to $2^\\circ$ alcohols! Specifically, reducing **butanone** with **$\\text{LiAlH}_4$ in dry ether** (or $\\text{NaBH}_4$) gives **butan-2-ol** ($\\text{CH}_3\\text{COCH}_2\\text{CH}_3 + 2[\\text{H}] \\rightarrow \\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_3$).\n• **(e) Reduction of Carboxylic Acids (and Esters):** Because carboxylic acids ($\\text{R–COOH}$) are far less electrophilic than ketones, **mild $\\text{NaBH}_4$ CANNOT reduce them**! You MUST use powerful **$\\text{LiAlH}_4$ in dry ether** (followed by aqueous acid work-up): $\\text{R–COOH} + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4\\text{/ether}} \\text{RCH}_2\\text{OH} + \\text{H}_2\\text{O}$.\n• **(f) Hydrolysis of Esters (**Model Paper Sec B Q6!**):** Heat ester under reflux with **dilute $\\text{H}_2\\text{SO}_4$ / $\\text{HCl}$** (reversible equilibrium yielding carboxylic acid + alcohol: $\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\overset{\\text{H}^+,\\,\\Delta}{\\rightleftharpoons} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$), OR heat with **dilute $\\text{NaOH}_{(aq)}$** (*saponification*—irreversible, giving carboxylate salt + alcohol: $\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH}_{(aq)} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COO}^-\\text{Na}^+ + \\text{C}_2\\text{H}_5\\text{OH}$)!',
          ],
          analogyTitle: 'Why Water Ionizes Better Than Ethanol',
          analogyPoints: [
            '**Water ($\\text{H–O}^-$):** Hydrogen atom neither pushes nor hoards extra charge—$\\text{OH}^-$ wears its negative charge comfortably.',
            '**Ethanol ($\\text{CH}_3\\text{CH}_2\\rightarrow\\text{O}^-$):** The alkyl tail shoves extra electron density onto the already crowded oxygen atom, making ethoxide eager to grab $\\text{H}^+$ right back!',
          ],
          keyTakeaways: [
            '**Acidity Rank:** $\\text{H}_2\\text{O} > \\text{CH}_3\\text{OH} > 1^\\circ > 2^\\circ > 3^\\circ$ alcohols due to $+I$ alkyl destabilization of $\\text{RO}^-$.',
            '**Hydride Selectivity:** **$\\text{NaBH}_4$** reduces aldehydes/ketones ONLY; **$\\text{LiAlH}_4$** (dry ether) reduces aldehydes, ketones, **AND carboxylic acids/esters**.',
            '**Ester Hydrolysis:** Acid gives equilibrium ($\\text{RCOOH} + \\text{R}^\\prime\\text{OH}$); Alkali goes to completion ($\\text{RCOO}^-\\text{Na}^+ + \\text{R}^\\prime\\text{OH}$).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 18.1',
          diagramId: 'u18-classification-acidity-prep',
          title: 'Alcohol Classification, Inductive Acidity Comparison vs. Water & Six Preparations',
          caption: 'Note propane-1,2-diol carries one 1° and one 2° hydroxyl group, and why LiAlH₄ is essential for reducing carboxylic acids.',
        },
      ],
    },
    {
      id: '18.2',
      sectionCode: 'Section 18.2',
      title: 'Reactions of Alcohols: Combustion, Sodium Metal, Halogenation, Dehydration & Esterification',
      sloRefs: ['C-11-E-34', 'C-11-E-35', 'C-11-E-36', 'C-11-E-38', 'C-11-E-39'],
      blocks: [
        {
          type: 'lecture',
          title: 'Breaking O–H vs. Breaking C–O: One Functional Group, Five Distinct Reaction Channels',
          paragraphs: [
            'Alcohols react cleanly through either **cleaving the $\\text{O–H}$ bond** (leaving carbon–oxygen intact: sodium reaction, esterification) or **cleaving the $\\text{C–O}$ bond** (replacing or eliminating $\\text{–OH}$: halogenation, dehydration), plus complete **combustion** (`C-11-E-34..39`):',
            '**1. Complete Combustion (`C-11-E-34`):** Alcohols burn cleanly with a pale blue flame as high-octane bio-fuels or racing additives (gasohol):\n$$\\text{CH}_3\\text{CH}_2\\text{OH}_{(l)} + 3\\,\\text{O}_{2(g)} \\rightarrow 2\\,\\text{CO}_{2(g)} + 3\\,\\text{H}_2\\text{O}_{(l)} + \\text{heat} \\qquad\\text{and}\\qquad 2\\,\\text{CH}_3\\text{OH} + 3\\,\\text{O}_2 \\rightarrow 2\\,\\text{CO}_2 + 4\\,\\text{H}_2\\text{O}$$',
            '**2. Reaction with Sodium Metal (`C-11-E-36`):** Despite being weaker acids than water, alcohols react steadily (less vigorously than water!) with active sodium metal, liberating **hydrogen gas effervescence** and leaving a solid ionic **sodium alkoxide** upon evaporation:\n$$2\\,\\text{CH}_3\\text{CH}_2\\text{OH} + 2\\,\\text{Na}_{(s)} \\rightarrow 2\\,\\text{CH}_3\\text{CH}_2\\text{O}^-\\text{Na}^+ + \\text{H}_{2(g)}\\uparrow$$\nNotice this is the classic laboratory test confirming an **$\\text{–OH}$ group** over an alkane/ether (compare with $\\text{PCl}_5$ giving misty $\\text{HCl}$ fumes).',
            '**3. Substitution to Halogenoalkanes (`C-11-E-35`):** Protonating or phosphorylating $\\text{–OH}$ turns it into a clean leaving group:\n• **Thionyl Chloride ($\\text{SOCl}_2$, pyridine):** $\\text{ROH} + \\text{SOCl}_2 \\xrightarrow{\\text{pyridine}} \\text{RCl} + \\text{SO}_{2(g)} + \\text{HCl}_{(g)}$ (purest yield!).\n• **Phosphorus Halides:** $\\text{ROH} + \\text{PCl}_5 \\rightarrow \\text{RCl} + \\text{POCl}_3 + \\text{HCl}_{(g)}$ (white fumes!); $3\\,\\text{ROH} + \\text{PCl}_3 \\xrightarrow{\\Delta} 3\\,\\text{RCl} + \\text{H}_3\\text{PO}_3$ (likewise $\\text{PBr}_3$, or red $\\text{P}+\\text{I}_2$).\n• **Hydrogen Halides & Lucas Reagent ($\\text{HCl} + \\text{anhyd. ZnCl}_2$):** $\\text{R–OH} + \\text{HX} \\rightarrow \\text{R–X} + \\text{H}_2\\text{O}$ (or $\\text{KBr} + \\text{conc. H}_2\\text{SO}_4 \\xrightarrow{\\Delta} \\text{R–Br} + \\text{KHSO}_4 + \\text{H}_2\\text{O}$). Crucially, **Lucas Reagent** ($\\text{conc. HCl} + \\text{anhydrous ZnCl}_2$) distinguishes alcohol classes by how fast an insoluble oily $\\text{R–Cl}$ layer clouds the tube (driven by carbocation stability $3^\\circ > 2^\\circ > 1^\\circ$!): **$3^\\circ$ turns cloudy IMMEDIATELY**, **$2^\\circ$ within $5\\text{–}10\\text{ min}$**, and **$1^\\circ$ ONLY upon heating**!',
            '**4. Temperature-Controlled Dehydration (`C-11-E-38`):** Passing ethanol vapor over heated **$\\text{Al}_2\\text{O}_3$ ($350^\\circ\\text{C}$)** or heating with **excess conc. $\\text{H}_2\\text{SO}_4$ at $180^\\circ\\text{C}$** removes water intramolecularly to give **ethene** ($\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\;180^\\circ\\text{C}} \\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O}$). Contrast: keeping **ethanol in excess at lower $140^\\circ\\text{C}$** with conc. $\\text{H}_2\\text{SO}_4$ triggers intermolecular dehydration to **diethyl ether** ($2\\,\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{140^\\circ\\text{C}} \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5 + \\text{H}_2\\text{O}$)!',
            '**5. Esterification (`C-11-E-39`, Model Paper MCQ 45!):** Warming a carboxylic acid and an alcohol with a few drops of **concentrated $\\text{H}_2\\text{SO}_4$** (or $\\text{H}_3\\text{PO}_4$) catalyst establishes a sweet-smelling equilibrium yielding an **ester** + water:\n$$\\text{CH}_3\\text{CH}_2\\text{COOH} + \\text{CH}_3\\text{OH} \\xrightleftharpoons{\\text{conc. H}_2\\text{SO}_4,\\;\\Delta} \\text{CH}_3\\text{CH}_2\\text{COOCH}_3\\text{ (methyl propanoate)} + \\text{H}_2\\text{O}$$\nRemember **Model Paper MCQ 45**: the `-oate` acid part of $\\text{CH}_3\\text{CH}_2\\text{COOCH}_3$ (`CH3CH2COO–`) comes from **propanoic acid**, and the `-yl` alcohol part (`–OCH3`) comes from **methanol**!',
          ],
          keyTakeaways: [
            '**Sodium + Alcohol:** Forms ionic **alkoxide ($\\text{R–ONa}$)** + $\\text{H}_2(g)$, NOT unchanged $\\text{R–OH}$!',
            '**Lucas Test Speed:** **$3^\\circ$ immediate** > **$2^\\circ$ ($5\\text{–}10\\text{ min}$)** > **$1^\\circ$ (requires heat)**.',
            '**$\\text{H}_2\\text{SO}_4$ Temperature Switch:** $140^\\circ\\text{C}$ (excess alcohol) $\\to$ **ether**; $180^\\circ\\text{C}$ (excess acid) $\\to$ **alkene**.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 18.2',
          diagramId: 'u18-reactions-dehydration',
          title: 'Five Reaction Channels of Ethanol & Temperature-Controlled Dehydration',
          caption: 'Observe balanced sodium ethoxide, complete combustion, SOCl₂/PCl₅/KBr halogenation, esterification, and 140°C vs. 180°C dehydration.',
        },
      ],
    },
    {
      id: '18.3',
      sectionCode: 'Section 18.3',
      title: 'Oxidation of Alcohols, Dichromate Color Tests & The Alkaline Iodoform Reaction',
      sloRefs: ['C-11-E-37', 'C-11-E-41', 'C-11-E-42'],
      blocks: [
        {
          type: 'lecture',
          title: 'Orange to Green, Distill vs. Reflux, and the Diagnostic Yellow Iodoform Precipitate',
          paragraphs: [
            'How do chemists identify an unknown alcohol bottle cleanly on an exam or in the lab (`C-11-E-37`, `C-11-E-41`, `C-11-E-42`)? Combine two crystal-clear diagnostic reactions (**Model Paper MCQs 47, 78, 79, 80**)!',
            '**Test 1 · Mild Oxidation with Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ (or $\\text{KMnO}_4$) (`C-11-E-37`, `C-11-E-41`):**\nWhen orange dichromate(VI) ($\\text{Cr}_2\\text{O}_7^{2-}$) oxidizes an alcohol bearing at least one **$\\alpha$-hydrogen** on the carbon holding $\\text{–OH}$, chromium(VI) is reduced to **green chromium(III) ions ($\\text{Cr}^{3+}$)**—producing an unmistakable **orange $\\rightarrow$ green color change**! Look closely at the structural requirement:\n• **Primary ($1^\\circ$) Alcohol ($\\text{RCH}_2\\text{OH}$, two $\\alpha$-H):** Oxidizes in **two stages** (turns orange $\\to$ green):\n  - *With immediate **distillation** (and excess alcohol):* The lower-boiling **aldehyde** escapes before over-oxidation: $\\text{CH}_3\\text{CH}_2\\text{OH} + [\\text{O}] \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+,\\;\\text{distill}} \\text{CH}_3\\text{CHO} + \\text{H}_2\\text{O}$.\n  - *Under **reflux** (with excess oxidizing agent):* Continuous heating drives oxidation all the way to a **carboxylic acid**: $\\text{CH}_3\\text{CH}_2\\text{OH} + 2[\\text{O}] \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+,\\;\\text{reflux}} \\text{CH}_3\\text{COOH} + \\text{H}_2\\text{O}$.\n• **Secondary ($2^\\circ$) Alcohol ($\\text{R}_2\\text{CHOH}$, one $\\alpha$-H):** Oxidizes cleanly once (orange $\\to$ green) to a **ketone**—and **stops there**, even under excess $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and heat (**Model Paper MCQ 47!**): e.g., **propan-2-ol $\\rightarrow$ propanone** ($\\text{CH}_3\\text{CH(OH)CH}_3 + [\\text{O}] \\rightarrow \\text{CH}_3\\text{COCH}_3 + \\text{H}_2\\text{O}$).\n• **Tertiary ($3^\\circ$) Alcohol ($\\text{R}_3\\text{COH}$, ZERO $\\alpha$-H!):** Cannot lose an $\\alpha$-H without snapping a strong $\\text{C–C}$ bond, so **$3^\\circ$ alcohols CANNOT be oxidized** by acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ or $\\text{KMnO}_4$: **the orange color persists unchanged!** (**Model Paper MCQ 78**: *`2-methylpropan-2-ol` could NOT turn dichromate green!* Note that with hot *concentrated* $\\text{H}_2\\text{SO}_4$, a $3^\\circ$ alcohol undergoes dehydration to an alkene instead.)',
            '**Test 2 · The Alkaline Iodoform Reaction (`C-11-E-42`, Model Paper MCQs 79–80!):**\nWarming an alcohol with aqueous **iodine ($\\text{I}_2$) and excess sodium hydroxide ($\\text{NaOH}_{(aq)}$)** forms an antiseptic-smelling **pale yellow precipitate of tri-iodomethane (iodoform, $\\text{CHI}_{3(s)}$)** *if and only if* the alcohol contains the specific terminal secondary-methyl group **$\\text{CH}_3\\text{CH(OH)–R}$** (where $\\text{R}$ can be $\\text{H}$ or an alkyl group!):\n$$\\text{CH}_3\\text{CH(OH)–R} + 4\\,\\text{I}_2 + 6\\,\\text{NaOH} \\xrightarrow{\\Delta} \\mathbf{\\text{CHI}_{3(s)}\\downarrow\\text{ (yellow)}} + \\text{RCOO}^-\\text{Na}^+ + 5\\,\\text{NaI} + 5\\,\\text{H}_2\\text{O}$$\nApply this golden filter instantly on any exam:\n• **$1^\\circ$ Alcohols:** **ONLY ethanol** ($\\text{R}=\\text{H}$: $\\text{CH}_3\\text{CH}_2\\text{OH}$) gives yellow $\\text{CHI}_3$ + sodium methanoate ($\\text{HCOONa}$). *Methanol, propan-1-ol, and butan-1-ol give NO precipitate!*\n• **$2^\\circ$ Alcohols:** Only **2-alkanols** (`propan-2-ol`, `butan-2-ol`, `pentan-2-ol`) pass; `pentan-3-ol` fails!\n• **$3^\\circ$ Alcohols:** NEVER oxidize to methyl ketones, so **all $3^\\circ$ alcohols fail**!\nNow watch how **Model Paper MCQ 80** works effortlessly: Unknown $\\text{C}_4\\text{H}_{10}\\text{O}$ *(1) turns acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ from orange to green* (so it is $1^\\circ$ or $2^\\circ$, eliminating 2-methylpropan-2-ol) AND *(2) gives a yellow precipitate in the iodoform test* (so it contains $\\text{CH}_3\\text{CH(OH)–R}$, eliminating `butan-1-ol` and `2-methylpropan-1-ol`). Only one isomer passes both: **`Butan-2-ol`**!',
          ],
          keyTakeaways: [
            '**Distill vs. Reflux ($1^\\circ$ Alcohol):** **Distill** isolates **aldehyde**; **Reflux** drives all the way to **carboxylic acid**.',
            '**Color Cue:** **Orange $\\text{Cr}_2\\text{O}_7^{2-} \\rightarrow$ Green $\\text{Cr}^{3+}$** happens for **$1^\\circ$ & $2^\\circ$** only—**$3^\\circ$ stays orange!**',
            '**Iodoform Structural Lock:** Requires **$\\text{CH}_3\\text{CH(OH)–R}$** (`ethanol` and `alkan-2-ols` pass $\\to$ yellow $\\text{CHI}_3$ + $\\text{RCO}_2^-$).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 18.3',
          diagramId: 'u18-diagnostic-tests',
          title: 'Alcohol Differentiation Toolkit: Acidified Dichromate, Lucas Test & Iodoform Test',
          caption: 'Combine dichromate oxidation + iodoform to pinpoint every C₁–C₄ alcohol isomer instantly.',
        },
        {
          type: 'notebook',
          title: 'Alcohol Reactions & Diagnostic Tests — Exam Notebook',
          items: [
            {
              kind: 'definition',
              term: 'Acidity Order (Inductive +I Effect)',
              text: '$\\text{H}_2\\text{O} > \\text{CH}_3\\text{OH} > 1^\\circ\\text{ RCH}_2\\text{OH} > 2^\\circ\\text{ R}_2\\text{CHOH} > 3^\\circ\\text{ R}_3\\text{COH}$. Alkyl $+I$ electron donation lowers $\\text{O–H}$ polarity and destabilizes $\\text{RO}^-$ relative to $\\text{OH}^-$.',
            },
            {
              kind: 'chem-eq',
              left: '2\\,\\text{CH}_3\\text{CH}_2\\text{OH} + 2\\,\\text{Na}_{(s)}',
              condition: '\\text{O–H cleavage}',
              right: '2\\,\\text{CH}_3\\text{CH}_2\\text{O}^-\\text{Na}^+ + \\text{H}_{2(g)}\\uparrow',
              highlight: 'Sodium alkoxide + H₂ effervescence',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{OH} + \\text{SOCl}_2',
              condition: '\\text{Pyridine}',
              right: '\\text{CH}_3\\text{CH}_2\\text{Cl} + \\text{SO}_{2(g)} + \\text{HCl}_{(g)}',
              highlight: 'Purest RCl synthesis (gaseous byproducts)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{OH}',
              condition: '\\text{conc. H}_2\\text{SO}_4,\\;180^\\circ\\text{C}',
              right: '\\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O}',
              highlight: 'Vs. 140°C (excess EtOH) → diethyl ether',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{OH} + [\\text{O}]',
              condition: '\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+,\\;\\text{distill}',
              right: '\\text{CH}_3\\text{CHO} + \\text{H}_2\\text{O}',
              highlight: 'Refluxing drives 1° alcohol to CH₃COOH',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH(OH)CH}_3 + [\\text{O}]',
              condition: '\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+',
              right: '\\text{CH}_3\\text{COCH}_3 + \\text{H}_2\\text{O}',
              highlight: '2° → ketone (orange → green); 3° = NO reaction',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH(OH)–R} + 4\\,\\text{I}_2 + 6\\,\\text{NaOH}',
              condition: '\\Delta\\text{ (Iodoform)}',
              right: '\\text{CHI}_{3(s)}\\downarrow + \\text{RCOONa} + 5\\,\\text{NaI} + 5\\,\\text{H}_2\\text{O}',
              highlight: 'Yellow CHI₃ ppt only if CH₃CH(OH)–R present',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert — Five Major Printing Errors in Chapter 18!',
          alerts: [
            {
              label: '1. Textbook Page 4 Broken Sodium Equation ("R–OH + Na -> R–OH + H2")',
              issue: 'Section 18.4 prints $\\text{R–OH} + \\text{Na} \\rightarrow \\text{R–OH} + \\text{H}_2$ (unchanged alcohol on the right!) and balances methanol combustion as $\\text{CH}_3\\text{OH} + 2\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$.',
              correction: 'Sodium forms an **alkoxide salt**: **$2\\,\\text{R–OH} + 2\\,\\text{Na} \\rightarrow 2\\,\\text{R–O}^-\\text{Na}^+ + \\text{H}_2$**. Balanced methanol combustion is **$2\\,\\text{CH}_3\\text{OH} + 3\\,\\text{O}_2 \\rightarrow 2\\,\\text{CO}_2 + 4\\,\\text{H}_2\\text{O}$**.',
            },
            {
              label: '2. Textbook Page 3 False Claim on Reducing Carboxylic Acids with NaBH₄',
              issue: 'Section 18.2(e) says *"Carboxylic acids and esters can be reduced to alcohols with... NaBH4 or LiAlH4"* — contradicting FBISE SLO C-11-E-34(d,e)!',
              correction: '**$\\text{NaBH}_4$ reduces aldehydes and ketones ONLY.** Carboxylic acids and esters require the much stronger reducing agent **$\\text{LiAlH}_4$** in dry ether!',
            },
            {
              label: '3. Textbook Page 7 Key Point 5 Sign Flip ("tertiary alcohols can be oxidized")',
              issue: 'Text on p. 7 correctly states tertiary alcohols are NOT oxidized, yet Key Point 5 at the bottom of p. 7 prints *"and tertiary alcohols **can** be oxidized"*!',
              correction: 'Tertiary ($3^\\circ$) alcohols have zero $\\alpha$-H on the $\\text{C–OH}$ carbon and **CANNOT be oxidized** by acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ or $\\text{KMnO}_4$ (solution remains orange!).',
            },
            {
              label: '4. Textbook Page 4 PCl₅ Stoichiometry (`5 R-OH + PCl5`) & Missing Section 18.3',
              issue: 'Page 4 writes `5 R–OH + PCl5 -> 5 R–Cl + H3PO4 + H2O` (and textbook numbering skips `18.3` altogether); p. 2 & p. 9 write `1,2-ethandiol`, `2-proponal`, and duplicate Q1(i–ii).',
              correction: 'Write the standard 1:1 reaction: **$\\text{R–OH} + \\text{PCl}_5 \\rightarrow \\text{R–Cl} + \\text{POCl}_3 + \\text{HCl}_{(g)}$**. Spell IUPAC names **`ethane-1,2-diol`** and **`propan-2-ol`**.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 18.1 · Unknown Alcohol Identification Scenario (Model Paper MCQs 77–80 & Ex Q10)',
          problem:
            '**(a)** Three unlabelled liquid bottles **X, Y, Z** are isomeric alcohols with formula $\\text{C}_4\\text{H}_{10}\\text{O}$.\n• **X** stays **orange** with warm acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and forms an oily layer **immediately** with Lucas reagent ($\\text{ZnCl}_2/\\text{HCl}$).\n• **Y** turns acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ **green** (yielding a ketone), reacts with Lucas reagent in $6\\text{ minutes}$, and forms a **yellow precipitate** with $\\text{I}_2/\\text{NaOH}$.\n• **Z** turns acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ **green** (distills an aldehyde, refluxes to a straight-chain carboxylic acid), needs heating for Lucas reagent, and gives **NO precipitate** with $\\text{I}_2/\\text{NaOH}$.\nIdentify **X, Y, Z** and write balanced equations for **Y** with (i) $\\text{I}_2/\\text{NaOH}$ and (ii) acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$.',
          steps: [
            '**Identify X:** Unoxidizable by dichromate + immediate Lucas cloudiness = **$3^\\circ$ alcohol** of $\\text{C}_4\\text{H}_{10}\\text{O}$ $\\Rightarrow$ **`2-methylpropan-2-ol`** ($\\text{(CH}_3)_3\\text{COH}$).',
            '**Identify Y:** Oxidizes to ketone + 6-min Lucas + positive iodoform ($\\text{CH}_3\\text{CH(OH)–}$ present) $\\Rightarrow$ **`butan-2-ol`** ($\\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_3$) *(matches Model Paper MCQ 80!)*.',
            '**Identify Z:** Straight-chain $1^\\circ$ alcohol (since reflux gives straight-chain acid & negative iodoform) $\\Rightarrow$ **`butan-1-ol`** ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH}$). *(Note: `2-methylpropan-1-ol` is also $1^\\circ$ negative-iodoform, giving branched 2-methylpropanoic acid.)*',
            '**Equations for Y (`butan-2-ol`):**\n(i) $\\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_3 + 4\\,\\text{I}_2 + 6\\,\\text{NaOH} \\xrightarrow{\\Delta} \\text{CHI}_{3(s)}\\downarrow + \\text{CH}_3\\text{CH}_2\\text{COONa} + 5\\,\\text{NaI} + 5\\,\\text{H}_2\\text{O}$.\n(ii) $\\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_3 + [\\text{O}] \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+} \\text{CH}_3\\text{CH}_2\\text{COCH}_3\\text{ (butanone)} + \\text{H}_2\\text{O}$.',
          ],
          answer: 'X = `2-methylpropan-2-ol`; Y = `butan-2-ol`; Z = `butan-1-ol`.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 18 Master Summary — Alcohols (SLOs C-11-E-34 to E-43)',
    headers: ['Concept / Test', 'Reagent & Conditions', 'Key Outcome & Exam Principle'],
    rows: [
      [
        'Acidity vs. Water',
        '$2\\text{ROH} + 2\\text{Na} \\rightarrow 2\\text{RONa} + \\text{H}_2$',
        'Alcohols ($+I$ alkyl destabilizes $\\text{RO}^-$) are **weaker acids than $\\text{H}_2\\text{O}$**.',
      ],
      [
        'Preparations (a–f)',
        'Alkene+$\\text{H}_2\\text{O}/\\text{H}_3\\text{PO}_4$; cold $\\text{KMnO}_4$; $\\text{RX}+\\text{NaOH}_{(aq)}$; $\\text{NaBH}_4$/$\\text{LiAlH}_4$; ester hydrolysis',
        '$\\text{NaBH}_4$ reduces aldehydes/ketones ONLY; **$\\text{LiAlH}_4$** required for **carboxylic acids**.',
      ],
      [
        'Dehydration ($\\text{H}_2\\text{SO}_4$)',
        '$140^\\circ\\text{C}$ (excess alcohol) vs. $180^\\circ\\text{C}$ / $\\text{Al}_2\\text{O}_3$ ($350^\\circ\\text{C}$)',
        '$140^\\circ\\text{C} \\rightarrow$ ether ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$); $180^\\circ\\text{C} \\rightarrow$ alkene ($\\text{CH}_2=\\text{CH}_2$).',
      ],
      [
        'Dichromate Oxidation',
        'Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ (distill vs. reflux)',
        '**$1^\\circ \\to$ aldehyde (distill) / acid (reflux)**; **$2^\\circ \\to$ ketone** (orange $\\to$ green); **$3^\\circ$ = no reaction!**',
      ],
      [
        'Iodoform & Lucas Tests',
        '$\\text{I}_2 + \\text{NaOH}_{(aq)}$ ($\\Delta$) / $\\text{HCl} + \\text{ZnCl}_2$',
        'Yellow $\\text{CHI}_3$ proves **$\\text{CH}_3\\text{CH(OH)–R}$**; Lucas oily speed: **$3^\\circ > 2^\\circ > 1^\\circ$**.',
      ],
    ],
  },
  quiz: [
    {
      id: 'u18-q1',
      question: '*(FBISE Model Paper MCQ 7)* Which reagent converts **butanone** ($\\text{CH}_3\\text{COCH}_2\\text{CH}_3$) into **butan-2-ol**?',
      options: [
        '$\\text{HI}$ in the presence of phosphorus',
        'Water in the presence of mercuric sulfate',
        '$\\text{LiAlH}_4$ in the presence of dry ether',
        '$\\text{KMnO}_4$ in concentrated $\\text{H}_2\\text{SO}_4$',
      ],
      correctIndex: 2,
      explanation: '$\\text{LiAlH}_4$ in dry ether (or $\\text{NaBH}_4$) reduces ketones cleanly to secondary alcohols ($\\text{CH}_3\\text{COCH}_2\\text{CH}_3 \\to \\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_3$).',
    },
    {
      id: 'u18-q2',
      question: '*(FBISE Model Paper MCQ 45)* Which carboxylic acid and alcohol react together in the presence of concentrated $\\text{H}_2\\text{SO}_4$ to form **$\\text{CH}_3\\text{CH}_2\\text{COOCH}_3$**?',
      options: [
        'Propanoic acid and ethanol',
        'Propanoic acid and methanol',
        'Ethanoic acid and ethanol',
        'Ethanoic acid and methanol',
      ],
      correctIndex: 1,
      explanation: '$\\text{CH}_3\\text{CH}_2\\text{COOCH}_3$ is methyl propanoate, built from the 3-carbon propanoic acid acyl group ($\\text{CH}_3\\text{CH}_2\\text{CO–}$) and 1-carbon methanol ($\\text{–OCH}_3$).',
    },
    {
      id: 'u18-q3',
      question: '*(FBISE Model Paper MCQ 47)* What is produced when **propan-2-ol** is heated with excess acidified potassium dichromate ($\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}_2\\text{SO}_4$)?',
      options: ['Propane', 'Propanoic acid', 'Propene', 'Propanone'],
      correctIndex: 3,
      explanation: 'Propan-2-ol is a secondary ($2^\\circ$) alcohol; oxidation yields the ketone propanone ($\\text{CH}_3\\text{COCH}_3$), which resists further oxidation.',
    },
    {
      id: 'u18-q4',
      question: '*(FBISE Model Paper MCQ 77)* Sample A is identified as **propane-1,2-diol**. How are its two hydroxyl groups classified?',
      options: [
        'One primary and one secondary',
        'Two primary',
        'Two secondary',
        'One secondary and one tertiary',
      ],
      correctIndex: 0,
      explanation: 'In $\\text{HO–CH}_2\\text{–CH(OH)–CH}_3$, the $\\text{–OH}$ at $\\text{C}_1$ ($\\text{–CH}_2\\text{OH}$) is primary ($1^\\circ$) and the $\\text{–OH}$ at $\\text{C}_2$ ($\\text{–CH(OH)–}$) is secondary ($2^\\circ$).',
    },
    {
      id: 'u18-q5',
      question: '*(FBISE Model Paper MCQ 78)* When Sample B is warmed with acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$, the solution rapidly turns from **orange to green**. Which alcohol **could NOT** be Sample B?',
      options: ['Ethanol', 'Propan-2-ol', '2-Methylpropan-2-ol', 'Butan-1-ol'],
      correctIndex: 2,
      explanation: '2-Methylpropan-2-ol is a tertiary ($3^\\circ$) alcohol lacking an $\\alpha$-hydrogen; it cannot be oxidized by acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$, so the orange color stays unchanged.',
    },
    {
      id: 'u18-q6',
      question: '*(FBISE Model Paper MCQs 79 & 80)* Sample D ($\\text{C}_4\\text{H}_{10}\\text{O}$) turns acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ green **AND** gives a yellow precipitate of $\\text{CHI}_3$ with alkaline $\\text{I}_2$. What is Sample D?',
      options: ['Butan-1-ol', 'Butan-2-ol', '2-Methylpropan-1-ol', '2-Methylpropan-2-ol'],
      correctIndex: 1,
      explanation: 'Green dichromate proves it is $1^\\circ$ or $2^\\circ$; yellow iodoform proves the $\\text{CH}_3\\text{CH(OH)–}$ moiety. Among $\\text{C}_4\\text{H}_{10}\\text{O}$ isomers, only butan-2-ol satisfies both.',
    },
    {
      id: 'u18-q7',
      question: 'Why is **ethanol** a **weaker acid than water**?',
      options: [
        'Ethanol lacks an $\\text{O–H}$ bond.',
        'The electron-donating ($+I$) ethyl group decreases $\\text{O–H}$ polarity and destabilizes the ethoxide ion ($\\text{C}_2\\text{H}_5\\text{O}^-$) relative to $\\text{OH}^-$.',
        'Water has a higher molar mass than ethanol.',
        'Ethanol forms stronger hydrogen bonds as a conjugate base.',
      ],
      correctIndex: 1,
      explanation: 'Inductive ($+I$) electron donation from the ethyl group concentrates negative charge on oxygen in $\\text{C}_2\\text{H}_5\\text{O}^-$, making proton loss less favorable than in $\\text{H}_2\\text{O}$.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 4,
      question: '*(FBISE Model Paper Sec B Q6 · SLOs C-11-E-34b,f)* State the required reagents and specific conditions needed to **(a)** convert an **alkene into a diol**, and **(b)** perform both **acid-catalyzed** and **alkali-catalyzed hydrolysis of an ester**, including balanced equations.',
      modelAnswer: [
        '**(a) Alkene to Diol (2 marks):** React the alkene with **cold, dilute, acidified aqueous potassium manganate(VII) ($\\text{KMnO}_4$)** (shaking at room temperature/cold).\nEquation: $5\\,\\text{CH}_2=\\text{CH}_2 + 2\\,\\text{MnO}_4^- + 2\\,\\text{H}_2\\text{O} + 6\\,\\text{H}^+ \\rightarrow 5\\,\\text{HOCH}_2\\text{CH}_2\\text{OH} + 2\\,\\text{Mn}^{2+}$ (purple $\\text{KMnO}_4$ decolorizes).',
        '**(b) Ester Hydrolysis Conditions (2 marks):**\n• *Acid-catalyzed:* Heat under **reflux** with **dilute $\\text{H}_2\\text{SO}_4$ or $\\text{HCl}$** (reversible): $\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\overset{\\text{H}^+,\\,\\Delta}{\\rightleftharpoons} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$.\n• *Alkali-catalyzed (saponification):* Heat under **reflux** with **dilute aqueous $\\text{NaOH}$ or $\\text{KOH}$** (irreversible, goes to completion): $\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH}_{(aq)} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}$.',
      ],
    },
    {
      type: 'SRQ',
      marks: 4,
      question: '*(SLOs C-11-E-36, E-38, E-43)* **(a)** Explain why ethanol is **less acidic than water** and write its balanced reaction with sodium metal. **(b)** Explain how varying temperature changes the dehydration product of ethanol with concentrated $\\text{H}_2\\text{SO}_4$.',
      modelAnswer: [
        '**(a) Acidity & Sodium Reaction (2 marks):** In $\\text{CH}_3\\text{CH}_2\\text{OH}$, the ethyl group exerts a **$+I$ inductive electron-donating effect**, decreasing $\\text{O–H}$ bond polarity and concentrating negative charge on oxygen in $\\text{C}_2\\text{H}_5\\text{O}^-$, making ethoxide less stable than $\\text{OH}^-$. With sodium: $2\\,\\text{CH}_3\\text{CH}_2\\text{OH} + 2\\,\\text{Na} \\rightarrow 2\\,\\text{CH}_3\\text{CH}_2\\text{ONa} + \\text{H}_2(g)$.',
        '**(b) Temperature-Controlled Dehydration (2 marks):** At **$140^\\circ\\text{C}$** with excess ethanol, intermolecular dehydration produces **diethyl ether (ethoxyethane)**: $2\\,\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\;140^\\circ\\text{C}} \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5 + \\text{H}_2\\text{O}$. At **$180^\\circ\\text{C}$** with excess conc. $\\text{H}_2\\text{SO}_4$ (or $\\text{Al}_2\\text{O}_3$ at $350^\\circ\\text{C}$), intramolecular elimination forms **ethene**: $\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{180^\\circ\\text{C}} \\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O}$.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '*(SLOs C-11-E-37, E-41, E-42)* Describe how you would chemically distinguish between: **(i) `butan-1-ol`, `butan-2-ol`, and `2-methylpropan-2-ol`** using acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and alkaline $\\text{I}_2(aq)$, and **(ii) `methanol` and `ethanol`** using the iodoform reaction, giving observations and balanced equations.',
      modelAnswer: [
        '**(i) Distinguishing Butan-1-ol, Butan-2-ol & 2-Methylpropan-2-ol (4 marks):**\n1. *Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ (warm):* `2-methylpropan-2-ol` ($3^\\circ$) shows **no color change (stays orange)** because it lacks an $\\alpha$-H. Both `butan-1-ol` ($1^\\circ$) and `butan-2-ol` ($2^\\circ$) turn the solution **orange $\\to$ green** ($\\text{Cr}^{3+}$), yielding butanal/butanoic acid vs. butanone respectively.\n2. *Alkaline $\\text{I}_2(aq)$ ($\\text{I}_2 + \\text{NaOH}$, warm):* `Butan-2-ol` contains the $\\text{CH}_3\\text{CH(OH)–}$ unit and yields a **yellow precipitate of $\\text{CHI}_3$**: $\\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_3 + 4\\,\\text{I}_2 + 6\\,\\text{NaOH} \\rightarrow \\text{CHI}_3\\downarrow + \\text{CH}_3\\text{CH}_2\\text{COONa} + 5\\,\\text{NaI} + 5\\,\\text{H}_2\\text{O}$. `Butan-1-ol` gives no yellow precipitate.',
        '**(ii) Methanol vs. Ethanol (2 marks):** Ethanol possesses $\\text{CH}_3\\text{CH(OH)–H}$ and reacts with warm $\\text{I}_2 + \\text{NaOH}_{(aq)}$ to produce **yellow $\\text{CHI}_3$ precipitate**: $\\text{CH}_3\\text{CH}_2\\text{OH} + 4\\,\\text{I}_2 + 6\\,\\text{NaOH} \\rightarrow \\text{CHI}_3\\downarrow + \\text{HCOONa} + 5\\,\\text{NaI} + 5\\,\\text{H}_2\\text{O}$. Methanol ($\\text{CH}_3\\text{OH}$) lacks a $\\text{CH}_3\\text{CH(OH)–}$ group and gives no yellow precipitate.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Alcohols Classification', subterm: '1°, 2°, 3° and polyhydric (propane-1,2-diol)', sectionId: '18.1' },
    { term: 'Acidity of Alcohols vs. Water', subterm: '+I alkyl destabilization of alkoxide ion', sectionId: '18.1' },
    { term: 'Hydride Reduction Selectivity', subterm: 'NaBH4 vs LiAlH4 on acids and carbonyls', sectionId: '18.1' },
    { term: 'Lucas Test', subterm: 'conc HCl + ZnCl2 turbidity rates 3° > 2° > 1°', sectionId: '18.2' },
    { term: 'Dehydration of Ethanol', subterm: '140°C ether vs 180°C ethene', sectionId: '18.2' },
    { term: 'Acidified Dichromate Oxidation', subterm: 'distill aldehyde vs reflux acid vs 3° inert', sectionId: '18.3' },
    { term: 'Iodoform Test (Alcohols)', subterm: 'yellow CHI3 diagnostic for CH3CH(OH)-R', sectionId: '18.3' },
  ],
};
