import { BookUnit } from '../../types/book';

export const unit17: BookUnit = {
  unitNumber: 17,
  domain: 'Domain E · Organic Chemistry',
  title: 'Halogenoalkanes',
  subtitle: 'Classification, Bond-Energy Controlled Reactivity, Synthetic Routes, Nucleophilic Substitution (Sₙ) & β-Elimination',
  overview:
    'In the **official FBISE Assessment Framework**, **all four SLOs of Unit 17 (`C-11-E-30` through `C-11-E-33`) are 100% Summative Theory**—directly featured on the Model Paper as Section B Question 5 and MCQ 51! Halogenoalkanes (alkyl halides, $\\text{R–X}$) serve as the central molecular *"hub"* of organic synthesis because a polar $\\text{C}^{\\delta+}\\text{–X}^{\\delta-}$ bond turns an otherwise inert hydrocarbon skeleton into an electrophilic target ready for nucleophiles or strong bases. You will master primary, secondary, and tertiary classification (`C-11-E-30`), resolve the famous **Bond Polarity vs. Bond Energy reactivity paradox** ($\\text{R–I} > \\text{R–Br} > \\text{R–Cl} \\gg \\text{R–F}$), trace all three halogenoalkane syntheses (`C-11-E-31`), command the four classic **nucleophilic substitution ($S_N$) reactions** including the **$\\text{AgNO}_3$ / aqueous $\\text{NH}_3$ halide test** (`C-11-E-32`), and learn how simply switching solvent from *water* to *hot ethanol* flips substitution into **$\\beta$-elimination** (`C-11-E-33`), while catching major textbook typos (`NH2` for ammonia, `nitroalkane` vs. nitrate ester, and stray Unit 20 questions).',
  slos: [
    {
      code: 'C-11-E-30',
      statement: 'Classify halogenoalkanes based on the type of halogen atom and its position in the carbon chain, and explain how the molecular structure affects their reactivity.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-31',
      statement: 'Explain the organic functional groups involved in a simple halogenoalkane synthesis, and predict the major product(s) based on the reaction conditions: (a) free-radical substitution of alkanes by Cl/Br in UV light; (b) electrophilic addition of X₂ or HX to alkenes; (c) substitution of an alcohol with HX, KBr + H₂SO₄/H₃PO₄, PCl₃/heat, PCl₅, or SOCl₂.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-32',
      statement: 'Describe nucleophilic substitution reactions specifically: (a) NaOH(aq) + heat → alcohol; (b) KCN in ethanol + heat → nitrile; (c) NH₃ in ethanol heated under pressure → amine; (d) aqueous AgNO₃ in ethanol to identify the halogen (exemplified by bromoethane).',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-33',
      statement: 'Describe the elimination reaction with NaOH in ethanol and heat to produce an alkene as exemplified by bromoethane.',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [],
  sections: [
    {
      id: '17.1',
      sectionCode: 'Section 17.1',
      title: 'Classification, Bond-Energy vs. Polarity Paradox & Three Synthetic Routes',
      sloRefs: ['C-11-E-30', 'C-11-E-31'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why Alkyl Iodides React Fastest Despite Having the Least Polar C–X Bond',
          paragraphs: [
            '**Halogenoalkanes (alkyl halides, $\\text{R–X}$)** arise when one or more hydrogens of an alkane are replaced by a halogen atom ($\\text{F, Cl, Br, I}$; monohalo general formula $\\text{C}_n\\text{H}_{2n+1}\\text{X}$) (`C-11-E-30`). They are classified in two complementary ways (**Model Paper Sec B Q5!**):\n1. **By Number & Type of Halogen:** *Fluoro-, chloro-, bromo-, iodoalkanes*, and *mono-, di-, tri-, or polyhalogenoalkanes* (e.g., $\\text{CHCl}_3$ trichloromethane).\n2. **By Position on the Carbon Chain (Degree of $\\alpha$-Carbon Substitution):** Inspect the carbon atom directly bonded to the halogen (the **$\\alpha$-carbon**):\n   • **Primary ($1^\\circ$) Halogenoalkane:** $\\alpha$-Carbon is attached to **zero or one** other carbon/alkyl group: e.g., **chloromethane** ($\\text{CH}_3\\text{Cl}$, $0\\text{ alkyl}$), **bromoethane** ($\\text{CH}_3\\text{CH}_2\\text{Br}$, $1\\text{ alkyl}$), **1-chlorobutane**.\n   • **Secondary ($2^\\circ$) Halogenoalkane:** $\\alpha$-Carbon is attached to **two** alkyl groups: e.g., **2-chloropropane** ($\\text{CH}_3\\text{CH(Cl)CH}_3$) or **2-chlorobutane**.\n   • **Tertiary ($3^\\circ$) Halogenoalkane:** $\\alpha$-Carbon is attached to **three** alkyl groups: e.g., **2-chloro-2-methylpropane** ($\\text{(CH}_3)_3\\text{C–Cl}$).',
            'Why do halogenoalkanes react briskly with nucleophiles whereas alkanes do not—and which halogen reacts fastest (`C-11-E-30`)? Every $\\text{C–X}$ bond uses an $sp^3$ carbon orbital joined to a more electronegative halogen ($\\text{F}=3.98 > \\text{Cl}=3.16 > \\text{Br}=2.96 > \\text{I}=2.66 > \\text{C}=2.55$). That polarity makes the carbon atom **electrophilic ($\\text{C}^{\\delta+}$)** while the halogen bears **$\\delta^-$** and becomes a good **leaving group** ($:\\text{X}^-$). Wait: if bond polarity follows $\\text{C–F} > \\text{C–Cl} > \\text{C–Br} > \\text{C–I}$, shouldn’t $\\text{R–F}$ react fastest? **NO! Experimentally, the exact opposite occurs!** Why? Because **breaking the $\\text{C–X}$ bond requires activation energy governed by Bond Dissociation Enthalpy**:\n$$\\text{Bond Enthalpy:}\\quad \\text{C–F } (485\\text{ kJ mol}^{-1}) > \\text{C–Cl } (339) > \\text{C–Br } (276) > \\text{C–I } (238\\text{ kJ mol}^{-1})$$\nA tiny fluorine $2p$ orbital overlaps Carbon $2p$ tightly, locking the $\\text{C–F}$ bond so strongly that alkyl fluorides are practically inert! By contrast, huge $5p$ iodine overlaps weakly, so $\\text{C–I}$ snaps easily. Hence **$\\text{C–X}$ bond strength completely overrides bond polarity**, fixing true reactivity as:\n$$\\mathbf{\\text{R–I} > \\text{R–Br} > \\text{R–Cl} \\gg \\text{R–F}}$$\nAnd by carbon degree: **$3^\\circ > 2^\\circ > 1^\\circ$ in $S_N1$ hydrolysis** (because $3^\\circ$ carbocations are stabilized by three $+I$ alkyl donors!), whereas $1^\\circ > 2^\\circ \\gg 3^\\circ$ in **bimolecular $S_N2$ attack** due to low steric crowding.',
            'How do you synthesize pure halogenoalkanes in practice (`C-11-E-31`)?\n• **(a) Free-Radical Halogenation of Alkanes ($\\text{C}_2\\text{H}_6 + \\text{Cl}_2/\\text{Br}_2 \\xrightarrow{h\\nu} \\text{C}_2\\text{H}_5\\text{Cl} + \\text{HCl}$):** Industrially cheap, *poor* in the lab because over-substitution creates multi-halo mixtures. Moreover, direct $\\text{F}_2$ reacts uncontrollably/explosively while $\\text{I}_2$ is thermodynamically unreactive (Textbook Ex Q1(v)!).\n• **(b) Electrophilic Addition to Alkenes:** Fast, clean, zero HCl waste! With $\\text{X}_2$ in $\\text{CCl}_4$ ($\\text{CH}_2=\\text{CH}_2 + \\text{Br}_2 \\to \\text{BrCH}_2\\text{CH}_2\\text{Br}$, vicinal dihalide) or with gaseous $\\text{HX}$ ($\\text{HI} > \\text{HBr} > \\text{HCl}$) obeying **Markovnikov’s Rule** ($\\text{CH}_3\\text{CH=CH}_2 + \\text{HBr} \\to \\text{CH}_3\\text{CH(Br)CH}_3$).\n• **(c) Nucleophilic Substitution of Alcohols (Cleanest Lab Route!):** Since $\\text{–OH}^-$ is a terrible leaving group, acid or phosphorus/thionyl halides convert $\\text{–OH}$ into an easy leaving group:\n  - **Lucas-style $\\text{HX}$:** $\\text{C}_2\\text{H}_5\\text{OH} + \\text{HCl} \\xrightarrow{\\text{anhyd. ZnCl}_2} \\text{C}_2\\text{H}_5\\text{Cl} + \\text{H}_2\\text{O}$; or generate $\\text{HBr}$ *in situ* via **$\\text{KBr} + \\text{conc. H}_2\\text{SO}_4$** (or $\\text{H}_3\\text{PO}_4$, avoiding $\\text{H}_2\\text{SO}_4$ oxidation when making bromides/iodides!).\n  - **Phosphorus Halides:** $3\\,\\text{ROH} + \\text{PCl}_3 \\xrightarrow{\\Delta} 3\\,\\text{RCl} + \\text{H}_3\\text{PO}_3$ (likewise $\\text{PBr}_3$, or red $\\text{P} + \\text{I}_2$); and solid $\\text{PCl}_5$ at room temp: $\\text{ROH} + \\text{PCl}_5 \\to \\text{RCl} + \\text{POCl}_3 + \\text{HCl}$ (steamy HCl fumes test for $\\text{–OH}$!).\n  - **Thionyl Chloride ($\\text{SOCl}_2$ + pyridine solvent, best route for $\\text{RCl}$!):** $\\text{ROH} + \\text{SOCl}_2 \\xrightarrow{\\text{pyridine}} \\text{RCl} + \\text{SO}_2(g) + \\text{HCl}(g)$—both byproducts vanish as gases (absorbed by pyridine), leaving ultra-pure chloroalkane!',
          ],
          analogyTitle: 'Velcro Strip vs. Superglue Lock',
          analogyPoints: [
            '**Polarity = Neon Sign:** Tells nucleophiles where $\\text{C}^{\\delta+}$ sits.',
            '**Bond Energy = Padlock Thickness:** Fluorine’s tiny $2p$ orbital bolts carbon shut like titanium ($485\\text{ kJ mol}^{-1}$); iodine’s huge $5p$ orbital hangs like weak string ($238\\text{ kJ mol}^{-1}$), snapping effortlessly first!',
          ],
          keyTakeaways: [
            '**Overall Reactivity Order:** **$\\text{R–I} > \\text{R–Br} > \\text{R–Cl} \\gg \\text{R–F}$** because weak $\\text{C–X}$ bond cleavage controls rate, overriding polarity.',
            '**Cleanest Chloroalkane Synthesis:** $\\text{ROH} + \\text{SOCl}_2$ (pyridine) because $\\text{SO}_2$ and $\\text{HCl}$ escape as gases.',
            '**Why Avoid $\\text{H}_2\\text{SO}_4$ with $\\text{KI}$?** Concentrated $\\text{H}_2\\text{SO}_4$ oxidizes $\\text{I}^-$ to $\\text{I}_2$ (Unit 12!)—use $\\text{H}_3\\text{PO}_4$ or red $\\text{P}+\\text{I}_2$ instead!',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 17.1',
          diagramId: 'u17-structure-reactivity-prep',
          title: '1°/2°/3° Halogenoalkane Classification, Bond-Energy Reactivity Control & Synthetic Routes',
          caption: 'Master how α-carbon substitution defines 1°/2°/3° isomers, why R–I reacts fastest, and all three laboratory/industrial preparations.',
        },
      ],
    },
    {
      id: '17.2',
      sectionCode: 'Section 17.2',
      title: 'Nucleophilic Substitution (Sₙ) Pathways, AgNO₃ Halide Test & β-Elimination',
      sloRefs: ['C-11-E-32', 'C-11-E-33'],
      blocks: [
        {
          type: 'lecture',
          title: 'Four Essential Sₙ Functional-Group Upgrades—And How Changing One Solvent Switches to Elimination',
          paragraphs: [
            'In **nucleophilic substitution ($S_N$)** (`C-11-E-32`), an electron-rich **nucleophile ($:\\text{Nu}^-$ or neutral $:\\text{NH}_3, \\text{H}_2\\ddot{\\text{O}}:$)** donates an electron pair to the electrophilic $\\text{C}^{\\delta+}$ atom of $\\text{R–X}$, displacing the halide ion (**leaving group**, $:\\text{X}^-$). For an incoming nucleophile to displace the halogen cleanly, $:\\text{X}^-$ must be a stable, good leaving group ($\\text{I}^- > \\text{Br}^- > \\text{Cl}^- \\gg \\text{F}^-$). Master all **four syllabus reactions of bromoethane**:',
            '**1. Hydrolysis with Aqueous $\\text{NaOH}$ ($\\text{NaOH}_{(aq)}$, Heat $\\to$ Alcohol):**\n$$\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{NaOH}_{(aq)} \\xrightarrow{\\text{Heat (reflux)}} \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{NaBr}$$\nHere $\\text{OH}^-$ acts as a nucleophile in **aqueous** solution to yield ethanol (converts $\\text{R–X} \\to 1^\\circ$ alcohol).',
            '**2. Reaction with Ethanolic $\\text{KCN}$ (Heat under Reflux $\\to$ Nitrile, $+1\\text{ C}$ Chain Extension!):**\n$$\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{KCN}_{\\text{(in ethanol)}} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{N} + \\text{KBr}$$\nNotice why organic chemists treasure this reaction: cyanide ($:\\text{C}\\equiv\\text{N}^-$) forms a **new carbon–carbon bond**, extending bromoethane ($2\\text{ C}$) into **propanenitrile ($3\\text{ C}$)**! Nitriles subsequently hydrolyze to $3$-carbon carboxylic acids (Unit 19) or reduce to $3$-carbon primary amines (Unit 20).',
            '**3. Reaction with Excess Ammonia in Ethanol (Heated Under Pressure in a Sealed Tube $\\to 1^\\circ$ Amine):**\n$$\\text{CH}_3\\text{CH}_2\\text{Br} + 2\\,\\text{NH}_{3\\text{ (ethanol, excess)}} \\xrightarrow{\\text{Heat, Pressure}} \\text{CH}_3\\text{CH}_2\\text{NH}_2 + \\text{NH}_4\\text{Br}$$\nWhy **excess** ammonia in a **sealed pressurized tube**? Pressure keeps volatile $\\text{NH}_3$ gas dissolved in hot ethanol, while large **excess $\\text{NH}_3$** ensures ethylamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$) stays the major product instead of attacking remaining bromoethane to form $2^\\circ$ diethylamine, $3^\\circ$ triethylamine, and quaternary ammonium salts!',
            '**4. Identification of Halogen with Aqueous $\\text{AgNO}_3$ in Ethanol (`C-11-E-32d`, Model Paper MCQ 51!):**\nWarm the halogenoalkane with **aqueous silver nitrate dissolved in ethanol** (ethanol acts as a mutual co-solvent dissolving both oily $\\text{R–X}$ and aqueous $\\text{Ag}^+$!). Water slowly hydrolyzes $\\text{R–X} + \\text{H}_2\\text{O} \\to \\text{ROH} + \\text{H}^+ + \\text{X}^-$, and $\\text{Ag}^+_{(aq)}$ instantly traps free halide ions as diagnostic silver halide precipitates:\n• **Chloroalkane ($\\text{R–Cl}$):** Slowest precipitate; **white $\\text{AgCl}_{(s)}$**, dissolves easily in **dilute $\\text{NH}_3(aq)$**.\n• **Bromoalkane ($\\text{R–Br}$):** Moderate rate; **cream $\\text{AgBr}_{(s)}$**, insoluble in dilute $\\text{NH}_3$ but dissolves in **concentrated $\\text{NH}_3(aq)$**.\n• **Iodoalkane ($\\text{R–I}$):** Fastest precipitate (weakest $\\text{C–I}$ bond!); **yellow $\\text{AgI}_{(s)}$**, remains **completely undissolved in BOTH dilute and concentrated aqueous $\\text{NH}_3$**! (**Model Paper MCQ 51**: precipitate stays undissolved in excess conc. $\\text{NH}_3 \\Rightarrow$ **`Iodomethane`**!)',
            '**5. Switching Solvent to Trigger $\\beta$-Elimination (`C-11-E-33`):**\nWatch closely: take the exact same **bromoethane** and **$\\text{NaOH}$**, *remove water*, dissolve $\\text{NaOH}$ in **ethanol**, and heat under reflux! Now $\\text{OH}^-$ acts as a strong **Brønsted base** instead of a nucleophile. Because electronegative bromine draws electron density inductively along the chain, hydrogens on the adjacent **$\\beta$-carbon** become slightly acidic ($\\text{H}^{\\delta+}$). Hydroxide abstracts a $\\beta$-proton as the $\\text{C–H}$ pair swings between the two carbons to forge a $\\pi$-bond and kick out $\\text{Br}^-$:\n$$\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{NaOH}_{(alc)} \\xrightarrow{\\text{Heat}} \\text{CH}_2=\\text{CH}_2 + \\text{NaBr} + \\text{H}_2\\text{O}$$\nSince removal of $\\text{H}$ and $\\text{Br}$ requires an adjacent $\\beta$-hydrogen, **methyl halides ($\\text{CH}_3\\text{X}$) cannot undergo $\\beta$-elimination**!',
          ],
          keyTakeaways: [
            '**Solvent Control Rule:** **Aqueous** $\\text{NaOH}$ + heat $\\to$ **$S_N$ (alcohol)**; **Ethanolic** $\\text{NaOH}$ + heat $\\to$ **$\\beta$-Elimination (alkene)**!',
            '**Chain-Lengthening Power:** Ethanolic $\\text{KCN}$ converts a $2\\text{ C}$ halide (`bromoethane`) into a $3\\text{ C}$ nitrile (`propanenitrile`).',
            '**$\\text{AgNO}_3$ + $\\text{NH}_3$ Distinction:** White $\\text{AgCl}$ (sol. dil. $\\text{NH}_3$), Cream $\\text{AgBr}$ (sol. conc. $\\text{NH}_3$), Yellow $\\text{AgI}$ (**insoluble even in conc. $\\text{NH}_3$**).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 17.2',
          diagramId: 'u17-sn-vs-elimination',
          title: 'Nucleophilic Substitution Pathways & β-Elimination Solvent Switch on Bromoethane',
          caption: 'Note how water + NaOH substitutes Br for –OH (alcohol), whereas hot ethanolic NaOH removes HBr to form ethene.',
        },
        {
          type: 'notebook',
          title: 'Halogenoalkane Reactions — Exam Notebook',
          items: [
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{NaOH}_{(aq)}',
              condition: '\\Delta\\text{ (}S_N\\text{ Hydrolysis)}',
              right: '\\text{CH}_3\\text{CH}_2\\text{OH} + \\text{NaBr}',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{KCN}_{(alc)}',
              condition: '\\Delta\\text{ (Reflux)}',
              right: '\\text{CH}_3\\text{CH}_2\\text{CN} + \\text{KBr}',
              highlight: 'Propanenitrile (+1 carbon extension!)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{Br} + 2\\,\\text{NH}_{3\\,(alc)}',
              condition: '\\Delta,\\text{ Pressure}',
              right: '\\text{CH}_3\\text{CH}_2\\text{NH}_2 + \\text{NH}_4\\text{Br}',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{NaOH}_{(alc)}',
              condition: '\\Delta\\text{ (}\\beta\\text{-Elimination)}',
              right: '\\text{CH}_2=\\text{CH}_2 + \\text{NaBr} + \\text{H}_2\\text{O}',
            },
            {
              kind: 'chem-eq',
              left: '\\text{Ag}^+_{(aq)} + \\text{Br}^-_{(aq)}',
              condition: '\\text{Ethanol co-solvent}',
              right: '\\text{AgBr}_{(s)}\\text{ (cream, sol. conc. NH}_3\\text{)}',
              highlight: 'Precipitation rate: R–I > R–Br > R–Cl',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert — Critical Typos in Chapter 17 Pages 3–9',
          alerts: [
            {
              label: 'Textbook Page 6 Wrong Formula for Ammonia ("NH2") & Solvent Contradiction',
              issue: 'Page 6 Nucleophiles table prints `NH2` next to `Ammonia`, and section 17.5(2) titles itself *"aqueous potassium cyanide"* while describing $\\text{KCN}$ *"in ethanol"* right underneath!',
              correction: 'Neutral **ammonia** is **$\\ddot{\\text{N}}\\text{H}_3$** (whereas $:\\text{NH}_2^-$ is the **amide ion**!). Also $\\text{KCN}$ is dissolved in **aqueous ethanol** (not pure water, so oily alkyl halide mixes cleanly with ionic $\\text{CN}^-$).',
            },
            {
              label: 'Textbook Page 6–7 "Nitroalkane" vs. "Alkyl Nitrate" in $\\text{AgNO}_3$ Test',
              issue: 'Page 6 claims $\\text{AgNO}_3$ replaces halogen *"to generate a **nitroalkane**"* ($\\text{R–NO}_2$), while p. 7 writes `CH3–CH2–NO3` (`ethyl nitrate`)!',
              correction: 'In the ethanolic $\\text{AgNO}_3$ diagnostic test, water/ethanol solvolysis releases free $\\text{X}^-$ (forming $\\text{R–OH}$ / $\\text{R–OEt} + \\text{HNO}_3$ or trace alkyl nitrate ester $\\text{R–ONO}_2$) alongside **$\\text{AgX}_{(s)}$** precipitate; it NEVER forms a nitroalkane!',
            },
            {
              label: 'Textbook Page 3 (`δ bond`) & Page 9 Out-of-Chapter Questions',
              issue: 'Page 3 prints `δ bond` instead of **`σ bond`**; p. 9 Q2(vi–viii) accidentally asks about **diazonium salts, imines, and amine basicity** (Chapter 20 topics!), and Q11 prints `i-chloropropane` instead of **`1-chloropropane`**.',
              correction: 'In Unit 17 focus strictly on $S_N$ + $\\beta$-elimination; amine basicity and diazonium salts belong to **Unit 20**. And remember Q1(v): neither **$\\text{R–F}$** (explosive) nor **$\\text{R–I}$** (thermodynamically unfavored/reversible) is cleanly prepared by direct alkane halogenation.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 17.1 · C₄H₉Cl Isomers & Synthetic Interconversions (SLOs C-11-E-30..33)',
          problem:
            '**(a)** Draw condensed structural formulae and IUPAC names for one **primary ($1^\\circ$)**, one **secondary ($2^\\circ$)**, and one **tertiary ($3^\\circ$)** isomer of $\\text{C}_4\\text{H}_9\\text{Cl}$ (Textbook Ex Q9).\n**(b)** Show how to convert **ethanol** ($\\text{CH}_3\\text{CH}_2\\text{OH}$) into **(i) propanenitrile** and **(ii) ethene** via a chloroethane intermediate.',
          steps: [
            '**Part (a) $\\text{C}_4\\text{H}_9\\text{Cl}$ Isomers:**\n• *$1^\\circ$ (1-alkyl on $\\text{C}_\\alpha$):* `1-chlorobutane` ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Cl}$) or `1-chloro-2-methylpropane` ($\\text{(CH}_3)_2\\text{CHCH}_2\\text{Cl}$).\n• *$2^\\circ$ (2-alkyl on $\\text{C}_\\alpha$):* `2-chlorobutane` ($\\text{CH}_3\\text{CH}_2\\text{CH(Cl)CH}_3$).\n• *$3^\\circ$ (3-alkyl on $\\text{C}_\\alpha$):* `2-chloro-2-methylpropane` ($\\text{(CH}_3)_3\\text{CCl}$).',
            '**Part (b)(i) Ethanol $\\to$ Propanenitrile ($2\\text{ C} \\to 3\\text{ C}$):** First convert ethanol to chloroethane cleanly using $\\text{SOCl}_2$ in pyridine (or $\\text{PCl}_5$): $\\text{CH}_3\\text{CH}_2\\text{OH} + \\text{SOCl}_2 \\xrightarrow{\\text{pyridine}} \\text{CH}_3\\text{CH}_2\\text{Cl} + \\text{SO}_2 + \\text{HCl}$. Next, heat chloroethane with **ethanolic $\\text{KCN}$**: $\\text{CH}_3\\text{CH}_2\\text{Cl} + \\text{KCN}_{(alc)} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH}_2\\text{CN} + \\text{KCl}$.',
            '**Part (b)(ii) Chloroethane $\\to$ Ethene:** Switch reagent to **hot ethanolic $\\text{NaOH}$** ($\\beta$-elimination): $\\text{CH}_3\\text{CH}_2\\text{Cl} + \\text{NaOH}_{(alc)} \\xrightarrow{\\Delta} \\text{CH}_2=\\text{CH}_2 + \\text{NaCl} + \\text{H}_2\\text{O}$.',
          ],
          answer: '(a) `1-chlorobutane` ($1^\\circ$), `2-chlorobutane` ($2^\\circ$), `2-chloro-2-methylpropane` ($3^\\circ$) · (b) $\\text{SOCl}_2 \\to \\text{KCN}_{(alc)}$ for propanenitrile; $\\text{NaOH}_{(alc)},\\Delta$ for ethene.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 17 Master Summary — Halogenoalkanes (SLOs C-11-E-30 to E-33)',
    headers: ['Reaction / Topic', 'Reagents & Exact Conditions', 'Product & Key Exam Note'],
    rows: [
      [
        'Reactivity Order',
        '$\\text{C–I } (238) < \\text{C–Br } (276) < \\text{C–Cl } (339) < \\text{C–F } (485\\text{ kJ/mol})$',
        '**$\\text{R–I} > \\text{R–Br} > \\text{R–Cl} \\gg \\text{R–F}$** (Bond energy beats bond polarity!).',
      ],
      [
        'Syntheses of $\\text{R–X}$',
        '(1) Alkane + $\\text{Cl}_2/h\\nu$; (2) Alkene + $\\text{HX/X}_2$; (3) $\\text{ROH} + \\text{SOCl}_2/\\text{PX}_3/\\text{PCl}_5$',
        '$\\text{SOCl}_2$ (pyridine) yields pure $\\text{RCl}$ because $\\text{SO}_2(g)$ and $\\text{HCl}(g)$ escape.',
      ],
      [
        '$S_N$ to Alcohol',
        '$\\text{R–Br} + \\text{NaOH}_{(aq)}$, Heat',
        'Alcohol ($\\text{R–OH}$) + $\\text{NaBr}$; **aqueous** solvent promotes substitution.',
      ],
      [
        '$S_N$ to Nitrile / Amine',
        '$\\text{KCN}$ in ethanol ($\\Delta$) / excess $\\text{NH}_3$ in ethanol ($\\Delta, P$)',
        'Nitrile ($+1\\text{ C}$ chain extension!) / $1^\\circ$ Amine (excess $\\text{NH}_3$ curbs over-alkylation).',
      ],
      [
        '$\\text{AgNO}_3$ Halide ID',
        'Warm $\\text{R–X}$ + $\\text{AgNO}_3(aq)$ in ethanol; test ppt with $\\text{NH}_3(aq)$',
        'White $\\text{AgCl}$ (sol. dil $\\text{NH}_3$); Cream $\\text{AgBr}$ (sol. conc $\\text{NH}_3$); Yellow $\\text{AgI}$ (insol.).',
      ],
      [
        '$\\beta$-Elimination',
        '$\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{NaOH}$ in **ethanol**, Heat',
        'Ethene ($\\text{CH}_2=\\text{CH}_2$) + $\\text{NaBr} + \\text{H}_2\\text{O}$; $\\text{OH}^-$ abstracts $\\beta$-H.',
      ],
    ],
  },
  quiz: [
    {
      id: 'u17-q1',
      question: '*(FBISE Model Paper MCQ 51)* Compound $X$ reacts with aqueous silver nitrate in ethanol to form a precipitate that remains **completely undissolved** even in excess **concentrated aqueous ammonia**. What could $X$ be?',
      options: ['1-Chlorobutane', '2-Chlorobutane', '2-Bromobutane', 'Iodomethane'],
      correctIndex: 3,
      explanation: 'Silver iodide ($\\text{AgI}$, yellow precipitate) is insoluble in both dilute and concentrated aqueous $\\text{NH}_3$, whereas $\\text{AgCl}$ dissolves in dilute $\\text{NH}_3$ and $\\text{AgBr}$ dissolves in concentrated $\\text{NH}_3$.',
    },
    {
      id: 'u17-q2',
      question: 'Why are halogenoalkanes reactive toward nucleophiles, and which factor causes **iodoethane** to react faster than **chloroethane**?',
      options: [
        'They have a nucleophilic carbon; $\\text{C–I}$ is more polar than $\\text{C–Cl}$.',
        'They have an electrophilic carbon ($\\text{C}^{\\delta+}$) and good leaving halide; $\\text{C–I}$ has the lowest bond enthalpy ($238\\text{ kJ mol}^{-1}$).',
        'They contain a bad leaving group; iodine forms stronger bonds to carbon.',
        'Iodoethane lacks $\\beta$-hydrogens.',
      ],
      correctIndex: 1,
      explanation: 'Carbon is $\\delta+$ (electrophilic) and halides leave cleanly. Although $\\text{C–F/C–Cl}$ are more polar, reactivity follows inverse bond strength: $\\text{R–I} > \\text{R–Br} > \\text{R–Cl} \\gg \\text{R–F}$.',
    },
    {
      id: 'u17-q3',
      question: 'Which reagent and conditions convert **bromoethane** into **ethene** instead of **ethanol**?',
      options: [
        '$\\text{NaOH}_{(aq)}$, gentle warming',
        '$\\text{NaOH}$ dissolved in **ethanol**, heated under reflux',
        '$\\text{KCN}$ in aqueous ethanol, heated',
        'Excess $\\text{NH}_3$ in ethanol under pressure',
      ],
      correctIndex: 1,
      explanation: 'Hot ethanolic $\\text{NaOH}$ causes $\\beta$-elimination of $\\text{HBr}$ to form ethene, whereas aqueous $\\text{NaOH}$ performs nucleophilic substitution to ethanol.',
    },
    {
      id: 'u17-q4',
      question: 'Why does preparing **ethanamine** ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$) from bromoethane require **excess ammonia heated under pressure in ethanol**?',
      options: [
        'To convert bromoethane into an alkene first.',
        'Pressure keeps volatile $\\text{NH}_3$ dissolved in solution while excess $\\text{NH}_3$ suppresses further substitution into $2^\\circ/3^\\circ$ amines.',
        'To oxidize ethanol into ethanoic acid.',
        'Because ammonia only acts as an acid here.',
      ],
      correctIndex: 1,
      explanation: 'High pressure retains $\\text{NH}_3$ gas in hot ethanol, and excess $\\text{NH}_3$ statistically outcompetes newly formed $\\text{C}_2\\text{H}_5\\text{NH}_2$ so further alkylation is minimized.',
    },
    {
      id: 'u17-q5',
      question: 'Which reaction is considered the **cleanest** laboratory method for preparing pure `chloroethane` from ethanol because its byproducts escape as gases?',
      options: [
        'Ethane + $\\text{Cl}_2$ under UV light',
        'Ethanol + $\\text{SOCl}_2$ in the presence of pyridine',
        'Ethanol + $\\text{PCl}_5$',
        'Ethanol + $\\text{NaOH}_{(aq)}$',
      ],
      correctIndex: 1,
      explanation: '$\\text{C}_2\\text{H}_5\\text{OH} + \\text{SOCl}_2 \\to \\text{C}_2\\text{H}_5\\text{Cl} + \\text{SO}_2(g) + \\text{HCl}(g)$ yields pure liquid/gaseous chloroethane without liquid phosphoric/phosphorous acid separation.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 4,
      question: '*(FBISE Model Paper Sec B Q5 · SLO C-11-E-30)* Define **halogenoalkanes**. Classify halogenoalkanes based on the position of the halogen-bearing carbon atom, and write one named structural example of each type.',
      modelAnswer: [
        '**Definition (1 mark):** Halogenoalkanes (alkyl halides, $\\text{R–X}$) are organic compounds formed by replacing one or more hydrogen atoms of an alkane with halogen atoms ($\\text{F, Cl, Br,}$ or $\\text{I}$).',
        '**Classification by Position of Halogen-Bearing ($\\alpha$) Carbon (3 marks):**\n1. **Primary ($1^\\circ$) Halogenoalkane (1 mark):** The halogen atom is bonded to a carbon attached to **zero or one** alkyl group, e.g., **chloroethane** ($\\text{CH}_3\\text{CH}_2\\text{Cl}$).\n2. **Secondary ($2^\\circ$) Halogenoalkane (1 mark):** The halogen atom is bonded to a carbon attached to **two** alkyl groups, e.g., **2-chloropropane** ($\\text{CH}_3\\text{CH(Cl)CH}_3$).\n3. **Tertiary ($3^\\circ$) Halogenoalkane (1 mark):** The halogen atom is bonded to a carbon attached to **three** alkyl groups, e.g., **2-chloro-2-methylpropane** ($\\text{(CH}_3)_3\\text{C–Cl}$).',
      ],
    },
    {
      type: 'SRQ',
      marks: 4,
      question: '*(SLOs C-11-E-30, E-32, E-33)* **(a)** Why does $\\text{C}_2\\text{H}_5\\text{I}$ hydrolyze faster than $\\text{C}_2\\text{H}_5\\text{Cl}$ even though $\\text{C–Cl}$ is more polar than $\\text{C–I}$? **(b)** Give balanced equations showing how `bromoethane` reacts with (i) ethanolic $\\text{KCN}$ (heat) and (ii) ethanolic $\\text{NaOH}$ (heat).',
      modelAnswer: [
        '**(a) Bond Energy Control (2 marks):** Nucleophilic substitution rate is rate-limited by breaking the $\\text{C–X}$ bond. Because iodine is much larger than chlorine, its $5p\\text{–}sp^3$ overlap is weak ($\\text{C–I} = 238\\text{ kJ mol}^{-1}$ vs. $\\text{C–Cl} = 339\\text{ kJ mol}^{-1}$). Lower bond enthalpy outweighs lower bond polarity, making $\\text{C}_2\\text{H}_5\\text{I}$ react fastest.',
        '**(b) Balanced Equations (2 marks):**\n(i) $\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{KCN}_{(alc)} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH}_2\\text{CN} + \\text{KBr}$ (propanenitrile, $S_N$).\n(ii) $\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{NaOH}_{(alc)} \\xrightarrow{\\Delta} \\text{CH}_2=\\text{CH}_2 + \\text{NaBr} + \\text{H}_2\\text{O}$ (ethene, $\\beta$-elimination).',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '*(SLOs C-11-E-31, E-32)* **(a)** Write balanced equations and reaction conditions to prepare `chloroethane` from (i) ethane, (ii) ethene, and (iii) ethanol (give two distinct reagents from alcohols). **(b)** Explain how warming three unknown monohaloalkanes with aqueous $\\text{AgNO}_3$ in ethanol followed by dilute and concentrated $\\text{NH}_3(aq)$ distinguishes chloro-, bromo-, and iodoalkanes.',
      modelAnswer: [
        '**(a) Three Preparations of Chloroethane (3 marks):**\n(i) *From ethane:* $\\text{C}_2\\text{H}_6 + \\text{Cl}_2 \\xrightarrow{h\\nu\\text{ (UV)}} \\text{C}_2\\text{H}_5\\text{Cl} + \\text{HCl}$ (free-radical substitution).\n(ii) *From ethene:* $\\text{CH}_2=\\text{CH}_2 + \\text{HCl}_{(g)} \\xrightarrow{\\text{RT}} \\text{CH}_3\\text{CH}_2\\text{Cl}$ (electrophilic addition).\n(iii) *From ethanol:* $\\text{C}_2\\text{H}_5\\text{OH} + \\text{SOCl}_2 \\xrightarrow{\\text{pyridine}} \\text{C}_2\\text{H}_5\\text{Cl} + \\text{SO}_2 + \\text{HCl}$, OR $\\text{C}_2\\text{H}_5\\text{OH} + \\text{PCl}_5 \\rightarrow \\text{C}_2\\text{H}_5\\text{Cl} + \\text{POCl}_3 + \\text{HCl}$ (or $\\text{HCl} + \\text{anhyd. ZnCl}_2$).',
        '**(b) $\\text{AgNO}_3$/Ethanol Halide Identification (3 marks):** Warming with $\\text{AgNO}_3(aq)$ in ethanol co-solvent induces solvolysis releasing $\\text{X}^-$, which precipitates $\\text{AgX}_{(s)}$ (rate $\\text{R–I} > \\text{R–Br} > \\text{R–Cl}$):\n• **Chloride ($\\text{R–Cl}$):** Forms **white $\\text{AgCl}_{(s)}$**, soluble in **dilute $\\text{NH}_3(aq)$**.\n• **Bromide ($\\text{R–Br}$):** Forms **cream $\\text{AgBr}_{(s)}$**, insoluble in dilute $\\text{NH}_3$ but soluble in **concentrated $\\text{NH}_3(aq)$**.\n• **Iodide ($\\text{R–I}$):** Forms **yellow $\\text{AgI}_{(s)}$**, **insoluble even in concentrated $\\text{NH}_3(aq)$**.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Halogenoalkanes Classification', subterm: 'primary, secondary and tertiary', sectionId: '17.1' },
    { term: 'C–X Bond Energy vs. Polarity', subterm: 'reactivity order R-I > R-Br > R-Cl > R-F', sectionId: '17.1' },
    { term: 'Synthesis of Halogenoalkanes', subterm: 'from alcohols (SOCl2/PCl5), alkanes and alkenes', sectionId: '17.1' },
    { term: 'Nucleophilic Substitution (SN)', subterm: 'NaOH(aq), KCN, NH3 and AgNO3 test', sectionId: '17.2' },
    { term: 'Silver Nitrate Halide Test', subterm: 'AgCl, AgBr, AgI colors and NH3 solubility', sectionId: '17.2' },
    { term: 'Beta-Elimination (Dehydrohalogenation)', subterm: 'hot ethanolic NaOH yielding alkene', sectionId: '17.2' },
  ],
};
