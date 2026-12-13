import { BookUnit } from '../../types/book';

export const unit19: BookUnit = {
  unitNumber: 19,
  domain: 'Domain E · Organic Chemistry',
  title: 'Carbonyl Compounds & Carboxylic Acids',
  subtitle: 'Aldehydes & Ketones (HCN Mechanism, 2,4-DNPH, Tollens’, Fehling’s & Iodoform), Carboxylic Acid Syntheses/Reactions & Ester Hydrolysis',
  overview:
    'In the **official FBISE Assessment Framework**, **all ten SLOs of Unit 19 (`C-11-E-44` through `C-11-E-53`) are 100% Summative Theory**—directly represented on the Model Paper by **MCQs 6, 46, and 50** plus **Section B Question 6 (OR)**! Carbonyl compounds unite two organic powerhouses around the polarized carbon–oxygen double bond ($\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$): **aldehydes ($\\text{RCHO}$)** and **ketones ($\\text{RCOR}^\\prime$)** undergo clean **nucleophilic addition** ($\\text{HCN}/\\text{KCN}$, $\\text{NaBH}_4/\\text{LiAlH}_4$) and **condensation** ($\\text{2,4-DNPH}$), whereas **carboxylic acids ($\\text{RCOOH}$)** and **esters ($\\text{RCOOR}^\\prime$)** swap $-\\text{OH}$ or $-\\text{OR}^\\prime$ via **acyl substitution / condensation / hydrolysis** and display genuine Brønsted acidity toward metals, alkalis, and carbonates. This chapter clears up why textbooks wrongly call cyanohydrin formation "oxidation," fixes the textbook’s backwards protonation arrows and broken Fehling’s/distillation equations, explains why **alkaline nitrile or ester hydrolysis MUST be followed by acidification** to isolate $\\text{RCOOH}$, and nails every unknown-carbonyl deduction scheme.',
  slos: [
    {
      code: 'C-11-E-44',
      statement: 'State the reactions (reagents and conditions) by which aldehydes and ketones can be produced: (a) oxidation of primary alcohols using acidified KMnO₄ or K₂Cr₂O₇ and distillation to produce aldehydes; (b) oxidation of secondary alcohols using acidified KMnO₄ or K₂Cr₂O₇ and distillation to produce ketones.',
      cognitive: 'K',
    },
    {
      code: 'C-11-E-45',
      statement: 'Describe: (a) reduction of aldehydes and ketones using NaBH₄ or LiAlH₄ to produce alcohols; (b) reaction of aldehydes and ketones with HCN, KCN as catalyst, to produce hydroxynitriles as exemplified by ethanal and propanone.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-46',
      statement: 'Describe the mechanism of the nucleophilic addition reactions of hydrogen cyanide with aldehydes and ketones.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-47',
      statement: 'Describe the use of 2,4-dinitrophenylhydrazine (2,4-DNPH reagent) to detect the presence of carbonyl compounds.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-48',
      statement: 'Deduce the nature (aldehyde vs. ketone) of an unknown carbonyl compound from the results of simple tests (Fehling’s and Tollens’ reagents; ease of oxidation).',
      cognitive: 'A',
    },
    {
      code: 'C-11-E-49',
      statement: 'Deduce the presence of a CH₃CO– group in an aldehyde or ketone, CH₃CO–R, from its reaction with alkaline I₂(aq) to form a yellow precipitate of tri-iodomethane and an ion, RCOO⁻.',
      cognitive: 'A',
    },
    {
      code: 'C-11-E-50',
      statement: 'Recall the reactions by which carboxylic acids can be produced: (a) oxidation of primary alcohols and aldehydes with acidified K₂Cr₂O₇ or KMnO₄ and refluxing; (b) hydrolysis of nitriles with dilute acid or dilute alkali followed by acidification; (c) hydrolysis of esters with dilute acid or dilute alkali and heat followed by acidification.',
      cognitive: 'K',
    },
    {
      code: 'C-11-E-51',
      statement: 'Describe reactions of carboxylic acids: (a) redox with reactive metals → salt + H₂(g); (b) neutralization with alkalis → salt + H₂O; (c) acid-base with carbonates/bicarbonates → salt + H₂O + CO₂(g); (d) esterification with alcohols (conc. H₂SO₄ catalyst); (e) reduction by LiAlH₄ → primary alcohol.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-52',
      statement: 'Recall ester production via condensation reaction between an alcohol and a carboxylic acid with concentrated H₂SO₄ catalyst.',
      cognitive: 'K',
    },
    {
      code: 'C-11-E-53',
      statement: 'Describe the hydrolysis of esters by dilute acid and by dilute alkali and heat.',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [],
  sections: [
    {
      id: '19.1',
      sectionCode: 'Section 19.1',
      title: 'Aldehydes & Ketones: Carbonyl Structure, Preparations, Reduction & HCN Nucleophilic Addition Mechanism',
      sloRefs: ['C-11-E-44', 'C-11-E-45', 'C-11-E-46'],
      blocks: [
        {
          type: 'lecture',
          title: 'The Polarized C=O Double Bond: Why Aldehydes React Faster Than Ketones and How HCN Extends Chains',
          paragraphs: [
            'Both **aldehydes ($\\text{R–CHO}$)** and **ketones ($\\text{R–CO–R}^\\prime$)** share the same general formula $\\text{C}_n\\text{H}_{2n}\\text{O}$ and contain an $sp^2$-hybridized trigonal planar ($120^\\circ$) **carbonyl group ($\\text{C=O}$)**. Because oxygen ($\\text{EN}=3.44$) pulls bonding electrons far more strongly than carbon ($\\text{EN}=2.55$), especially in the loosely held $\\pi$-bond, the carbonyl carbon carries a strong permanent partial positive charge (**$\\text{C}^{\\delta+}=\\text{O}^{\\delta-}$**). That turns carbonyl carbon into an open target for **nucleophilic addition**: an electron-rich nucleophile attacks $\\text{C}^{\\delta+}$ from above or below the trigonal plane as the $\\pi$-electrons flip completely onto oxygen.',
            'Why are **aldehydes consistently more reactive toward nucleophiles than ketones** (`HCHO > RCHO > RCOR′`)? Two reinforcing effects work together:\n1. **Inductive Electronic Effect ($+I$):** An aldehyde has only *one* electron-donating alkyl group (or zero in methanal), leaving $\\text{C}^{\\delta+}$ strongly electron-deficient. A ketone places *two* $+I$ alkyl groups on either side of $\\text{C=O}$, neutralizing some of the $\\delta+$ charge and making nucleophilic attack less urgent.\n2. **Steric Hindrance:** Bulky alkyl groups flanking a ketone physically crowd the incoming nucleophile along its $107^\\circ$ Bürgi–Dunitz attack trajectory.',
            '**Preparations by Controlled Alcohol Oxidation (`C-11-E-44`):**\n• **Aldehydes from Primary ($1^\\circ$) Alcohols:** Warm a $1^\\circ$ alcohol with **acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ or $\\text{KMnO}_4$** while **immediately distilling off the aldehyde** as soon as it forms! Why does distillation work? Aldehydes lack $\\text{O–H}$ hydrogen bonding, so their boiling points (e.g., ethanal b.p. $20.2^\\circ\\text{C}$) sit way below both ethanol ($78.4^\\circ\\text{C}$) and water ($100^\\circ\\text{C}$)—escaping into the condenser before further oxidation to ethanoic acid:\n$$\\text{CH}_3\\text{CH}_2\\text{OH} + [\\text{O}] \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+,\\;\\text{distillation}} \\text{CH}_3\\text{CHO} + \\text{H}_2\\text{O}\\qquad(\\text{orange } \\text{Cr}_2\\text{O}_7^{2-} \\rightarrow \\text{green } \\text{Cr}^{3+})$$\n• **Ketones from Secondary ($2^\\circ$) Alcohols:** Warm a $2^\\circ$ alcohol with **acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ or $\\text{KMnO}_4$** and distill off the pure ketone (note ketones cannot oxidize further under mild conditions!):\n$$\\text{CH}_3\\text{CH(OH)CH}_3 + [\\text{O}] \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+,\\;\\text{distill}} \\text{CH}_3\\text{COCH}_3 + \\text{H}_2\\text{O}$$',
            '**Hydride Reductions & HCN Nucleophilic Addition (`C-11-E-45`, `C-11-E-46`):**\n• **Reduction (`C-11-E-45a`):** Both **$\\text{NaBH}_4$** (in aqueous ethanol/methanol) and **$\\text{LiAlH}_4$** (in dry ether) deliver hydride ($\\text{H}^-$) to $\\text{C}^{\\delta+}$, reducing **aldehydes $\\rightarrow 1^\\circ$ alcohols** and **ketones $\\rightarrow 2^\\circ$ alcohols** ($\\text{CH}_3\\text{CHO} + 2[\\text{H}] \\rightarrow \\text{CH}_3\\text{CH}_2\\text{OH}$; $\\text{CH}_3\\text{COCH}_3 + 2[\\text{H}] \\rightarrow \\text{CH}_3\\text{CH(OH)CH}_3$).\n• **Addition of $\\text{HCN}$ / $\\text{KCN}$ Catalyst (`C-11-E-45b`, `C-11-E-46`, Model Paper MCQs 22 & 46!):** Pure anhydrous $\\text{HCN}$ is both a toxic gas and too weak an acid to provide enough $\\text{CN}^-$ nucleophile on its own. Therefore chemists react the carbonyl compound with **$\\text{HCN}$ using $\\text{KCN}$ (or $\\text{NaCN} + \\text{HCl/H}_2\\text{SO}_4$)** at mildly alkaline pH ($\\approx 8\\text{–}9$) to generate free **$: \\text{C}\\equiv\\text{N}^-$ ions**, forming a **hydroxynitrile (cyanohydrin)** with **$+1$ extra carbon atom**:\n  - *Ethanal $\\rightarrow$ 2-hydroxypropanenitrile:* $\\text{CH}_3\\text{CHO} + \\text{HCN} \\xrightarrow{\\text{KCN}} \\text{CH}_3\\text{CH(OH)CN}$ (acid hydrolysis yields **lactic acid**, 2-hydroxypropanoic acid—**Model Paper MCQ 46!**).\n  - *Propanone $\\rightarrow$ 2-hydroxy-2-methylpropanenitrile:* $\\text{CH}_3\\text{COCH}_3 + \\text{HCN} \\xrightarrow{\\text{KCN}} \\text{(CH}_3)_2\\text{C(OH)CN}$ (**Model Paper MCQ 22!**).\n  **Exact Two-Step Mechanism (`C-11-E-46`):**\n  - **Step 1 (Slow Nucleophilic Attack):** The carbon lone pair of **$: \\text{C}\\equiv\\text{N}^-$** attacks electrophilic **$\\text{C}^{\\delta+}$** of $\\text{C=O}$ while the $\\text{C=O}$ $\\pi$-bond breaks heterolytically onto electronegative oxygen, creating a tetrahedral **alkoxide intermediate** ($\\text{RCH(CN)–O:}^-$).\n  - **Step 2 (Fast Protonation):** The negatively charged **alkoxide oxygen lone pair** abstracts $\\text{H}^+$ from an undissociated **$\\text{H–CN}$** (or $\\text{H}_2\\text{O}$) molecule, yielding the neutral **hydroxynitrile** and regenerating **$\\text{CN}^-$** to keep the catalytic cycle turning!',
          ],
          analogyTitle: 'Bouncer Gate vs. Open Doorway',
          analogyPoints: [
            '**Aldehyde:** Has a tiny hydrogen atom on one side—nucleophiles walk straight through the open doorway onto $\\text{C}^{\\delta+}$.',
            '**Ketone:** Has two bulky $+I$ alkyl bodyguards crowding $\\text{C}^{\\delta+}$ AND donating electrons that tone down its positive attraction.',
          ],
          keyTakeaways: [
            '**Aldehyde vs. Ketone Prep:** Use **immediate distillation** for $1^\\circ \\to$ aldehyde so it escapes before oxidizing to $\\text{RCOOH}$; $2^\\circ \\to$ ketone resists mild further oxidation.',
            '**HCN Catalysis:** Must use **$\\text{KCN}$ (or $\\text{NaCN}$ + acid)** because pure $\\text{HCN}$ barely ionizes to $: \\text{CN}^-$.',
            '**Chain Extension:** Every cyanohydrin gains **1 carbon atom** and converts to an **$\\alpha$-hydroxy acid** (e.g., lactic acid) upon dilute acid hydrolysis!',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 19.1',
          diagramId: 'u19-carbonyl-additions-tests',
          title: 'Carbonyl Polarity, Curved-Arrow HCN Mechanism & Complete Diagnostic Test Suite',
          caption: 'Follow the red curved arrows closely: electrons ALWAYS flow from lone pair/π-bond to electrophilic center (never from H⁺!).',
        },
      ],
    },
    {
      id: '19.2',
      sectionCode: 'Section 19.2',
      title: 'Qualitative Carbonyl Deduction: 2,4-DNPH, Tollens’/Fehling’s Mild Oxidation & Iodoform Test',
      sloRefs: ['C-11-E-47', 'C-11-E-48', 'C-11-E-49'],
      blocks: [
        {
          type: 'lecture',
          title: 'Three Complementary Diagnostic Tests That Identify Any Unknown Carbonyl Sample on Sight',
          paragraphs: [
            'To identify an unknown carbonyl liquid systematically on FBISE exams (`C-11-E-47`, `C-11-E-48`, `C-11-E-49`, **Model Paper MCQ 50**), apply these three reactions in logical sequence:',
            '**Step 1 · Confirm a Carbonyl Group ($\\text{C=O}$) Using 2,4-DNPH (`C-11-E-47`):**\nWarming *any* aldehyde OR ketone (even unreactive ketones!) with **2,4-dinitrophenylhydrazine (2,4-DNPH / Brady’s reagent)** in acidic methanol triggers an acid-catalyzed **condensation (addition–elimination)** removing $\\text{H}_2\\text{O}$:\n$$\\text{R}_1\\text{R}_2\\text{C=O} + \\text{H}_2\\text{N–NH–C}_6\\text{H}_3(\\text{NO}_2)_2 \\xrightarrow{\\text{H}^+} \\text{R}_1\\text{R}_2\\text{C=N–NH–C}_6\\text{H}_3(\\text{NO}_2)_2\\downarrow\\text{ (yellow/orange ppt)} + \\text{H}_2\\text{O}$$\nA bright **yellow or orange-red precipitate** of a **2,4-dinitrophenylhydrazone** immediately proves an aldehyde or ketone (note: carboxylic acids and esters give *no* precipitate!). Filtering, purifying, and measuring the sharp melting point of this crystalline hydrazone pinpoints the exact carbonyl molecule against literature tables.',
            '**Step 2 · Distinguish Aldehyde vs. Ketone via Mild Oxidation (`C-11-E-48`, Model Paper MCQ 50!):**\nBecause aldehydes retain an easily oxidizable **carbonyl $\\text{C–H}$ bond** while ketones only have strong $\\text{C–C}$ bonds attached to $\\text{C=O}$, **aldehydes are oxidized effortlessly even by ultra-mild reagents**, whereas **ketones remain completely unchanged**:\n1. **Tollens’ Reagent (Ammoniacal Silver Nitrate, $[\\text{Ag(NH}_3)_2]^+_{(aq)}$ in $\\text{OH}^-$):** Warming an aldehyde reduces $\\text{Ag}^+$ to pure metallic silver coating the clean glass test tube as a gleaming **silver mirror** (**Model Paper MCQ 50**: distinguishes **propanal** from **propanone**!):\n$$\\text{RCHO} + 2\\,[\\text{Ag(NH}_3)_2]^+_{(aq)} + 3\\,\\text{OH}^-_{(aq)} \\xrightarrow{\\Delta} \\text{RCOO}^-_{(aq)} + \\mathbf{2\\,\\text{Ag}_{(s)}\\downarrow\\text{ (silver mirror)}} + 4\\,\\text{NH}_3 + 2\\,\\text{H}_2\\text{O}$$\n2. **Fehling’s Solution (Alkaline $\\text{Cu}^{2+}$ Complexed with Tartrate Ions):** Warming an *aliphatic* aldehyde reduces deep-blue $\\text{Cu}^{2+}$ ions into a **brick-red precipitate of copper(I) oxide ($\\text{Cu}_2\\text{O}_{(s)}$)**:\n$$\\text{RCHO} + 2\\,\\text{Cu}^{2+}_{(aq)} + 5\\,\\text{OH}^-_{(aq)} \\xrightarrow{\\Delta} \\text{RCOO}^-_{(aq)} + \\mathbf{\\text{Cu}_2\\text{O}_{(s)}\\downarrow\\text{ (brick-red ppt)}} + 3\\,\\text{H}_2\\text{O}$$\n3. **Strong Oxidants (Note Popoff’s Rule for Ketones):** Cold/warm acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ quickly turns **orange $\\rightarrow$ green** with aldehydes (giving $\\text{RCOOH}$), while ketones resist mild oxidation. Under *vigorous prolonged heating* with strong $\\text{KMnO}_4/\\text{H}^+$ or conc. $\\text{HNO}_3$, ketones undergo destructive **$\\text{C–C}$ cleavage (Popoff’s rule: carbonyl stays with the smaller alkyl group)** giving a mixture of smaller carboxylic acids—e.g., $\\text{CH}_3\\text{COCH}_2\\text{CH}_3 + 3[\\text{O}] \\rightarrow 2\\,\\text{CH}_3\\text{COOH}$ and $\\text{CH}_3\\text{COCH}_3 + 3[\\text{O}] \\rightarrow \\text{CH}_3\\text{COOH} + \\text{HCOOH}$.',
            '**Step 3 · Detect a Methyl Carbonyl Group ($\\text{CH}_3\\text{CO–R}$) via Alkaline Iodoform Test (`C-11-E-49`):**\nWarming a carbonyl compound containing a **$\\text{CH}_3\\text{–C(=O)–R}$** unit ($\\text{R} = \\text{H}$ or alkyl/aryl) with **iodine ($\\text{I}_2$) and aqueous sodium hydroxide ($\\text{NaOH}$)** produces a characteristic **pale yellow precipitate of tri-iodomethane (iodoform, $\\text{CHI}_3$)** plus a carboxylate salt with one fewer carbon:\n$$\\text{CH}_3\\text{C(=O)–R} + 3\\,\\text{I}_2 + 4\\,\\text{NaOH} \\xrightarrow{\\Delta} \\mathbf{\\text{CHI}_{3(s)}\\downarrow\\text{ (yellow)}} + \\text{RCOO}^-\\text{Na}^+ + 3\\,\\text{NaI} + 3\\,\\text{H}_2\\text{O}$$\nLook carefully at the stoichiometry difference vs. Unit 18: carbonyl methyls $\\text{CH}_3\\text{CO–R}$ consume **$3\\,\\text{I}_2 + 4\\,\\text{NaOH}$**, whereas methyl alcohols $\\text{CH}_3\\text{CH(OH)–R}$ consume **$4\\,\\text{I}_2 + 6\\,\\text{NaOH}$** because one extra $\\text{I}_2 + 2\\,\\text{NaOH}$ first oxidizes the alcohol to the methyl ketone! Thus **ethanal** is the *only* aldehyde passing iodoform, while **propanone, butanone, and pentan-2-one** pass among ketones (and **propanal / pentan-3-one** fail!).',
          ],
          keyTakeaways: [
            '**Three-Test Decision Tree:** **2,4-DNPH** (orange ppt = carbonyl) $\\to$ **Tollens’ / Fehling’s** (silver mirror / red $\\text{Cu}_2\\text{O}$ = aldehyde) $\\to$ **$\\text{I}_2/\\text{NaOH}$** (yellow $\\text{CHI}_3$ = $\\text{CH}_3\\text{CO–R}$).',
            '**Carbonyl Iodoform Stoichiometry:** **$3\\,\\text{I}_2 + 4\\,\\text{NaOH} \\to \\text{CHI}_3 + \\text{RCOONa} + 3\\,\\text{NaI} + 3\\,\\text{H}_2\\text{O}$**.',
          ],
        },
        {
          type: 'table',
          tableNo: 'Table 19.1',
          title: 'Diagnostic Matrix for Distinguishing Common Carbonyl Isomers',
          headers: ['Compound', '2,4-DNPH', 'Tollens’ (Silver Mirror)', 'Fehling’s (Red Cu₂O)', 'I₂ / NaOH (Yellow CHI₃)'],
          rows: [
            ['Methanal ($\\text{HCHO}$)', 'Yellow/orange ppt', '**Positive** (Silver mirror)', '**Positive** (Brick-red ppt)', 'Negative (no $\\text{CH}_3\\text{CO–}$)'],
            ['Ethanal ($\\text{CH}_3\\text{CHO}$)', 'Yellow/orange ppt', '**Positive** (Silver mirror)', '**Positive** (Brick-red ppt)', '**Positive** (Yellow $\\text{CHI}_3$ + $\\text{HCOO}^-$)'],
            ['Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)', 'Yellow/orange ppt', '**Positive** (Silver mirror)', '**Positive** (Brick-red ppt)', 'Negative (has $\\text{CH}_3\\text{CH}_2\\text{CO–}$)'],
            ['Propanone ($\\text{CH}_3\\text{COCH}_3$)', 'Yellow/orange ppt', 'Negative (no reaction)', 'Negative (no reaction)', '**Positive** (Yellow $\\text{CHI}_3$ + $\\text{CH}_3\\text{COO}^-$)'],
            ['Butanone ($\\text{CH}_3\\text{COCH}_2\\text{CH}_3$)', 'Yellow/orange ppt', 'Negative (no reaction)', 'Negative (no reaction)', '**Positive** (Yellow $\\text{CHI}_3$ + $\\text{C}_2\\text{H}_5\\text{COO}^-$)'],
            ['Pentan-3-one ($\\text{C}_2\\text{H}_5\\text{COC}_2\\text{H}_5$)', 'Yellow/orange ppt', 'Negative (no reaction)', 'Negative (no reaction)', 'Negative (no $\\text{CH}_3\\text{CO–}$)'],
          ],
          caption: 'Propanal and propanone are functional-group isomers (C₃H₆O): Tollens’, Fehling’s, AND Iodoform cleanly separate them!',
        },
      ],
    },
    {
      id: '19.3',
      sectionCode: 'Section 19.3',
      title: 'Carboxylic Acids & Esters: Preparations, Acidity, Esterification Mechanism & Hydrolysis Contrast',
      sloRefs: ['C-11-E-50', 'C-11-E-51', 'C-11-E-52', 'C-11-E-53'],
      blocks: [
        {
          type: 'lecture',
          title: 'Resonance-Stabilized Acidity, Nitrile/Ester Routes to Acids & Complete Acid vs. Alkali Hydrolysis',
          paragraphs: [
            '**Carboxylic acids ($\\text{R–COOH}$)** pair a carbonyl and hydroxyl group on the same carbon, making them far stronger acids ($\\text{p}K_a \\approx 4.8$) than water ($15.7$) or alcohols ($16\\text{–}18$). Why? Losing $\\text{H}^+$ produces a **carboxylate anion ($\\text{R–COO}^-$)** in which the negative charge is **delocalized equally over two electronegative oxygen atoms** via resonance ($\\text{R–C(=O)–O}^- \\leftrightarrow \\text{R–C(O}^-\\text{)=O}$). Dispersing charge across two oxygens stabilizes $\\text{RCOO}^-$ dramatically, allowing carboxylic acids to react cleanly even with weak **carbonates and bicarbonates**—a classic diagnostic distinction from alcohols and phenols!',
            '**Three Synthetic Routes to Carboxylic Acids (`C-11-E-50`, Model Paper MCQ 6 & Sec B Q6 OR!):**\n• **(a) Vigorous Reflux Oxidation:** Refluxing a $1^\\circ$ alcohol or aldehyde with **excess acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ or $\\text{KMnO}_4$**: $\\text{CH}_3\\text{CH}_2\\text{OH} + 2[\\text{O}] \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+,\\;\\text{reflux}} \\text{CH}_3\\text{COOH} + \\text{H}_2\\text{O}$.\n• **(b) Hydrolysis of Nitriles (`C-11-E-50b`, Model Paper MCQ 6!):** Refluxing an alkyl nitrile ($\\text{R–C}\\equiv\\text{N}$) extends the parent halogenoalkane chain by $+1$ carbon and converts $-\\text{CN}$ into $-\\text{COOH}$:\n  - *With dilute mineral acid (e.g., $\\text{HCl}_{(aq)}$ / $\\text{H}_2\\text{SO}_4$, reflux):* $\\text{CH}_3\\text{CN} + 2\\,\\text{H}_2\\text{O} + \\text{HCl} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COOH} + \\text{NH}_4\\text{Cl}$.\n  - *With dilute alkali ($\\text{NaOH}_{(aq)}$, reflux) **followed by acidification** (dil. $\\text{HCl}$):* Heating in base yields the carboxylate salt + $\\text{NH}_3$ gas ($\\text{CH}_3\\text{CN} + \\text{NaOH} + \\text{H}_2\\text{O} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COONa} + \\text{NH}_3\\uparrow$), so **adding dilute $\\text{HCl}$ afterwards** protonates $\\text{CH}_3\\text{COO}^-$ back into free **$\\text{CH}_3\\text{COOH}$**!\n• **(c) Hydrolysis of Esters (`C-11-E-50c`, `C-11-E-53`):** Refluxing an ester ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$) with **dilute $\\text{H}_2\\text{SO}_4$ / $\\text{HCl}$** gives a reversible equilibrium directly ($\\rightleftharpoons \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$), whereas refluxing with **dilute $\\text{NaOH}_{(aq)}$ (saponification)** drives the reaction $100\\%$ forward to sodium ethanoate ($\\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}$), again yielding free **$\\text{CH}_3\\text{COOH}$ upon acidification**!',
            '**Five Core Reactions of Carboxylic Acids (`C-11-E-51`, `C-11-E-52`):**\n• **(a) Redox with Reactive Metals ($\\text{Na, K, Mg, Ca}$):** $2\\,\\text{CH}_3\\text{COOH} + 2\\,\\text{Na} \\rightarrow 2\\,\\text{CH}_3\\text{COONa} + \\text{H}_{2(g)}\\uparrow$ (or $+\\text{Mg} \\rightarrow (\\text{CH}_3\\text{COO})_2\\text{Mg} + \\text{H}_2\\uparrow$).\n• **(b) Neutralization with Alkalis:** $\\text{CH}_3\\text{COOH} + \\text{NaOH}_{(aq)} \\rightarrow \\text{CH}_3\\text{COONa}_{(aq)} + \\text{H}_2\\text{O}$.\n• **(c) Carbonates & Bicarbonates (CO₂ Effervescence Test!):** $2\\,\\text{CH}_3\\text{COOH} + \\text{Na}_2\\text{CO}_3 \\rightarrow 2\\,\\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_{2(g)}\\uparrow$; $\\text{CH}_3\\text{COOH} + \\text{NaHCO}_3 \\rightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_{2(g)}\\uparrow$. (Vigorous fizzing turns limewater milky—proving $-\\text{COOH}$!)\n• **(d) Acid-Catalyzed Esterification (`C-11-E-51d`, `C-11-E-52`):** Warming a carboxylic acid + alcohol + a few drops of **concentrated $\\text{H}_2\\text{SO}_4$** catalyst establishes a sweet/fruity-smelling condensation equilibrium:\n$$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightleftharpoons{\\text{conc. H}_2\\text{SO}_4,\\;\\Delta} \\text{CH}_3\\text{COOC}_2\\text{H}_5\\text{ (ethyl ethanoate)} + \\text{H}_2\\text{O}$$\nHere $\\text{H}^+$ protonates the carbonyl oxygen (raising electrophilicity of $\\text{C}^{\\delta+}$), alcohol oxygen attacks carbon to give a tetrahedral intermediate, an intramolecular proton shift turns $-\\text{OH}$ into a water leaving group, and losing $\\text{H}_2\\text{O}$ + $\\text{H}^+$ produces the ester.\n• **(e) Reduction Exclusively by $\\text{LiAlH}_4$ (`C-11-E-51e`):** Because resonance donation from $-\\text{OH}$ lowers carbonyl electrophilicity, **$\\text{NaBH}_4$ fails**; only **$\\text{LiAlH}_4$ in dry ether** reduces $\\text{RCOOH}$ completely to a $1^\\circ$ alcohol ($\\text{CH}_3\\text{COOH} + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4/\\text{ether}} \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{H}_2\\text{O}$).',
          ],
          keyTakeaways: [
            '**Nitrile & Ester Alkaline Hydrolysis Rule:** Hydrolyzing in $\\text{NaOH}_{(aq)}$ gives the **carboxylate salt** ($\\text{RCOO}^-\\text{Na}^+$)—always state **"followed by acidification ($\\text{HCl}/\\text{H}^+$)"** to obtain the carboxylic acid!',
            '**Diagnostic Acid Test:** Effervescence of $\\text{CO}_2$ with **$\\text{NaHCO}_3 / \\text{Na}_2\\text{CO}_3$** distinguishes carboxylic acids from alcohols.',
            '**Hydride Rule:** Carboxylic acids reduce ONLY with **$\\text{LiAlH}_4$** in dry ether (never $\\text{NaBH}_4$).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 19.2',
          diagramId: 'u19-carboxylic-acids-esters',
          title: 'Carboxylic Acids & Esters: Preparations, Five Core Reactions & Acid/Alkali Hydrolysis',
          caption: 'Trace how alkyl halides (via nitriles), primary alcohols, and esters converge on RCOOH, and why alkaline hydrolysis requires post-acidification.',
        },
        {
          type: 'notebook',
          title: 'Carbonyls, Carboxylic Acids & Esters — Master Reaction Notebook',
          items: [
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CHO} + \\text{HCN}',
              condition: '\\text{KCN catalyst}',
              right: '\\text{CH}_3\\text{CH(OH)CN}\\xrightarrow{\\text{H}_3\\text{O}^+,\\,\\Delta}\\text{CH}_3\\text{CH(OH)COOH}',
              highlight: 'Cyanohydrin (+1 C) → Lactic acid',
            },
            {
              kind: 'chem-eq',
              left: '\\text{RCHO} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\,\\text{OH}^-',
              condition: '\\Delta\\text{ (Tollens’)}',
              right: '\\text{RCOO}^- + 2\\,\\text{Ag}_{(s)}\\downarrow + 4\\,\\text{NH}_3 + 2\\,\\text{H}_2\\text{O}',
              highlight: 'Silver mirror (Aldehydes ONLY)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{RCHO} + 2\\,\\text{Cu}^{2+} + 5\\,\\text{OH}^-',
              condition: '\\Delta\\text{ (Fehling’s)}',
              right: '\\text{RCOO}^- + \\text{Cu}_2\\text{O}_{(s)}\\downarrow + 3\\,\\text{H}_2\\text{O}',
              highlight: 'Brick-red Cu₂O ppt (Aliphatic aldehydes)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CO–R} + 3\\,\\text{I}_2 + 4\\,\\text{NaOH}',
              condition: '\\Delta\\text{ (Iodoform)}',
              right: '\\text{CHI}_{3(s)}\\downarrow + \\text{RCOONa} + 3\\,\\text{NaI} + 3\\,\\text{H}_2\\text{O}',
              highlight: 'Yellow CHI₃ confirms CH₃CO– group',
            },
            {
              kind: 'chem-eq',
              left: '\\text{RCN} + \\text{NaOH}_{(aq)} + \\text{H}_2\\text{O}',
              condition: '\\text{Reflux, then HCl}_{(aq)}',
              right: '(\\text{RCOONa} + \\text{NH}_3) \\xrightarrow{\\text{H}^+} \\text{RCOOH}',
              highlight: 'Nitrile alkali hydrolysis needs acidification!',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}',
              condition: '\\text{conc. H}_2\\text{SO}_4,\\;\\Delta',
              right: '\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}',
              highlight: 'Reversible Fischer esterification',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH}_{(aq)}',
              condition: '\\Delta\\text{ (Saponification)}',
              right: '\\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}',
              highlight: 'Irreversible 100% completion (then H⁺ → RCOOH)',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert — Seven Printing & Mechanism Blunders in Chapter 19!',
          alerts: [
            {
              label: '1. Textbook Page 1 SLO 2 ("oxidation of aldehydes and ketones with HCN")',
              issue: 'Book page 1 misprints SLO 2 as *"oxidation of aldehydes and ketones with HCN, KCN as catalyst, to produce hydroxy nitriles"*.',
              correction: 'HCN addition is **nucleophilic addition**, NOT oxidation! (The official FBISE Assessment Framework `C-11-E-45` rightly writes *"addition/reaction of HCN"*.)',
            },
            {
              label: '2. Textbook Page 3 Same "50°C" Temp for Both Aldehyde & Acid Oxidation',
              issue: 'Section 19.2 prints `K2Cr2O7 + H2SO4 / 50°C` for *both* ethanol $\\rightarrow$ ethanal and ethanal $\\rightarrow$ acetic acid, claiming distillation temperature is *"a little higher than 50°C"*!',
              correction: 'To stop at the aldehyde (e.g., ethanal, b.p. $20.2^\\circ\\text{C}$), use **immediate distillation** with excess alcohol; to push oxidation to **ethanoic acid**, use **continuous reflux** with excess oxidant!',
            },
            {
              label: '3. Textbook Page 4–5 Claim & Page 7 Backwards Protonation Arrow',
              issue: 'Page 4 claims HCN addition directly makes an *"$\\alpha$-hydroxyl acid"* (without mentioning nitrile hydrolysis!), and Page 7 Step 2 draws the curved arrow from $\\text{H}^+$ pointing *onto* $\\text{O}^-$!',
              correction: 'HCN yields a **cyanohydrin**; **acid hydrolysis** of that $-\\text{CN}$ group later yields an $\\alpha$-hydroxy acid (e.g., lactic acid). Always draw curved arrows **starting at the electron source ($\\text{O:}^-$ lone pair) and pointing TO $\\text{H}^+$**!',
            },
            {
              label: '4. Textbook Page 8 Fehling’s Stray `+`, Tollens’ Stoichiometry & Spelling (`Ethyle`, `carbolic`)',
              issue: 'Page 8 prints `CH3CHO + 2Cu2+ + 5OH- + → Cu2O...`, writes only `1 OH-` in Tollens’, and pages 1–12 print `carbolic acids`, `Ethyle acetate`, and skip Table row `(4)`.',
              correction: 'Write clean balanced equations: Fehling’s needs $2\\,\\text{Cu}^{2+} + 5\\,\\text{OH}^- \\rightarrow \\text{Cu}_2\\text{O} + \\text{CH}_3\\text{COO}^- + 3\\,\\text{H}_2\\text{O}$; Tollens’ uses $2[\\text{Ag(NH}_3)_2]^+ + 3\\,\\text{OH}^- \\rightarrow \\text{RCOO}^- + 2\\,\\text{Ag} + 4\\,\\text{NH}_3 + 2\\,\\text{H}_2\\text{O}$.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 19.1 · Carbonyl Isomers (C₄H₈O), Lactic Acid Synthesis & Model Paper Sec B Q6 OR',
          problem:
            '**(a)** Draw all carbonyl structural isomers of $\\text{C}_4\\text{H}_8\\text{O}$ (Textbook Ex Q10) and state how Tollens’ reagent and alkaline $\\text{I}_2$ distinguish them.\n**(b)** Convert **ethanol** into **lactic acid** ($\\text{CH}_3\\text{CH(OH)COOH}$) (Ex Q2(iv) & Model Paper MCQ 46).\n**(c)** *(Model Paper Sec B Q6 OR)* State the **reagents and conditions** to prepare ethanoic acid from **(i) a primary alcohol**, **(ii) an alkyl nitrile**, and **(iii) ethyl ethanoate**.',
          steps: [
            '**(a) Carbonyl isomers of $\\text{C}_4\\text{H}_8\\text{O}$:**\n• *Aldehydes:* **Butanal** ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CHO}$) and **2-methylpropanal** ($\\text{(CH}_3)_2\\text{CHCHO}$).\n• *Ketone:* **Butanone** ($\\text{CH}_3\\text{COCH}_2\\text{CH}_3$).\n*Differentiation:* Both aldehydes form a **silver mirror** with Tollens’ reagent; **butanone** gives no mirror, yet uniquely gives a **yellow precipitate of $\\text{CHI}_3$** with $\\text{I}_2/\\text{NaOH}$ (since neither butanal nor 2-methylpropanal contains $\\text{CH}_3\\text{CO–}$!).',
            '**(b) Ethanol $\\rightarrow$ Lactic acid (3 clean steps):**\n1. *Controlled oxidation (distill):* $\\text{CH}_3\\text{CH}_2\\text{OH} + [\\text{O}] \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+,\\;\\text{distill}} \\text{CH}_3\\text{CHO} + \\text{H}_2\\text{O}$.\n2. *Nucleophilic addition ($+1\\text{ C}$):* $\\text{CH}_3\\text{CHO} + \\text{HCN} \\xrightarrow{\\text{KCN}} \\text{CH}_3\\text{CH(OH)CN}$ (`ethanal cyanohydrin`).\n3. *Acid hydrolysis:* $\\text{CH}_3\\text{CH(OH)CN} + 2\\,\\text{H}_2\\text{O} + \\text{HCl} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH(OH)COOH}\\text{ (lactic acid)} + \\text{NH}_4\\text{Cl}$.',
            '**(c) Three Syntheses of Ethanoic Acid (Sec B Q6 OR):**\n(i) Heat ethanol under **reflux** with excess **acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ or $\\text{KMnO}_4$** ($\\text{H}_2\\text{SO}_4$).\n(ii) Heat **ethanenitrile ($\\text{CH}_3\\text{CN}$)** under reflux with **dilute $\\text{HCl}/\\text{H}_2\\text{SO}_4$** (OR with **dilute $\\text{NaOH}_{(aq)}$ followed by acidification with dil. $\\text{HCl}$**).\n(iii) Heat **ethyl ethanoate** under reflux with **dilute $\\text{H}_2\\text{SO}_4$** (OR reflux with **dilute $\\text{NaOH}_{(aq)}$ followed by acidification**).',
          ],
          answer: 'Three C₄H₈O carbonyl isomers separated cleanly by Tollens’ + iodoform; lactic acid synthesized via ethanal cyanohydrin; ethanoic acid prepared by reflux oxidation, nitrile hydrolysis, or ester hydrolysis.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 19 Master Summary — Carbonyls, Carboxylic Acids & Esters (SLOs C-11-E-44 to E-53)',
    headers: ['Reaction / Test', 'Reagent & Exact Conditions', 'Product / Diagnostic Observation'],
    rows: [
      [
        'Alcohol Oxidation',
        'Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ / $\\text{KMnO}_4$ (**distill** vs. **reflux**)',
        '$1^\\circ$ distill $\\rightarrow$ aldehyde; $1^\\circ$ reflux $\\rightarrow$ acid; $2^\\circ \\rightarrow$ ketone (orange $\\to$ green).',
      ],
      [
        'Nucleophilic Addition (HCN)',
        '$\\text{HCN} + \\text{KCN}$ catalyst (or $\\text{NaCN}/\\text{HCl}$)',
        'Two-step $: \\text{CN}^-$ attack + protonation $\\rightarrow$ **cyanohydrin** ($+1\\text{ C}$).',
      ],
      [
        'Carbonyl Detection & ID',
        '**2,4-DNPH**; **Tollens’** / **Fehling’s**; **$\\text{I}_2/\\text{NaOH}$**',
        'Orange ppt ($\\text{C=O}$); Silver mirror / red $\\text{Cu}_2\\text{O}$ (aldehydes); Yellow $\\text{CHI}_3$ ($\\text{CH}_3\\text{CO–}$).',
      ],
      [
        'Carboxylic Acid Syntheses',
        '$1^\\circ$ alcohol reflux; **nitrile/ester** + dil. acid OR **dil. alkali then $\\text{H}^+$**',
        'Alkaline hydrolysis makes $\\text{RCOO}^-\\text{Na}^+$, so **acidify** to liberate $\\text{RCOOH}$!',
      ],
      [
        'Acid Reactions & Esters',
        '$\\text{Na},\\;\\text{NaOH},\\;\\text{NaHCO}_3$; $\\text{ROH}$ + conc. $\\text{H}_2\\text{SO}_4$; **$\\text{LiAlH}_4$**',
        '$\\text{CO}_2\\uparrow$ proves $-\\text{COOH}$; ester equilibrium ($\\rightleftharpoons$) vs. alkali saponification ($\\rightarrow$).',
      ],
    ],
  },
  quiz: [
    {
      id: 'u19-q1',
      question: '*(FBISE Model Paper MCQ 6)* Which reagents convert a **nitrile** ($\\text{R–CN}$) into a **carboxylic acid**?',
      options: [
        'Concentrated $\\text{H}_2\\text{SO}_4$ at room temperature',
        'Dilute acid OR dilute alkali (heat) followed by acidification',
        '$\\text{NaBH}_4$ in aqueous ethanol',
        'Aqueous $\\text{AgNO}_3$ in ethanol',
      ],
      correctIndex: 1,
      explanation: 'Nitriles hydrolyze under reflux with dilute mineral acid directly to $\\text{RCOOH}$, OR with dilute alkali to $\\text{RCOO}^-$, which must then be acidified ($\\text{HCl}$) to isolate free $\\text{RCOOH}$.',
    },
    {
      id: 'u19-q2',
      question: '*(FBISE Model Paper MCQ 46)* Ethanal reacts with $\\text{HCN}$ (in the presence of $\\text{KCN}$ catalyst) and the resulting product is hydrolyzed with dilute acid to synthesize **lactic acid**. What is the **intermediate** formed right after $\\text{HCN}$ addition?',
      options: [
        'Ethyl methanoate',
        'Ethanal cyanohydrin (2-hydroxypropanenitrile)',
        'Propanoic acid',
        '2,4-Dinitrophenylhydrazone',
      ],
      correctIndex: 1,
      explanation: 'Nucleophilic addition of $: \\text{CN}^-$ to ethanal followed by protonation forms ethanal cyanohydrin ($\\text{CH}_3\\text{CH(OH)CN}$), whose nitrile group hydrolyzes to $-\\text{COOH}$ giving lactic acid ($\\text{CH}_3\\text{CH(OH)COOH}$).',
    },
    {
      id: 'u19-q3',
      question: '*(FBISE Model Paper MCQ 50)* Which reagent cleanly distinguishes **propanal** from **propanone** in one step?',
      options: [
        '2,4-Dinitrophenylhydrazine (2,4-DNPH)',
        'Sodium borohydride ($\\text{NaBH}_4$)',
        'Tollens’ reagent ($[\\text{Ag(NH}_3)_2]^+ / \\text{OH}^-$)',
        'Concentrated $\\text{H}_2\\text{SO}_4$',
      ],
      correctIndex: 2,
      explanation: '2,4-DNPH and $\\text{NaBH}_4$ react with BOTH aldehydes and ketones. Tollens’ reagent oxidizes propanal (aldehyde) to give a gleaming silver mirror while propanone (ketone) gives no reaction.',
    },
    {
      id: 'u19-q4',
      question: '*(Textbook Ex Q1-iv)* Which of the following carbonyl compounds will **NOT** give a yellow precipitate of $\\text{CHI}_3$ with alkaline iodine ($\\text{I}_2/\\text{NaOH}$)?',
      options: [
        'Ethanal ($\\text{CH}_3\\text{CHO}$)',
        'Propanone ($\\text{CH}_3\\text{COCH}_3$)',
        'Butanone ($\\text{CH}_3\\text{COCH}_2\\text{CH}_3$)',
        'Pentan-3-one ($\\text{CH}_3\\text{CH}_2\\text{COCH}_2\\text{CH}_3$)',
      ],
      correctIndex: 3,
      explanation: 'The iodoform test requires a $\\text{CH}_3\\text{CO–}$ group attached directly to the carbonyl carbon. Pentan-3-one has two ethyl groups ($\\text{C}_2\\text{H}_5\\text{COC}_2\\text{H}_5$) and lacks $\\text{CH}_3\\text{CO–}$.',
    },
    {
      id: 'u19-q5',
      question: '*(Textbook Ex Q1-v)* Which statement accurately compares how aldehydes and ketones react with **$\\text{NaBH}_4$** and **Tollens’ reagent**?',
      options: [
        'Both react with $\\text{NaBH}_4$ AND both give a silver mirror with Tollens’ reagent.',
        'Both react with $\\text{NaBH}_4$, whereas **aldehydes ONLY** reduce Tollens’ reagent.',
        'Ketones ONLY react with both reagents.',
        'Neither aldehydes nor ketones react with $\\text{NaBH}_4$.',
      ],
      correctIndex: 1,
      explanation: 'Both aldehydes and ketones undergo nucleophilic hydride reduction with $\\text{NaBH}_4$ (yielding $1^\\circ$ and $2^\\circ$ alcohols), whereas only aldehydes are oxidized by mild Tollens’ reagent.',
    },
    {
      id: 'u19-q6',
      question: 'Which reducing agent is required to reduce **ethanoic acid ($\\text{CH}_3\\text{COOH}$)** directly to **ethanol**?',
      options: [
        'Aqueous $\\text{NaBH}_4$',
        'Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$',
        '$\\text{LiAlH}_4$ in dry ether (followed by dilute acid)',
        'Fehling’s solution',
      ],
      correctIndex: 2,
      explanation: 'Carboxylic acids resist weak $\\text{NaBH}_4$ and require the strong reducing agent $\\text{LiAlH}_4$ in dry anhydrous ether.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 4,
      question: '*(FBISE Model Paper Sec B Q6 OR · SLOs C-11-E-50, E-52, E-53)* **(a)** Outline how **ethanoic acid** can be synthesized from (i) **ethanol** and (ii) **ethanenitrile ($\\text{CH}_3\\text{CN}$)**, stating reagents and conditions. **(b)** Explain why **alkali-catalyzed hydrolysis** of ethyl ethanoate gives a higher conversion to ethanoate/ethanoic acid than acid-catalyzed hydrolysis.',
      modelAnswer: [
        '**(a) Two Syntheses of Ethanoic Acid (2 marks):**\n(i) *From ethanol:* Heat under **reflux** with excess **acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ (or $\\text{KMnO}_4$)**: $\\text{CH}_3\\text{CH}_2\\text{OH} + 2[\\text{O}] \\rightarrow \\text{CH}_3\\text{COOH} + \\text{H}_2\\text{O}$.\n(ii) *From ethanenitrile:* Heat under **reflux** with **dilute $\\text{HCl}_{(aq)}$** ($\\text{CH}_3\\text{CN} + 2\\,\\text{H}_2\\text{O} + \\text{HCl} \\rightarrow \\text{CH}_3\\text{COOH} + \\text{NH}_4\\text{Cl}$), OR reflux with **dilute $\\text{NaOH}_{(aq)}$ followed by acidification** with dilute mineral acid.',
        '**(b) Ester Hydrolysis Contrast (2 marks):** Dilute acid hydrolysis ($\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$) is **reversible** and stops at equilibrium. Heating with **dilute $\\text{NaOH}_{(aq)}$** removes the carboxylic acid continuously as a stable **sodium ethanoate salt** ($\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\rightarrow \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}$), driving the reaction irreversibly to **100% completion**; subsequent acidification yields free $\\text{CH}_3\\text{COOH}$.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '*(SLOs C-11-E-45, E-46, E-47, E-48, E-49)* **(a)** Trace the **two-step nucleophilic addition mechanism** of $\\text{HCN}$ (using $\\text{KCN}$ catalyst) with **propanone**, showing partial charges, lone pairs, and proper curved arrows. **(b)** Explain why **ethanal** is more reactive toward nucleophilic attack than **propanone**. **(c)** Describe chemical tests with balanced equations to distinguish **ethanal** from **propanal** and **propanal** from **propanone**.',
      modelAnswer: [
        '**(a) Propanone + HCN Mechanism (2 marks):**\n• *Step 1 (Slow):* Nucleophilic $: \\text{C}\\equiv\\text{N}^-$ donates its carbon lone pair to $\\text{C}^{\\delta+}$ of $\\text{CH}_3\\text{C}^{\\delta+}(=\\text{O}^{\\delta-})\\text{CH}_3$, while the $\\pi$-bond shifts onto oxygen to form the tetrahedral alkoxide ion $\\text{(CH}_3)_2\\text{C(CN)O:}^-$.\n• *Step 2 (Fast):* A lone pair on $\\text{O:}^-$ abstracts $\\text{H}^+$ from $\\text{H–CN}$, forming **2-hydroxy-2-methylpropanenitrile** ($\\text{(CH}_3)_2\\text{C(OH)CN}$) and regenerating $\\text{CN}^-$.',
        '**(b) Reactivity Explanation (2 marks):** Propanone carries **two electron-donating ($+I$) methyl groups** that diminish the $\\delta+$ charge on carbonyl carbon AND create greater **steric crowding**, whereas ethanal has only one methyl group and a tiny hydrogen atom.',
        '**(c) Chemical Distinctions (2 marks):**\n• *Ethanal vs. Propanal:* Warm with **$\\text{I}_2 + \\text{NaOH}_{(aq)}$**; **ethanal** contains $\\text{CH}_3\\text{CO–}$ and yields a **yellow $\\text{CHI}_3$ precipitate** ($\\text{CH}_3\\text{CHO} + 3\\,\\text{I}_2 + 4\\,\\text{NaOH} \\rightarrow \\text{CHI}_3\\downarrow + \\text{HCOONa} + 3\\,\\text{NaI} + 3\\,\\text{H}_2\\text{O}$), whereas propanal gives no precipitate.\n• *Propanal vs. Propanone:* Warm with **Tollens’ reagent** ($[\\text{Ag(NH}_3)_2]^+/\\text{OH}^-$); **propanal** reduces $\\text{Ag}^+$ to a **silver mirror** ($\\text{C}_2\\text{H}_5\\text{CHO} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\,\\text{OH}^- \\rightarrow \\text{C}_2\\text{H}_5\\text{COO}^- + 2\\,\\text{Ag}\\downarrow + 4\\,\\text{NH}_3 + 2\\,\\text{H}_2\\text{O}$), whereas propanone shows no reaction.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Carbonyl Reactivity Order', subterm: 'HCHO > RCHO > RCOR′ (+I and steric factors)', sectionId: '19.1' },
    { term: 'Cyanohydrin Nucleophilic Addition', subterm: 'HCN + KCN mechanism on ethanal and propanone', sectionId: '19.1' },
    { term: '2,4-DNPH Test (Brady’s Reagent)', subterm: 'yellow/orange hydrazone precipitate for C=O', sectionId: '19.2' },
    { term: 'Tollens’ & Fehling’s Tests', subterm: 'silver mirror & brick-red Cu2O for aldehydes', sectionId: '19.2' },
    { term: 'Iodoform Test (Carbonyls)', subterm: 'CH3CO-R + 3 I2 + 4 NaOH → yellow CHI3', sectionId: '19.2' },
    { term: 'Carboxylic Acid Preparations', subterm: '1° alcohol reflux, nitrile & ester hydrolysis', sectionId: '19.3' },
    { term: 'Esterification & Saponification', subterm: 'acid equilibrium vs alkaline complete hydrolysis', sectionId: '19.3' },
  ],
};
