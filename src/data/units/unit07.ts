import { BookUnit } from '../../types/book';

export const unit07: BookUnit = {
  unitNumber: 7,
  domain: 'Domain B · Structure, Bonding & Reaction Dynamics',
  title: 'Chemical Kinetics',
  subtitle: 'Rates of Reaction, Rate Law & Orders (0, 1st, 2nd, 3rd, Fractional, Pseudo-1st), Initial Rates & Half-Life Methods, Temperature & Boltzmann Curves, Reaction Mechanisms, and Catalysis',
  overview:
    'Thermodynamics (Unit 6) tells us *whether* a reaction favors products, whereas **Chemical Kinetics** reveals *how fast* it happens and **the exact molecular pathway (mechanism)** it follows! Strictly adhering to the FBISE Summative Assessment Framework (excluding Formative SLO `C-11-B-111` on Gibbs feasibility $\\Delta G^\\circ$, already mastered conceptually in Unit 6), this chapter guides you from average vs. instantaneous reaction rates through experimental rate laws, all six order types, initial-rate and half-life calculations of the rate constant $k$, Maxwell–Boltzmann curves and the Arrhenius equation, multi-step reaction mechanisms, and catalytic activation-energy lowering—while repairing every textbook sign, unit, arithmetic, and blurred-formula typo.',
  slos: [
    { code: 'C-11-B-105', statement: 'Explain the rate of reaction, and rate constant.', cognitive: 'U' },
    { code: 'C-11-B-106', statement: 'Use experimental data to calculate the rate of a chemical reaction.', cognitive: 'A' },
    { code: 'C-11-B-107', statement: 'Explain the concept of activation energy and its role in chemical reactions.', cognitive: 'U' },
    { code: 'C-11-B-108', statement: 'Use the Boltzmann distribution curve to explain the effect of temperature on the rate of a reaction.', cognitive: 'U' },
    { code: 'C-11-B-109', statement: 'Explain the concept of catalyst and how they increase the rate of a reaction by lowering the activation energy.', cognitive: 'U' },
    { code: 'C-11-B-110', statement: 'Interpret reaction pathway diagrams, including in the presence and absence of catalysts.', cognitive: 'U' },
    { code: 'C-11-B-112', statement: 'Use rate equations, including orders of reaction and rate constant.', cognitive: 'A' },
    { code: 'C-11-B-113', statement: 'Suggest a reaction mechanism that is consistent with a given rate equation and rate-determining step.', cognitive: 'A' },
    { code: 'C-11-B-114', statement: 'Calculate the numerical value of a rate constant using the initial rates and half-life method.', cognitive: 'A' },
    { code: 'C-11-B-115', statement: 'Describe the effect of temperature change on the rate constant and rate of reaction.', cognitive: 'U' },
  ],
  excludedFormativeOrPba: [
    'SLO C-11-B-111 (Section 7.7: Relationship between Gibbs free energy change $\\Delta G^\\circ$ and thermodynamic feasibility of a reaction, plus Exercise Q14) — Formative only in Unit 7 (conceptual $\\Delta G^\\circ$ is already covered under Unit 6 SLO C-11-B-102).',
  ],
  sections: [
    {
      id: '7.1',
      sectionCode: 'Section 7.1',
      title: 'Reaction Rates: Average vs. Instantaneous Rate & Experimental Measurement',
      sloRefs: ['C-11-B-105', 'C-11-B-106'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why Reaction Speed Shrinks Every Second & How Chemists Measure It',
          paragraphs: [
            'Chemical reactions run at wildly different speeds—acid–base neutralization finishes in microseconds, muscle contraction in milliseconds, and fermentation over weeks. Chemists define the **rate of reaction** as the **change in molar concentration of a reactant or product per unit time** (standard units: **$\\text{mol dm}^{-3}\\text{ s}^{-1}$**). Because reactant concentration falls as the reaction proceeds, a minus sign is attached to reactant changes (**$\\text{Rate} = -\\frac{d[A]}{dt}$**) while a plus sign marks product growth (**$\\text{Rate} = +\\frac{d[B]}{dt}$**), ensuring the reported rate is always positive!',
            'Look at a concentration-vs.-time graph: at $t = 0$, the curve is **steepest** because the beaker is packed with fresh reactant molecules colliding frequently. Every passing second consumes reactants, so **the slope flattens continuously until the reaction finishes**—meaning reaction rate is **never constant** for ordinary (non-zero-order) reactions! Dividing $\\Delta[C] / \\Delta t$ between two clock readings gives the **average rate** across that interval, whereas drawing a **tangent slope** at a single instant $t$ yields the true **instantaneous rate** ($dx/dt$).',
            'When stoichiometric coefficients are not $1:1$ (for example, $a\\text{A} + b\\text{B} \\to c\\text{C}$), divide each species’ rate of change by its stoichiometric coefficient so every species reports the same unique reaction rate: $\\text{Rate} = -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt}$.',
          ],
          keyTakeaways: [
            'Reaction rate decreases continuously with time as reactant concentration drops (except in zero-order reactions).',
            '**Average rate** uses $\\Delta[\\text{X}] / \\Delta t$ over an interval; **instantaneous rate** equals the tangent slope $\\pm d[\\text{X}]/dt$ at one instant.',
            'Standard SI/FBISE unit of reaction rate is **$\\text{mol dm}^{-3}\\text{ s}^{-1}$** regardless of reaction order.',
          ],
        },
        {
          type: 'notebook',
          title: 'Rate Definitions & Stoichiometric Rate Relationships',
          items: [
            {
              kind: 'definition',
              term: 'Rate of Reaction',
              text: 'Change in molar concentration of a reactant or product per unit time (units: $\\text{mol dm}^{-3}\\text{ s}^{-1}$). Measured over a finite interval $\\Delta t$ as **average rate**, or at an instant via tangent slope $dx/dt$ as **instantaneous rate**.',
            },
            {
              kind: 'equation',
              label: 'General Rate Expression for $A \\to B$ and $aA + bB \\to cC$',
              latex: '\\text{Rate} = -\\frac{d[A]}{dt} = +\\frac{d[B]}{dt} \\qquad \\text{General: } \\text{Rate} = -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt}',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook pp. 2–4 Typographical & Arithmetic Errors Repaired',
          alerts: [
            {
              label: 'Example 7.1 (p. 4) Wrong Denominator (`22` instead of `20`) & Page 2 Figure Reference',
              issue: 'Page 2 refers to *"Fig. 9.1"* instead of Fig. 7.1 and splits `mole dm-\\n3 s-1`. Worse, Page 4 Example 7.1 sets $dt = 20\\text{ s} - 0.0 = 20\\text{ s}$ and $d[C] = 0.38\\text{ mol dm}^{-3}$, then writes `dx/dt = 0.38 / 22 = 0.019 mol/dm³/s` (plus spells *"Chage"*!).',
              correction: 'The correct division is **$\\frac{0.38\\text{ mol dm}^{-3}}{20\\text{ s}} = 0.019\\text{ mol dm}^{-3}\\text{ s}^{-1}$** (`22` in the printed denominator is a typesetting error for `20`; $0.38 / 22 = 0.0173$, whereas $0.38 / 20 = 0.019$!).',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 7.1 · Average Rate from Concentration–Time Data (Text Example 7.1)',
          problem: 'In a study of $\\text{A} + \\text{B} \\to \\text{C}$, the measured concentrations of product $\\text{C}$ are: $0.00\\text{ M}$ at $0\\text{ s}$, $0.20\\text{ M}$ at $10\\text{ s}$, $0.38\\text{ M}$ at $20\\text{ s}$, $0.45\\text{ M}$ at $30\\text{ s}$, and $0.60\\text{ M}$ at $40\\text{ s}$. Calculate the average rate between (a) $0\\text{–}20\\text{ s}$ and (b) $20\\text{–}40\\text{ s}$, and explain the trend.',
          steps: [
            '**(a) Interval $0 \\to 20\\text{ s}$:** $\\Delta[C] = 0.38 - 0.00 = 0.38\\text{ mol dm}^{-3}$; $\\Delta t = 20 - 0 = 20\\text{ s}$.',
            '$\\text{Average Rate} = \\frac{0.38}{20} = 0.019\\text{ mol dm}^{-3}\\text{ s}^{-1}$.',
            '**(b) Interval $20 \\to 40\\text{ s}$:** $\\Delta[C] = 0.60 - 0.38 = 0.22\\text{ mol dm}^{-3}$; $\\Delta t = 40 - 20 = 20\\text{ s}$.',
            '$\\text{Average Rate} = \\frac{0.22}{20} = 0.011\\text{ mol dm}^{-3}\\text{ s}^{-1}$.',
          ],
          answer: '(a) $0.019\\text{ mol dm}^{-3}\\text{ s}^{-1}$; (b) $0.011\\text{ mol dm}^{-3}\\text{ s}^{-1}$ (rate drops as reactants $\\text{A}$ and $\\text{B}$ are depleted).',
        },
      ],
    },
    {
      id: '7.2',
      sectionCode: 'Section 7.2',
      title: 'Rate Law, Rate Constant ($k$) & All Six Orders of Reaction',
      sloRefs: ['C-11-B-105', 'C-11-B-112', 'C-11-B-114'],
      blocks: [
        {
          type: 'lecture',
          title: 'The "Group Project" Secret: Why Balanced Equations Do NOT Predict Rate Laws!',
          paragraphs: [
            'Imagine a four-student group project! All four names appear on the cover page (the balanced chemical equation). Yet behind closed doors, **only one student** is doing the slow bottleneck typing (the **rate-determining step**), while the other three are fast or asleep! Adding more of the fast/sleeping students cannot speed up submission! In chemistry, that is why **you can NEVER read reaction order exponents directly from stoichiometric coefficients in a balanced equation**—order is determined **strictly by experiment**! For example, $2\\text{NO}_2(g) + \\text{O}_3(g) \\to \\text{N}_2\\text{O}_5(g) + \\text{O}_2(g)$ has coefficient **$2$** on $\\text{NO}_2$, yet experiment proves $\\text{Rate} = k[\\text{NO}_2]^1[\\text{O}_3]^1$ (first order in $\\text{NO}_2$)!',
            'In $\\text{Rate} = k[A]^x[B]^y$, $k$ is the **rate constant**: the proportionality constant numerically equal to the reaction rate when every reactant is at **unity ($1\\text{ M}$)**. **Huge MCQ rule about $k$:** changing reactant concentration or letting time pass does **NOT** change $k$! Only **temperature** (and adding/removing a **catalyst**, which alters $E_a$) changes $k$! And watch the **units of $k$**: because $\\text{Rate}$ is always $\\text{mol dm}^{-3}\\text{ s}^{-1}$, the units of $k$ shift with overall order $n = x+y$: general formula $(\\text{mol dm}^{-3})^{1-n}\\text{ s}^{-1}$!',
            'Master all **six kinetic order categories** tested in FBISE exams: **(1) Zero Order ($n = 0$, $\\text{Rate} = k[A]^0 = k$):** Think of a tiny 2-chair barbershop with 50 customers waiting outside—adding 50 more people won’t speed up haircuts! Ammonia decomposing on hot tungsten ($2\\text{NH}_3 \\to \\text{N}_2 + 3\\text{H}_2$), photochemical $\\text{H}_2 + \\text{Cl}_2$ in sunlight, and enzyme-saturated reactions stay constant in rate until reactant vanishes! **(2) First Order ($n = 1$):** Doubling $[A]$ doubles rate ($2\\text{N}_2\\text{O}_5 \\to 2\\text{N}_2\\text{O}_4 + \\text{O}_2$; $\\text{NH}_4\\text{NO}_2 \\to \\text{N}_2 + 2\\text{H}_2\\text{O}$). **(3) Second Order ($n = 2$):** Doubling $[A]$ quadruples rate ($2\\text{NO}_2 \\to 2\\text{NO} + \\text{O}_2$; $\\text{NO}+\\text{O}_3$). **(4) Third Order ($n = 3$):** $2\\text{NO} + \\text{O}_2 \\to 2\\text{NO}_2$ ($k[\\text{NO}]^2[\\text{O}_2]$) and $2\\text{FeCl}_3 + 6\\text{KI}$ ($k[\\text{FeCl}_3][\\text{KI}]^2$, order $1+2=3$, NOT $8$!). **(5) Fractional Order ($n = 1.5$):** $\\text{H}_2 + \\text{Br}_2 \\to 2\\text{HBr}$ ($k[\\text{H}_2][\\text{Br}_2]^{1/2}$) and $\\text{CHCl}_3 + \\text{Cl}_2$ because homolytic $\\text{Br}_2 / \\text{Cl}_2$ splitting introduces square-root chain terms! **(6) Pseudo-First Order:** A bimolecular reaction with solvent in huge excess—hydrolysis of $(\\text{CH}_3)_3\\text{C–Br} + \\text{H}_2\\text{O}_{\\text{(excess)}}$ behaves as first order ($\\text{Rate} = k’[(\\text{CH}_3)_3\\text{C–Br}]$) because losing one drop from an ocean leaves $[\\text{H}_2\\text{O}]$ constant!',
          ],
          analogyTitle: 'Double-[A] Diagnostic & Two Ways to Extract $k$',
          analogyPoints: [
            '**Method 1 — Initial Rates Method:** Hold $[B]$ fixed while doubling $[A]$: if initial rate stays $1\\times \\implies x=0$; $2\\times \\implies x=1$; $4\\times \\implies x=2$; $8\\times \\implies x=3$. Once $x, y$ are found, plug any single experimental row into $k = \\text{Rate} / ([A]^x[B]^y)$!',
            '**Method 2 — Half-Life ($t_{1/2}$) Method:** Half-life is the time for reactant concentration to drop by $50\\%$. Notice the unmistakable signature of **First Order ($n=1$):** $t_{1/2} = \\frac{0.693}{k}$ is **completely independent of initial concentration $[A]_0$**! By contrast, $n=0$ gives $t_{1/2} = \\frac{[A]_0}{2k}$ (shrinks as $[A]_0$ shrinks), and $n=2$ gives $t_{1/2} = \\frac{1}{k[A]_0}$ (doubles when $[A]_0$ halves!).',
          ],
          keyTakeaways: [
            'Rate constant **$k$ is independent of concentration and time**; it changes ONLY with **temperature** (or catalyst).',
            'Order of reaction ($x+y$) is experimentally determined; can be **zero, integer, or fractional**.',
            '**Units of $k$:** $n=0 \\to \\text{mol dm}^{-3}\\text{ s}^{-1}$; $n=1 \\to \\text{s}^{-1}$; $n=2 \\to \\text{dm}^3\\text{ mol}^{-1}\\text{ s}^{-1}$; $n=3 \\to \\text{dm}^6\\text{ mol}^{-2}\\text{ s}^{-1}$.',
            '**First-order half-life:** $k = 0.693 / t_{1/2}$ (constant $t_{1/2}$ regardless of $[A]_0$!).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 7.1',
          diagramId: 'u7-rate-orders',
          title: 'Concentration–Time Curve, Order Diagnostics on Doubling [A], Zero-Order vs. Pseudo-First Order',
          caption: 'Left: Continuous flattening of rate over time. Center: Doubling $[A]$ gives $1\\times, 2\\times, 4\\times$ rate for orders $0, 1, 2$ with exact units of $k$. Right: Surface saturation on hot tungsten ($n=0$) vs. excess-water hydrolysis (pseudo-first order).',
        },
        {
          type: 'notebook',
          title: 'Rate Law, Order Equations, Units of $k$ & Half-Life Formulas',
          items: [
            {
              kind: 'definition',
              term: 'Rate Law & Rate Constant ($k$)',
              text: 'For $a\\text{A} + b\\text{B} \\to \\text{Products}$, $\\text{Rate} = k[A]^x[B]^y$. **$k$** is the rate of reaction when molar concentrations of all reactants equal unity ($1\\text{ mol dm}^{-3}$). Specific to a reaction and independent of concentration/time; varies with temperature.',
            },
            {
              kind: 'definition',
              term: 'Order of Reaction',
              text: 'The sum of all exponents ($x + y$) to which reactant molar concentrations are raised in the experimentally determined rate law (equal to the number of reactant molecules colliding in the rate-determining step *only* for elementary processes).',
            },
            {
              kind: 'equation',
              label: 'Half-Life Relations ($t_{1/2}$) & General Units of $k$',
              latex: 'n=0:\\ t_{1/2} = \\frac{[A]_0}{2k} \\qquad n=1:\\ t_{1/2} = \\frac{0.693}{k} \\qquad n=2:\\ t_{1/2} = \\frac{1}{k[A]_0} \\qquad \\text{Units}(k) = (\\text{mol dm}^{-3})^{1-n}\\text{ s}^{-1}',
            },
          ],
        },
        {
          type: 'table',
          tableNo: 'Table 7.1',
          title: 'Complete Summary of All 6 Kinetic Order Types with Fixed Textbook Examples',
          headers: ['Order Type', 'Representative Reaction', 'Experimental Rate Law', 'Units of $k$'],
          rows: [
            ['Zero Order ($n=0$)', '$2\\text{NH}_3(g) \\xrightarrow{\\text{Hot W}} \\text{N}_2 + 3\\text{H}_2$; $\\text{H}_2+\\text{Cl}_2\\ (h\\nu)$; Enzymes', '$\\text{Rate} = k[\\text{NH}_3]^0 = k$', '$\\text{mol dm}^{-3}\\text{ s}^{-1}$'],
            ['First Order ($n=1$)', '$2\\text{N}_2\\text{O}_5(g) \\to 2\\text{N}_2\\text{O}_4 + \\text{O}_2$; $\\text{NH}_4\\text{NO}_2(aq) \\to \\text{N}_2 + 2\\text{H}_2\\text{O}$', '$\\text{Rate} = k[\\text{N}_2\\text{O}_5]$', '$\\text{s}^{-1}$'],
            ['Second Order ($n=2$)', '$2\\text{NO}_2 \\to 2\\text{NO}+\\text{O}_2$; $\\text{NO}+\\text{O}_3 \\to \\text{NO}_2+\\text{O}_2$; $2\\text{NO}_2+\\text{O}_3$', '$\\text{Rate} = k[\\text{NO}_2]^2$ or $k[\\text{NO}][\\text{O}_3]$', '$\\text{dm}^3\\text{ mol}^{-1}\\text{ s}^{-1}$'],
            ['Third Order ($n=3$)', '$2\\text{NO}+\\text{O}_2 \\to 2\\text{NO}_2$; $2\\text{FeCl}_3 + 6\\text{KI} \\to 2\\text{FeI}_2+6\\text{KCl}+\\text{I}_2$', '$\\text{Rate} = k[\\text{NO}]^2[\\text{O}_2]$; $k[\\text{FeCl}_3][\\text{KI}]^2$', '$\\text{dm}^6\\text{ mol}^{-2}\\text{ s}^{-1}$'],
            ['Fractional ($n=1.5$)', '$\\text{H}_2+\\text{Br}_2 \\to 2\\text{HBr}$; $\\text{CHCl}_3+\\text{Cl}_2 \\to \\text{CCl}_4+\\text{HCl}$', '$\\text{Rate} = k[\\text{H}_2][\\text{Br}_2]^{1/2}$', '$\\text{dm}^{1.5}\\text{ mol}^{-0.5}\\text{ s}^{-1}$'],
            ['Pseudo-1st ($n_{\\text{obs}}=1$)', '$(\\text{CH}_3)_3\\text{C–Br}(l) + \\text{H}_2\\text{O}_{\\text{(Excess)}} \\to (\\text{CH}_3)_3\\text{C–OH} + \\text{HBr}$', '$\\text{Rate} = k’[(\\text{CH}_3)_3\\text{C–Br}]$', '$\\text{s}^{-1}$'],
          ],
        },
        {
          type: 'trap',
          title: 'Textbook pp. 4–10 Order, Unit & Print Errata Fixed',
          alerts: [
            {
              label: 'Example 7.2 (p. 9) Inverted Units of $k$ for Second-Order $\\text{NO} + \\text{O}_3$',
              issue: 'Page 9 divides $\\frac{1.98 \\times 10^{-4}\\text{ mol dm}^{-3}\\text{ s}^{-1}}{9.0 \\times 10^{-12}\\text{ mol}^2\\text{ dm}^{-6}}$ and prints **`k = 2.2 x 10⁷ mol.s.dm⁻³`**!',
              correction: 'Dividing exponents gives $\\text{mol}^{1-2}\\text{ dm}^{-3-(-6)}\\text{ s}^{-1} = \\mathbf{2.2 \\times 10^7\\text{ dm}^3\\text{ mol}^{-1}\\text{ s}^{-1}}$ (which Textbook Exercise 9(c) on p. 21 later prints correctly!). Never write `mol.s.dm⁻³`!',
            },
            {
              label: 'Textbook pp. 4–7 Molecularity vs. Order, Smudged $\\text{O}_3$ & Fractional Exponent',
              issue: 'Page 4 defines order as *"number of molecules in the RDS"* (actually **molecularity**—fails for $n=0$ or $n=1.5$!). Page 6 smudges `NO + O3` to look like `O4` and repeats `2NO2 + O3`; p. 7 blurs the `1/2` exponents in $\\text{Br}_2$ and $\\text{Cl}_2$; p. 10 prints ambiguous `t1/2 = 1 / k [Ao]`.',
              correction: 'Use the rigorous rate-law definition ($\\text{sum of exponents}$); confirm ozone is **$\\text{O}_3(g)$**, fractional exponents are **$1/2$**, and second-order half-life is **$t_{1/2} = \\frac{1}{k[A]_0}$** (both $k$ and $[A]_0$ in the denominator!).',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 7.2 · Initial-Rates Rate Constant ($k$) & Half-Life Method (Text Ex 7.2 & p. 10)',
          problem: '(a) Using Concept Assessment 7.1 for $\\text{CO}(g) + \\text{Cl}_2(g) \\to \\text{COCl}_2(g)$: Exp 1 ($[\\text{CO}]=1.00, [\\text{Cl}_2]=0.10, \\text{Rate}=1.29\\times 10^{-29}$); Exp 2 ($0.10, 0.10, 1.30\\times 10^{-30}$); Exp 3 ($0.10, 1.00, 1.30\\times 10^{-30}\\text{ mol dm}^{-3}\\text{ s}^{-1}$), find the rate law and rate constant $k$ with exact units. (b) A first-order reaction has $t_{1/2} = 30\\text{ s}$; find $k$.',
          steps: [
            '**(a) Compare Exp 1 & Exp 2 ($[\\text{Cl}_2] = 0.10\\text{ M}$ fixed):** $[\\text{CO}]$ scales by $1.00/0.10 = 10\\times$, and rate scales by $1.29\\times 10^{-29}/1.30\\times 10^{-30} \\approx 10\\times \\implies 10^x = 10 \\implies x = 1$ (first order in $\\text{CO}$).',
            '**Compare Exp 2 & Exp 3 ($[\\text{CO}] = 0.10\\text{ M}$ fixed):** $[\\text{Cl}_2]$ scales by $10\\times$, yet rate stays identical ($1.30\\times 10^{-30}$) $\\implies 10^y = 1 \\implies y = 0$ (zero order in $\\text{Cl}_2$).',
            '**Rate Law & $k$:** $\\text{Rate} = k[\\text{CO}] \\implies k = \\frac{1.30\\times 10^{-30}\\text{ mol dm}^{-3}\\text{ s}^{-1}}{0.10\\text{ mol dm}^{-3}} = 1.30 \\times 10^{-29}\\text{ s}^{-1}$.',
            '**(b) First-order $t_{1/2}$:** $k = \\frac{0.693}{t_{1/2}} = \\frac{0.693}{30\\text{ s}} = 0.0231\\text{ s}^{-1}$.',
          ],
          answer: '(a) $\\text{Rate} = k[\\text{CO}]$, $k = 1.30 \\times 10^{-29}\\text{ s}^{-1}$; (b) $k = 0.0231\\text{ s}^{-1}$.',
        },
      ],
    },
    {
      id: '7.3',
      sectionCode: 'Section 7.3',
      title: 'Collision Theory, Boltzmann Curves, Temperature & Catalyst Pathways',
      sloRefs: ['C-11-B-107', 'C-11-B-108', 'C-11-B-109', 'C-11-B-110', 'C-11-B-115'],
      blocks: [
        {
          type: 'lecture',
          title: 'Two Criteria for Effective Collisions & Why Raising Temperature $+10\\text{ K}$ Doubles Rate',
          paragraphs: [
            'According to **Collision Theory**, reactant molecules collide billions of times per second, yet almost all collisions simply bounce off harmlessly! For a collision to be **effective** (forming product), two strict conditions must BOTH hold simultaneously: **(1) Sufficient Energy:** Colliding molecules must carry at least the **activation energy ($E_a$)** to overcome electron-cloud repulsion and deform old bonds into the short-lived **activated complex (transition state)**; **(2) Proper Orientation:** Reactive atoms must collide along the right geometric angle so new bonds can overlap.',
            '**Why does raising temperature by just $10\\text{ K}$ ($10^\\circ\\text{C}$) double or triple reaction rate (SLO B-108 & B-115)?** Many students mistakenly think molecules just collide $2\\times$ faster! In reality, heating gas from $300\\text{ K}$ to $310\\text{ K}$ increases average kinetic energy ($\\propto T$) by only $\\sim 3\\%$—nowhere near enough to double the rate! Look at the **Maxwell–Boltzmann distribution curve** (Figure 7.2): as temperature climbs from $T_1$ to $T_2$, the curve flattens slightly and stretches right, **exponentially enlarging the shaded tail area beyond the threshold $E_a$**! Because the number of molecules possessing $E \\ge E_a$ jumps $2\\text{–}3\\times$ (confirmed quantitatively by Svante Arrhenius’s 1889 equation **$k = A\\,e^{-E_a/RT}$**), the rate constant $k$ and reaction rate surge dramatically—even though $E_a$ itself stays **completely unchanged** by temperature!',
            '**How does a catalyst beat high-temperature safety hazards (SLO B-109 & B-110)?** A **catalyst** accelerates a reaction *without being consumed* by **providing an alternative reaction mechanism with a lower activation energy ($E_{a(\\text{cat})} < E_a$)**! On the Maxwell–Boltzmann curve, lowering $E_a$ shifts the vertical dashed threshold leftward into a much taller region of the distribution so vastly more room-temperature collisions succeed! Watch two rock-solid exam traps about catalysts: **(1)** A catalyst lowers $E_a$ for **BOTH forward and reverse reactions by the exact same amount**—so in reversible reactions it speeds up reaching equilibrium without shifting the equilibrium yield or altering $\\Delta H$! **(2)** In stratospheric ozone destruction, **$\\text{Cl}\\cdot$ atoms from CFCs** catalyze $\\text{O}_3 + \\text{O} \\to 2\\text{O}_2$, dropping $E_a$ from $17.1\\text{ kJ mol}^{-1}$ down to $2.1\\text{ kJ mol}^{-1}$ (Step 1) and $0.4\\text{ kJ mol}^{-1}$ (Step 2)!',
          ],
          keyTakeaways: [
            '**Temperature ($T\\uparrow$):** Does NOT lower $E_a$; shifts Maxwell–Boltzmann tail right so far more molecules have $E \\ge E_a$, raising **$k = Ae^{-E_a/RT}$** ($2\\text{–}3\\times$ per $10\\text{ K}$).',
            '**Catalyst:** Provides a new lower-$E_a$ pathway; lowers $E_{a(\\text{fwd})}$ and $E_{a(\\text{rev})}$ equally; leaves **$\\Delta H$ and equilibrium position completely unchanged**.',
            '**Surface area & Concentration:** Grinding solid zinc into powder exposes more surface atoms, raising collision frequency without changing $k$ or $E_a$.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 7.2',
          diagramId: 'u7-boltzmann-catalyst',
          title: 'Maxwell–Boltzmann Distribution ($T_1 < T_2$) & Uncatalyzed vs. Catalyzed Reaction Pathways',
          caption: 'Left: At $T_2$, the peak lowers slightly while the high-energy tail expands, sharply increasing the fraction of molecules with $E \\ge E_a$. Right: A catalyst opens an alternate lower-energy route while keeping Reactant, Product, and $\\Delta H$ levels fixed.',
        },
        {
          type: 'notebook',
          title: 'Collision Theory, Arrhenius Equation & Catalyst Characteristics',
          items: [
            {
              kind: 'definition',
              term: 'Activation Energy ($E_a$) & Activated Complex',
              text: '**$E_a$** is the minimum kinetic energy beyond average molecular energy required for colliding particles to undergo an effective collision. At the peak sits the unstable, high-potential-energy **activated complex (transition state)** where old bonds are partially broken and new bonds partially formed.',
            },
            {
              kind: 'equation',
              label: 'Arrhenius Equation (Effect of $T$ and $E_a$ on Rate Constant $k$)',
              latex: 'k = A\\,e^{-E_a / RT} \\qquad (R = 8.3143\\text{ J K}^{-1}\\text{ mol}^{-1},\\ T\\text{ in Kelvin})',
              note: 'Higher $T$ or lower $E_a$ makes $-E_a/(RT)$ less negative, increasing $e^{-E_a/RT}$ and raising $k$ exponentially.',
            },
            {
              kind: 'chem-eq',
              left: '\\text{O}_3(g) + \\text{Cl}^\\bullet(g) \\xrightarrow{E_a=2.1\\text{ kJ}} \\text{O}_2 + \\text{ClO}^\\bullet \\quad\\text{then}\\quad \\text{ClO}^\\bullet + \\text{O} \\xrightarrow{0.4\\text{ kJ}} \\text{O}_2 + \\text{Cl}^\\bullet',
              right: '\\text{Net: } \\text{O}_3 + \\text{O} \\to 2\\text{O}_2',
              highlight: 'Cl• is Catalyst (consumed then regenerated); ClO• is Intermediate',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook pp. 10–19 Kinetics Graph & MCQ Traps Repaired',
          alerts: [
            {
              label: 'Textbook Exercise MCQ (v) & (x) (pp. 19–20)',
              issue: 'Students frequently pick *"increase temperature increases/decreases $E_a$"* or *"catalyst lowers only forward $E_a$"*.',
              correction: 'MCQ (v) answer is **(d) None of these**—temperature and concentration **NEVER alter $E_a$**; only a **catalyst** alters $E_a$! MCQ (x) answer is **(c) Forward as well as reverse reaction**—a catalyst lowers both barriers equally.',
            },
            {
              label: 'Textbook p. 17 Ozone Catalytic Text Typo',
              issue: 'Page 17 writes *"Net reaction: $\\text{O}_3 + \\text{O} \\to 2\\text{O}_2,\\ E_a = 2.5\\text{ kJ mol}^{-1}$"* by simply adding $2.1 + 0.4$ together.',
              correction: 'Stepwise activation energies are **not additive** like Hess enthalpies! Overall rate is governed by the **highest single barrier** relative to reactants (**$2.1\\text{ kJ mol}^{-1}$** for Step 1, still vastly below $17.1\\text{ kJ mol}^{-1}$ uncatalyzed).',
            },
          ],
        },
      ],
    },
    {
      id: '7.4',
      sectionCode: 'Section 7.4',
      title: 'Reaction Mechanisms, Intermediates & Rate-Determining Step (RDS)',
      sloRefs: ['C-11-B-112', 'C-11-B-113'],
      blocks: [
        {
          type: 'lecture',
          title: 'Reverse-Engineering Mechanisms from Rate Laws & Multi-Peak Energy Curves',
          paragraphs: [
            'Most reactions do not happen in one giant simultaneous smash of 4 or 6 molecules (simultaneous 3+-body collisions are vanishingly rare!). Instead, they proceed through a sequence of simple **elementary steps** called the **reaction mechanism**. Just as highway traffic leaving a tollbooth cannot move faster than the single narrowest lane bottleneck, the overall rate of a multi-step reaction is dictated completely by its **slowest elementary step**, known as the **rate-determining step (RDS)**.',
            '**How to solve ANY Mechanism Problem on FBISE Papers (SLO C-11-B-113):** Apply three bulletproof checks! **Check 1 (Equation Sum):** All proposed elementary steps must sum algebraically to match the balanced overall equation. **Check 2 (Intermediate Check):** Any temporary species **produced in an earlier step and consumed in a later step** (never appearing in the overall equation—like $\\text{NO}_3$ in $\\text{NO}_2+\\text{CO}$, $\\text{F}^\\bullet$ in $2\\text{NO}_2+\\text{F}_2$, or $\\text{OI}^-$ in $\\text{H}_2\\text{O}_2$ decomposition) is a **reaction intermediate** (contrast with a **catalyst** like $\\text{I}^-$, which enters Step 1 as a reactant and exits Step 2 regenerated!). **Check 3 (RDS–Rate Law Match):** For an elementary step (specifically the slow RDS if it is Step 1!), the exponents in the experimental rate law match the **stoichiometric coefficients of the reactants in that slow step**!',
            'Test this right away on Textbook Concept Assessment 7.3 Q3 ($2\\text{H}_2 + 2\\text{NO} \\to \\text{N}_2 + 2\\text{H}_2\\text{O}$, experimental $\\text{Rate} = k[\\text{H}_2][\\text{NO}]^2$): if a student proposes Step 1 (slow): $\\text{H}_2 + \\text{NO} \\to \\text{H}_2\\text{O} + \\text{N}$, is it valid? Although all 3 steps sum to $2\\text{H}_2 + 2\\text{NO} \\to \\text{N}_2 + 2\\text{H}_2\\text{O}$, Step 1 gives $\\text{Rate} = k[\\text{H}_2][\\text{NO}]$—**contradicting $[\\text{NO}]^2$**! So that mechanism is **REJECTED**! By contrast, in $\\text{NO}_2(g) + \\text{CO}(g) \\to \\text{NO}(g) + \\text{CO}_2(g)$ where experimental $\\text{Rate} = k[\\text{NO}_2]^2$, Step 1 (slow): $2\\text{NO}_2 \\to \\text{NO}_3 + \\text{NO}$ followed by Step 2 (fast): $\\text{NO}_3 + \\text{CO} \\to \\text{NO}_2 + \\text{CO}_2$ matches both stoichiometry AND zero-order dependence on $\\text{CO}$!',
          ],
          keyTakeaways: [
            '**Rate-determining step (RDS):** Slowest elementary step with the **tallest activation barrier ($E_{a1} > E_{a2}$)** on a multi-peak energy diagram.',
            '**Number of peaks** on a potential energy profile equals the **number of elementary steps**; **valleys** between peaks represent **reaction intermediates**.',
            '**Intermediate** = created first, consumed later; **Catalyst** = consumed first, regenerated later (neither appears in the overall balanced equation).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 7.3',
          diagramId: 'u7-mechanism-rds',
          title: 'Two-Step Potential Energy Profile ($2\\text{NO}_2 + \\text{F}_2$) & Mechanism Validation Checklist',
          caption: 'Repairs garbled textbook Figures 7.3 & 7.4: Peak 1 is tallest ($E_{a1}$), marking Step 1 as the slow RDS controlling $\\text{Rate} = k[\\text{NO}_2][\\text{F}_2]$; the valley sits at intermediate $\\text{F}^\\bullet$ before rapid Step 2 completes $2\\text{NO}_2\\text{F}$.',
        },
        {
          type: 'notebook',
          title: 'Mechanism Terminology & Elementary-Step Verification Rules',
          items: [
            {
              kind: 'definition',
              term: 'Reaction Mechanism & Rate-Determining Step (RDS)',
              text: 'The step-by-step sequence of elementary molecular events connecting reactants to products. The slowest elementary step (highest $E_a$ barrier) limits the overall reaction speed and is called the **rate-determining step**.',
            },
            {
              kind: 'definition',
              term: 'Reaction Intermediate vs. Catalyst in a Mechanism',
              text: 'An **intermediate** is formed in one elementary step and consumed in a subsequent step (absent from overall equation and initial flask). A **catalyst** enters an earlier step and is regenerated unchanged in a later step.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 7.3 · Deducting Mechanism & Catalyst/Intermediate (CA 7.3 Q1 & Q2)',
          problem: '(a) For $2\\text{H}_2 + 2\\text{NO} \\to 2\\text{H}_2\\text{O} + \\text{N}_2$ at $700^\\circ\\text{C}$: Exp 1 ($[\\text{H}_2]=0.010, [\\text{NO}]=0.025, \\text{Rate}=2.4\\times 10^{-6}$); Exp 2 ($0.0050, 0.025, 1.2\\times 10^{-6}$); Exp 3 ($0.010, 0.0125, 0.6\\times 10^{-6}$). Determine the rate law and propose a consistent mechanism using $\\text{O}$ atom intermediate (given a 2-step energy profile with Step 1 slowest). (b) In Step 1: $\\text{H}_2\\text{O}_2 + \\text{I}^- \\to \\text{H}_2\\text{O} + \\text{OI}^-$; Step 2: $\\text{OI}^- + \\text{H}_2\\text{O}_2 \\to \\text{H}_2\\text{O} + \\text{O}_2 + \\text{I}^-$, identify catalyst and intermediate.',
          steps: [
            '**(a) Rate Law:** Comparing Exp 1 & 2, halving $[\\text{H}_2]$ halves rate $\\implies$ order $1$ in $\\text{H}_2$. Comparing Exp 1 & 3, halving $[\\text{NO}]$ quarters rate ($2.4 \\to 0.6$, ratio $4:1 = 2^2$) $\\implies$ order $2$ in $\\text{NO}$. Hence **$\\text{Rate} = k[\\text{H}_2][\\text{NO}]^2$**.',
            '**Mechanism Matching 2-Step RDS:** Step 1 (Slow): $\\text{H}_2 + 2\\text{NO} \\to \\text{H}_2\\text{O} + \\text{N}_2 + \\text{O}$ (gives $k[\\text{H}_2][\\text{NO}]^2$ directly!—note in CA 7.3 Fig 7.4 hint, Step 1 forms $\\text{O}$ atom intermediate); Step 2 (Fast): $\\text{H}_2 + \\text{O} \\to \\text{H}_2\\text{O}$. Summing cancels $\\text{O}$ and matches $2\\text{H}_2 + 2\\text{NO} \\to 2\\text{H}_2\\text{O} + \\text{N}_2$!',
            '**(b) Catalyst vs. Intermediate:** **$\\text{I}^-(aq)$** enters Step 1 and exits Step 2 unchanged $\\implies$ **Catalyst**. **$\\text{OI}^-(aq)$** is generated in Step 1 and consumed in Step 2 $\\implies$ **Reaction Intermediate**.',
          ],
          answer: '(a) $\\text{Rate} = k[\\text{H}_2][\\text{NO}]^2$ with slow $\\text{H}_2 + 2\\text{NO} \\to \\text{N}_2 + \\text{H}_2\\text{O} + \\text{O}$ and fast $\\text{H}_2 + \\text{O} \\to \\text{H}_2\\text{O}$; (b) Catalyst $= \\text{I}^-$, Intermediate $= \\text{OI}^-$.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Unit 7 Master Reference · Rate Laws, Half-Lives, Boltzmann Curves, Catalysts & Mechanisms',
    headers: ['Concept / Equation', 'Formula / Key Rule', 'How Measured / Trend', 'Critical FBISE Exam Trap'],
    rows: [
      ['Reaction Rate', '$\\text{Rate} = -\\frac{1}{a}\\frac{d[A]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt}$', 'Slope of $[X]$ vs. $t$; units $\\text{mol dm}^{-3}\\text{ s}^{-1}$', 'Decreases continuously as reactants deplete (not constant!)'],
      ['Rate Constant ($k$)', '$k = \\text{Rate}$ when $[\\text{all reactants}] = 1\\text{ M}$', 'Depends ONLY on $T$ (and catalyst)', 'Independent of concentration and elapsed time!'],
      ['Units of $k$', '$(\\text{mol dm}^{-3})^{1-n}\\text{ s}^{-1}$', '$n=0: \\text{mol dm}^{-3}\\text{ s}^{-1};\\ n=1: \\text{s}^{-1};\\ n=2: \\text{dm}^3\\text{mol}^{-1}\\text{s}^{-1}$', 'Textbook p. 9 wrongly prints `mol.s.dm⁻³` for $n=2$!'],
      ['Order of Reaction ($n$)', '$\\text{Rate} = k[A]^x[B]^y \\implies n = x+y$', 'Experimental ONLY (can be $0, 1, 2, 3,$ or $1.5$)', 'Stoichiometric coefficients $\\ne$ order (e.g., $2\\text{FeCl}_3 + 6\\text{KI}$ is 3rd order!)'],
      ['Half-Life ($t_{1/2}$)', '$n=1:\\ t_{1/2}=0.693/k$; $n=2:\\ 1/(k[A]_0)$', '$n=1$ $t_{1/2}$ is constant regardless of $[A]_0$', 'Textbook p. 10 prints `1 / k [Ao]`—remember $[A]_0$ is in denominator!'],
      ['Temperature & Arrhenius', '$k = A\\,e^{-E_a/RT}$; $+10\\text{ K} \\implies 2\\text{–}3\\times$ rate', 'Boltzmann curve shifts right $\\implies$ tail $> E_a$ surges', 'Higher $T$ raises particle fraction $\\ge E_a$; it does NOT lower $E_a$!'],
      ['Catalyst', 'Lowers $E_a$ via new reaction route', 'Lowers $E_{a(\\text{fwd})}$ & $E_{a(\\text{rev})}$ equally', 'Never changes $\\Delta H$ or equilibrium position; regenerated unchanged'],
      ['Reaction Mechanism', 'Sum of steps = overall rxn; RDS = slowest step', '# peaks = # steps; valleys = intermediates', 'RDS reactant stoichiometry sets experimental rate law'],
    ],
  },
  quiz: [
    {
      id: 'u7-q1',
      question: 'Which statement about the rate constant $k$ of a chemical reaction is CORRECT?',
      options: [
        'Doubling the initial concentration of a reactant doubles the value of $k$.',
        'Its numerical value decreases steadily as the reaction progresses with time.',
        'It equals the reaction rate when every reactant is at $1\\text{ mol dm}^{-3}$ and changes only with temperature (or catalysis).',
        'Its units are always $\\text{mol dm}^{-3}\\text{ s}^{-1}$ regardless of reaction order.',
      ],
      correctIndex: 2,
      explanation: 'By definition, when all reactant concentrations equal $1\\text{ M}$, $\\text{Rate} = k$. $k$ is independent of concentration and time; only temperature (via $k = Ae^{-E_a/RT}$) or a catalyst changes $k$.',
    },
    {
      id: 'u7-q2',
      question: 'For $2\\text{FeCl}_3(aq) + 6\\text{KI}(aq) \\to 2\\text{FeI}_2(aq) + 6\\text{KCl}(aq) + \\text{I}_2(s)$, the experimental rate law is $\\text{Rate} = k[\\text{FeCl}_3][\\text{KI}]^2$. What is the overall order and what are the units of $k$?',
      options: [
        'Order $= 8$, units $\\text{mol dm}^{-3}\\text{ s}^{-1}$',
        'Order $= 3$, units $\\text{dm}^6\\text{ mol}^{-2}\\text{ s}^{-1}$',
        'Order $= 3$, units $\\text{dm}^3\\text{ mol}^{-1}\\text{ s}^{-1}$',
        'Order $= 2$, units $\\text{s}^{-1}$',
      ],
      correctIndex: 1,
      explanation: 'Sum of experimental exponents $= 1 + 2 = 3$ (Third Order). Units of $k$ for $n=3$: $(\\text{mol dm}^{-3})^{1-3}\\text{ s}^{-1} = \\text{dm}^6\\text{ mol}^{-2}\\text{ s}^{-1}$.',
    },
    {
      id: 'u7-q3',
      question: 'Hydrolysis of tert-butyl bromide, $(\\text{CH}_3)_3\\text{C–Br} + \\text{H}_2\\text{O}_{\\text{(excess)}} \\to (\\text{CH}_3)_3\\text{C–OH} + \\text{HBr}$, has $\\text{Rate} = k[(\\text{CH}_3)_3\\text{C–Br}]$. Why is it called a pseudo-first-order reaction?',
      options: [
        'Water does not react stoichiometrically in the chemical equation.',
        'Solvent water is in huge excess, so its concentration stays practically constant and is absorbed into $k$.',
        'It occurs only on a heated tungsten surface.',
        'The order with respect to $(\\text{CH}_3)_3\\text{C–Br}$ is zero.',
      ],
      correctIndex: 1,
      explanation: 'Although the process is bimolecular with water as a reactant, excess solvent concentration $[\\text{H}_2\\text{O}]$ scarcely changes during reaction and merges into the apparent first-order rate constant $k’$.',
    },
    {
      id: 'u7-q4',
      question: 'For a general reaction $2\\text{A} + \\text{B} \\to \\text{C} + \\text{D}$, the rate law is found to be $\\text{Rate} = k[\\text{A}]^2$. What is the order with respect to $\\text{B}$ and what happens if $[\\text{A}]$ is doubled?',
      options: [
        'First order in $\\text{B}$; rate doubles',
        'Zero order in $\\text{B}$; rate quadruples ($4\\times$)',
        'Zero order in $\\text{B}$; rate doubles',
        'Second order in $\\text{B}$; rate increases $8\\times$',
      ],
      correctIndex: 1,
      explanation: 'Because $[\\text{B}]$ is absent ($[\\text{B}]^0 = 1$), the order w.r.t. $\\text{B}$ is zero. Doubling $[\\text{A}]$ scales the rate by $2^2 = 4\\times$ (Text MCQ iv).',
    },
    {
      id: 'u7-q5',
      question: 'According to the Maxwell–Boltzmann distribution curve, why does increasing temperature by $10\\text{ K}$ double or triple the rate of most reactions?',
      options: [
        'Increasing temperature lowers the activation energy $E_a$ by half.',
        'The fraction of molecules with kinetic energy $\\ge E_a$ increases exponentially in the high-energy tail.',
        'Total area under the Boltzmann curve doubles every $10\\text{ K}$.',
        'Reactant concentrations double automatically with every $10\\text{ K}$ rise.',
      ],
      correctIndex: 1,
      explanation: 'Total area (total molecule count) stays constant and $E_a$ does NOT change with $T$. Shifting the curve right dramatically boosts the population of molecules exceeding threshold $E_a$.',
    },
    {
      id: 'u7-q6',
      question: 'A first-order reaction has a half-life $t_{1/2} = 30\\text{ s}$. What is its rate constant $k$, and what happens to $t_{1/2}$ if the initial concentration is doubled?',
      options: [
        '$k = 0.0231\\text{ s}^{-1}$; $t_{1/2}$ remains $30\\text{ s}$',
        '$k = 0.0231\\text{ s}^{-1}$; $t_{1/2}$ doubles to $60\\text{ s}$',
        '$k = 43.3\\text{ s}^{-1}$; $t_{1/2}$ halves to $15\\text{ s}$',
        '$k = 0.0115\\text{ s}^{-1}$; $t_{1/2}$ remains $30\\text{ s}$',
      ],
      correctIndex: 0,
      explanation: 'For first-order kinetics, $k = 0.693 / 30 = 0.0231\\text{ s}^{-1}$, and $t_{1/2} = 0.693/k$ is completely independent of initial concentration $[A]_0$.',
    },
    {
      id: 'u7-q7',
      question: 'In a reversible reaction, adding an appropriate catalyst:',
      options: [
        'Lowers forward $E_a$ while raising reverse $E_a$.',
        'Makes $\\Delta H$ more negative to increase equilibrium yield.',
        'Lowers the activation energy of BOTH forward and reverse reactions equally.',
        'Changes the rate constant only for zero-order reactions.',
      ],
      correctIndex: 2,
      explanation: 'A catalyst lowers the transition-state energy along an alternate route, reducing both $E_{a(\\text{fwd})}$ and $E_{a(\\text{rev})}$ by the exact same amount without changing $\\Delta H$ (Text MCQ x).',
    },
    {
      id: 'u7-q8',
      question: 'For $2\\text{NO}_2(g) + \\text{F}_2(g) \\to 2\\text{NO}_2\\text{F}(g)$, $\\text{Rate} = k[\\text{NO}_2][\\text{F}_2]$. Which mechanism is consistent with this rate law?',
      options: [
        'Single termolecular step: $2\\text{NO}_2 + \\text{F}_2 \\to 2\\text{NO}_2\\text{F}$',
        'Step 1 (fast): $\\text{NO}_2+\\text{F}_2 \\to \\text{NO}_2\\text{F}+\\text{F}$; Step 2 (slow): $\\text{NO}_2+\\text{F} \\to \\text{NO}_2\\text{F}$',
        'Step 1 (slow): $\\text{NO}_2+\\text{F}_2 \\to \\text{NO}_2\\text{F}+\\text{F}$; Step 2 (fast): $\\text{NO}_2+\\text{F} \\to \\text{NO}_2\\text{F}$',
        'Step 1 (slow): $\\text{F}_2 \\to 2\\text{F}$; Step 2 (fast): $2\\text{NO}_2+2\\text{F} \\to 2\\text{NO}_2\\text{F}$',
      ],
      correctIndex: 2,
      explanation: 'Only Option C has a slow Step 1 involving $1\\text{ NO}_2$ and $1\\text{ F}_2$ (giving $\\text{Rate} = k[\\text{NO}_2][\\text{F}_2]$) while summing cleanly to $2\\text{NO}_2 + \\text{F}_2 \\to 2\\text{NO}_2\\text{F}$ (CA 7.2).',
    },
    {
      id: 'u7-q9',
      question: 'Which statement correctly distinguishes zero-order reactions from all positive-order reactions?',
      options: [
        'Reaction rate stays constant over time as long as reactant remains present (e.g., $\\text{NH}_3$ on saturated hot tungsten).',
        'Doubling reactant concentration quadruples the rate.',
        'Half-life is completely independent of initial concentration.',
        'Units of the rate constant are $\\text{dm}^3\\text{ mol}^{-1}\\text{ s}^{-1}$.',
      ],
      correctIndex: 0,
      explanation: 'For zero-order kinetics, $\\text{Rate} = k[A]^0 = k$, so the rate is independent of reactant concentration (flat line) until the reactant reaches zero.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 4,
      question: '(a) Why can the order of a chemical reaction NOT be predicted from its balanced chemical equation? Illustrate with an example. (b) Explain why decomposition of $\\text{NH}_3$ on heated tungsten is zero-order while hydrolysis of $(\\text{CH}_3)_3\\text{C–Br}$ in excess water is pseudo-first-order.',
      modelAnswer: [
        '**(a) Why Balanced Equation $\\ne$ Order:** Most reactions occur in a sequence of multi-step elementary processes rather than a single collision. The overall speed depends solely on the **slowest step (rate-determining step)**, not on stoichiometric coefficients of fast steps.',
        '*Example:* In $2\\text{FeCl}_3 + 6\\text{KI} \\to 2\\text{FeI}_2 + 6\\text{KCl} + \\text{I}_2$, coefficients are $2$ and $6$, yet experiment gives $\\text{Rate} = k[\\text{FeCl}_3][\\text{KI}]^2$ (overall order $= 3$, NOT $8$).',
        '**(b) Zero-Order Tungsten:** At high pressure the hot tungsten catalyst surface becomes $100\\%$ saturated with adsorbed $\\text{NH}_3$ molecules. Adding more $\\text{NH}_3$ gas cannot create more active surface sites, so $\\text{Rate} = k[\\text{NH}_3]^0 = k$.',
        '**Pseudo-First-Order Hydrolysis:** Although both $(\\text{CH}_3)_3\\text{C–Br}$ and $\\text{H}_2\\text{O}$ react, water is the solvent in huge excess; its concentration stays effectively constant and merges into $k’$, giving $\\text{Rate} = k’[(\\text{CH}_3)_3\\text{C–Br}]$.',
      ],
    },
    {
      type: 'ERQ',
      marks: 7,
      question: '(a) Use the Maxwell–Boltzmann distribution curve and Collision Theory to explain why a small rise in temperature ($+10\\text{ K}$) sharply increases reaction rate even though average collision speed changes slightly. (b) Draw/describe a catalyzed vs. uncatalyzed reaction pathway diagram and explain why a catalyst leaves $\\Delta H$ unchanged.',
      modelAnswer: [
        '**(a) Collision Theory & Boltzmann Distribution:** An effective collision requires both proper molecular **orientation** and kinetic energy $E \\ge E_a$ (activation energy).',
        'Raising temperature from $T_1$ to $T_2$ ($+10\\text{ K}$) increases average speed slightly, but it **flattens and shifts the Maxwell–Boltzmann curve rightward**, dramatically expanding the **tail area beyond threshold $E_a$**.',
        'Thus the fraction of collisions possessing $E \\ge E_a$ roughly doubles or triples—matched quantitatively by the Arrhenius equation $k = A\\,e^{-E_a/RT}$. Note that $E_a$ itself does NOT decrease when $T$ rises.',
        '**(b) Effect of Catalyst on Pathway:** A catalyst introduces an alternative multi-step mechanism with a **lower transition-state barrier ($E_{a(\\text{cat})} < E_a$)**. Both forward and reverse activation energies drop equally, accelerating equilibrium attainment.',
        'Because enthalpy of reactants ($H_r$) and products ($H_p$) depend only on initial and final chemical states, **$\\Delta H = H_p - H_r$ remains completely unaffected** by any catalyst.',
      ],
    },
    {
      type: 'SRQ',
      marks: 4,
      question: 'From the following initial-rate data for $\\text{A} + \\text{B} \\to \\text{AB}$ (Exercise Q10), deduce the rate law, overall order, and numerical value of $k$ with proper units: Exp 1 ($[A]=0.10, [B]=0.01, \\text{Rate}=1.00\\times 10^{-5}$); Exp 2 ($0.10, 0.02, 2.00\\times 10^{-5}$); Exp 3 ($0.20, 0.01, 2.00\\times 10^{-5}\\text{ mol dm}^{-3}\\text{ s}^{-1}$).',
      modelAnswer: [
        '**Order w.r.t. $\\text{B}$ (Exp 1 vs. 2, $[A]=0.10$ fixed):** Doubling $[B]$ ($0.01 \\to 0.02$) doubles the rate ($1.00\\times 10^{-5} \\to 2.00\\times 10^{-5}$) $\\implies y = 1$.',
        '**Order w.r.t. $\\text{A}$ (Exp 1 vs. 3, $[B]=0.01$ fixed):** Doubling $[A]$ ($0.10 \\to 0.20$) doubles the rate ($1.00\\times 10^{-5} \\to 2.00\\times 10^{-5}$) $\\implies x = 1$.',
        '**Rate Law & Overall Order:** $\\text{Rate} = k[A][B]$; overall order $= 1 + 1 = 2$ (Second Order).',
        '**Rate Constant $k$:** Substituting Exp 1: $k = \\frac{1.00\\times 10^{-5}}{(0.10)(0.01)} = \\frac{1.00\\times 10^{-5}}{1.0\\times 10^{-3}} = \\mathbf{1.0 \\times 10^{-2}\\text{ dm}^3\\text{ mol}^{-1}\\text{ s}^{-1}}$.',
      ],
    },
    {
      type: 'SRQ',
      marks: 4,
      question: 'For $2\\text{H}_2(g) + 2\\text{NO}(g) \\to \\text{N}_2(g) + 2\\text{H}_2\\text{O}(g)$, the experimental rate law is $\\text{Rate} = k[\\text{H}_2][\\text{NO}]^2$. Evaluate whether the mechanism (1) $\\text{H}_2 + \\text{NO} \\xrightarrow{\\text{slow}} \\text{H}_2\\text{O} + \\text{N}$; (2) $\\text{N} + \\text{NO} \\xrightarrow{\\text{fast}} \\text{N}_2 + \\text{O}$; (3) $\\text{O} + \\text{H}_2 \\xrightarrow{\\text{fast}} \\text{H}_2\\text{O}$ is valid (CA 7.3 Q3).',
      modelAnswer: [
        '**Stoichiometric Check:** Adding Steps 1, 2, and 3 cancels intermediates $\\text{N}$ and $\\text{O}$, giving $2\\text{H}_2 + 2\\text{NO} \\to \\text{N}_2 + 2\\text{H}_2\\text{O}$ (matches overall equation).',
        '**Kinetic Rate-Law Check:** The proposed slow rate-determining step (Step 1) involves $1\\text{ H}_2$ and $1\\text{ NO}$, which predicts $\\text{Rate} = k[\\text{H}_2][\\text{NO}]$ (2nd order overall).',
        '**Conclusion:** Since this contradicts the observed experimental rate law $\\text{Rate} = k[\\text{H}_2][\\text{NO}]^2$ (2nd order in $\\text{NO}$, 3rd order overall), the proposed mechanism is **INCONSISTENT (invalid)** and must be rejected!',
      ],
    },
  ],
  indexTerms: [
    { term: 'Activated complex (transition state)', sectionId: '7.3' },
    { term: 'Activation energy (Ea)', sectionId: '7.3' },
    { term: 'Arrhenius equation (k = A e^(-Ea/RT))', sectionId: '7.3' },
    { term: 'Average vs. instantaneous rate', sectionId: '7.1' },
    { term: 'Boltzmann distribution curve', sectionId: '7.3' },
    { term: 'Catalyst (effect on Ea vs. ΔH)', sectionId: '7.3' },
    { term: 'Collision theory (energy & orientation)', sectionId: '7.3' },
    { term: 'Fractional order reactions (n = 1.5)', sectionId: '7.2' },
    { term: 'Half-life method (t1/2 = 0.693/k)', sectionId: '7.2' },
    { term: 'Initial rates method', sectionId: '7.2' },
    { term: 'Order of reaction (0, 1st, 2nd, 3rd)', sectionId: '7.2' },
    { term: 'Pseudo-first-order reaction', sectionId: '7.2' },
    { term: 'Rate constant (k, units & temperature)', sectionId: '7.2' },
    { term: 'Rate-determining step (RDS)', sectionId: '7.4' },
    { term: 'Reaction intermediate vs. catalyst', sectionId: '7.4' },
    { term: 'Reaction mechanism', sectionId: '7.4' },
    { term: 'Zero-order kinetics (NH3 on W)', sectionId: '7.2' },
  ],
};
