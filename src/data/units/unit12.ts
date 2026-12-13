import { BookUnit } from '../../types/book';

export const unit12: BookUnit = {
  unitNumber: 12,
  domain: 'Domain C · Group 17 Elements & Inorganic Reactivity',
  title: 'Halogens',
  subtitle: 'Oxidizing Power of Halogens, Hydrogen Reactions & HX Thermal Stability, Halide Reducing Power, Ag⁺ / Conc. H₂SO₄ Diagnostic Reactions & Chlorine Water Purification',
  overview:
    'Group 17 (**halogens**: $\\text{F}_2, \\text{Cl}_2, \\text{Br}_2, \\text{I}_2$) showcases the sharpest redox mirror in inorganic chemistry: **as molecular oxidizing power decreases down the group ($\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$), halide-ion reducing power increases in exact reverse ($\\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-$)**. Focused strictly on the **six Summative Theory SLOs (`C-11-C-22` through `C-11-C-26` and `C-11-C-29`)**, this chapter explains why $\\text{H}_2 + \\text{X}_2$ reactivity drops from violent explosion to reversible equilibrium, why $\\text{HX}$ thermal stability decreases while aqueous acidity rises from $\\text{HF}$ to $\\text{HI}$, how $\\text{Ag}^+(aq)$ and concentrated $\\text{H}_2\\text{SO}_4$ cleanly fingerprint halides, and how $\\text{HOCl}$ and $\\text{ClO}^-$ disinfect municipal drinking water—while fixing major balancing and conceptual errors in the source textbook.',
  slos: [
    {
      code: 'C-11-C-22',
      statement: 'Describe the relative reactivity of halogen elements as oxidizing agents.',
      cognitive: 'U',
    },
    {
      code: 'C-11-C-23',
      statement: 'Describe the reactions of the elements with hydrogen and explain their relative reactivity in these reactions.',
      cognitive: 'U',
    },
    {
      code: 'C-11-C-24',
      statement: 'Describe the relative thermal stabilities of hydrogen halides and explain these in terms of bond strength.',
      cognitive: 'U',
    },
    {
      code: 'C-11-C-25',
      statement: 'Describe the relative reactivity of halide ions as reducing agents.',
      cognitive: 'U',
    },
    {
      code: 'C-11-C-26',
      statement: 'Explain the reactions of halide ions with (a) aqueous silver ions and (b) concentrated sulfuric acid.',
      cognitive: 'A',
    },
    {
      code: 'C-11-C-29',
      statement: 'Explain the use of chlorine in water purification, including the production of the active species $\\text{HOCl}$ and $\\text{ClO}^-$ which kill bacteria.',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [
    'C-11-C-19 (Formative): Physical colors and volatility trends of chlorine, bromine, and iodine.',
    'C-11-C-20 (Formative): Trend in X–X single bond strength of diatomic halogen molecules.',
    'C-11-C-21 (Formative): Interpretation of halogen volatility via instantaneous dipole–induced dipole forces.',
    'C-11-C-27 (PBA — Practical Based Assessment): Reactions of aqueous silver halide precipitates with dilute and concentrated aqueous ammonia.',
    'C-11-C-28 (Formative): Disproportionation reactions of chlorine with cold and hot aqueous sodium hydroxide.',
  ],
  sections: [
    {
      id: '12.1',
      sectionCode: 'Section 12.1',
      title: 'Halogens as Oxidizing Agents, Reactions with $\\text{H}_2$ & Thermal Stability of Hydrogen Halides',
      sloRefs: ['C-11-C-22', 'C-11-C-23', 'C-11-C-24'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why Smaller Halogens Rip Electrons Away Fiercely—and Hold Hydrogen Tightest',
          paragraphs: [
            'Every neutral halogen atom has an $ns^2\\,np^5$ valence shell—just **one electron short** of a noble-gas octet. Consequently, molecular halogens ($\\text{X}_2$) act as classic **oxidizing agents**, pulling electrons from other species to form halide anions ($\\text{X}_2 + 2e^- \\rightarrow 2\\text{X}^-$). Wait: how does that electron-grabbing power change from fluorine down to iodine (`C-11-C-22`)? **It drops continuously: $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$!** As you move down Group 17, atoms gain extra electron shells, so atomic radius expands and inner-shell shielding grows; an incoming valence electron sits farther from the nucleus and feels a weaker attraction (plus, in aqueous solution, small $\\text{F}^-$ also enjoys huge hydration energy!).',
            'You witness this oxidizing hierarchy live in **halide displacement reactions** in aqueous solution: **a more reactive halogen higher in Group 17 oxidizes and displaces the halide ion of any halogen below it!** Thus $\\text{F}_2$ displaces $\\text{Cl}^-, \\text{Br}^-, \\text{I}^-$; $\\text{Cl}_2$ displaces $\\text{Br}^-$ (turning colorless $\\text{KBr}$ orange-brown) and $\\text{I}^-$ (turning $\\text{KI}$ brown/purple-black); $\\text{Br}_2$ displaces $\\text{I}^-$ alone; and $\\text{I}_2$ cannot oxidize any halide ion above it.',
            'Exactly the same oxidizing trend drives **direct combination with hydrogen gas** (`C-11-C-23`): $$\\text{H}_2(g) + \\text{X}_2 \\longrightarrow 2\\text{HX}(g)$$ Watch how dramatically the kinetics soften down the group: **$\\text{F}_2 + \\text{H}_2$ explodes violently even in pitch darkness at $-200\\,^{\\circ}\\text{C}$**; **$\\text{Cl}_2 + \\text{H}_2$ stays calm in the dark but detonates instantly under UV sunlight or a spark**; **$\\text{Br}_2 + \\text{H}_2$ refuses to react cold and needs heating ($200\\text{–}300\\,^{\\circ}\\text{C}$ or $\\text{Pt}$ catalyst) for smooth combustion**; and **$\\text{I}_2 + \\text{H}_2$ reacts only slowly and incompletely to establish a reversible equilibrium** ($\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$)! Why? Because falling electronegativity and larger halogen orbitals weaken both electron capture and H–X overlap.',
            'Once formed, how stubbornly does each hydrogen halide resist breaking apart when heated (`C-11-C-24`, **thermal stability**)? **$\\text{HF} > \\text{HCl} > \\text{HBr} > \\text{HI}$!** Think physically about the **H–X covalent bond**. Hydrogen uses its tiny $1s$ orbital; fluorine bonds with a compact $2p$ orbital, creating a short ($92\\text{ pm}$), intensely overlapping, high-polarity bond with a massive **bond dissociation energy of $565\\text{ kJ mol}^{-1}$**. Down the group, halogen valence orbitals swell ($3p \\rightarrow 4p \\rightarrow 5p$), stretching the H–X bond length ($127 \\rightarrow 141 \\rightarrow 161\\text{ pm}$), reducing orbital overlap and electronegativity difference, and plunging bond energy down to $431$ ($\\text{HCl}$), $366$ ($\\text{HBr}$), and just **$299\\text{ kJ mol}^{-1}$ for $\\text{HI}$**! That is why **$\\text{HF}$ and $\\text{HCl}$ stay intact at red heat**, $\\text{HBr}$ begins splitting slightly near $800\\,^{\\circ}\\text{C}$, and dipping a hot glass rod into **$\\text{HI}$ gas immediately releases purple iodine fumes ($2\\text{HI} \\rightleftharpoons \\text{H}_2 + \\text{I}_2$)**! *(Notice the beautiful flip in water: precisely because the H–I bond is weakest, $\\text{HI}$ donates $\\text{H}^+$ easiest—making **acidic strength in water run opposite**: $\\text{HI} > \\text{HBr} > \\text{HCl} > \\text{HF}$, where $\\text{HF}$ is a weak acid!)*',
          ],
          keyTakeaways: [
            '**Oxidizing Power ($\\text{X}_2$):** $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$ (decreases down group as radius/shielding rise and EN falls).',
            '**$\\text{H}_2 + \\text{X}_2 \\rightarrow 2\\text{HX}$ Reactivity:** $\\text{F}_2$ (cold/dark explosion) $\\rightarrow$ $\\text{Cl}_2$ (UV explosion) $\\rightarrow$ $\\text{Br}_2$ (heat/catalyst) $\\rightarrow$ $\\text{I}_2$ (slow equilibrium).',
            '**HX Thermal Stability:** $\\text{HF} > \\text{HCl} > \\text{HBr} > \\text{HI}$ because H–X bond length increases and covalent **H–X bond energy drops** ($565 \\rightarrow 299\\text{ kJ mol}^{-1}$).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 12.1',
          diagramId: 'u12-redox-hx-stability',
          title: 'Opposing Group 17 Redox Trends, H₂ + X₂ Reactivity & HX Bond Strength vs. Acidity',
          caption: 'Atomic size expansion drives every trend: X₂ oxidizing power and HX thermal stability fall down the group, whereas X⁻ reducing power and aqueous HX acid strength increase down the group.',
        },
        {
          type: 'notebook',
          title: 'Oxidizing Power, Hydrogen Reactions & HX Bond Strength — Exam Notebook',
          items: [
            {
              kind: 'chem-eq',
              left: '\\text{Cl}_2(aq) + 2\\text{KBr}(aq)',
              right: '2\\text{KCl}(aq) + \\text{Br}_2(aq)',
              highlight: 'Displacement proof: stronger oxidizer Cl₂ oxidizes Br⁻ to orange-brown Br₂',
            },
            {
              kind: 'chem-eq',
              left: '\\text{H}_2(g) + \\text{Cl}_2(g)',
              condition: 'h\\nu\\;(\\text{sunlight})',
              right: '2\\text{HCl}(g)',
              highlight: 'Balanced 1 : 1 : 2 stoichiometry (explodes in UV light)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{H}_2(g) + \\text{I}_2(g)',
              condition: '\\Delta\\;(\\text{reversible})',
              right: '2\\text{HI}(g)',
              highlight: 'Incomplete equilibrium; 2HI easily dissociates back to purple I₂ upon heating',
            },
            {
              kind: 'bullets',
              heading: 'Thermal Stability Order Explained (SLO C-11-C-24)',
              points: [
                '**Order:** $\\text{HF} > \\text{HCl} > \\text{HBr} > \\text{HI}$ ($\\text{H–X}$ bond energies: $565, 431, 366, 299\\text{ kJ mol}^{-1}$).',
                '**Reason:** Going from $\\text{F} \\rightarrow \\text{I}$, the valence $p$ orbital grows sharply ($2p \\rightarrow 5p$), lengthening the H–X covalent bond, weakening orbital overlap with hydrogen’s $1s$ orbital, and shrinking $\\Delta\\text{EN}$—so far less thermal energy breaks $\\text{H–I}$.',
              ],
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata & Conceptual Traps — Section 12.1',
          alerts: [
            {
              label: 'Textbook Page 3 Unbalanced Equation: "H₂ + X₂ → HX"',
              issue: 'Page 3 prints `H2 + X2 -> HX`, leaving only 1 hydrogen and 1 halogen atom on the right!',
              correction: 'Always balance diatomic stoichiometry: **$\\text{H}_2 + \\text{X}_2 \\rightarrow 2\\text{HX}$**.',
            },
            {
              label: 'Textbook Page 3 Intermolecular-Force Misexplanation in Section 12.2.1',
              issue: 'Section 12.2.1 claims halogen bond energy falls down the group "due to weaker intermolecular forces".',
              correction: 'Intermolecular forces control *boiling/melting points* (volatility), NOT **covalent bond energy**! H–X covalent bond strength falls down the group because of **increasing atomic size, longer bond length, poorer $1s\\text{–}np$ orbital overlap, and smaller $\\Delta\\text{EN}$**.',
            },
          ],
        },
      ],
    },
    {
      id: '12.2',
      sectionCode: 'Section 12.2',
      title: 'Halide Ions as Reducing Agents, Diagnostic Reactions ($\\text{Ag}^+$ & Conc. $\\text{H}_2\\text{SO}_4$) & Chlorine in Water Purification',
      sloRefs: ['C-11-C-25', 'C-11-C-26', 'C-11-C-29'],
      blocks: [
        {
          type: 'lecture',
          title: 'Flip the Redox Coin: Why Huge $\\text{I}^-$ Easily Surrenders Electrons—and How Sulfuric Acid Proves It',
          paragraphs: [
            'If neutral fluorine ($\\text{F}_2$) is the hungriest electron-grabber in chemistry, what does that make its anion, **fluoride ($\\text{F}^-$)**? A microscopic vault that *never* lets its electron go! Conversely, **iodide ($\\text{I}^-$)** is huge ($220\\text{ pm}$ radius), packed with four inner shielding shells holding its outermost $5p$ electrons loosely. When an oxidizing reagent tugs at an outer electron, $\\text{I}^-$ gives it up effortlessly ($2\\text{I}^- \\rightarrow \\text{I}_2 + 2e^-$)! Therefore, **halide reducing power increases sharply down Group 17 (`C-11-C-25`, Model Paper MCQ 1)** in exact opposition to $\\text{X}_2$ oxidizing power: $$\\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-$$',
            'Nothing proves this reducing hierarchy better than reacting solid sodium halides ($\\text{NaX}$) with **concentrated sulfuric acid, $\\text{H}_2\\text{SO}_4(l)$ (`C-11-C-26b`, Model Paper Section B Q4)**! Concentrated $\\text{H}_2\\text{SO}_4$ has a split personality: it is both a strong **Brønsted acid** (donating $\\text{H}^+$ to displace volatile $\\text{HX}$) AND a potent **oxidizing agent** (sulfur starts at $+6$, eager to drop to $+4, 0,$ or $-2$ if given strong enough electrons!). Watch all four halides step through the gauntlet:',
            '**Step 1 — $\\text{NaF}$ and $\\text{NaCl}$ (Acid–Base ONLY):** Concentrated $\\text{H}_2\\text{SO}_4$ protonates $\\text{F}^-$ and $\\text{Cl}^-$ to evolve **steamy white fumes of $\\text{HF}(g)$ or $\\text{HCl}(g)$**, leaving white $\\text{NaHSO}_4(s)$: $\\text{NaCl}(s) + \\text{H}_2\\text{SO}_4(l) \\rightarrow \\text{NaHSO}_4(s) + \\text{HCl}(g)$. Stop there! **Neither $\\text{F}^-$ nor $\\text{Cl}^-$ is a strong enough reducing agent to reduce $\\text{H}_2\\text{SO}_4$**, so NO $\\text{Cl}_2$ or $\\text{SO}_2$ forms.',
            '**Step 2 — $\\text{NaBr}$ (Moderate Redox, $\\text{S}: +6 \\rightarrow +4$):** Initially $\\text{NaBr} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NaHSO}_4 + \\text{HBr}(g)$. However, $\\text{Br}^-$ IS strong enough to reduce hot concentrated $\\text{H}_2\\text{SO}_4$ by **2 electrons**, producing **red-brown $\\text{Br}_2$ vapor** plus choking **sulfur dioxide ($\\text{SO}_2$)** gas: $$2\\text{HBr}(g) + \\text{H}_2\\text{SO}_4(l) \\longrightarrow \\text{Br}_2(g) + \\text{SO}_2(g) + 2\\text{H}_2\\text{O}(l)$$',
            '**Step 3 — $\\text{NaI}$ (Deep Multi-Step Redox, $\\text{S}: +6 \\rightarrow +4 \\rightarrow 0 \\rightarrow -2$!):** After initial $\\text{HI}$ displacement, **$\\text{I}^-$ is such an aggressive reducing agent** that it tears sulfur all the way down through $+4$ (**$\\text{SO}_2$**), to $0$ (**yellow solid sulfur, $\\text{S}$**), and overwhelmingly to **$-2$ — foul rotten-egg hydrogen sulfide ($\\text{H}_2\\text{S}$)** — alongside dramatic **violet iodine vapors / dark grey $\\text{I}_2$ sublimate**: $$8\\text{HI}(g) + \\text{H}_2\\text{SO}_4(l) \\longrightarrow 4\\text{I}_2(s/g) + \\text{H}_2\\text{S}(g) + 4\\text{H}_2\\text{O}(l)$$ *(Check the atom balance carefully: $10\\text{ H}, 8\\text{ I}, 1\\text{ S}, 4\\text{ O}$ on both sides—watch out for the textbook’s unbalanced `4H2SO4` typo!)*',
            'Second, the **aqueous silver nitrate ($\\text{AgNO}_3$) halide test (`C-11-C-26a`)**: first acidify the unknown halide solution with **dilute $\\text{HNO}_3$** (never $\\text{HCl}$!) to destroy interfering carbonate or hydroxide ions that would falsely precipitate $\\text{Ag}_2\\text{CO}_3$ or $\\text{Ag}_2\\text{O}$. Then add aqueous $\\text{Ag}^+(aq)$: **$\\text{F}^-$ forms NO precipitate** (unlike the heavier silver halides, $\\text{AgF}$ is soluble in water!); **$\\text{Cl}^-$ drops a crisp white precipitate ($\\text{AgCl}$)**; **$\\text{Br}^-$ drops a cream / off-white precipitate ($\\text{AgBr}$)**; and **$\\text{I}^-$ drops a bright yellow precipitate ($\\text{AgI}$)** via $\\text{Ag}^+(aq) + \\text{X}^-(aq) \\rightarrow \\text{AgX}(s)$.',
            'Finally, how does **chlorine purify municipal drinking water (`C-11-C-29`)**? Bubbling $\\text{Cl}_2(g)$ into water initiates a **reversible disproportionation reaction** (chlorine’s oxidation number simultaneously drops from $0$ to $-1$ in $\\text{HCl}$ and rises from $0$ to $+1$ in **hypochlorous acid, $\\text{HOCl}$**): $$\\text{Cl}_2(g) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{HCl}(aq) + \\text{HOCl}(aq)$$ In water, the weak acid $\\text{HOCl}$ partially ionizes to form the **hypochlorite ion ($\\text{ClO}^-$)**: $$\\text{HOCl}(aq) \\rightleftharpoons \\text{H}^+(aq) + \\text{ClO}^-(aq)$$ Both **$\\text{HOCl}$ and $\\text{ClO}^-$** are the active **bactericidal (pathogen-killing) species**! Why do water treatment plants tune water $\\text{pH}$ around $6.5\\text{–}7.5$? Because neutral, uncharged **$\\text{HOCl}$ slips effortlessly across negatively charged bacterial cell membranes** ($\\sim 80\\times$ more lethal than anionic $\\text{ClO}^-$!), oxidizing vital enzymes and destroying typhoid, cholera, and dysentery microbes. *(Note: in bright sunlight without stabilizers, $\\text{HOCl}$ decomposes slowly via $2\\text{HOCl} \\rightarrow 2\\text{HCl} + \\text{O}_2$.)*',
          ],
          keyTakeaways: [
            '**Halide Reducing Power:** $\\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-$ (largest ion loses outer $e^-$ most readily).',
            '**Conc. $\\text{H}_2\\text{SO}_4$ Observations:** $\\text{Cl}^- \\rightarrow \\text{HCl}$ steamy fumes only; $\\text{Br}^- \\rightarrow \\text{Br}_2 + \\text{SO}_2$; $\\text{I}^- \\rightarrow \\text{I}_2 + \\text{H}_2\\text{S}$ (rotten eggs, $8:1$ balanced!).',
            '**$\\text{Ag}^+(aq)$ Test (after dil. $\\text{HNO}_3$):** $\\text{F}^-$ (no ppt) | $\\text{Cl}^-$ (white $\\text{AgCl}$) | $\\text{Br}^-$ (cream $\\text{AgBr}$) | $\\text{I}^-$ (yellow $\\text{AgI}$).',
            '**Water Chlorination:** $\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HCl} + \\text{HOCl}$ and $\\text{HOCl} \\rightleftharpoons \\text{H}^+ + \\text{ClO}^-$; **$\\text{HOCl}$** and **$\\text{ClO}^-$** kill bacteria by oxidizing microbial enzymes.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 12.2',
          diagramId: 'u12-halide-tests-chlorination',
          title: 'Diagnostic Reactions of Halides (Ag⁺ & Conc. H₂SO₄) and Chlorine Disinfection Active Species',
          caption: 'Silver nitrate yields color-coded AgX precipitates (AgCl white, AgBr cream, AgI yellow), concentrated H₂SO₄ distinguishes reducing strengths by sulfur oxidation states (+6 → +4 → −2), and Cl₂ forms bactericidal HOCl/ClO⁻ in water.',
        },
        {
          type: 'table',
          tableNo: 'Table 12.1',
          title: 'Comparative Diagnostic & Redox Matrix of Halide Ions ($\\text{F}^-, \\text{Cl}^-, \\text{Br}^-, \\text{I}^-$)',
          headers: ['Halide Ion', 'Reducing Power', 'Reaction with Aq. $\\text{Ag}^+$ (dil. $\\text{HNO}_3$)', 'Reaction with Conc. $\\text{H}_2\\text{SO}_4$', 'S Ox. State Change'],
          rows: [
            ['$\\text{F}^-$', 'Weakest', 'No precipitate ($\\text{AgF}$ soluble)', '$\\text{NaF} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NaHSO}_4 + \\text{HF}(g)$ (steamy fumes; acid–base only)', '$+6 \\rightarrow +6$ (None)'],
            ['$\\text{Cl}^-$', 'Very weak', '**White** curdy ppt: $\\text{AgCl}(s)$', '$\\text{NaCl} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NaHSO}_4 + \\text{HCl}(g)$ (steamy fumes; acid–base only)', '$+6 \\rightarrow +6$ (None)'],
            ['$\\text{Br}^-$', 'Moderate', '**Cream** ppt: $\\text{AgBr}(s)$', '$\\text{HBr}$ formed, then $2\\text{HBr} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Br}_2(g) + \\text{SO}_2(g) + 2\\text{H}_2\\text{O}$ (red-brown vapor)', '$+6 \\rightarrow +4$ ($\\text{SO}_2$)'],
            ['$\\text{I}^-$', '**Strongest**', '**Yellow** ppt: $\\text{AgI}(s)$', '$\\text{HI}$ formed, then $8\\text{HI} + \\text{H}_2\\text{SO}_4 \\rightarrow 4\\text{I}_2 + \\text{H}_2\\text{S}(g) + 4\\text{H}_2\\text{O}$ (violet vapor + rotten-egg gas; also $\\text{SO}_2, \\text{S}$)', '$+6 \\rightarrow +4, 0, -2$ ($\\text{H}_2\\text{S}$)'],
          ],
          caption: 'All reactions conform strictly to Summative SLOs C-11-C-25 and C-11-C-26.',
        },
        {
          type: 'notebook',
          title: 'Halide Reactions & Water Chlorination — Exam Notebook',
          items: [
            {
              kind: 'chem-eq',
              left: '2\\text{HBr}(g) + \\text{H}_2\\text{SO}_4(l)',
              right: '\\text{Br}_2(g) + \\text{SO}_2(g) + 2\\text{H}_2\\text{O}(l)',
              highlight: 'Br⁻ reduces conc. H₂SO₄ (+6 S → +4 in SO₂)',
            },
            {
              kind: 'chem-eq',
              left: '8\\text{HI}(g) + \\text{H}_2\\text{SO}_4(l)',
              right: '4\\text{I}_2(s) + \\text{H}_2\\text{S}(g) + 4\\text{H}_2\\text{O}(l)',
              highlight: 'I⁻ deeply reduces conc. H₂SO₄ (+6 S → −2 in foul-smelling H₂S)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{Cl}_2(g) + \\text{H}_2\\text{O}(l)',
              right: '\\text{HCl}(aq) + \\text{HOCl}(aq)',
              highlight: 'Chlorine water disproportionation producing hypochlorous acid (HOCl)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{HOCl}(aq)',
              right: '\\text{H}^+(aq) + \\text{ClO}^-(aq)',
              highlight: 'Both HOCl and ClO⁻ are active bactericidal species in water purification',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata & Board Exam Traps — Section 12.2',
          alerts: [
            {
              label: 'Textbook Page 4 Unbalanced Iodide Equation: "8HI + 4H₂SO₄ → 4I₂ + 4H₂S + 4H₂O"',
              issue: 'Page 4 multiplies $\\text{H}_2\\text{SO}_4$ and $\\text{H}_2\\text{S}$ by $4$, leaving **16 O atoms on the left vs. only 4 O atoms on the right**!',
              correction: 'Each $\\text{H}_2\\text{SO}_4$ takes $8e^-$ ($\\text{S}^{+6} \\rightarrow \\text{S}^{-2}$) from $8\\text{ I}^-$ ($8\\text{HI}$). Correct balanced equation: **$8\\text{HI} + \\text{H}_2\\text{SO}_4 \\rightarrow 4\\text{I}_2 + \\text{H}_2\\text{S} + 4\\text{H}_2\\text{O}$** ($10\\text{ H}, 8\\text{ I}, 1\\text{ S}, 4\\text{ O}$ balanced).',
            },
            {
              label: 'Textbook Page 5 Incomplete Chlorination Chemistry: "HOCl → HCl + O₂"',
              issue: 'Page 5 writes `HOCl -> HCl + O2` unbalanced AND omits the crucial $\\text{HOCl} \\rightleftharpoons \\text{H}^+ + \\text{ClO}^-$ equilibrium named in SLO `C-11-C-29`.',
              correction: 'Balanced sunlight decomposition is **$2\\text{HOCl}(aq) \\rightarrow 2\\text{HCl}(aq) + \\text{O}_2(g)$**, and active disinfection relies on **BOTH $\\text{HOCl}$ and $\\text{ClO}^-$** ($\\text{HOCl} \\rightleftharpoons \\text{H}^+ + \\text{ClO}^-$).',
            },
            {
              label: 'Acidifying Before the Silver Nitrate Test',
              issue: 'Students add $\\text{AgNO}_3$ directly or acidify with $\\text{HCl}$ before testing for $\\text{Cl}^-$.',
              correction: 'Always acidify with **dilute $\\text{HNO}_3$** first (eliminates false white $\\text{Ag}_2\\text{CO}_3$ ppt without introducing foreign $\\text{Cl}^-$ ions!).',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 12.1 · Identifying Unknown Halide Salts X and Y (FBISE Section B Q4 Style)',
          problem:
            'Two solid sodium halides, **$X$** and **$Y$**, are tested separately:\n• Salt $X$ gives **steamy white acidic fumes only** with concentrated $\\text{H}_2\\text{SO}_4$, and its acidified aqueous solution forms a **white precipitate** with $\\text{AgNO}_3(aq)$.\n• Salt $Y$ gives **violet vapors and a rotten-egg smell** with concentrated $\\text{H}_2\\text{SO}_4$, and a **bright yellow precipitate** with $\\text{AgNO}_3(aq)$.\nIdentify $X$ and $Y$, write the key equations, and explain the difference in reducing power.',
          steps: [
            '**Identifying Salt $X$:** A white $\\text{AgX}$ precipitate points to **$\\text{AgCl}$**, and steamy fumes without $\\text{SO}_2$ or colored halogen confirm $\\text{Cl}^-$ cannot reduce $\\text{H}_2\\text{SO}_4$: $\\text{NaCl}(s) + \\text{H}_2\\text{SO}_4(l) \\rightarrow \\text{NaHSO}_4(s) + \\text{HCl}(g)$ and $\\text{Ag}^+(aq) + \\text{Cl}^-(aq) \\rightarrow \\text{AgCl}(s)$. Thus $X = \\mathbf{\\text{NaCl}}$.',
            '**Identifying Salt $Y$:** A yellow $\\text{AgX}$ precipitate indicates **$\\text{AgI}$**, while violet vapors ($\\text{I}_2$) + rotten-egg gas ($\\text{H}_2\\text{S}$) match full reduction of $\\text{H}_2\\text{SO}_4$ by $\\text{I}^-$: $8\\text{HI} + \\text{H}_2\\text{SO}_4 \\rightarrow 4\\text{I}_2 + \\text{H}_2\\text{S} + 4\\text{H}_2\\text{O}$ and $\\text{Ag}^+(aq) + \\text{I}^-(aq) \\rightarrow \\text{AgI}(s)$. Thus $Y = \\mathbf{\\text{NaI}}$.',
            '**Redox Explanation:** $\\text{I}^-$ has a much larger ionic radius and greater inner-shell shielding than $\\text{Cl}^-$, so its outer $5p$ electron is far more weakly held and lost much more easily ($\\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-$).',
          ],
          answer: '$X = \\text{NaCl}$; $Y = \\text{NaI}$. $\\text{I}^-$ reduces $\\text{S}^{+6} \\rightarrow \\text{S}^{-2}$ ($\\text{H}_2\\text{S}$) whereas $\\text{Cl}^-$ undergoes acid–base displacement only.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 12 Master Summary — Halogens Summative Theory (SLOs C-11-C-22..26 & C-11-C-29)',
    headers: ['SLO Code', 'Trend / Reaction System', 'Exact Order / Balanced Equations', 'Microscopic Explanation'],
    rows: [
      [
        'C-11-C-22',
        'Halogen Oxidizing Power',
        '$\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$; $\\text{Cl}_2 + 2\\text{Br}^- \\rightarrow 2\\text{Cl}^- + \\text{Br}_2$',
        'Smaller atom + higher EN draws incoming electron into valence $p$-shell more strongly.',
      ],
      [
        'C-11-C-23',
        'Reaction with Hydrogen',
        '$\\text{H}_2 + \\text{X}_2 \\rightarrow 2\\text{HX}$ (vigour $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$)',
        'Down the group, rising atomic radius & falling EN decrease reaction speed from explosion to equilibrium.',
      ],
      [
        'C-11-C-24',
        'HX Thermal Stability',
        '$\\text{HF} > \\text{HCl} > \\text{HBr} > \\text{HI}$ ($565 \\rightarrow 299\\text{ kJ mol}^{-1}$)',
        'Longer H–X bond and poorer $1s\\text{–}np$ overlap weaken covalent H–X bond down the group.',
      ],
      [
        'C-11-C-25',
        'Halide Reducing Power',
        '$\\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-$',
        'Larger ionic radius and stronger shielding weaken nuclear hold on outer electron.',
      ],
      [
        'C-11-C-26',
        'Aq. $\\text{Ag}^+$ & Conc. $\\text{H}_2\\text{SO}_4$',
        '$\\text{AgCl}$ white, $\\text{AgBr}$ cream, $\\text{AgI}$ yellow; $2\\text{HBr}+\\text{H}_2\\text{SO}_4\\rightarrow\\text{Br}_2+\\text{SO}_2+2\\text{H}_2\\text{O}$; $8\\text{HI}+\\text{H}_2\\text{SO}_4\\rightarrow 4\\text{I}_2+\\text{H}_2\\text{S}+4\\text{H}_2\\text{O}$',
        'Only $\\text{Br}^-$ and $\\text{I}^-$ are strong enough reducers to reduce $+6$ sulfur in $\\text{H}_2\\text{SO}_4$.',
      ],
      [
        'C-11-C-29',
        'Chlorine Water Purification',
        '$\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HCl} + \\text{HOCl}$; $\\text{HOCl} \\rightleftharpoons \\text{H}^+ + \\text{ClO}^-$',
        'Active oxidizing species **$\\text{HOCl}$** (neutral, fast penetration) and **$\\text{ClO}^-$** kill bacteria.',
      ],
    ],
  },
  quiz: [
    {
      id: 'u12-q1',
      question: '(FBISE Model Paper MCQ 1 / Exercise Q1-iii) Which of the following halide ions is the **strongest reducing agent**?',
      options: [
        '$\\text{F}^-$',
        '$\\text{Cl}^-$',
        '$\\text{Br}^-$',
        '$\\text{I}^-$',
      ],
      correctIndex: 3,
      explanation: 'Reducing power of halide ions increases down Group 17 ($\\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-$) because $\\text{I}^-$ has the largest ionic radius and greatest shielding, allowing it to lose an outer electron most easily.',
    },
    {
      id: 'u12-q2',
      question: '(FBISE Model Paper MCQ 32) Which statement accurately describes the relative reactivity of halogens with hydrogen gas ($\\text{H}_2 + \\text{X}_2 \\rightarrow 2\\text{HX}$)?',
      options: [
        'Iodine reacts explosively with hydrogen in the cold and dark.',
        'Bromine reacts more vigorously with hydrogen than chlorine.',
        'Fluorine explodes with hydrogen even in cold and darkness, while iodine reacts only partially on heating.',
        'All halogens react with hydrogen at identical rates at room temperature.',
      ],
      correctIndex: 2,
      explanation: 'Reactivity with hydrogen mirrors oxidizing power ($\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$): $\\text{F}_2$ explodes in the cold dark, $\\text{Cl}_2$ explodes in UV sunlight, $\\text{Br}_2$ requires heat/catalyst, and $\\text{I}_2$ forms a slow reversible equilibrium.',
    },
    {
      id: 'u12-q3',
      question: 'Why does the thermal stability of hydrogen halides decrease in the order $\\text{HF} > \\text{HCl} > \\text{HBr} > \\text{HI}$?',
      options: [
        'Hydrogen bonding between $\\text{HI}$ molecules is stronger than in $\\text{HF}$.',
        'Down the group, halogen atomic radius increases, lengthening the $\\text{H–X}$ covalent bond and lowering its bond dissociation energy.',
        'Iodine is more electronegative than fluorine.',
        'London dispersion forces break covalent $\\text{H–F}$ bonds at low temperature.',
      ],
      correctIndex: 1,
      explanation: 'Larger valence orbitals ($2p \\rightarrow 5p$) increase $\\text{H–X}$ bond length and weaken orbital overlap with hydrogen’s $1s$ orbital, dropping bond energy from $565\\text{ kJ mol}^{-1}$ ($\\text{HF}$) to $299\\text{ kJ mol}^{-1}$ ($\\text{HI}$).',
    },
    {
      id: 'u12-q4',
      question: 'When solid sodium iodide ($\\text{NaI}$) is warmed with concentrated sulfuric acid ($\\text{H}_2\\text{SO}_4$), what is the balanced redox equation showing formation of rotten-egg gas?',
      options: [
        '$\\text{NaI} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NaHSO}_4 + \\text{HI}$ only, with no redox reaction.',
        '$8\\text{HI} + 4\\text{H}_2\\text{SO}_4 \\rightarrow 4\\text{I}_2 + 4\\text{H}_2\\text{S} + 4\\text{H}_2\\text{O}$',
        '$8\\text{HI} + \\text{H}_2\\text{SO}_4 \\rightarrow 4\\text{I}_2 + \\text{H}_2\\text{S} + 4\\text{H}_2\\text{O}$',
        '$2\\text{HI} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{I}_2 + \\text{Cl}_2 + 2\\text{H}_2\\text{O}$',
      ],
      correctIndex: 2,
      explanation: 'Strong reducer $\\text{I}^-$ reduces $+6$ sulfur in one mole of $\\text{H}_2\\text{SO}_4$ all the way down to $-2$ in $\\text{H}_2\\text{S}$ ($8e^-$ transfer), balanced strictly as $8\\text{HI} + \\text{H}_2\\text{SO}_4 \\rightarrow 4\\text{I}_2 + \\text{H}_2\\text{S} + 4\\text{H}_2\\text{O}$ (fixing the $4\\text{H}_2\\text{SO}_4$ oxygen imbalance typo).',
    },
    {
      id: 'u12-q5',
      question: 'Acidifying an aqueous unknown salt with dilute $\\text{HNO}_3$ and adding $\\text{AgNO}_3(aq)$ produces a **cream-colored precipitate**. Which halide ion is present?',
      options: [
        'Fluoride ($\\text{F}^-$)',
        'Chloride ($\\text{Cl}^-$)',
        'Bromide ($\\text{Br}^-$)',
        'Iodide ($\\text{I}^-$)',
      ],
      correctIndex: 2,
      explanation: 'With aqueous $\\text{Ag}^+$: $\\text{F}^-$ gives no precipitate ($\\text{AgF}$ soluble), $\\text{Cl}^-$ gives white $\\text{AgCl}$, **$\\text{Br}^-$ gives cream $\\text{AgBr}$**, and $\\text{I}^-$ gives yellow $\\text{AgI}$.',
    },
    {
      id: 'u12-q6',
      question: 'When chlorine gas dissolves in water during municipal water purification, which two active oxidizing species kill bacteria?',
      options: [
        '$\\text{HCl}$ and $\\text{Cl}^-$',
        '$\\text{HOCl}$ and $\\text{ClO}^-$',
        '$\\text{NaCl}$ and $\\text{O}_2$',
        '$\\text{ClO}_3^-$ and $\\text{H}_2$',
      ],
      correctIndex: 1,
      explanation: 'Chlorine reacts via $\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HCl} + \\text{HOCl}$, and $\\text{HOCl} \\rightleftharpoons \\text{H}^+ + \\text{ClO}^-$. Both hypochlorous acid ($\\text{HOCl}$) and hypochlorite ion ($\\text{ClO}^-$) oxidize and destroy bacterial enzymes.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 3,
      question: '(FBISE Model Paper Section B · Q4 Adapted to Theory Summative SLO C-11-C-25/26) Explain how concentrated sulfuric acid distinguishes between solid $\\text{NaCl}$, $\\text{NaBr}$, and $\\text{NaI}$, writing balanced equations.',
      modelAnswer: [
        '**1. Reducing Power Trend (1 mark):** Down Group 17, halide reducing power increases as **$\\text{I}^- > \\text{Br}^- > \\text{Cl}^-$** because increasing ionic radius and inner-shell shielding weaken attraction to outer electrons.',
        '**2. $\\text{NaCl}$ vs. $\\text{NaBr}$ vs. $\\text{NaI}$ Observations & Equations (2 marks):**\n• **$\\text{NaCl}$:** Weakest reducer; acid–base reaction only yielding steamy white $\\text{HCl}$ fumes: $\\text{NaCl}(s) + \\text{H}_2\\text{SO}_4(l) \\rightarrow \\text{NaHSO}_4(s) + \\text{HCl}(g)$ (no S reduction).\n• **$\\text{NaBr}$:** Moderate reducer; $\\text{HBr}$ reduces $+6$ sulfur to $\\text{SO}_2$ ($+4$) alongside red-brown $\\text{Br}_2$: $2\\text{HBr} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Br}_2(g) + \\text{SO}_2(g) + 2\\text{H}_2\\text{O}$.\n• **$\\text{NaI}$:** Strongest reducer; $\\text{HI}$ reduces $+6$ sulfur deeply to $\\text{SO}_2$, yellow $\\text{S}$, and foul rotten-egg $\\text{H}_2\\text{S}$ ($-2$) with violet $\\text{I}_2$ vapors: $8\\text{HI} + \\text{H}_2\\text{SO}_4 \\rightarrow 4\\text{I}_2 + \\text{H}_2\\text{S} + 4\\text{H}_2\\text{O}$.',
      ],
    },
    {
      type: 'SRQ',
      marks: 3,
      question: '(SLO C-11-C-29) Explain with chemical equations how chlorine purifies drinking water, identifying the active species and why neutral pH maximizes disinfection.',
      modelAnswer: [
        '**1. Formation of Active Species (2 marks):** Chlorine reacts reversibly with water to form hydrochloric acid and **hypochlorous acid ($\\text{HOCl}$)**: $\\text{Cl}_2(g) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{HCl}(aq) + \\text{HOCl}(aq)$. Hypochlorous acid partially dissociates into **hypochlorite ions ($\\text{ClO}^-$)**: $\\text{HOCl}(aq) \\rightleftharpoons \\text{H}^+(aq) + \\text{ClO}^-(aq)$.',
        '**2. Mechanism & pH Effect (1 mark):** Both **$\\text{HOCl}$ and $\\text{ClO}^-$** kill bacteria by oxidizing bacterial cell membranes and vital enzymes. Maintaining slightly acidic/neutral water ($\\text{pH } 6.5\\text{–}7.5$) keeps $\\text{HOCl}$ predominant; because $\\text{HOCl}$ is neutral, it diffuses across negatively charged bacterial cell walls far faster than $\\text{ClO}^-$.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '(SLOs C-11-C-22, C-11-C-23, C-11-C-24) Explain the descending trend in halogen oxidizing power and reactivity toward hydrogen, then account for the thermal stability order of hydrogen halides using bond dissociation energies.',
      modelAnswer: [
        '**1. Oxidizing Power of Halogens (2 marks):** Order is $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$. Moving down Group 17, atomic radius and inner-shell shielding increase while electronegativity falls, making electron gain ($\\text{X}_2 + 2e^- \\rightarrow 2\\text{X}^-$) progressively weaker. Consequently, $\\text{Cl}_2$ displaces $\\text{Br}^-$ and $\\text{I}^-$ from aqueous halide salts ($\\text{Cl}_2 + 2\\text{Br}^- \\rightarrow 2\\text{Cl}^- + \\text{Br}_2$), whereas $\\text{I}_2$ displaces none.',
        '**2. Reactions with Hydrogen (2 marks):** General reaction is $\\text{H}_2(g) + \\text{X}_2 \\rightarrow 2\\text{HX}(g)$. Reactivity declines sharply down the group: $\\text{F}_2$ explodes in the cold and dark; $\\text{Cl}_2$ explodes in UV sunlight; $\\text{Br}_2$ reacts only on heating ($200\\text{–}300\\,^{\\circ}\\text{C}$ / Pt catalyst); and $\\text{I}_2$ reacts slowly and reversibly ($\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$).',
        '**3. Thermal Stability of HX (2 marks):** Stability drops as $\\text{HF} > \\text{HCl} > \\text{HBr} > \\text{HI}$ (bond energies $565 > 431 > 366 > 299\\text{ kJ mol}^{-1}$). Larger halogen valence $p$ orbitals increase $\\text{H–X}$ bond length and weaken overlap with hydrogen’s $1s$ orbital, making $\\text{HI}$ easiest to decompose thermally ($2\\text{HI} \\rightleftharpoons \\text{H}_2 + \\text{I}_2$).',
      ],
    },
  ],
  indexTerms: [
    { term: 'Halogens (Group 17)', subterm: 'oxidizing power F2 > Cl2 > Br2 > I2', sectionId: '12.1' },
    { term: 'Hydrogen Halides (HX)', subterm: 'thermal stability vs H-X bond energy', sectionId: '12.1' },
    { term: 'Halide Displacement Reactions', subterm: 'aqueous redox hierarchy', sectionId: '12.1' },
    { term: 'Halide Reducing Power', subterm: 'I- > Br- > Cl- > F-', sectionId: '12.2' },
    { term: 'Silver Nitrate Halide Test', subterm: 'AgCl white, AgBr cream, AgI yellow', sectionId: '12.2' },
    { term: 'Concentrated H2SO4 Halide Test', subterm: 'reduction to SO2 and H2S', sectionId: '12.2' },
    { term: 'Water Chlorination', subterm: 'bactericidal HOCl and ClO- species', sectionId: '12.2' },
  ],
};
