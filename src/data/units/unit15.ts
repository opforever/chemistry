import { BookUnit } from '../../types/book';

export const unit15: BookUnit = {
  unitNumber: 15,
  domain: 'Domain E · Organic Chemistry',
  title: 'Organic Chemistry',
  subtitle: 'Catenation, Structural Representations, Functional Groups, IUPAC Nomenclature, Reaction Mechanisms & Structural Isomerism',
  overview:
    'In the **official FBISE Assessment Framework**, **all twelve SLOs of Unit 15 (`C-11-E-01` through `C-11-E-12`) are 100% Summative Theory**—none are excluded! Organic chemistry forms the gateway to the entire Domain E sequence (Units 15–21). You will build complete mastery from first principles: why carbon’s unique **catenation** and tetravalency generate millions of compounds (`C-11-E-01..02`), how to translate fluently among **general, empirical, molecular, condensed, structural, displayed, skeletal, and 3D wedge–dash representations** (`C-11-E-03, E-06`), how to recognize **functional groups and homologous series** (`C-11-E-04`), how to name and draw any **aliphatic organic compound under systematic IUPAC rules** (`C-11-E-05`), how to distinguish **saturated vs. unsaturated hydrocarbons** (`C-11-E-07`), how **homolytic vs. heterolytic fission**, **electrophiles vs. nucleophiles**, and **five core reaction mechanisms** really push electrons (`C-11-E-08..11`), and how **five structural isomerism classes** transform identical molecular formulas into totally different substances (`C-11-E-12`). Several critical textbook printing errors—including `2-chloroethane` for 2-chloropropane, unbalanced methanol oxidation, and a backwards curved arrow on ethene—are explicitly flagged and corrected.',
  slos: [
    {
      code: 'C-11-E-01',
      statement: 'Define catenation and relate it to the vast diversity and structural versatility of carbon compounds.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-02',
      statement: 'Recognize that hydrocarbons are made up of carbon and hydrogen only, and that alkanes are simple hydrocarbons with no functional group.',
      cognitive: 'K',
    },
    {
      code: 'C-11-E-03',
      statement: 'Recognize a functional group and homologous series; identify, write, and interpret general, structural, condensed, displayed, skeletal, and 3D chemical formulae of organic compounds.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-04',
      statement: 'Classify organic compounds by functional group (alkanes, alkenes, alkynes, haloalkanes, alcohols, ethers, aldehydes, ketones, carboxylic acids, esters, acyl chlorides, amides, amines, nitriles) and recall their homologous trends.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-05',
      statement: 'Apply IUPAC nomenclature rules to name and draw aliphatic organic compounds (alkanes, alkenes, alkynes, halogenoalkanes, alcohols, aldehydes, ketones, carboxylic acids, esters, amines, amides, nitriles, ethers).',
      cognitive: 'A',
    },
    {
      code: 'C-11-E-06',
      statement: 'Determine empirical and molecular formulae from structural/displayed/skeletal representations and quantitative combustion or percentage-composition data.',
      cognitive: 'A',
    },
    {
      code: 'C-11-E-07',
      statement: 'Distinguish saturated and unsaturated hydrocarbons structurally and chemically, and count sigma (σ) and pi (π) bonds.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-08',
      statement: 'Explain homolytic and heterolytic covalent bond fission and the formation of free radicals vs. carbocations/carbanions.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-09',
      statement: 'Identify free radicals, electrophiles, and nucleophiles in organic reaction mechanisms.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-10',
      statement: 'Explain free-radical initiation, propagation, and termination steps (e.g., alkane halogenation) using correct arrow conventions.',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-11',
      statement: 'Classify organic reactions (addition, substitution, elimination, hydrolysis, condensation/esterification, oxidation, reduction, dehydration, polymerization) and write core mechanisms ($S_N$, elimination, electrophilic addition).',
      cognitive: 'U',
    },
    {
      code: 'C-11-E-12',
      statement: 'Explain structural isomerism (chain, position, functional group, metamerism, tautomerism) and write isomers for given molecular formulae.',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [],
  sections: [
    {
      id: '15.1',
      sectionCode: 'Section 15.1',
      title: 'Catenation, Hydrocarbons & The Seven Chemical Formula Representations',
      sloRefs: ['C-11-E-01', 'C-11-E-02', 'C-11-E-03', 'C-11-E-06', 'C-11-E-07'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why Carbon Builds Chemistry’s Largest Universe—And How Chemists Draw It',
          paragraphs: [
            'Why does one single element—**carbon**—form over 20 million documented compounds, outnumbering all other 117 elements combined? The secret (`C-11-E-01`) lies in **catenation**: the remarkable self-linking ability of carbon atoms to join repeatedly with one another via strong, non-polar covalent single ($\\text{C–C}$, $347\\text{ kJ mol}^{-1}$), double ($\\text{C=C}$), or triple ($\\text{C}\\equiv\\text{C}$) bonds to form **open straight chains, branched chains, and closed rings**. Three atomic features make carbon the undisputed champion of catenation: **(1) Tetravalency** ($4$ valence electrons in $2s^22p^2$ allow up to 4 stable bonds per atom), **(2) Small atomic radius ($77\\text{ pm}$)** ensuring tight, high-energy orbital overlap (compare $\\text{Si–Si}$ at $226\\text{ kJ mol}^{-1}$—much weaker, so silicon chains snap rapidly), and **(3) Intermediate electronegativity ($2.55$)** enabling strong bonds to $\\text{H, O, N, S}$, and halogens alike (FBISE Model Paper MCQ 31 tests catenation directly!).',
            'At the foundation of organic chemistry (`C-11-E-02`) stand **hydrocarbons**: compounds composed **exclusively of carbon and hydrogen atoms**. They divide into two great families (`C-11-E-07`): **(1) Saturated hydrocarbons (alkanes and cycloalkanes)** containing *only* $\\text{C–C}$ and $\\text{C–H}$ single **$\\sigma$-bonds**—every carbon holds the maximum possible hydrogen atoms; and **(2) Unsaturated hydrocarbons (alkenes, alkynes, and arenes)** containing at least one $\\text{C=C}$ double bond ($1\\sigma + 1\\pi$) or $\\text{C}\\equiv\\text{C}$ triple bond ($1\\sigma + 2\\pi$). Notice the key structural definition of **alkanes**: they are the **simplest hydrocarbons having NO functional group**—merely an unreactive $\\text{C–C}$ / $\\text{C–H}$ $\\sigma$-bond skeleton.',
            'Because organic molecules have the same atoms connected in different 3D architectures, chemists need **seven complementary ways to write chemical formulae** (`C-11-E-03`, `C-11-E-06`). Using **butane** and **lactic acid / ethanol** as benchmarks:\n• **General Formula:** Defines an entire *homologous series* algebraically (e.g., $\\text{C}_n\\text{H}_{2n+2}$ for acyclic alkanes, $\\text{C}_n\\text{H}_{2n}$ for alkenes/cycloalkanes, $\\text{C}_n\\text{H}_{2n-2}$ for alkynes).\n• **Empirical Formula:** The **simplest whole-number ratio** of atoms present. For butane ($\\text{C}_4\\text{H}_{10}$), divide by $2 \\Rightarrow \\text{C}_2\\text{H}_5$; for glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$), divide by $6 \\Rightarrow \\text{CH}_2\\text{O}$; whereas for **ethanol** ($\\text{C}_2\\text{H}_6\\text{O}$), since $2:6:1$ cannot simplify further, **empirical formula = molecular formula** (FBISE Model Paper MCQ 17!).\n• **Molecular Formula:** Exact count of each atom in one molecule ($\\text{C}_4\\text{H}_{10}$, $\\text{C}_6\\text{H}_{12}\\text{O}_6$). Link: $\\text{Molecular Formula} = n \\times (\\text{Empirical Formula})$, where $n = M_{\\text{molar}} / M_{\\text{empirical}}$.\n• **Structural Formula:** Explicitly shows how groups of atoms bond carbon-by-carbon without drawing every single $\\text{C–H}$ line, distinguishing isomers instantly: $\\text{CH}_3\\text{–CH}_2\\text{–CH}_2\\text{–CH}_3$ (butane) vs. $\\text{CH}_3\\text{–CH(CH}_3\\text{)–CH}_3$ (2-methylpropane).\n• **Condensed Formula:** Collapses bonds while keeping atomic order left-to-right: $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_3$ or $\\text{CH}_3(\\text{CH}_2)_2\\text{CH}_3$.\n• **Displayed (Full Structural) Formula:** Draws **every single atom and every covalent bond** ($\\text{C–C}$, $\\text{C–H}$, $\\text{O–H}$). Crucial for counting $\\sigma$ and $\\pi$ bonds accurately!\n• **Skeletal Formula:** The sleek zig-zag shorthand of modern organic chemistry! Each **vertex (bend)** and **line endpoint** represents a carbon atom; carbon–carbon bonds are lines, **hydrogen atoms attached to carbon are omitted** (implied to satisfy carbon’s valency $= 4$), while **heteroatoms ($\\text{O, N, Cl}$) and hydrogens attached to heteroatoms ($\\text{–OH, –NH}_2, \\text{–SH}$) MUST be written explicitly**.\n• **3D Formula (Wedge–Dash):** Because $sp^3$ carbon is tetrahedral ($109.5^\\circ$), plain lines lie *in the paper plane*, a **solid wedge** projects *toward you*, and a **dashed wedge** points *away behind the page*—essential whenever a **chiral carbon** (bonded to $4$ different groups) is drawn.',
          ],
          analogyTitle: 'Lego Engineering & Architectural Blueprints',
          analogyPoints: [
            '**Catenation = Lego Studs on 4 Sides:** Carbon’s 4 strong valence links let you snap straight towers, branched trees, or closed rings infinitely without collapsing.',
            '**Formula Types = Zoom Levels on a House:** *Molecular formula* is just the parts list ($4$ walls, $1$ roof); *structural/condensed* is the floor plan; *skeletal* is the fast architect’s wireframe; *3D wedge–dash* is the true perspective model.',
          ],
          keyTakeaways: [
            '**Catenation** peaks at Carbon due to strong $\\text{C–C}$ bonds ($347\\text{ kJ mol}^{-1}$), small size, and tetravalency.',
            '**Hydrocarbons** contain **C and H only**; **alkanes** have **no functional group** and only $\\sigma$-bonds (saturated).',
            '**Skeletal Rule:** Every vertex/end is carbon unless labeled otherwise; implied H on any carbon $= 4 - (\\text{number of drawn bonds to that C})$.',
            '**$\\sigma$-Bond Counting Shortcut:** For any **acyclic** molecule with $N$ total atoms, $\\sigma\\text{-bonds} = N - 1$ (rings add $+1$ per ring closure); each double bond contributes $1\\pi$ and each triple bond contributes $2\\pi$.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 15.1',
          diagramId: 'u15-formula-hierarchy',
          title: 'Seven Organic Chemical Representations — From Empirical Ratio to Skeletal & 3D Geometry',
          caption: 'Master converting seamlessly between empirical, molecular, condensed, displayed, skeletal, and 3D wedge–dash notations.',
        },
        {
          type: 'worked-example',
          title: 'Worked Example 15.1 · Empirical & Molecular Formula + Counting σ/π Bonds & Chiral Carbons (SLO C-11-E-06 & E-07)',
          problem:
            '**(a)** Combustion analysis shows an organic liquid contains $54.5\\%\\text{ C}$, $9.1\\%\\text{ H}$, and $36.4\\%\\text{ O}$ by mass, with molar mass $M = 88.0\\text{ g mol}^{-1}$. Determine its empirical and molecular formulae.\n**(b)** For vinyl allyl ester $\\text{CH}_2=\\text{CH–CH}_2\\text{–C(=O)–O–CH}=\\text{CH}_2$ (Textbook Ex Q1(vii)), count total $\\sigma$- and $\\pi$-bonds.\n**(c)** How many chiral carbons exist in sorbitol, $\\text{HOCH}_2\\text{–(CHOH)}_4\\text{–CH}_2\\text{OH}$ (Textbook Ex Q1(iv))?',
          steps: [
            '**Part (a) Empirical & Molecular Formula:** Assume $100\\text{ g}$ sample: $\\text{mol C} = 54.5 / 12.0 = 4.54$; $\\text{mol H} = 9.1 / 1.01 = 9.01$; $\\text{mol O} = 36.4 / 16.0 = 2.275$. Divide all by $2.275 \\Rightarrow \\text{C}:\\text{H}:\\text{O} = 2.0 : 3.96 : 1.0 \\approx 2:4:1$. Thus **Empirical Formula $= \\text{C}_2\\text{H}_4\\text{O}$** ($M_{\\text{emp}} = 24 + 4 + 16 = 44\\text{ g mol}^{-1}$). Multiplier $n = 88.0 / 44 = 2 \\Rightarrow$ **Molecular Formula $= \\text{C}_4\\text{H}_8\\text{O}_2$** (e.g., ethyl ethanoate or butanoic acid).',
            '**Part (b) Bond Counting in $\\text{CH}_2=\\text{CHCH}_2\\text{COOCH}=\\text{CH}_2$:** First find total atoms: $6\\text{ C} + 8\\text{ H} + 2\\text{ O} = 16\\text{ atoms}$ in an **open-chain (acyclic)** molecule. Any connected acyclic tree of $N$ atoms has exactly $N - 1$ single/first bonds ($\\sigma$-bonds): $16 - 1 = \\mathbf{15\\,\\sigma\\text{-bonds}}$! Check explicitly: $8\\text{ C–H} + 5\\text{ C–C/C–O framework} + 2\\text{ (inside C=O & O–C)}$? Count bond by bond: $\\text{C}_1=\\text{C}_2 (1\\sigma) + \\text{C}_2\\text{–C}_3 (1\\sigma) + \\text{C}_3\\text{–C}_4 (1\\sigma) + \\text{C}_4=\\text{O} (1\\sigma) + \\text{C}_4\\text{–O} (1\\sigma) + \\text{O–C}_5 (1\\sigma) + \\text{C}_5=\\text{C}_6 (1\\sigma) = 7$ backbone $\\sigma$-bonds, plus $8\\text{ C–H }\\sigma\\text{-bonds} = 15\\,\\sigma\\text{-bonds}$! And $\\pi$-bonds $= 2\\,(\\text{C=C}) + 1\\,(\\text{C=O}) = \\mathbf{3\\,\\pi\\text{-bonds}}$.',
            '**Part (c) Chiral Carbons in Sorbitol:** $\\text{C}_1\\text{ (HOCH}_2\\text{–)}$ and $\\text{C}_6\\text{ (–CH}_2\\text{OH)}$ each carry two identical $\\text{H}$ atoms $\\Rightarrow$ *not* chiral. Inspect internal carbons $\\text{C}_2, \\text{C}_3, \\text{C}_4, \\text{C}_5$: each is $\\text{–CH(OH)–}$ bonded to $\\text{–H}$, $\\text{–OH}$, and two unequal top/bottom chains ($\\text{–CH}_2\\text{OH}$ vs. $\\text{–(CHOH)}_3\\text{CH}_2\\text{OH}$, etc.). All $4$ groups differ on $\\text{C}_2, \\text{C}_3, \\text{C}_4, \\text{C}_5 \\Rightarrow$ **4 chiral carbons**!',
          ],
          answer: '(a) Empirical: $\\text{C}_2\\text{H}_4\\text{O}$; Molecular: $\\text{C}_4\\text{H}_8\\text{O}_2$ · (b) $15\\,\\sigma$-bonds, $3\\,\\pi$-bonds · (c) $4$ chiral carbons',
        },
      ],
    },
    {
      id: '15.2',
      sectionCode: 'Section 15.2',
      title: 'Functional Groups, Homologous Series & Mastering IUPAC Nomenclature',
      sloRefs: ['C-11-E-03', 'C-11-E-04', 'C-11-E-05'],
      blocks: [
        {
          type: 'lecture',
          title: 'How One Atom Cluster Dictates Reactivity—And How IUPAC Names Any Molecule Unambiguously',
          paragraphs: [
            'Most reactions in organic chemistry do *not* happen on the stubborn hydrocarbon backbone—they occur at specific reactive sites (`C-11-E-03`, `C-11-E-04`). A **functional group** is an atom, heteroatom, or characteristic bond arrangement within a molecule that **determines its characteristic chemical reactions** (e.g., $\\text{–OH}$ in alcohols, $\\text{–CHO}$ in aldehydes, $\\text{–COOH}$ in carboxylic acids).',
            'A **homologous series** is a family of organic compounds sharing the **same functional group** and **same general formula**, where consecutive members differ strictly by one **methylene unit ($\\text{–CH}_2\\text{–}$, mass $+14.03\\text{ g mol}^{-1}$)**. Consequently, every homologous series shows: **(1) Almost identical chemical properties** (same functional group), and **(2) Smoothly graded physical properties**—boiling point, melting point, and density rise steadily with chain length as London dispersion forces grow, while water solubility of polar alcohols/acids falls as the non-polar alkyl tail lengthens.',
            'To prevent chaos from historic common names (like *wood spirit*, *formic acid*, *acetone*), the **IUPAC System** (`C-11-E-05`) builds every aliphatic compound name mechanically from **four modular parts**: **Secondary Prefix + Word Root + Primary Suffix + Secondary Suffix**:\n1. **Choose the Parent Chain (Root):** Find the longest continuous carbon chain that **contains the principal functional group** and as many multiple bonds ($\\text{C=C}, \\text{C}\\equiv\\text{C}$) as possible. Word roots: $1\\text{ C}=\\text{meth}, 2=\\text{eth}, 3=\\text{prop}, 4=\\text{but}, 5=\\text{pent}, 6=\\text{hex}, 7=\\text{hept}, 8=\\text{oct}, 9=\\text{non}, 10=\\text{dec}$.\n2. **Number for Lowest Locant:** Number from the end giving the **principal functional group** (highest in the priority ladder!) the lowest possible number. Note: **terminal functional groups** ($\\text{–COOH, –CHO, –CN, –CONH}_2, \\text{–COCl}$) are *automatically* $\\text{C}_1$ (their carbon IS part of the parent chain!), so we do not write `-1-oic acid` or `-1-al`. If no suffix functional group exists, give double/triple bonds the lowest locant; in alkanes, choose numbering that yields the **lowest number at the first point of difference** among substituents (e.g., `2,4-dimethylpentane`, FBISE Model Paper MCQ 43).\n3. **Assemble Alphabetically:** List all substituent prefixes (**methyl-, ethyl-, chloro-, bromo-, fluoro-, iodo-, methoxy-, nitro-, hydroxy-**) in **strict alphabetical order**, ignoring multiplicative prefixes (`di-`, `tri-`, `tetra-`) and hyphenated prefixes (`sec-`, `tert-`), though `iso-` counts under `i`! Separate numbers by commas (`,`) and numbers from letters by hyphens (`-`).\n4. **Handle Double-Suffix Vowel Drop:** Whenever a secondary suffix begins with a vowel (`-ol, -al, -one, -oic acid, -oate, -amine, -amide`), **drop the final `-e`** of `-ane/-ene/-yne`: `ethane + ol` $\\to$ **ethanol**; `propene + oic acid` $\\to$ **propenoic acid**. Keep `-e` before consonant suffixes like `-nitrile` (`ethanenitrile`) or `di-`/`tri-` (`ethane-1,2-diol`)!',
          ],
          keyTakeaways: [
            '**Principal Functional Group Priority:** $\\text{–COOH} > \\text{–COOR} > \\text{–COCl} > \\text{–CONH}_2 > \\text{–CN} > \\text{–CHO} > \\text{&gt;C=O} > \\text{–OH} > \\text{–NH}_2 > \\text{C=C} > \\text{C}\\equiv\\text{C}$.',
            '**Always Prefixes (never suffixes):** Halogens (`fluoro/chloro/bromo/iodo-`), ethers (`alkoxy-`), nitro (`nitro-`), alkyl (`methyl/ethyl-`).',
            '**Monosubstituted Cyclic Rule:** Do NOT write `1-` when only one substituent sits on a ring (e.g., `methylcyclohexane`, never `1-methylcyclohexane` or `2-methylcyclohexane`).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 15.2',
          diagramId: 'u15-functional-groups-iupac',
          title: 'The Four-Part IUPAC Naming Engine & Functional Group Priority Order',
          caption: 'Always identify the highest-priority principal functional group first to fix C1, then select the longest chain containing it.',
        },
        {
          type: 'table',
          tableNo: 'Table 15.1',
          title: 'Master Homologous Series, Functional Groups, General Formulae & IUPAC Suffixes (SLO C-11-E-04 & E-05)',
          headers: ['Homologous Class', 'Functional Group', 'General Formula', 'IUPAC Suffix / Prefix', 'Corrected IUPAC Example'],
          rows: [
            ['Alkanes', 'No functional group ($\\text{C–C }\\sigma$)', '$\\text{C}_n\\text{H}_{2n+2}$', 'Suffix: `-ane`', 'Propane ($\\text{CH}_3\\text{CH}_2\\text{CH}_3$)'],
            ['Alkenes', '$\\text{C=C}$ double bond', '$\\text{C}_n\\text{H}_{2n}\\;(n\\ge 2)$', 'Suffix: `-ene`', 'But-1-ene ($\\text{CH}_2=\\text{CHCH}_2\\text{CH}_3$)'],
            ['Alkynes', '$\\text{C}\\equiv\\text{C}$ triple bond', '$\\text{C}_n\\text{H}_{2n-2}\\;(n\\ge 2)$', 'Suffix: `-yne`', 'But-2-yne ($\\text{CH}_3\\text{C}\\equiv\\text{CCH}_3$)'],
            ['Halogenoalkanes', '$\\text{–X}$ ($\\text{F, Cl, Br, I}$)', '$\\text{C}_n\\text{H}_{2n+1}\\text{X}$', 'Prefix: `halo-`', '2-Chloropropane ($\\text{CH}_3\\text{CH(Cl)CH}_3$)'],
            ['Alcohols', '$\\text{–OH}$ (hydroxyl)', '$\\text{C}_n\\text{H}_{2n+1}\\text{OH}$', 'Suffix: `-ol` (prefix: `hydroxy-`)', 'Propan-2-ol ($\\text{CH}_3\\text{CH(OH)CH}_3$)'],
            ['Ethers', '$\\text{R–O–R}^\\prime$ (alkoxy)', '$\\text{C}_n\\text{H}_{2n+2}\\text{O}$ ($n\\ge 2$)', 'Prefix: `alkoxy-` + alkane', 'Methoxyethane ($\\text{CH}_3\\text{OCH}_2\\text{CH}_3$)'],
            ['Aldehydes', '$\\text{–CHO}$ (terminal carbonyl)', '$\\text{C}_n\\text{H}_{2n}\\text{O}$', 'Suffix: `-al` (C is $\\text{C}_1$)', 'Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)'],
            ['Ketones', '$\\text{R–CO–R}^\\prime$ (internal carbonyl)', '$\\text{C}_n\\text{H}_{2n}\\text{O}\\;(n\\ge 3)$', 'Suffix: `-one` (prefix: `oxo-`)', 'Butan-2-one ($\\text{CH}_3\\text{COCH}_2\\text{CH}_3$)'],
            ['Carboxylic acids', '$\\text{–COOH}$ (carboxyl)', '$\\text{C}_n\\text{H}_{2n}\\text{O}_2$', 'Suffix: `-oic acid` (C is $\\text{C}_1$)', 'Propanoic acid ($\\text{CH}_3\\text{CH}_2\\text{COOH}$)'],
            ['Esters', '$\\text{–COOR}^\\prime$', '$\\text{C}_n\\text{H}_{2n}\\text{O}_2\\;(n\\ge 2)$', '`alkyl ...-oate`', 'Methyl ethanoate ($\\text{CH}_3\\text{COOCH}_3$)'],
            ['Acyl chlorides', '$\\text{–COCl}$', '$\\text{C}_n\\text{H}_{2n-1}\\text{OCl}$', 'Suffix: `-oyl chloride`', 'Ethanoyl chloride ($\\text{CH}_3\\text{COCl}$)'],
            ['Amides', '$\\text{–CONH}_2$', '$\\text{C}_n\\text{H}_{2n+1}\\text{NO}$', 'Suffix: `-amide`', 'Propanamide ($\\text{CH}_3\\text{CH}_2\\text{CONH}_2$)'],
            ['Amines ($1^\\circ$)', '$\\text{–NH}_2$ (amino)', '$\\text{C}_n\\text{H}_{2n+1}\\text{NH}_2$', 'Suffix: `-amine` (prefix: `amino-`)', 'Ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$)'],
            ['Nitriles', '$\\text{–C}\\equiv\\text{N}$ (cyano)', '$\\text{C}_n\\text{H}_{2n-1}\\text{N}$', 'Suffix: `-nitrile` (keep `-e`!)', 'Propanenitrile ($\\text{CH}_3\\text{CH}_2\\text{CN}$)'],
          ],
          caption: 'Note how esters count BOTH the alkyl group attached to O (first word) and the acyl carbon chain including C=O (second word ending in -oate).',
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert — Unit 15 Nomenclature & Formula Printing Mistakes',
          alerts: [
            {
              label: 'Textbook Page 13 Table Typos ("2-chloroethane" & Truncated Alcohol)',
              issue: 'In the Functional Group table (p. 13), the haloalkane `CH3CH(Cl)CH3` is misnamed **`2-chloroethane`**, and the alcohol example cuts off mid-formula as **`CH3CH(OH)CH2CH2C`** (missing final `H3`)! Also on p. 22, *butanoic* and *pentanoic* are misspelled `butanioc`/`pentanioc`.',
              correction: '$\\text{CH}_3\\text{CH(Cl)CH}_3$ has a 3-carbon parent chain $\\Rightarrow$ **`2-chloropropane`**. The 5-carbon alcohol formula is $\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_2\\text{CH}_3$ (**`pentan-2-ol`**).',
            },
            {
              label: 'Textbook Page 9 General Formula Index Lower Bound ($n=0$ for Formates/Methanoates)',
              issue: 'Writing esters as $\\text{C}_n\\text{H}_{2n+1}\\text{COOC}_m\\text{H}_{2m+1}$ works only if $n$ can equal $0$ (otherwise it falsely excludes **methyl methanoate**, $\\text{HCOOCH}_3$!).',
              correction: 'Remember that the empirical molecular class formula for saturated **esters** and **carboxylic acids** is simply $\\text{C}_x\\text{H}_{2x}\\text{O}_2$ ($x\\ge 2$ for esters; $x\\ge 1$ for acids).',
            },
            {
              label: 'Textbook Page 33 Exercise Incorrect IUPAC Names & Q1(viii) Option Typo',
              issue: 'Review Q1(viii) prints `4-ethyl-3-methyhex-5-ene` (missing `l` and numbered from the wrong end of the double bond!). And Q2(ix) intentionally tests erroneous names.',
              correction: 'In Q1(viii), number from the vinyl $\\text{CH}_2=\\text{CH–}$ end so the alkene gets $\\text{C}_1$: **`3-ethyl-4-methylhex-1-ene`** (Option D). In Q2(ix): (a) `1-methylpentane` $\\to$ **`hexane`**; (b) `2-ethylbutane` $\\to$ **`3-methylpentane`**; (c) `2-methylcyclohexane` $\\to$ **`methylcyclohexane`**; (d) `3,3-methyl-4-ethylheptane` $\\to$ **`4-ethyl-3,3-dimethylheptane`**.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 15.2 · Drawing & Naming Complex Aliphatic Molecules (SLO C-11-E-05)',
          problem:
            '**(a)** Write the systematic IUPAC name for $\\text{CH}_3\\text{–CH(CH}_3\\text{)–CH}_2\\text{–CH(CH}_3\\text{)–CH}_3$ (FBISE Model Paper MCQ 43) and for $\\text{CH}_3\\text{–CH=CH–CH}_2\\text{–OH}$.\n**(b)** Draw condensed structural formulae for: (i) `2-methylpropan-1-ol`, (ii) `3-ethylhexane`, and (iii) `ethyl propanoate` (Model Paper Sec B Q3 OR style).',
          steps: [
            '**Part (a)(i):** Longest continuous chain in $\\text{CH}_3\\text{CH(CH}_3\\text{)CH}_2\\text{CH(CH}_3\\text{)CH}_3$ has $5\\text{ C}$ (**pentane**). Methyl branches sit at $\\text{C}_2$ and $\\text{C}_4$ from either end $\\Rightarrow$ **`2,4-dimethylpentane`**.',
            '**Part (a)(ii):** Both $\\text{C=C}$ and $\\text{–OH}$ are present. On the priority ladder, $\\text{–OH} > \\text{C=C}$, so number from the RIGHT to give $\\text{–OH}$ position $1$: $\\overset{4}{\\text{C}}\\text{H}_3\\text{–}\\overset{3}{\\text{C}}\\text{H=}\\overset{2}{\\text{C}}\\text{H–}\\overset{1}{\\text{C}}\\text{H}_2\\text{OH}$. Root = `but`, alkene at $\\text{C}_2$ (`-2-en`), principal suffix at $\\text{C}_1$ (`-1-ol`) $\\Rightarrow$ **`but-2-en-1-ol`**.',
            '**Part (b)(i) `2-methylpropan-1-ol`:** 3-carbon propane backbone with $\\text{–OH}$ on $\\text{C}_1$ and $\\text{–CH}_3$ on $\\text{C}_2$: $\\text{CH}_3\\text{–CH(CH}_3\\text{)–CH}_2\\text{OH}$.',
            '**Part (b)(ii) `3-ethylhexane`:** 6-carbon hexane chain with $\\text{–CH}_2\\text{CH}_3$ at $\\text{C}_3$: $\\text{CH}_3\\text{CH}_2\\text{CH(CH}_2\\text{CH}_3\\text{)CH}_2\\text{CH}_2\\text{CH}_3$.',
            '**Part (b)(iii) `ethyl propanoate`:** From propanoic acid ($\\text{CH}_3\\text{CH}_2\\text{CO–}$) + ethyl from ethanol ($\\text{–OCH}_2\\text{CH}_3$) $\\Rightarrow$ $\\text{CH}_3\\text{CH}_2\\text{COOCH}_2\\text{CH}_3$.',
          ],
          answer: '(a) `2,4-dimethylpentane` and `but-2-en-1-ol` · (b) Drawn above with full carbon valency checks.',
        },
      ],
    },
    {
      id: '15.3',
      sectionCode: 'Section 15.3',
      title: 'Bond Fission, Reactive Intermediates & Organic Reaction Mechanisms',
      sloRefs: ['C-11-E-08', 'C-11-E-09', 'C-11-E-10', 'C-11-E-11'],
      blocks: [
        {
          type: 'lecture',
          title: 'Follow the Electrons: Why Bonds Break Symmetrically or Asymmetrically',
          paragraphs: [
            'Every organic reaction boils down to **breaking old covalent bonds and forming new ones**. How a two-electron covalent bond $\\text{A:B}$ breaks (`C-11-E-08`) determines the entire mechanism:\n• **Homolytic Fission (Homolysis):** The bond snaps *equally*, sending **one electron to $\\text{A}$ and one electron to $\\text{B}$**—drawn with single-barbed **fishhook arrows ($\\rightharpoonup$)**. Driven by **UV light ($h\\nu$), high heat, or non-polar solvents** between atoms of similar electronegativity (e.g., $\\text{Cl–Cl}$), homolysis produces neutral, electrically uncharged **free radicals** ($\\text{Cl}^\\bullet, \\text{CH}_3^\\bullet$) carrying an odd, unpaired electron.\n• **Heterolytic Fission (Heterolysis):** When two atoms differ in electronegativity ($\\text{C}^{\\delta+}\\text{–Br}^{\\delta-}$), the bond snaps *unequally*: **both bonding electrons leave with the more electronegative atom**—drawn with a **full-headed curved arrow ($\\rightarrow$)**. This creates a negatively charged **carbanion** or halide ion ($:\\text{Br}^-$) and a positively charged, electron-deficient **carbocation** ($\\text{R}_3\\text{C}^+$). Note carbocation stability order: $3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^+$ (alkyl groups donate electron density inductively and by hyperconjugation to stabilize the positive charge!).',
            'Meet the three key mechanistic players (`C-11-E-09`):\n1. **Free Radical ($\\text{R}^\\bullet, \\text{Cl}^\\bullet$):** Neutral species with an unpaired electron; neutral overall, fiercely reactive in chain reactions.\n2. **Nucleophile ($:\\text{Nu}^-$ or neutral $:\\text{NH}_3, \\text{H}_2\\ddot{\\text{O}}:$):** *"Nucleus-lover"* = **electron-pair donor (Lewis base)** carrying a lone pair or $\\pi$-electrons. Attacks electron-poor $\\delta+$ carbon centers.\n3. **Electrophile ($\\text{E}^+$ or $\\text{H}^{\\delta+}, \\text{Br}^{\\delta+}, \\text{AlCl}_3$):** *"Electron-lover"* = **electron-pair acceptor (Lewis acid)** with an empty orbital or strong partial positive charge. Attacked by electron-rich nucleophiles or $\\pi$-bonds.',
            'Now trace the **four textbook reaction mechanisms** (`C-11-E-10`, `C-11-E-11`), always following the golden law: **curved arrows ALWAYS flow from electron-rich source (lone pair or $\\pi$-bond) TO electron-poor atom**:\n• **1. Free-Radical Substitution (Chlorination of Methane, `C-11-E-10`):**\n  - *Initiation ($h\\nu$):* $\\text{Cl–Cl} \\xrightarrow{h\\nu} 2\\,\\text{Cl}^\\bullet$ (one photon creates two radicals).\n  - *Propagation:* $\\text{CH}_4 + \\text{Cl}^\\bullet \\rightarrow \\cdot\\text{CH}_3 + \\text{HCl}$, then $\\cdot\\text{CH}_3 + \\text{Cl}_2 \\rightarrow \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$ (self-sustaining chain! Excess $\\text{Cl}_2$ keeps replacing $\\text{H}$ to $\\text{CH}_2\\text{Cl}_2 \\to \\text{CHCl}_3 \\to \\text{CCl}_4$).\n  - *Termination:* Any two radicals collide and pair up ($2\\,\\text{Cl}^\\bullet \\to \\text{Cl}_2$; $\\cdot\\text{CH}_3 + \\text{Cl}^\\bullet \\to \\text{CH}_3\\text{Cl}$; $2\\,\\cdot\\text{CH}_3 \\to \\text{C}_2\\text{H}_6$—notice trace **ethane** proves the methyl-radical mechanism!).\n• **2. Nucleophilic Substitution ($S_N$) on Halogenoalkanes:** Hydroxide ion ($\\text{HO}:^-$) donates a lone pair to $\\text{C}^{\\delta+}$ of $\\text{R–Br}$ while the $\\text{C–Br}$ bonding pair departs onto $\\text{Br}^-$, yielding $\\text{R–OH} + \\text{Br}^-$.\n• **3. Elimination (Dehydrohalogenation / Dehydration):** Under hot **ethanolic $\\text{KOH}$**, $\\text{HO}:^-$ acts as a **base**, plucking a $\\beta$-hydrogen proton while its $\\text{C–H}$ pair swings in to form a $\\text{C=C}$ $\\pi$-bond and kicks out $\\text{X}^-$ ($\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{KOH}_{(alc)} \\xrightarrow{\\Delta} \\text{CH}_2=\\text{CH}_2 + \\text{KBr} + \\text{H}_2\\text{O}$).\n• **4. Electrophilic Addition to Alkenes:** The exposed $\\pi$-electron cloud of $\\text{C=C}$ acts as the nucleophile and **attacks** $\\text{H}^{\\delta+}$ of $\\text{H–Br}$, pushing $\\text{Br}^-$ out to form a **carbocation intermediate** $\\text{CH}_3\\text{–CH}_2^+$, which is immediately captured by $:\\text{Br}^-$ to give bromoethane! Beyond these 4 mechanisms, recognize all **9 broad reaction classes** (`C-11-E-11`): *addition, substitution, elimination, hydrolysis, condensation/esterification, oxidation, reduction, dehydration,* and *polymerization*.',
          ],
          keyTakeaways: [
            '**Homolytic** = $1e^-$ each ($\\rightharpoonup$) $\\to$ **free radicals**; **Heterolytic** = $2e^-$ to one atom ($\\rightarrow$) $\\to$ **ions** (electrophile + nucleophile).',
            '**Curved-Arrow Direction:** Tail at **electron pair** (lone pair or $\\pi$ bond), head pointing to **electron-poor atom**.',
            '**Evidence for Radicals:** Trace **ethane ($\\text{C}_2\\text{H}_6$)** during methane chlorination comes from $2\\,\\cdot\\text{CH}_3$ termination!',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 15.3',
          diagramId: 'u15-mechanisms-isomerism',
          title: 'Bond Fission, True Electron-Flow Curved Arrows & Five Structural Isomerism Types',
          caption: 'Left: Homolytic vs. heterolytic cleavage and corrected curved-arrow direction for HBr addition to ethene. Right: Complete taxonomy of structural isomerism.',
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert — Reversed Curved Arrow (p. 29) & Unbalanced Methanol Oxidation (p. 26)',
          alerts: [
            {
              label: 'Textbook Page 29 Electrophilic Addition Arrow Error',
              issue: 'In the ethene + $\\text{HBr}$ mechanism diagram (p. 29), the curved arrow points backwards from $\\text{H}$ toward the $\\text{C=C}$ double bond!',
              correction: 'A curved arrow ALWAYS depicts **electron movement**, never proton movement! Draw the arrow **FROM the $\\text{C=C}$ $\\pi$-bond TO the $\\text{H}^{\\delta+}$ atom**, and a second arrow from the $\\text{H–Br}$ bond onto $\\text{Br}$ to generate $\\text{CH}_3\\text{CH}_2^+ + :\\text{Br}^-$.',
            },
            {
              label: 'Textbook Page 26 Unbalanced Oxidation Equation ("CH3OH + 3[O] -> 2HCOOH")',
              issue: 'Page 26 prints $\\text{CH}_3\\text{OH} + 3[\\text{O}] \\rightarrow 2\\,\\text{HCOOH}$ — $1$ carbon atom on the left magically turns into $2$ carbons on the right!',
              correction: 'Complete oxidation of methanol to methanoic acid requires **$2[\\text{O}]$** and liberates water: $\\text{CH}_3\\text{OH} + 2[\\text{O}] \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+} \\text{HCOOH} + \\text{H}_2\\text{O}$.',
            },
          ],
        },
      ],
    },
    {
      id: '15.4',
      sectionCode: 'Section 15.4',
      title: 'Structural Isomerism — Five Connectivity Classes & Isomer Enumeration',
      sloRefs: ['C-11-E-12'],
      blocks: [
        {
          type: 'lecture',
          title: 'Same Parts List, Different Architecture: Mastering the Five Structural Isomerisms',
          paragraphs: [
            '**Structural (constitutional) isomers** share the **exact same molecular formula** yet possess **different atom-to-atom connectivity** (`C-11-E-12`), resulting in distinct melting points, boiling points, and often completely different chemical reactivity! Under FBISE syllabus `C-11-E-12`, you must recognize, distinguish, and construct all **five classes of structural isomerism**:',
            '**1. Chain (Skeletal) Isomerism:** Same functional group and same class, but **the carbon backbone branching differs**. Example ($\\text{C}_4\\text{H}_{10}$): unbranched *butane* ($\\text{b.p. }-0.5^\\circ\\text{C}$) vs. branched *2-methylpropane* ($\\text{b.p. }-11.7^\\circ\\text{C}$). Example ($\\text{C}_5\\text{H}_{12}$): *pentane*, *2-methylbutane*, and *2,2-dimethylpropane* ($3$ chain isomers). Branching shrinks surface area, weakens London dispersion forces, and **lowers boiling point**!',
            '**2. Positional Isomerism:** Same carbon skeleton and same functional group, but **the functional group or multiple bond sits at a different carbon locant**. Examples: *propan-1-ol* ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$) vs. *propan-2-ol* ($\\text{CH}_3\\text{CH(OH)CH}_3$) for $\\text{C}_3\\text{H}_8\\text{O}$; *but-1-ene* vs. *but-2-ene* for $\\text{C}_4\\text{H}_8$; *1-chloropropane* vs. *2-chloropropane*.',
            '**3. Functional Group Isomerism:** Identical molecular formula, but atoms bond into **completely different functional groups** with totally different chemical tests! Must-know FBISE pairs:\n  • **Alcohols $\\leftrightarrow$ Ethers** ($\\text{C}_n\\text{H}_{2n+2}\\text{O}$): *Ethanol* ($\\text{CH}_3\\text{CH}_2\\text{OH}$, H-bonded liquid, reacts with $\\text{Na}$) vs. *methoxymethane* ($\\text{CH}_3\\text{OCH}_3$, gas, inert to $\\text{Na}$).\n  • **Aldehydes $\\leftrightarrow$ Ketones** ($\\text{C}_n\\text{H}_{2n}\\text{O}$): *Propanal* ($\\text{CH}_3\\text{CH}_2\\text{CHO}$, reduces Tollens’ reagent) vs. *propanone* ($\\text{CH}_3\\text{COCH}_3$, unreactive to Tollens’).\n  • **Carboxylic Acids $\\leftrightarrow$ Esters** ($\\text{C}_n\\text{H}_{2n}\\text{O}_2$): *Propanoic acid* ($\\text{CH}_3\\text{CH}_2\\text{COOH}$, acidic to $\\text{NaHCO}_3$) vs. *methyl ethanoate* ($\\text{CH}_3\\text{COOCH}_3$) or *ethyl methanoate* ($\\text{HCOOC}_2\\text{H}_5$, fruity, neutral).\n  • **Alkenes $\\leftrightarrow$ Cycloalkanes** ($\\text{C}_n\\text{H}_{2n}$) & **Alkynes $\\leftrightarrow$ Dienes** ($\\text{C}_n\\text{H}_{2n-2}$).',
            '**4. Metamerism:** A specialized isomerism shown by **polyvalent functional groups flanked by two alkyl chains** (such as ethers $\\text{–O–}$, ketones $\\text{–CO–}$, esters $\\text{–COO–}$, and $2^\\circ$ amines $\\text{–NH–}$), where **the carbon chain sizes on the two sides of the functional group differ** while total carbons remain constant! Classic FBISE Model Paper MCQ 14 example ($\\text{C}_4\\text{H}_{10}\\text{O}$): **ethoxyethane** ($\\text{CH}_3\\text{CH}_2\\text{–O–CH}_2\\text{CH}_3$, $2+2$ split) vs. **1-methoxypropane** ($\\text{CH}_3\\text{–O–CH}_2\\text{CH}_2\\text{CH}_3$, $1+3$ split) vs. *2-methoxypropane*. Note carefully: unlike positional isomerism where the functional group moves along a fixed hydrocarbon chain, in metamerism the *internal heteroatom bridge partitions the total carbon atoms into unequal alkyl groups*.',
            '**5. Tautomerism:** A special **dynamic constitutional isomerism** in which two isomers interconvert rapidly in chemical equilibrium via simultaneous migration of a **proton ($\\text{H}^+$)** and a **$\\pi$-bond**! Most famous case: **keto–enol tautomerism** in carbonyl compounds possessing at least one $\\alpha$-hydrogen, such as propanone ($\\text{CH}_3\\text{–C(=O)–CH}_3$, $>99.9\\%$ keto) $\\rightleftharpoons$ prop-1-en-2-ol ($\\text{CH}_3\\text{–C(OH)=CH}_2$, enol). Wait—why aren’t **stereoisomers** (cis–trans geometric or optical enantiomers at chiral carbons) included in these five? Because stereoisomers share *identical connectivity* and differ only in *3D spatial orientation* (treated separately in Unit 16 and Unit 15 optical chiral centers!).',
          ],
          keyTakeaways: [
            '**All 5 Structural Isomerism Types:** Chain, Positional, Functional Group, Metamerism, and Tautomerism.',
            '**Metamerism Trap:** Requires **4+ carbons** in ethers/ketones/esters so alkyl splits can differ (e.g., $\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$ vs. $\\text{CH}_3\\text{OC}_3\\text{H}_7$).',
            '**Tautomerism** is the *only* dynamic equilibrium between rapidly interconverting constitutional isomers (proton + $\\pi$-shift).',
          ],
        },
        {
          type: 'notebook',
          title: 'Organic Reaction Classes & Isomerism — Exam Notebook',
          items: [
            {
              kind: 'chem-eq',
              left: '\\text{CH}_4 + \\text{Cl}_2',
              condition: 'h\\nu\\text{ (UV, Free-Radical Sub.)}',
              right: '\\text{CH}_3\\text{Cl} + \\text{HCl}',
              highlight: 'Trace C₂H₆ formed by 2 ·CH₃ termination',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_2=\\text{CH}_2 + \\text{HBr}',
              condition: '\\text{Electrophilic Addition (2 steps)}',
              right: '\\text{CH}_3\\text{CH}_2\\text{Br}',
              highlight: 'π-bond attacks Hδ⁺ → carbocation CH₃CH₂⁺ → captured by :Br⁻',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{KOH}_{(alc)}',
              condition: '\\Delta\\text{ (Elimination / Dehydrohalogenation)}',
              right: '\\text{CH}_2=\\text{CH}_2 + \\text{KBr} + \\text{H}_2\\text{O}',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{OH}^-_{(aq)}',
              condition: '\\Delta\\text{ (Nucleophilic Sub. }S_N\\text{)}',
              right: '\\text{CH}_3\\text{CH}_2\\text{OH} + \\text{Br}^-',
            },
            {
              kind: 'bullets',
              heading: 'Quick Checklist — Complete Isomers of $\\text{C}_4\\text{H}_{10}\\text{O}$ (7 Total Constitutional Isomers!)',
              points: [
                '**4 Alcohols:** `butan-1-ol` (1), `butan-2-ol` (2 — chiral!), `2-methylpropan-1-ol` (3), `2-methylpropan-2-ol` (4). Pair (1)/(2) = positional; (1)/(3) = chain.',
                '**3 Ethers:** `ethoxyethane` (5), `1-methoxypropane` (6), `2-methoxypropane` (7). Pair (5)/(6) = metamers; any alcohol vs. any ether = functional group isomers!',
              ],
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 15.3 · Classifying Isomer Pairs & Writing Reactions (SLO C-11-E-11 & E-12)',
          problem:
            '**(a)** Identify the exact type of structural isomerism relating each pair: (i) `ethoxyethane` and `1-methoxypropane`; (ii) `propanal` and `propanone`; (iii) `butan-1-ol` and `butan-2-ol`; (iv) `pentane` and `2,2-dimethylpropane`; (v) `propanone` and `prop-1-en-2-ol`.\n**(b)** Classify each reaction by type: (i) $\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$; (ii) $\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\,170^\\circ\\text{C}} \\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O}$; (iii) $n\\,\\text{CH}_2=\\text{CH}_2 \\rightarrow \\text{–(CH}_2\\text{–CH}_2\\text{)–}_n$.',
          steps: [
            '**Part (a)(i):** Both are ethers ($\\text{C}_4\\text{H}_{10}\\text{O}$) with unequal alkyl chains around $\\text{–O–}$ ($2+2$ vs. $1+3$) $\\Rightarrow$ **Metamerism** (Model Paper MCQ 14!).',
            '**Part (a)(ii):** $\\text{C}_3\\text{H}_6\\text{O}$ aldehyde ($\\text{–CHO}$) vs. ketone ($\\text{–CO–}$) $\\Rightarrow$ **Functional group isomerism**.',
            '**Part (a)(iii):** Same butanol chain and $\\text{–OH}$ group, locant changes from $\\text{C}_1$ to $\\text{C}_2 \\Rightarrow$ **Positional isomerism**.',
            '**Part (a)(iv):** Same formula $\\text{C}_5\\text{H}_{12}$, straight chain vs. branched skeleton $\\Rightarrow$ **Chain isomerism**.',
            '**Part (a)(v):** Rapid dynamic equilibrium via $\\text{H}^+$ and $\\pi$-bond shift between keto & enol $\\Rightarrow$ **Tautomerism**.',
            '**Part (b):** (i) Two small molecules combine eliminating $\\text{H}_2\\text{O}$ $\\Rightarrow$ **Condensation / Esterification**; (ii) Water removed across adjacent C–C atoms forming $\\text{C=C}$ $\\Rightarrow$ **Elimination (Dehydration)**; (iii) Thousands of monomer alkenes join into a macromolecule $\\Rightarrow$ **Addition Polymerization**.',
          ],
          answer: '(a) Metamerism, Functional group, Positional, Chain, Tautomerism · (b) Condensation/Esterification, Dehydration (Elimination), Addition Polymerization.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 15 Master Summary — Organic Chemistry Foundations (SLOs C-11-E-01 to E-12)',
    headers: ['Concept Pillar', 'Core Rule / Mechanism', 'Critical Exam Reminder'],
    rows: [
      [
        'Catenation & Hydrocarbons',
        'Self-linking of C via strong $347\\text{ kJ mol}^{-1}$ $\\text{C–C}$ bonds; hydrocarbons contain C & H only.',
        'Alkanes have **NO functional group**; saturated = $\\sigma$-only, unsaturated = contains $\\pi$-bonds ($\\text{C=C}/\\text{C}\\equiv\\text{C}$).',
      ],
      [
        '7 Formula Types & $\\sigma/\\pi$',
        'General, Empirical, Molecular, Condensed, Structural, Displayed, Skeletal, 3D Wedge–Dash.',
        'Acyclic $\\sigma$-bonds $= (\\text{total atoms} - 1)$; Empirical $=$ Molecular when formula ratios are coprime (e.g., $\\text{C}_2\\text{H}_6\\text{O}$).',
      ],
      [
        'IUPAC Nomenclature',
        'Prefix (alphabetical) + Root (longest chain w/ principal group) + Primary (`ane/ene/yne`) + Secondary Suffix.',
        '$\\text{–COOH} > \\text{–COOR} > \\text{–CN} > \\text{–CHO} > \\text{–CO–} > \\text{–OH} > \\text{–NH}_2$; drop final `-e` before vowel suffixes.',
      ],
      [
        'Fission & Mechanisms',
        'Homolytic ($1e^-$ fishhook $\\to$ radicals) vs. Heterolytic ($2e^-$ curved arrow $\\to$ ions: $\\text{E}^+$ & $:\\text{Nu}^-$).',
        'Curved arrows ALWAYS go from **electron source ($\\pi$/lone pair) $\\to$ electron sink ($\\text{H}^{\\delta+}/\\text{C}^{\\delta+}$)**.',
      ],
      [
        'Structural Isomerism',
        'Chain, Positional, Functional Group, Metamerism ($\\text{R–X–R}^\\prime$), and Tautomerism (keto $\\rightleftharpoons$ enol).',
        'Optical/cis–trans isomers are *stereoisomers* (same connectivity, different 3D shape), distinct from structural isomers.',
      ],
    ],
  },
  quiz: [
    {
      id: 'u15-q1',
      question: '*(FBISE Model Paper MCQ 31)* Which chemical property of carbon explains why pentane ($\\text{C}_5\\text{H}_{12}$) and millions of long-chain organic compounds exist?',
      options: ['Isotopy', 'Allotropy', 'Catenation', 'Electropositivity'],
      correctIndex: 2,
      explanation: 'Catenation is carbon’s unique ability to form long, stable covalent chains and rings by bonding strongly to other carbon atoms.',
    },
    {
      id: 'u15-q2',
      question: '*(FBISE Model Paper MCQ 17)* Which organic compound has an **empirical formula identical to its molecular formula**?',
      options: ['Butane ($\\text{C}_4\\text{H}_{10}$)', 'Benzene ($\\text{C}_6\\text{H}_6$)', 'Ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$)', 'Glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$)'],
      correctIndex: 2,
      explanation: 'Ethanol’s molecular formula is $\\text{C}_2\\text{H}_6\\text{O}$. The ratio $2:6:1$ cannot be divided by any integer $>1$, so empirical = molecular = $\\text{C}_2\\text{H}_6\\text{O}$.',
    },
    {
      id: 'u15-q3',
      question: '*(FBISE Model Paper MCQ 43)* What is the correct IUPAC name of $\\text{CH}_3\\text{–CH(CH}_3\\text{)–CH}_2\\text{–CH(CH}_3\\text{)–CH}_3$?',
      options: ['2,4-dimethylpentane', '1,1,3-trimethylbutane', '3-methylhexane', '2-methylpentane'],
      correctIndex: 0,
      explanation: 'The longest continuous chain contains 5 carbons (pentane), with methyl substituents on C2 and C4.',
    },
    {
      id: 'u15-q4',
      question: '*(FBISE Model Paper MCQ 14)* `Ethoxyethane` ($\\text{CH}_3\\text{CH}_2\\text{OCH}_2\\text{CH}_3$) and `1-methoxypropane` ($\\text{CH}_3\\text{OCH}_2\\text{CH}_2\\text{CH}_3$) exemplify which structural isomerism?',
      options: ['Chain isomerism', 'Positional isomerism', 'Metamerism', 'Tautomerism'],
      correctIndex: 2,
      explanation: 'Both share the ether functional group and $\\text{C}_4\\text{H}_{10}\\text{O}$, but carry unequal alkyl groups on either side of the oxygen bridge ($2+2$ vs. $1+3$).',
    },
    {
      id: 'u15-q5',
      question: 'How many $\\sigma$-bonds and $\\pi$-bonds are present in $\\text{CH}_2=\\text{CH–CH}_2\\text{–C(=O)–O–CH}=\\text{CH}_2$?',
      options: ['$12\\,\\sigma$ and $2\\,\\pi$', '$15\\,\\sigma$ and $3\\,\\pi$', '$14\\,\\sigma$ and $3\\,\\pi$', '$16\\,\\sigma$ and $2\\,\\pi$'],
      correctIndex: 1,
      explanation: 'Formula is $\\text{C}_6\\text{H}_8\\text{O}_2$ ($16$ atoms, acyclic). $\\sigma$-bonds $= 16 - 1 = 15$; $\\pi$-bonds come from two $\\text{C=C}$ and one $\\text{C=O}$ $= 3\\,\\pi$.',
    },
    {
      id: 'u15-q6',
      question: 'In the first step of electrophilic addition of $\\text{HBr}$ to ethene ($\\text{CH}_2=\\text{CH}_2$), which statement accurately describes electron flow?',
      options: [
        'A single-headed fishhook arrow goes from $\\text{H}$ to $\\text{C=C}$ to make free radicals.',
        'A full curved arrow originates at the $\\text{C=C}$ $\\pi$-bond (nucleophile) and points toward $\\text{H}^{\\delta+}$ of $\\text{HBr}$ (electrophile), generating $\\text{CH}_3\\text{CH}_2^+ + :\\text{Br}^-$.',
        'A curved arrow moves from $\\text{H}^+$ to $\\text{C=C}$.',
        '$\\text{Br}^-$ attacks $\\text{C=C}$ first to make a carbanion.',
      ],
      correctIndex: 1,
      explanation: 'Curved arrows always trace electron pairs from an electron-rich region ($\\pi$-bond) to an electron-poor electrophile ($\\text{H}^{\\delta+}$), forming a carbocation intermediate.',
    },
    {
      id: 'u15-q7',
      question: 'What is the systematic IUPAC name of $\\text{CH}_3\\text{CH}_2\\text{CH(CH}_3\\text{)CH(CH}_2\\text{CH}_3\\text{)CH}=\\text{CH}_2$?',
      options: ['4-ethyl-3-methylhex-5-ene', '3-ethyl-4-methylhex-1-ene', '3-ethyl-2-methylhex-1-ene', '2-ethyl-3-methylhex-5-ene'],
      correctIndex: 1,
      explanation: 'Number from the vinyl end so the double bond receives C1: hex-1-ene with ethyl at C3 and methyl at C4 $\\Rightarrow$ 3-ethyl-4-methylhex-1-ene.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 3,
      question: '*(FBISE Model Paper Sec B Q3 OR style)* Draw the structural/condensed formulae of: (i) `but-2-ene`, (ii) `2-methylpropan-1-ol`, and (iii) `3-ethylhexane`. Also explain why **alkanes** are said to have no functional group (`C-11-E-02`).',
      modelAnswer: [
        '**(i) But-2-ene (0.75 mark):** $\\text{CH}_3\\text{–CH}=\\text{CH–CH}_3$.',
        '**(ii) 2-Methylpropan-1-ol (0.75 mark):** $\\text{CH}_3\\text{–CH(CH}_3\\text{)–CH}_2\\text{OH}$.',
        '**(iii) 3-Ethylhexane (0.75 mark):** $\\text{CH}_3\\text{CH}_2\\text{CH(CH}_2\\text{CH}_3\\text{)CH}_2\\text{CH}_2\\text{CH}_3$.',
        '**(iv) Why Alkanes Lack a Functional Group (0.75 mark):** Alkanes consist solely of non-polar $\\text{C–C}$ and $\\text{C–H}$ single $\\sigma$-bonds with no heteroatoms or $\\pi$-bonds, giving them no localized reactive site (hence historical name *paraffins*, "little affinity").',
      ],
    },
    {
      type: 'SRQ',
      marks: 3,
      question: '*(SLOs C-11-E-08, E-10)* Contrast **homolytic** and **heterolytic bond fission**, and write the initiation, propagation, and termination equations for UV-initiated monochlorination of methane.',
      modelAnswer: [
        '**Homolytic vs. Heterolytic Fission (1.5 marks):** Homolysis cleaves a covalent bond equally ($1e^-$ each, fishhook arrows) into neutral **free radicals** under UV light/heat; heterolysis moves both bonding electrons to one atom (full curved arrow) forming a **carbocation** and anion.',
        '**Chain Mechanism for $\\text{CH}_4 + \\text{Cl}_2$ (1.5 marks):**\n• *Initiation:* $\\text{Cl}_2 \\xrightarrow{h\\nu} 2\\,\\text{Cl}^\\bullet$.\n• *Propagation:* $\\text{CH}_4 + \\text{Cl}^\\bullet \\rightarrow \\cdot\\text{CH}_3 + \\text{HCl}$ and $\\cdot\\text{CH}_3 + \\text{Cl}_2 \\rightarrow \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$.\n• *Termination:* $2\\,\\text{Cl}^\\bullet \\rightarrow \\text{Cl}_2$, $\\cdot\\text{CH}_3 + \\text{Cl}^\\bullet \\rightarrow \\text{CH}_3\\text{Cl}$, or $2\\,\\cdot\\text{CH}_3 \\rightarrow \\text{C}_2\\text{H}_6$.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '*(SLOs C-11-E-03, E-06, E-12)* **(a)** Define **structural isomerism** and illustrate all **five** classes of structural isomerism with named examples and condensed structures. **(b)** Explain the difference between empirical, molecular, displayed, skeletal, and 3D wedge–dash formulae using **propan-1-ol** or **butan-2-ol**.',
      modelAnswer: [
        '**(a) Five Structural Isomerism Classes (4 marks):**\n1. *Chain isomerism:* Different C-skeleton branching (e.g., butane $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_3$ vs. 2-methylpropane $\\text{CH}_3\\text{CH(CH}_3\\text{)CH}_3$).\n2. *Positional isomerism:* Different functional group locant on same chain (e.g., propan-1-ol vs. propan-2-ol).\n3. *Functional group isomerism:* Different functional groups with identical formula (e.g., ethanol $\\text{CH}_3\\text{CH}_2\\text{OH}$ vs. methoxymethane $\\text{CH}_3\\text{OCH}_3$).\n4. *Metamerism:* Unequal alkyl groups flanking a polyvalent heteroatom bridge (e.g., ethoxyethane $\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$ vs. 1-methoxypropane $\\text{CH}_3\\text{OC}_3\\text{H}_7$).\n5. *Tautomerism:* Dynamic equilibrium via $\\text{H}^+$ and $\\pi$-bond shift (e.g., propanone $\\text{CH}_3\\text{COCH}_3 \\rightleftharpoons$ prop-1-en-2-ol $\\text{CH}_3\\text{C(OH)=CH}_2$).',
        '**(b) Formula Hierarchy (2 marks):** Illustrate for butan-2-ol ($\\text{C}_4\\text{H}_{10}\\text{O}$): *Empirical = Molecular* ($\\text{C}_4\\text{H}_{10}\\text{O}$ since $4:10:1$ is irreducible); *Displayed* shows all $4\\text{ C}, 10\\text{ H}, 1\\text{ O}$ and every $14\\,\\sigma$-bonds; *Skeletal* uses a 4-carbon zig-zag line with a vertex branch labeled `OH` (C–H bonds implied); *3D wedge–dash* places two bonds in-plane, a solid wedge toward the viewer, and a dashed wedge behind around chiral $\\text{C}_2$.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Catenation', subterm: 'carbon tetravalency and bond strength', sectionId: '15.1' },
    { term: 'Formulae (Organic)', subterm: 'empirical, molecular, skeletal, displayed and 3D', sectionId: '15.1' },
    { term: 'Saturated vs. Unsaturated Hydrocarbons', subterm: 'sigma and pi bond counting', sectionId: '15.1' },
    { term: 'Functional Groups & Homologous Series', subterm: 'priority ladder and general formulae', sectionId: '15.2' },
    { term: 'IUPAC Nomenclature', subterm: 'aliphatic naming rules and errata fixes', sectionId: '15.2' },
    { term: 'Bond Fission', subterm: 'homolytic free radicals vs. heterolytic ions', sectionId: '15.3' },
    { term: 'Electrophiles & Nucleophiles', subterm: 'curved electron-pushing arrow rules', sectionId: '15.3' },
    { term: 'Structural Isomerism', subterm: 'chain, positional, functional, metamerism, tautomerism', sectionId: '15.4' },
  ],
};
