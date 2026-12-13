import { BookUnit } from '../../types/book';

export const unit08: BookUnit = {
  unitNumber: 8,
  domain: 'Domain B · Structure, Bonding & Chemical Equilibria',
  title: 'Chemical Equilibrium',
  subtitle: 'Dynamic Chemical & Physical Equilibria, Law of Mass Action (Kc, Kp, Kn, Kx), Homogeneous & Heterogeneous Systems, Le Chatelier’s Principle, Industrial Yield Optimization, and Salt Hydrolysis',
  overview:
    'In Units 6 and 7 we tracked whether reactions release heat and how fast they run; yet countless vital reactions—making ammonia fertilizer, neutralizing acids, dissolving salts, or buffering blood—never go $100\\%$ to completion. They settle into a living, balanced tug-of-war called **dynamic chemical equilibrium**. Strictly aligned with the FBISE Summative Assessment Framework (excluding Formative `C-11-B-121` manipulated $K_c$ ratios and `C-11-B-123/124` isolated microscopic–macroscopic tables), this chapter covers every form of equilibrium expression ($K_c, K_p, K_n, K_x$), temperature dependence of $K$, Le Chatelier’s Principle, Haber and Contact process optimization, AND supplies a complete section on **Salt Hydrolysis (`C-11-B-129`)** missing from the textbook body—while fixing major algebra and gas-law errors in Example 8.5 and Section 8.3.1.',
  slos: [
    { code: 'C-11-B-116', statement: 'Describe what is meant by a reversible reaction and dynamic equilibrium in terms of the rate of forward and reverse reactions being equal and the concentration of reactants and products remaining constant.', cognitive: 'U' },
    { code: 'C-11-B-117', statement: 'Define dynamic equilibrium between two physical states.', cognitive: 'K' },
    { code: 'C-11-B-118', statement: 'State the necessary conditions for equilibrium and the ways that equilibrium can be recognized.', cognitive: 'U' },
    { code: 'C-11-B-119', statement: 'Describe the microscopic events that occur when a chemical system is in equilibrium. Define with examples.', cognitive: 'U' },
    { code: 'C-11-B-120', statement: 'Deduce the equilibrium constant expression ($K_c$) from an equation for homogeneous reaction.', cognitive: 'A' },
    { code: 'C-11-B-122', statement: 'Write the equilibrium expression for a given chemical reaction in terms of concentration ($K_c$), partial pressure ($K_p$), number of moles ($K_n$), and mole fraction ($K_x$).', cognitive: 'A' },
    { code: 'C-11-B-125', statement: 'Determine if the equilibrium constant will increase or decrease when temperature is changed, given the equation for the reaction.', cognitive: 'U' },
    { code: 'C-11-B-126', statement: 'State Le Chatelier’s Principle and be able to apply it to systems in equilibrium with changes in concentration, pressure, temperature, or the addition of catalyst.', cognitive: 'U' },
    { code: 'C-11-B-127', statement: 'Explain industrial applications of Le Chatelier’s Principle using Haber’s process and the Contact process as examples.', cognitive: 'U' },
    { code: 'C-11-B-128', statement: 'Discuss the industrial applications of chemical equilibria and how it can be used to optimize chemical reactions to maximize yields and minimize waste products.', cognitive: 'U' },
    { code: 'C-11-B-129', statement: 'Use the concept of hydrolysis to explain why aqueous solutions of some salts are acidic or basic.', cognitive: 'U' },
  ],
  excludedFormativeOrPba: [
    'SLO C-11-B-121 (Determining algebraic relationships between manipulated equilibrium constants $K_c$—inverted $1/K_c$, halved $K_c^{1/2}$, or doubled $K_c^2$—for the same reaction) — Formative only.',
    'SLOs C-11-B-123 & C-11-B-124 (Standalone differentiation of macroscopic vs. microscopic events and proposing microscopic collision narratives during shifts — Section 8.1) — Formative only; basic microscopic equilibrium events remain tested under Summative SLO C-11-B-119.',
  ],
  sections: [
    {
      id: '8.1',
      sectionCode: 'Section 8.1',
      title: 'Reversible Reactions, Dynamic Chemical & Physical Equilibrium, and Recognition',
      sloRefs: ['C-11-B-116', 'C-11-B-117', 'C-11-B-118', 'C-11-B-119'],
      blocks: [
        {
          type: 'lecture',
          title: 'Two Escalators Running at Equal Speed: Why Equilibrium Looks Still Yet Never Sleeps',
          paragraphs: [
            'Most reactions in closed flasks do not run one-way until a reactant hits zero; instead, freshly formed products collide and rebuild reactants (**reversible reactions**, written with $\\rightleftharpoons$). At $t = 0$, when you mix $\\text{H}_2\\text{O}(g) + \\text{CO}(g)$, reactant collisions are at their peak ($R_f$ is maximum, $R_r = 0$). As $\\text{H}_2$ and $\\text{CO}_2$ build up, the forward rate slows while the reverse rate accelerates—until they meet! That moment is **dynamic equilibrium**: **rate of forward reaction equals rate of reverse reaction ($R_f = R_r > 0$)**, so the **macroscopic concentrations of reactants and products stay completely constant**!',
            'Look closely at what happens at the **microscopic level** (SLO `C-11-B-119`): has the reaction stopped? **Absolutely NOT!** Molecules of $\\text{CO}$ and $\\text{H}_2\\text{O}$ are still colliding, breaking bonds, and forming $\\text{CO}_2 + \\text{H}_2$ thousands of times per second—at the *exact same speed* that $\\text{CO}_2$ and $\\text{H}_2$ molecules are colliding back into $\\text{CO} + \\text{H}_2\\text{O}$! It is just like walking downward on an upward-moving escalator at the exact escalator speed: from far away (**macroscopic**), you stand motionless at the same height; up close (**microscopic**), your legs and the escalator steps are both moving continuously!',
            'Dynamic equilibrium also governs **two physical states** in a closed container (SLO `C-11-B-117`): e.g., liquid water in equilibrium with water vapor ($\\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_2\\text{O}(g)$ where **evaporation rate $=$ condensation rate**), solid iodine subliming/depositing ($\\text{I}_2(s) \\rightleftharpoons \\text{I}_2(g)$), or excess solid sugar/salt dissolving and crystallizing at equal rates in a **saturated solution**!',
            'How do chemists **ensure** and **recognize** equilibrium (`C-11-B-118`)? Necessary conditions: **(1) Closed system** (no gas/matter enters or escapes), **(2) Constant temperature**, and **(3) Reversible change**. Chemists confirm equilibrium experimentally either **physically**—when an observable property like UV–Vis color absorbance (reddish-brown $\\text{NO}_2 \\rightleftharpoons$ colorless $\\text{N}_2\\text{O}_4$), pressure, or density stops changing—or **chemically**, by withdrawing small samples at timed intervals and titrating (e.g., titrating remaining acetic acid with standard $\\text{NaOH}$ using phenolphthalein during esterification $\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$) until two consecutive readings are identical!',
          ],
          keyTakeaways: [
            '**Dynamic Equilibrium:** $R_f = R_r > 0$ and concentrations of all reactants/products remain **constant** (NOT necessarily *equal* to each other!).',
            '**Physical Dynamic Equilibrium:** Rate of forward phase change $=$ rate of reverse phase change (e.g., $\\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_2\\text{O}(g)$, or dissolution $\\rightleftharpoons$ crystallization in a saturated solution).',
            '**Recognition:** Constant color intensity/spectrophotometric absorbance (physical) or constant titration volume over time (chemical) inside a **closed vessel at constant $T$**.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 8.1',
          diagramId: 'u8-dynamic-equilibrium',
          title: 'Dynamic Equilibrium: Rate Convergence ($R_f = R_r$), Constant Concentrations & Physical States',
          caption: 'At $t_{\\text{eq}}$, forward and reverse rate curves merge ($R_f = R_r$), while concentration curves flatten parallel to the time axis without needing $[\\text{Products}] = [\\text{Reactants}]$.',
        },
        {
          type: 'notebook',
          title: 'Definitions, Necessary Conditions & Recognition of Equilibrium',
          items: [
            {
              kind: 'definition',
              term: 'Dynamic Chemical Equilibrium',
              text: 'The state of a reversible reaction in a closed system at constant temperature where the forward and reverse reactions continue simultaneously at **equal rates** ($R_f = R_r > 0$), keeping macroscopic concentrations of all reactants and products **constant** over time.',
            },
            {
              kind: 'definition',
              term: 'Dynamic Equilibrium Between Two Physical States',
              text: 'A state in a closed system at constant $T$ where two physical phases interconvert at equal opposing rates (e.g., rate of evaporation $=$ rate of condensation for $\\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_2\\text{O}(g)$; rate of dissolution $=$ rate of precipitation for a saturated solute).',
            },
            {
              kind: 'bullets',
              heading: 'Conditions & Experimental Recognition (SLO C-11-B-118)',
              points: [
                '**Conditions:** Reversible process, **closed system** (zero matter exchange), and **constant temperature**.',
                '**Physical Method (Spectrometry):** Measure light absorbance of colored species (e.g., brown $\\text{NO}_2(g)$ in $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)$) without sampling—constant absorbance confirms equilibrium.',
                '**Chemical Method (Titration):** Withdraw and quench samples over time (e.g., esterification of $\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$) and titrate acid vs. standard $\\text{NaOH}$ until titer becomes constant.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: '8.2',
      sectionCode: 'Section 8.2',
      title: 'Law of Mass Action: $K_c, K_p, K_n, K_x$, Homogeneous & Heterogeneous Equilibria',
      sloRefs: ['C-11-B-120', 'C-11-B-122'],
      blocks: [
        {
          type: 'lecture',
          title: 'Four Faces of the Equilibrium Constant ($K_c, K_p, K_n, K_x$) & Why Solids Disappear',
          paragraphs: [
            'In 1864, Norwegian chemists Cato Guldberg and Peter Waage formulated the **Law of Mass Action**: the rate of an elementary reaction is proportional to the product of the active masses (molar concentrations) of the reactants raised to their balanced stoichiometric coefficients. Setting forward rate $k_f[A]^a[B]^b$ equal to reverse rate $k_r[C]^c[D]^d$ at equilibrium yields the **equilibrium constant $K_c = \\frac{k_f}{k_r} = \\frac{[C]^c[D]^d}{[A]^a[B]^b}$** (products in numerator, reactants in denominator!). **Crucial rule:** Unlike Unit 7 *rate laws* (which use experimental exponents), the equilibrium expression **$K_c$ ALWAYS uses the balanced equation’s exact stoichiometric coefficients**!',
            'Notice what the size of $K_c$ tells you immediately: **$K_c > 1$** means products dominate reactants at equilibrium (equilibrium lies to the **right**); **$K_c < 1$** means reactants dominate (lies to the **left**). Watch its **units**: units of $K_c$ equal $(\\text{mol dm}^{-3})^{\\Delta n}$, where $\\Delta n = (c+d) - (a+b)$ for all included species! Whenever **$\\Delta n = 0$** (e.g., $\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$ or $\\text{CO} + \\text{H}_2\\text{O}(g) \\rightleftharpoons \\text{CO}_2 + \\text{H}_2$), $K_c$ is **dimensionless (no units)** and **$K_p = K_c$**!',
            'For **gas-phase reactions**, partial pressure $P_i = \\left(\\frac{n_i}{V}\\right)RT = C_i RT$ (from the **Ideal Gas Equation**—fixing the textbook’s Henry’s Law slip!) gives three partner expressions alongside $K_c$: **(1) Partial pressure $K_p$**, **(2) Mole count $K_n$**, and **(3) Mole fraction $K_x$**. Always bridge them via **$\\Delta n_{\\text{gas}} = n_{\\text{gaseous products}} - n_{\\text{gaseous reactants}}$**: **$K_p = K_c(RT)^{\\Delta n_{\\text{gas}}}$**, **$K_p = K_x(P_{\\text{total}})^{\\Delta n_{\\text{gas}}}$**, and **$K_p = K_n\\left(\\frac{P_{\\text{total}}}{n_{\\text{total}}}\\right)^{\\Delta n_{\\text{gas}}}$**!',
            'What about **heterogeneous equilibria** (more than one phase, e.g., $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$, or $3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\rightleftharpoons \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)$)? The molar concentration (density $\\div$ molar mass) of any **pure solid $(s)$ or pure liquid $(l)$** is **strictly constant** regardless of how many grams sit in the flask—so pure solids and pure liquids are **OMITTED** (set to activity $1$) from BOTH $K_c$ and $K_p$! Thus for $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$, simply $K_c = [\\text{CO}_2]$ and $K_p = P_{\\text{CO}_2}$!',
          ],
          keyTakeaways: [
            '**$K_c, K_p, K_n, K_x$** always place **products over reactants** with **balanced coefficients as exponents**.',
            '**Key Gas Bridge:** $K_p = K_c(RT)^{\\Delta n}$ ($R = 0.0821\\text{ dm}^3\\text{ atm K}^{-1}\\text{ mol}^{-1}$, $T$ in K). When $\\Delta n_{\\text{gas}} = 0$, $K_p = K_c = K_n = K_x$ and $K_c$ has no units!',
            '**Heterogeneous Rule:** Pure solids $(s)$ and pure liquids $(l)$ are **never** written in $K_c$ or $K_p$—only gases $(g)$ and aqueous ions/solutes $(aq)$ appear!',
          ],
        },
        {
          type: 'notebook',
          title: 'Equilibrium Constant Expressions ($K_c, K_p, K_n, K_x$) & Bridges',
          items: [
            {
              kind: 'equation',
              label: 'Four Equilibrium Expressions for $a\\text{A}(g) + b\\text{B}(g) \\rightleftharpoons c\\text{C}(g) + d\\text{D}(g)$',
              latex: 'K_c = \\frac{[C]^c[D]^d}{[A]^a[B]^b} \\qquad K_p = \\frac{P_C^c P_D^d}{P_A^a P_B^b} \\qquad K_n = \\frac{n_C^c n_D^d}{n_A^a n_B^b} \\qquad K_x = \\frac{x_C^c x_D^d}{x_A^a x_B^b}',
            },
            {
              kind: 'equation',
              label: 'Interconversion Bridges ($\\Delta n = \\Sigma n_{\\text{gas,prod}} - \\Sigma n_{\\text{gas,react}}$)',
              latex: 'K_p = K_c(RT)^{\\Delta n} \\qquad K_p = K_x\\,(P_{\\text{total}})^{\\Delta n} \\qquad K_p = K_n\\!\\left(\\frac{P_{\\text{total}}}{n_{\\text{total}}}\\right)^{\\Delta n}',
              note: '$n_{\\text{total}}$ = total equilibrium moles of ALL gases in the reaction vessel; $P_{\\text{total}}$ = total pressure of equilibrium mixture.',
            },
            {
              kind: 'chem-eq',
              left: '3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g)',
              right: '\\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)',
              highlight: 'K_c = \\frac{[\\text{H}_2]^4}{[\\text{H}_2\\text{O}]^4},\\quad K_p = \\frac{P_{\\text{H}_2}^4}{P_{\\text{H}_2\\text{O}}^4}\\ (\\text{solids omitted!})',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook pp. 6–13 Serious Gas-Law & Algebra Errata Repaired!',
          alerts: [
            {
              label: 'Section 8.3.1 (pp. 6–7) Henry’s Law Misattribution & Wrong Meaning of $n$',
              issue: 'Page 6 claims *"According to Henry’s law, at constant temperature, the partial pressure of a gas is directly proportional to its molar concentration."* Page 7 defines $n$ in $K_p = K_n(P/n)^{\\Delta n}$ as *"total number of moles shown by the balanced equation"*.',
              correction: 'Henry’s Law governs *dissolved gas solubility in liquids*! For gas mixtures, $P_i = \\frac{n_i}{V}RT = C_i RT$ follows directly from the **Ideal Gas Equation + Dalton’s Law**. Furthermore, in $x_i = n_i/n_{\\text{total}}$ and $K_p = K_n(P/n)^{\\Delta n}$, **$n$ is the actual total moles of gases present in the flask at equilibrium**, NOT the sum of balanced equation coefficients!',
            },
            {
              label: 'Example 8.5 (pp. 12–13) Catastrophic Arithmetic & Missing-Volume Errors!',
              issue: 'For $2\\text{ICl}(g) \\rightleftharpoons \\text{Cl}_2(g) + \\text{I}_2(g)$ ($K_c = 1.0\\times 10^{-3}$) in a **$2\\text{ dm}^3$ container**, p. 12 writes `0.5+x / 2` (for `0.05+x`), p. 13 writes `3.1×10⁻² = (0.05-x)/(2.6-2x)` (`-` typo instead of `+`), and finishes with `[ICl] = 2.6 - 2(0.029) = 2.571 M` and `[I2] = 0.079 M`—**forgetting BOTH $\\times 2$ AND dividing by $V = 2\\text{ dm}^3$!**',
              correction: 'Exact solution: $\\frac{0.05 + x}{2.6 - 2x} = \\sqrt{1.0\\times 10^{-3}} = 0.03162 \\implies 0.05 + x = 0.08222 - 0.06324x \\implies x = \\mathbf{0.0303\\text{ mol}}$. Dividing equilibrium moles by **$V = 2\\text{ dm}^3$** gives true equilibrium molarities: **$[\\text{ICl}] = \\frac{2.6 - 2(0.0303)}{2} = 1.27\\text{ mol dm}^{-3}$** and **$[\\text{Cl}_2] = [\\text{I}_2] = \\frac{0.05 + 0.0303}{2} = 0.0402\\text{ mol dm}^{-3}$**!',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 8.1 · Converting $K_c$ to $K_p$ for the Contact Process (CA 8.2 & Ex Q7)',
          problem: '(a) For $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$ at $450^\\circ\\text{C}$, equilibrium concentrations are $[\\text{SO}_2]=0.59\\text{ M}, [\\text{O}_2]=0.05\\text{ M}, [\\text{SO}_3]=0.259\\text{ M}$. Calculate $K_p$. (b) For $\\text{A}(g) \\rightleftharpoons 2\\text{B}(g)$ ($K_p = 0.133\\text{ atm}$), check which partial pressures represent equilibrium: (i) $P_B=0.175, P_A=0.102$ or (ii) $P_B=0.064, P_A=0.0308\\text{ atm}$.',
          steps: [
            '**(a) Step 1 — Find $K_c$:** $K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2[\\text{O}_2]} = \\frac{(0.259)^2}{(0.59)^2(0.05)} = \\frac{0.06708}{0.017405} = 3.854\\text{ dm}^3\\text{ mol}^{-1}$.',
            '**Step 2 — Convert to $K_p$:** $\\Delta n = 2 - (2+1) = -1$; $T = 450 + 273 = 723\\text{ K}$; $R = 0.0821\\text{ dm}^3\\text{ atm K}^{-1}\\text{ mol}^{-1}$.',
            '$K_p = K_c(RT)^{-1} = \\frac{3.854}{0.0821 \\times 723} = \\frac{3.854}{59.358} = 0.0649\\text{ atm}^{-1}$.',
            '**(b) Reaction Quotient $Q_p = P_B^2 / P_A$:** Case (i): $(0.175)^2 / 0.102 = 0.300 \\ne 0.133$ (not at equilibrium). Case (ii): $(0.064)^2 / 0.0308 = 0.1330 = K_p$ (at equilibrium!).',
          ],
          answer: '(a) $K_p = 0.0649\\text{ atm}^{-1}$; (b) Case (ii) corresponds to equilibrium.',
        },
      ],
    },
    {
      id: '8.3',
      sectionCode: 'Section 8.3',
      title: 'Le Chatelier’s Principle & Temperature Dependence of $K_c$',
      sloRefs: ['C-11-B-125', 'C-11-B-126'],
      blocks: [
        {
          type: 'lecture',
          title: 'How Equilibrium Pushes Back Against Stress — And the ONE Stress That Alters $K_c$!',
          paragraphs: [
            'Henri Le Chatelier (1884) stated one of the most predictive rules in all of science: *if a change (stress) is imposed on a system at equilibrium, the equilibrium position shifts in the direction that tends to counteract or reduce that stress.* Think of an equilibrium mixture like a well-balanced seesaw—nudge one side down and the reaction pours material across the pivot until a new balanced balance is restored!',
            'Apply all **four textbook stresses** systematically: **(1) Concentration:** Adding a reactant (or removing a product) increases forward collision frequency, shifting equilibrium **right**; adding a product shifts **left** (for example, in the chromate–dichromate equilibrium $\\text{Cr}_2\\text{O}_7^{2-}(\\text{orange}) + \\text{H}_2\\text{O} \\rightleftharpoons 2\\text{CrO}_4^{2-}(\\text{yellow}) + 2\\text{H}^+$, adding $\\text{NaOH}$ consumes $\\text{H}^+$ and turns the flask **yellow**, whereas adding $\\text{HCl}$ floods $\\text{H}^+$ and turns it **orange**!). Adding an uninvolved pure solid like $\\text{CaCO}_3(s)$ causes **no shift**. **(2) Pressure / Volume:** Squeezing a gas mixture ($P\\uparrow, V\\downarrow$) forces the system to shrink its total gas volume by shifting toward the side with **FEWER moles of gas** (e.g., $\\text{N}_2 + 3\\text{H}_2\\ [4\\text{ mol}] \\rightleftharpoons 2\\text{NH}_3\\ [2\\text{ mol}]$ shifts right; $\\text{CO} + 2\\text{H}_2\\ [3] \\rightleftharpoons \\text{CH}_3\\text{OH}\\ [1]$ shifts right—so decreasing pressure in CA 8.5 lowers methanol yield!). When **$\\Delta n_{\\text{gas}} = 0$** (e.g., $\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$), pressure/volume changes produce **zero shift**!',
            '**(3) Temperature — THE ONLY FACTOR THAT CHANGES $K_c$ AND $K_p$ (SLO C-11-B-125)!** Treat heat as an explicit reactant or product! For an **exothermic forward reaction ($\\Delta H^\\circ < 0$)**, write **$\\text{Reactants} \\rightleftharpoons \\text{Products} + \\text{Heat}$**: raising temperature adds heat to the right, driving equilibrium **left** so products drop, reactants grow, and **$K_c$ DECREASES** (that is why $K_c$ for $2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3$ collapses from $1\\times 10^{26}$ at $298\\text{ K}$ to $280$ at $1000\\text{ K}$!). Conversely, for an **endothermic forward reaction ($\\Delta H^\\circ > 0$)**, write **$\\text{Reactants} + \\text{Heat} \\rightleftharpoons \\text{Products}$**: raising temperature drives equilibrium **right**, causing **$K_c$ to INCREASE** ($\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$: $K_c$ climbs from $7.7\\times 10^{-5}$ at $0^\\circ\\text{C}$ to $0.4$ at $100^\\circ\\text{C}$)! **(4) Catalyst:** Speeds forward and reverse reactions identically; **$K_c$ and final equilibrium concentrations NEVER change**—equilibrium is merely reached faster!',
          ],
          keyTakeaways: [
            '**$K_c$ / $K_p$ depends ONLY on Temperature!** Changing concentration, pressure, volume, or catalyst shifts composition (for conc./pressure) at constant $K_c$, never changing $K_c$ itself.',
            '**Exothermic ($\\Delta H < 0$):** $T\\uparrow \\implies$ shifts LEFT $\\implies K_c \\downarrow$. **Endothermic ($\\Delta H > 0$):** $T\\uparrow \\implies$ shifts RIGHT $\\implies K_c \\uparrow$.',
            '**Pressure increase:** Favors side with **fewer gas moles**; if $\\Delta n_{\\text{gas}} = 0$, pressure has **no effect**.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 8.2',
          diagramId: 'u8-le-chatelier',
          title: 'Le Chatelier’s Four Perturbations: Shift Direction vs. Effect on $K_c$',
          caption: 'Only temperature changes $K_c$ (exothermic reactions lose $K_c$ when heated; endothermic reactions gain $K_c$). Pressure affects only systems with $\\Delta n_{\\text{gas}} \\ne 0$, and catalysts never alter position or $K_c$.',
        },
        {
          type: 'notebook',
          title: 'Le Chatelier’s Principle & Temperature Rules for $K_c$',
          items: [
            {
              kind: 'definition',
              term: 'Le Chatelier’s Principle',
              text: 'If an external change (stress in concentration, pressure, or temperature) is imposed on a system at equilibrium, the equilibrium position shifts in the direction that tends to counteract or minimize that imposed change.',
            },
            {
              kind: 'bullets',
              heading: 'Predicting How Temperature Shifts $K_c$ (SLO C-11-B-125)',
              points: [
                '**Exothermic Forward ($\\Delta H < 0$, heat on product side):** Raising $T$ drives reverse endothermic reaction $\\implies [\\text{Products}]\\downarrow, [\\text{Reactants}]\\uparrow \\implies \\mathbf{K_c\\text{ decreases}}$; cooling increases $K_c$.',
                '**Endothermic Forward ($\\Delta H > 0$, heat on reactant side):** Raising $T$ drives forward endothermic reaction $\\implies [\\text{Products}]\\uparrow, [\\text{Reactants}]\\downarrow \\implies \\mathbf{K_c\\text{ increases}}$; cooling decreases $K_c$.',
              ],
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook pp. 19–21 Typographical Fixes in Exercise 6–15',
          alerts: [
            {
              label: 'Exercise Q10(b) (p. 21) Impossible Equation `2SO3(g) + O2(g) <=> 2SO3(g)`',
              issue: 'Page 21 Q10(b) prints `2SO3(g) + O2(g) <=> 2SO3(g)   ΔH° = -198 kJ`—with $\\text{SO}_3$ on BOTH sides!',
              correction: 'The intended Contact-process reaction is **$2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g),\\ \\Delta H^\\circ = -198\\text{ kJ}$**. Raising temperature shifts this exothermic equilibrium left, **decreasing $K_c$**.',
            },
            {
              label: 'Common-Ion Purification of Brine (Exercise MCQ v, p. 19)',
              issue: 'Passing $\\text{HCl}$ gas precipitates pure $\\text{NaCl}$ crystals only from a **concentrated/saturated** $\\text{NaCl}$ solution, not a dilute one.',
              correction: 'Increasing $[\\text{Cl}^-]$ shifts $\\text{NaCl}(s) \\rightleftharpoons \\text{Na}^+(aq) + \\text{Cl}^-(aq)$ left only when $[\\text{Na}^+][\\text{Cl}^-]$ already sits near saturation ($K_{sp}$).',
            },
          ],
        },
      ],
    },
    {
      id: '8.4',
      sectionCode: 'Section 8.4',
      title: 'Industrial Optimization: Haber’s Ammonia & Contact Sulfuric Acid Processes',
      sloRefs: ['C-11-B-127', 'C-11-B-128'],
      blocks: [
        {
          type: 'lecture',
          title: 'The Chemical Engineer’s Tightrope: Balancing Equilibrium Yield Against Reaction Speed & Cost',
          paragraphs: [
            'In real chemical plants (SLO `C-11-B-128`), making maximum product while minimizing unreacted reactant waste requires combining **Le Chatelier’s Principle (Thermodynamics: how high is $\\%$ yield?)** with **Chemical Kinetics (Unit 7: how fast per hour?)** and **Plant Economics (pipe safety & energy bills)**! Look at both flagship industrial case studies:',
            '**1. Haber Process — Ammonia Synthesis ($\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g),\\ \\Delta H^\\circ = -92.46\\text{ kJ}$):** Because forward reaction is *exothermic* and shrinks gas moles ($4 \\to 2$), pure Le Chatelier theory screams *"Ice cold ($25^\\circ\\text{C}$) and $1000\\text{ atm}$!"* Why don’t factories do that? At $25^\\circ\\text{C}$, the reaction is practically frozen (zero molecules cross the $\\text{N}\\equiv\\text{N}$ barrier); and $1000\\text{ atm}$ vessels cost too much and risk bursting! Engineers strike a smart **compromise**: **$400\\text{–}450^\\circ\\text{C}$** with an **iron catalyst** (promoted with metal oxides) for speed, **$200\\text{–}300\\text{ atm}$** pressure (giving $\\sim 35\\%\\ \\text{NH}_3$ per pass), and crucially **continuous ammonia liquefaction at $-33.4^\\circ\\text{C}$** while recycling unreacted $\\text{N}_2$ and $\\text{H}_2$ back into the reactor—driving net conversion toward **$\\sim 100\\%$** with near-zero raw-material waste!',
            '**2. Contact Process — Sulfuric Acid ($2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g),\\ \\Delta H^\\circ = -198\\text{ kJ}$):** Here again forward reaction is *exothermic* ($\\Delta H < 0$) and reduces gas moles ($3 \\to 2$). Compromise conditions: **$450\\text{–}500^\\circ\\text{C}$** over a **vanadium(V) oxide ($\\text{V}_2\\text{O}_5$) catalyst** at just **$2\\text{ atm}$** (because equilibrium yield already exceeds $98\\%$ at low pressure, saving massive compressor expense!) and an optimized **$\\approx 1:1\\ \\text{SO}_2:\\text{O}_2$** feed ratio (excess $\\text{O}_2$ pushes equilibrium right without excessively diluting $[\\text{SO}_2]$). Finally (fixing the incomplete heading on textbook p. 17!), $\\text{SO}_3$ gas is never sprayed directly into water (which creates corrosive acid mist); instead it is absorbed into concentrated $98\\%\\ \\text{H}_2\\text{SO}_4$ to form **oleum ($\\text{H}_2\\text{S}_2\\text{O}_7$)**, which is safely diluted with water ($\\text{H}_2\\text{S}_2\\text{O}_7 + \\text{H}_2\\text{O} \\to 2\\text{H}_2\\text{SO}_4$).',
          ],
          keyTakeaways: [
            '**Compromise temperature ($400\\text{–}500^\\circ\\text{C}$) + Catalyst ($\\text{Fe}$ or $\\text{V}_2\\text{O}_5$):** High enough $T$ for industrial rate while keeping equilibrium yield economically viable.',
            '**Minimizing waste (SLO B-128):** Continuous **product removal** ($-33.4^\\circ\\text{C}$ $\\text{NH}_3$ liquefaction; $\\text{SO}_3$ absorption into oleum) and **closed-loop recycling** of unreacted $\\text{N}_2/\\text{H}_2$ prevent equilibrium from stalling and cut feedstock waste nearly to zero.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 8.3',
          diagramId: 'u8-haber-contact-hydrolysis',
          title: 'Industrial Equilibrium Compromise (Haber & Contact Processes) & Salt Hydrolysis Classification',
          caption: 'Left: Exact compromise temperatures, pressures, catalysts, and continuous removal/recycling loops maximizing industrial yields. Right: The four classes of aqueous salt hydrolysis explaining acidic, basic, and neutral salt solutions (SLO C-11-B-129).',
        },
        {
          type: 'notebook',
          title: 'Industrial Compromise Summary & Equations',
          items: [
            {
              kind: 'chem-eq',
              left: '\\text{N}_2(g) + 3\\text{H}_2(g)',
              condition: '400^\\circ\\text{C},\\ 200\\text{–}300\\text{ atm},\\ \\text{Fe cat.}',
              right: '2\\text{NH}_3(g)',
              highlight: '\\Delta H^\\circ = -92.46\\text{ kJ (liquefy NH}_3\\text{ at }-33.4^\\circ\\text{C, recycle N}_2/\\text{H}_2)',
            },
            {
              kind: 'chem-eq',
              left: '2\\text{SO}_2(g) + \\text{O}_2(g)',
              condition: '450\\text{–}500^\\circ\\text{C},\\ 2\\text{ atm},\\ \\text{V}_2\\text{O}_5',
              right: '2\\text{SO}_3(g)',
              highlight: '\\Delta H^\\circ = -198\\text{ kJ (then }\\text{SO}_3+\\text{H}_2\\text{SO}_4\\to\\text{H}_2\\text{S}_2\\text{O}_7\\text{)}',
            },
          ],
        },
      ],
    },
    {
      id: '8.5',
      sectionCode: 'Section 8.5',
      title: 'Salt Hydrolysis: Why Aqueous Salt Solutions Turn Acidic, Basic, or Neutral',
      sloRefs: ['C-11-B-129'],
      blocks: [
        {
          type: 'lecture',
          title: 'Curriculum Gap Filled: How Conjugate Ions React with Water to Shift pH!',
          paragraphs: [
            '*(Curriculum Note: Although omitted from the printed Unit 8 textbook chapter, **SLO `C-11-B-129`** is explicitly Summative in the FBISE Assessment Framework!)* You already know pure water self-ionizes slightly ($\\text{H}_2\\text{O} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_3\\text{O}^+ + \\text{OH}^-$), keeping $[\\text{H}_3\\text{O}^+] = [\\text{OH}^-] = 10^{-7}\\text{ M}$ ($\\text{pH} = 7.00$). So why does dissolving baking soda ($\\text{Na}_2\\text{CO}_3$) make water alkaline ($\\text{pH} > 7$), whereas dissolving ammonium chloride ($\\text{NH}_4\\text{Cl}$) or alum ($\\text{AlCl}_3$) turns water acidic ($\\text{pH} < 7$)?',
            'The answer is **salt hydrolysis**: the reversible acid–base equilibrium in which the cation or anion of a dissolved salt reacts with water molecules to disturb the balance between $\\text{H}_3\\text{O}^+$ and $\\text{OH}^-$. Remember **one simple conjugate-strength rule**: ions that come from **strong acids** ($\\text{Cl}^-, \\text{Br}^-, \\text{NO}_3^-, \\text{SO}_4^{2-}$) or **strong bases** ($\\text{Na}^+, \\text{K}^+, \\text{Ca}^{2+}$) are ultra-weak conjugates—they **NEVER hydrolyze water**! By contrast, ions derived from **weak acids** ($\\text{CH}_3\\text{COO}^-, \\text{CO}_3^{2-}, \\text{CN}^-, \\text{F}^-$) or **weak bases** ($\\text{NH}_4^+$, plus small high-charge metal aqua-ions like $[\\text{Al}(\\text{H}_2\\text{O})_6]^{3+}$ and $[\\text{Fe}(\\text{H}_2\\text{O})_6]^{3+}$) actively hydrolyze water!',
            'Classify every salt in $3$ seconds using its parent acid and parent base: **(1) Strong Acid + Strong Base ($\\text{NaCl}, \\text{KNO}_3$):** Neither ion hydrolyzes $\\implies$ **Neutral ($\\text{pH} = 7$)**. **(2) Strong Acid + Weak Base ($\\text{NH}_4\\text{Cl}, (\\text{NH}_4)_2\\text{SO}_4, \\text{AlCl}_3, \\text{FeCl}_3$):** Only the cation hydrolyzes (**cationic hydrolysis**), releasing $\\text{H}_3\\text{O}^+$: $\\text{NH}_4^+(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{NH}_3(aq) + \\text{H}_3\\text{O}^+(aq)$ (or $[\\text{Al}(\\text{H}_2\\text{O})_6]^{3+} + \\text{H}_2\\text{O} \\rightleftharpoons [\\text{Al}(\\text{H}_2\\text{O})_5\\text{OH}]^{2+} + \\text{H}_3\\text{O}^+$) $\\implies$ **Acidic ($\\text{pH} < 7$)**! **(3) Weak Acid + Strong Base ($\\text{CH}_3\\text{COONa}, \\text{Na}_2\\text{CO}_3, \\text{KCN}$):** Only the anion hydrolyzes (**anionic hydrolysis**), stripping $\\text{H}^+$ from water to leave free $\\text{OH}^-$: $\\text{CH}_3\\text{COO}^-(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{CH}_3\\text{COOH}(aq) + \\text{OH}^-(aq)$ $\\implies$ **Basic ($\\text{pH} > 7$)**! **(4) Weak Acid + Weak Base ($\\text{CH}_3\\text{COONH}_4, \\text{NH}_4\\text{CN}$):** Both ions hydrolyze; pH depends on $K_a$ vs. $K_b$ (neutral if $K_a \\approx K_b$, acidic if $K_a > K_b$, basic if $K_b > K_a$).',
          ],
          keyTakeaways: [
            '**Rule of the Stronger Parent:** A salt from a **strong acid + weak base** is **acidic ($\\text{pH} < 7$)**; a salt from a **weak acid + strong base** is **basic ($\\text{pH} > 7$)**; a salt from a **strong acid + strong base** is **neutral ($\\text{pH} = 7$)**.',
            '**Small high-charge cations** ($\\text{Al}^{3+}, \\text{Fe}^{3+}, \\text{Cu}^{2+}$) polarize coordinated $\\text{H}_2\\text{O}$ ligands strongly, releasing $\\text{H}_3\\text{O}^+$ and making their salt solutions distinctly acidic.',
          ],
        },
        {
          type: 'notebook',
          title: 'Salt Hydrolysis Equations & Acidic/Basic Salt Behavior (SLO C-11-B-129)',
          items: [
            {
              kind: 'definition',
              term: 'Salt Hydrolysis',
              text: 'The reversible chemical reaction of the cation and/or anion of a dissolved salt with water molecules to produce excess $\\text{H}_3\\text{O}^+$ (acidic solution) or excess $\\text{OH}^-$ (basic solution).',
            },
            {
              kind: 'chem-eq',
              left: '\\text{NH}_4^+(aq) + \\text{H}_2\\text{O}(l)',
              right: '\\text{NH}_3(aq) + \\text{H}_3\\text{O}^+(aq)',
              highlight: 'Cationic Hydrolysis → Acidic (pH < 7) for NH₄Cl, (NH₄)₂SO₄',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CO}_3^{2-}(aq) + \\text{H}_2\\text{O}(l)',
              right: '\\text{HCO}_3^-(aq) + \\text{OH}^-(aq)',
              highlight: 'Anionic Hydrolysis → Basic (pH > 7) for Na₂CO₃, CH₃COONa',
            },
          ],
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Unit 8 Master Reference · Equilibrium Expressions, Le Chatelier, Industry & Salt Hydrolysis',
    headers: ['Concept / Process', 'Defining Equation / Condition', 'Key Behavior / Rules', 'FBISE Exam Traps & Errata'],
    rows: [
      ['Dynamic Equilibrium', '$R_f = R_r > 0$; closed system, const. $T$', 'Macroscopic conc. constant; microscopic rxns keep running', 'Constant $\\ne$ Equal ($[P]$ need not equal $[R]$)'],
      ['Equilibrium Expressions', '$K_c, K_p, K_n, K_x$ (Products / Reactants)', '$K_p = K_c(RT)^{\\Delta n} = K_x(P)^{\\Delta n} = K_n(P/n_{\\text{tot}})^{\\Delta n}$', 'Exclude pure $(s)$ & $(l)$; $\\Delta n=0 \\implies K_p=K_c$ (no units)'],
      ['Concentration Stress', 'Add reactant / remove product', 'Equilibrium shifts RIGHT; $K_c$ UNCHANGED', 'Chromate $\\text{Cr}_2\\text{O}_7^{2-}$(orange) $\\rightleftharpoons$ $\\text{CrO}_4^{2-}$(yellow) with $\\text{OH}^-$'],
      ['Pressure / Volume Stress', 'Raise $P$ (lower $V$)', 'Shifts to **fewer gas moles**; $K_c$ UNCHANGED', '$\\Delta n_{\\text{gas}} = 0$ (e.g. $\\text{H}_2+\\text{I}_2\\rightleftharpoons 2\\text{HI}$): NO shift!'],
      ['Temperature Stress', 'Raise $T$ (add heat)', 'Exo ($\\Delta H<0$): shifts LEFT, **$K_c \\downarrow$**; Endo: RIGHT, **$K_c \\uparrow$**', 'ONLY temperature alters the numerical value of $K_c$ & $K_p$!'],
      ['Catalyst Addition', 'Add $\\text{Fe}$ or $\\text{V}_2\\text{O}_5$', 'Speeds $R_f$ and $R_r$ equally; reaches eq. faster', 'NO change in equilibrium yield or $K_c$'],
      ['Haber & Contact', '$\\text{N}_2+3\\text{H}_2\\rightleftharpoons 2\\text{NH}_3$; $2\\text{SO}_2+\\text{O}_2\\rightleftharpoons 2\\text{SO}_3$', '$400\\text{–}500^\\circ\\text{C}$ compromise + continuous removal/recycle', 'Note Contact uses $2\\text{ atm}$ & $1:1$ ratio + oleum absorption'],
      ['Salt Hydrolysis', '$\\text{NH}_4^+ + \\text{H}_2\\text{O} \\to \\text{H}_3\\text{O}^+$; $\\text{Ac}^- + \\text{H}_2\\text{O} \\to \\text{OH}^-$', 'SA+WB $\\to$ acidic; WA+SB $\\to$ basic; SA+SB $\\to$ pH 7', 'Explicit Summative SLO `C-11-B-129` (omitted in textbook!)'],
    ],
  },
  quiz: [
    {
      id: 'u8-q1',
      question: 'Which quantity is the ONLY external factor capable of changing the numerical value of $K_c$ or $K_p$ for a given reversible reaction?',
      options: [
        'Total pressure applied to the gas mixture',
        'Adding a solid heterogeneous catalyst',
        'Temperature',
        'Adding excess reactant at constant volume',
      ],
      correctIndex: 2,
      explanation: 'At a given temperature, $K_c$ and $K_p$ have a single fixed value regardless of initial concentrations, pressure, or catalysts. Only temperature shifts $K_c$ (via $\\Delta H$).',
    },
    {
      id: 'u8-q2',
      question: 'For which equilibrium does $K_c$ have NO units and $K_p = K_c$?',
      options: [
        '$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$',
        '$2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$',
        '$\\text{CO}_2(g) + \\text{H}_2(g) \\rightleftharpoons \\text{CO}(g) + \\text{H}_2\\text{O}(g)$',
        '$\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$',
      ],
      correctIndex: 2,
      explanation: 'For $\\text{CO}_2(g) + \\text{H}_2(g) \\rightleftharpoons \\text{CO}(g) + \\text{H}_2\\text{O}(g)$, $\\Delta n = 2 - 2 = 0$, so $K_p = K_c(RT)^0 = K_c$ and all concentration units cancel.',
    },
    {
      id: 'u8-q3',
      question: 'What is the correct $K_c$ expression for the heterogeneous reaction $\\text{PCl}_5(s) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$ (Exercise Q8b)?',
      options: [
        '$K_c = \\frac{[\\text{PCl}_3][\\text{Cl}_2]}{[\\text{PCl}_5]}$',
        '$K_c = [\\text{PCl}_3][\\text{Cl}_2]$',
        '$K_c = \\frac{[\\text{PCl}_5]}{[\\text{PCl}_3][\\text{Cl}_2]}$',
        '$K_c = [\\text{PCl}_3] + [\\text{Cl}_2]$',
      ],
      correctIndex: 1,
      explanation: 'Pure solid $\\text{PCl}_5(s)$ has constant concentration/activity ($= 1$) and is omitted from equilibrium constant expressions, leaving $K_c = [\\text{PCl}_3][\\text{Cl}_2]$.',
    },
    {
      id: 'u8-q4',
      question: 'For $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g),\\ \\Delta H^\\circ = -198\\text{ kJ}$, increasing the temperature causes:',
      options: [
        'Equilibrium to shift right and $K_c$ to increase.',
        'Equilibrium to shift left and $K_c$ to decrease.',
        'No change in $K_c$, only faster attainment of equilibrium.',
        'More $\\text{SO}_3$ to form due to increased collisions.',
      ],
      correctIndex: 1,
      explanation: 'Because the forward reaction is exothermic ($\\Delta H^\\circ < 0$), adding heat pushes equilibrium backward (left) to absorb heat, reducing $[\\text{SO}_3]$ and decreasing $K_c$.',
    },
    {
      id: 'u8-q5',
      question: 'Which combination increases the equilibrium yield of $\\text{SO}_3(g)$ in the Contact Process ($2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g),\\ \\Delta H^\\circ = -198\\text{ kJ}$)?',
      options: [
        'Increasing temperature and adding $\\text{V}_2\\text{O}_5$ catalyst',
        'Increasing pressure and increasing $[\\text{O}_2]$ concentration',
        'Increasing pressure and increasing temperature',
        'Adding $\\text{V}_2\\text{O}_5$ catalyst alone',
      ],
      correctIndex: 1,
      explanation: 'Higher pressure favors fewer gas moles ($3 \\to 2$, right) and adding $\\text{O}_2$ shifts right; raising $T$ lowers $\\text{SO}_3$ yield and a catalyst changes rate only (Text Exercise MCQ vii).',
    },
    {
      id: 'u8-q6',
      question: 'Orange dichromate ion establishes equilibrium in water: $\\text{Cr}_2\\text{O}_7^{2-}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons 2\\text{CrO}_4^{2-}(aq) + 2\\text{H}^+(aq)$ (yellow). Adding dilute $\\text{NaOH}(aq)$ turns the solution:',
      options: [
        'Deep orange, because $\\text{NaOH}$ increases $[\\text{H}^+]$',
        'Yellow, because $\\text{OH}^-$ removes $\\text{H}^+$ and shifts equilibrium to the right',
        'Colorless, because $\\text{Cr}_2\\text{O}_7^{2-}$ precipitates',
        'Unchanged, because $\\text{Na}^+$ is a spectator ion',
      ],
      correctIndex: 1,
      explanation: '$\\text{OH}^-$ neutralizes $\\text{H}^+$ ions ($\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$). Reducing $[\\text{H}^+]$ shifts equilibrium right toward yellow $\\text{CrO}_4^{2-}$ (Text Exercise Q15).',
    },
    {
      id: 'u8-q7',
      question: 'In Haber’s synthesis of ammonia, why is the temperature maintained around $400\\text{–}450^\\circ\\text{C}$ rather than room temperature ($25^\\circ\\text{C}$) even though the reaction is exothermic?',
      options: [
        'Room temperature shifts the equilibrium position toward $\\text{N}_2$ and $\\text{H}_2$.',
        'Ammonia liquefies inside the catalyst bed at $25^\\circ\\text{C}$.',
        'At $25^\\circ\\text{C}$ the reaction rate is negligibly slow, so $400^\\circ\\text{C}$ + Fe catalyst gives an economical rate while pressure ($200\\text{–}300\\text{ atm}$) maintains good yield.',
        'The iron catalyst melts at temperatures below $400^\\circ\\text{C}$.',
      ],
      correctIndex: 2,
      explanation: 'Although $25^\\circ\\text{C}$ gives a higher theoretical $K_c$, kinetics are almost zero; $400\\text{–}450^\\circ\\text{C}$ with $\\text{Fe}$ catalyst optimizes rate alongside $200\\text{–}300\\text{ atm}$ pressure and continuous $\\text{NH}_3$ liquefaction.',
    },
    {
      id: 'u8-q8',
      question: 'Why does an aqueous solution of ammonium chloride ($\\text{NH}_4\\text{Cl}$) turn blue litmus paper red ($\\text{pH} < 7$)?',
      options: [
        '$\\text{Cl}^-$ hydrolyzes water to produce $\\text{HCl}$ gas and $\\text{OH}^-$ ions.',
        '$\\text{NH}_4^+$ donates a proton to water ($\\text{NH}_4^+ + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_3 + \\text{H}_3\\text{O}^+$), increasing $[\\text{H}_3\\text{O}^+]$.',
        '$\\text{NH}_4\\text{Cl}$ is a covalent acid that reacts irreversibly with water.',
        'Both $\\text{NH}_4^+$ and $\\text{Cl}^-$ release $\\text{H}^+$ ions equally.',
      ],
      correctIndex: 1,
      explanation: '$\\text{NH}_4\\text{Cl}$ is a salt of strong acid ($\\text{HCl}$) and weak base ($\\text{NH}_3$). $\\text{Cl}^-$ does not hydrolyze, while $\\text{NH}_4^+$ undergoes cationic hydrolysis releasing $\\text{H}_3\\text{O}^+$ ($\\text{pH} < 7$, SLO C-11-B-129).',
    },
    {
      id: 'u8-q9',
      question: 'Which aqueous $0.1\\text{ M}$ salt solution has a $\\text{pH} > 7$ (basic)?',
      options: ['$\\text{KNO}_3$', '$\\text{NH}_4\\text{Cl}$', '$\\text{AlCl}_3$', '$\\text{CH}_3\\text{COONa}$'],
      correctIndex: 3,
      explanation: 'Sodium acetate ($\\text{CH}_3\\text{COONa}$) comes from weak acid ($\\text{CH}_3\\text{COOH}$) and strong base ($\\text{NaOH}$). Acetate undergoes anionic hydrolysis ($\\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{COOH} + \\text{OH}^-$), yielding $\\text{pH} > 7$.',
    },
  ],
  examQuestions: [
    {
      type: 'ERQ',
      marks: 7,
      question: '(a) Explain how dynamic chemical equilibrium is established at the microscopic level, and state three necessary conditions plus one physical and one chemical method to recognize equilibrium. (b) In a $2.0\\text{ dm}^3$ flask at $230^\\circ\\text{C}$, $2\\text{ICl}(g) \\rightleftharpoons \\text{Cl}_2(g) + \\text{I}_2(g)$ ($K_c = 1.0\\times 10^{-3}$) contains $1.6\\text{ mol ICl}$, $0.05\\text{ mol Cl}_2$, and $0.05\\text{ mol I}_2$ when $1.0\\text{ mol ICl}$ is added. Calculate the new equilibrium concentrations (repairing the textbook volume omission!).',
      modelAnswer: [
        '**(a) Microscopic View, Conditions & Recognition:** At equilibrium, reactant molecules continue colliding to form products while product molecules simultaneously collide to regenerate reactants at **equal speeds ($R_f = R_r > 0$)**, leaving macroscopic concentrations constant.',
        '*Conditions:* (1) Closed vessel, (2) Constant temperature, (3) Reversible reaction. *Recognition:* (i) Physical spectrometry (e.g., constant light absorbance of brown $\\text{NO}_2$ in $\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$); (ii) Chemical titration (sampling esterification and titrating $\\text{CH}_3\\text{COOH}$ with standard $\\text{NaOH}$ until titer becomes constant).',
        '**(b) Corrected ICE Calculation ($V = 2.0\\text{ dm}^3$):** After adding $1.0\\text{ mol}$, initial moles are $\\text{ICl} = 2.6,\\ \\text{Cl}_2 = 0.05,\\ \\text{I}_2 = 0.05$. At new equilibrium, moles are $(2.6-2x),\\ (0.05+x),\\ (0.05+x)$ and concentrations are divided by $2.0\\text{ dm}^3$.',
        '$K_c = \\frac{[(0.05+x)/2]^2}{[(2.6-2x)/2]^2} = 1.0\\times 10^{-3}$. Taking square roots: $\\frac{0.05+x}{2.6-2x} = 0.03162 \\implies 0.05 + x = 0.08222 - 0.06324x \\implies 1.06324x = 0.03222 \\implies x = 0.0303\\text{ mol}$.',
        'Dividing by **$V = 2.0\\text{ dm}^3$**: $[\\text{ICl}] = \\frac{2.6 - 2(0.0303)}{2} = \\mathbf{1.27\\text{ mol dm}^{-3}}$; $[\\text{Cl}_2] = [\\text{I}_2] = \\frac{0.05 + 0.0303}{2} = \\mathbf{0.0402\\text{ mol dm}^{-3}}$.',
      ],
    },
    {
      type: 'ERQ',
      marks: 7,
      question: 'Explain how Le Chatelier’s Principle and reaction kinetics are combined industrially to maximize yield and minimize waste products in (a) Haber’s Process for $\\text{NH}_3$ and (b) the Contact Process for $\\text{H}_2\\text{SO}_4$.',
      modelAnswer: [
        '**(a) Haber Process ($\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3,\\ \\Delta H^\\circ = -92.46\\text{ kJ}$):** Exothermic forward reaction with $4\\to 2$ drop in gas moles theoretically favors very low temperature and high pressure.',
        'Because too-low temperatures freeze reaction rate, plants use a compromise **$400\\text{–}450^\\circ\\text{C}$** with a promoted **iron catalyst** and **$200\\text{–}300\\text{ atm}$** ($\\sim 35\\%$ per pass). Continuous **liquefaction of $\\text{NH}_3$ at $-33.4^\\circ\\text{C}$** pulls equilibrium right while **recycling unreacted $\\text{N}_2/\\text{H}_2$** gives near-$100\\%$ utilization and minimal waste.',
        '**(b) Contact Process ($2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3,\\ \\Delta H^\\circ = -198\\text{ kJ}$):** Uses compromise **$450\\text{–}500^\\circ\\text{C}$**, **$\\text{V}_2\\text{O}_5$ catalyst**, low **$2\\text{ atm}$** pressure (economical because conversion already exceeds $98\\%$), and **$1:1\\ \\text{SO}_2:\\text{O}_2$** ratio (moderate excess $\\text{O}_2$ drives yield without diluting $\\text{SO}_2$).',
        'To avoid acid mist waste, $\\text{SO}_3$ is absorbed into $98\\%\\ \\text{H}_2\\text{SO}_4$ forming oleum ($\\text{H}_2\\text{S}_2\\text{O}_7$) before controlled dilution with water.',
      ],
    },
    {
      type: 'SRQ',
      marks: 4,
      question: '(SLO C-11-B-129) Using the concept of salt hydrolysis, explain with balanced ionic equations why an aqueous solution of $\\text{NH}_4\\text{Cl}$ is acidic, $\\text{CH}_3\\text{COONa}$ is basic, and $\\text{NaCl}$ is neutral.',
      modelAnswer: [
        '**$\\text{NaCl}$ (Neutral, $\\text{pH} = 7$):** Formed from strong acid ($\\text{HCl}$) and strong base ($\\text{NaOH}$). Neither $\\text{Na}^+$ nor $\\text{Cl}^-$ hydrolyzes water, so $[\\text{H}_3\\text{O}^+] = [\\text{OH}^-]$.',
        '**$\\text{NH}_4\\text{Cl}$ (Acidic, $\\text{pH} < 7$):** Derived from strong acid ($\\text{HCl}$) and weak base ($\\text{NH}_3$). $\\text{NH}_4^+$ undergoes cationic hydrolysis: $\\text{NH}_4^+(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{NH}_3(aq) + \\text{H}_3\\text{O}^+(aq)$, generating excess hydronium ions.',
        '**$\\text{CH}_3\\text{COONa}$ (Basic, $\\text{pH} > 7$):** Derived from weak acid ($\\text{CH}_3\\text{COOH}$) and strong base ($\\text{NaOH}$). Acetate undergoes anionic hydrolysis: $\\text{CH}_3\\text{COO}^-(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{CH}_3\\text{COOH}(aq) + \\text{OH}^-(aq)$, generating excess hydroxide ions.',
      ],
    },
    {
      type: 'SRQ',
      marks: 4,
      question: 'In a reaction $\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$, $K_c = 794$ at $298\\text{ K}$ and $K_c = 54$ at $700\\text{ K}$ (Exercise Q16). Deduce whether the forward reaction is exothermic or endothermic, and state how changing pressure affects this equilibrium.',
      modelAnswer: [
        '**Enthalpy Deduction:** Raising the temperature from $298\\text{ K}$ to $700\\text{ K}$ caused $K_c$ to drop sharply from $794$ to $54$.',
        'By Le Chatelier’s Principle, higher temperature always favors the endothermic direction; since equilibrium shifted toward the reactants (decreasing $K_c$), the reverse reaction is endothermic and the **forward reaction is exothermic ($\\Delta H^\\circ < 0$)**.',
        '**Effect of Pressure:** Since there are $2\\text{ mol}$ of gas on both sides ($\\Delta n_{\\text{gas}} = 2 - 2 = 0$), changing pressure or volume causes **no shift** in the equilibrium position.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Contact process (V2O5 catalyst, SO3)', sectionId: '8.4' },
    { term: 'Dynamic equilibrium (chemical & physical)', sectionId: '8.1' },
    { term: 'Equilibrium constants (Kc, Kp, Kn, Kx)', sectionId: '8.2' },
    { term: 'Haber process (NH3 optimization)', sectionId: '8.4' },
    { term: 'Heterogeneous equilibria (omitting solids/liquids)', sectionId: '8.2' },
    { term: 'Homogeneous equilibria', sectionId: '8.2' },
    { term: 'Law of Mass Action', sectionId: '8.2' },
    { term: 'Le Chatelier’s Principle', sectionId: '8.3' },
    { term: 'Microscopic events at equilibrium', sectionId: '8.1' },
    { term: 'Recognition of equilibrium (spectrometry & titration)', sectionId: '8.1' },
    { term: 'Salt hydrolysis (acidic, basic, neutral pH)', sectionId: '8.5' },
    { term: 'Temperature effect on Kc', sectionId: '8.3' },
  ],
};
