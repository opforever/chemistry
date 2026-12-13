import { BookUnit } from '../../types/book';

export const unit05: BookUnit = {
  unitNumber: 5,
  domain: 'Domain B · Structure, Bonding & Physical Matter',
  title: 'States and Phases of Matter',
  subtitle: 'Intermolecular Forces, Liquid Properties & Hydrogen Bonding in Water, Particle Energetics of Fusion & Vaporization, Polar Ice Sheets, and Crystalline vs. Amorphous Solids',
  overview:
    'Why does methane boil at $-161.5^\\circ\\text{C}$ while water—with nearly the same molar mass—remains a liquid all the way to $+100^\\circ\\text{C}$? Why can glycerin decompose at its normal boiling point yet distill safely under vacuum, and why does a diamond split along razor-flat planes while glass shatters in curved shards? Following the FBISE Summative Assessment Framework strictly (excluding Formative simple KMT properties, formal definitions of $\\Delta H_f/\\Delta H_v$, and liquid crystals), this chapter connects intermolecular attractions directly to macroscopic liquid behavior, water’s life-sustaining anomalies, particle-level energetics of glaciers, and the geometry of crystalline vs. amorphous solids.',
  slos: [
    { code: 'C-11-B-62', statement: 'Describe types of intermolecular forces.', cognitive: 'U' },
    { code: 'C-11-B-63', statement: 'Explain the strength and applications of dipole-dipole forces, hydrogen bonding and London forces.', cognitive: 'U' },
    { code: 'C-11-B-64', statement: 'Describe physical properties of liquids such as evaporation, vapor pressure, boiling point, viscosity and surface tension.', cognitive: 'U' },
    { code: 'C-11-B-65', statement: 'Apply the concept of hydrogen bonding to explain the properties of water (specifically high surface tension, high specific heat, low vapor pressure, high heat of vaporization, and high boiling point).', cognitive: 'A' },
    { code: 'C-11-B-67', statement: 'Describe how heat of fusion and heat of vaporization affect the particles that make up matter.', cognitive: 'U' },
    { code: 'C-11-B-68', statement: 'Outline the importance of heat of fusion in the study of glaciers and ice sheets (particularly while studying polar ice caps).', cognitive: 'U' },
    { code: 'C-11-B-73', statement: 'Differentiate between amorphous and crystalline solids.', cognitive: 'K' },
    { code: 'C-11-B-74', statement: 'Describe properties of crystalline solids like geometrical shape, melting point, cleavage planes, habit of a crystal, crystal growth.', cognitive: 'U' },
  ],
  excludedFormativeOrPba: [
    'SLO C-11-B-61 (Simple KMT properties of liquids: diffusion, compression, expansion — Textbook Sections 5.1–5.1.1) — Formative only (covered in lower grades).',
    'SLO C-11-B-66 (Formal recall definitions of molar heat of fusion and molar heat of vaporization) — Formative only; summative focus is particle behavior (C-11-B-67) and glaciers (C-11-B-68).',
    'SLO C-11-B-69 (Physical properties of gases: compressibility, expandability, gas pressure — Section 5.4) — Formative only.',
    'SLOs C-11-B-70 & C-11-B-71 (Liquid crystals, daily-life LCD uses, and differentiation from pure liquids/crystals — Sections 5.3.3–5.3.5) — Formative only.',
    'SLO C-11-B-72 (Simple KMT properties of solids — Sections 5.5–5.5.2) — Formative only.',
  ],
  sections: [
    {
      id: '5.1',
      sectionCode: 'Section 5.1',
      title: 'Intermolecular Forces: Types, Relative Strength & Applications',
      sloRefs: ['C-11-B-62', 'C-11-B-63'],
      blocks: [
        {
          type: 'lecture',
          title: 'The Invisible Glue Between Molecules: Why States of Matter Exist',
          paragraphs: [
            'Every physical phase transition—melting ice, boiling water, condensing steam—leaves the **intramolecular covalent bonds** ($\\text{O–H}, \\approx 464\\text{ kJ mol}^{-1}$) completely intact. What breaks or stretches instead are **intermolecular forces (IMFs)**: the short-range electrostatic attractions *between* neighboring neutral molecules. Without these forces, every molecular substance on Earth—including water and your own cells—would float away as an ideal gas!',
            'Chemists classify intermolecular attractions (collectively often called van der Waals forces, alongside hydrogen bonding as the strongest dipole–dipole case) into four practical types. **(1) Ion–Dipole Forces** operate between an ion (like $\\text{Na}^+$ or $\\text{Cl}^-$) and a polar solvent molecule like $\\text{H}_2\\text{O}$, powering aqueous salt dissolution. **(2) Dipole–Dipole Forces** align the $\\delta^+$ end of one polar molecule (such as $\\text{HCl}$ or $\\text{CH}_3\\text{COCH}_3$) against the $\\delta^-$ end of a neighbor ($1\\text{–}4\\%$ as strong as covalent bonds). **(3) Dipole–Induced Dipole (Debye) Forces** happen when a polar molecule distorts the electron cloud of a non-polar neighbor (explaining how non-polar $\\text{O}_2$ dissolves slightly in polar water so fish can breathe).',
            '**(4) London Dispersion Forces (Instantaneous Dipole–Induced Dipole)** are the *universal* glue present in ALL atoms and molecules—polar or completely non-polar! Because electrons buzz randomly around nuclei, at any split second one side of an atom acquires a tiny temporary $\\delta^-$ bulge and the other side a $\\delta^+$ deficiency. That flickering dipole polarizes the neighboring atom, generating mutual attraction. Its strength grows dramatically with **molecular size / number of electrons (polarizability)** and **surface contact area**—explaining why halogens shift from gas ($\\text{F}_2, \\text{Cl}_2$) to liquid ($\\text{Br}_2$) to solid ($\\text{I}_2$) at room temperature, and why long-chain $n$-pentane ($\\text{b.p. } 36^\\circ\\text{C}$) boils higher than spherical neopentane ($\\text{b.p. } 9.5^\\circ\\text{C}$)!',
            '**Hydrogen Bonding** ($10\\text{–}40\\text{ kJ mol}^{-1}$) sits at the top of neutral-molecule IMFs whenever $\\text{H}$ is covalently bonded to ultra-electronegative, tiny **$\\text{N}, \\text{O},$ or $\\text{F}$**. Applications span everyday chemistry and biology: DNA double-helix base-pair zipping, protein $\\alpha$-helix folding, high solubility of alcohols/sugars in water, synthetic Kevlar fiber tensile strength, and cleaning/adhesion.',
          ],
          analogyTitle: 'Crowd Magnets vs. Flickering Static Cling',
          analogyPoints: [
            '**Dipole–Dipole:** Like tiny permanent bar magnets drifting in a box—north ($\\delta^+$) nudges toward south ($\\delta^-$), raising boiling points (e.g., polar acetone $\\text{b.p. } 56^\\circ\\text{C}$ vs. non-polar isobutane $\\text{b.p. } -11.7^\\circ\\text{C}$, both $M = 58\\text{ g mol}^{-1}$).',
            '**London Forces:** Think of two fuzzy wool sweaters brushing past each other—the **longer and flatter** the contact area ($n$-pentane vs. ball-shaped neopentane) and the **fluffier the electron cloud** ($\\text{I}_2$ vs. $\\text{F}_2$), the stronger the dispersion cling!',
            '**Debye (Dipole–Induced Dipole):** Holding a charged comb next to neutral scraps of paper induces opposite temporary charges in the paper—explaining why polar $\\text{H}_2\\text{O}$ dissolves non-polar $\\text{O}_2$ ($\\approx 9\\text{ mg L}^{-1}$) for aquatic life.',
          ],
          keyTakeaways: [
            'Short-range electrostatic nature: London dispersion forces act in **every** substance, whereas dipole–dipole requires polar molecules and H-bonding requires $\\text{H}$ attached directly to $\\text{N, O, or F}$ plus a lone pair.',
            'At comparable molar masses, IMF strength increases: **London Dispersion $<$ Dipole–Induced Dipole $<$ Permanent Dipole–Dipole $<$ Hydrogen Bonding**—though *very large* non-polar molecules (e.g., $\\text{I}_2$, candle wax) can accumulate enough London dispersion to surpass small H-bonded molecules!',
          ],
        },
        {
          type: 'notebook',
          title: 'Intermolecular Force Classification, Relative Strengths & Applications',
          items: [
            {
              kind: 'definition',
              term: 'Permanent Dipole–Dipole Force',
              text: 'Electrostatic attraction between the partial positive ($\\delta^+$) end of one polar molecule and the partial negative ($\\delta^-$) end of an adjacent polar molecule (e.g., $\\text{HCl}\\cdots\\text{HCl}$, $\\text{CHCl}_3$). Effective only at short distances ($\\propto 1/r^6$ for rotating dipoles).',
            },
            {
              kind: 'definition',
              term: 'London Dispersion Force (id–id)',
              text: 'Weak, temporary attraction arising when instantaneous fluctuations in an atom or molecule’s electron cloud create a fleeting dipole that induces a matching dipole in a neighbor. Increases with molar mass (electron count / polarizability) and elongated molecular surface area.',
            },
            {
              kind: 'bullets',
              heading: 'High-Yield Applications of Each IMF Type (SLO C-11-B-63)',
              points: [
                '**London Forces:** Explains the physical states of halogens ($\\text{F}_2, \\text{Cl}_2$ gases; $\\text{Br}_2$ liquid; $\\text{I}_2$ solid), liquefaction of noble gases ($\\text{He} \\to \\text{Xe}$), and higher boiling points in unbranched vs. branched alkane isomers.',
                '**Dipole–Dipole & Debye Forces:** Explains higher boiling points of polar vs. non-polar isomers, dissolution of $\\text{O}_2$ in water, and solubility of polar organic solutes in acetone/chloroform.',
                '**Hydrogen Bonding:** Stabilizes DNA double helices ($\\text{A=T}, \\text{G}\\equiv\\text{C}$), gives cellulose/cotton and nylon high strength, makes lower alcohols/sugars water-soluble, and causes water’s unique life-supporting properties.',
              ],
            },
          ],
        },
        {
          type: 'trap',
          title: 'Common Conceptual Traps in Section 5.1',
          alerts: [
            {
              label: 'Textbook MCQ (iv) Ambiguity on Number of IMF Types',
              issue: 'Chapter 5 Exercise MCQ (iv) asks *"The intermolecular forces are of: (a) Two types (b) Three types (c) Four types (d) Five types"* without defining whether ion–dipole or Debye forces are counted.',
              correction: 'Under FBISE SLO `C-11-B-63` (and Unit 3 `B-43`), the three core **neutral-molecule** IMFs emphasized for exam explanation are **(1) Dipole–dipole forces, (2) Hydrogen bonding, and (3) London dispersion forces** (with Debye dipole–induced dipole as a 4th van der Waals interaction in textbook summary p. 14). Always name each force explicitly!',
            },
            {
              label: 'Confusing H-Bonding with Covalent Bond Breaking on Boiling',
              issue: 'Students sometimes claim boiling water breaks covalent $\\text{O–H}$ bonds to release $\\text{H}_2$ and $\\text{O}_2$.',
              correction: 'Boiling water breaks only **intermolecular hydrogen bonds** ($\\approx 40.7\\text{ kJ mol}^{-1}$), leaving every $\\text{H}_2\\text{O}$ molecule chemically intact ($\\text{O–H}$ covalent bonds require $464\\text{ kJ mol}^{-1}$).',
            },
          ],
        },
      ],
    },
    {
      id: '5.2',
      sectionCode: 'Section 5.2',
      title: 'Physical Properties of Liquids & Hydrogen Bonding in Water',
      sloRefs: ['C-11-B-64', 'C-11-B-65'],
      blocks: [
        {
          type: 'lecture',
          title: 'From Molecular Escape to Boiling, Flow Resistance, and Spherical Drops',
          paragraphs: [
            'Every bulk property you see when pouring, heating, or spilling a liquid is a direct macroscopic report on the tug-of-war between molecular **kinetic energy** and **intermolecular forces**. Start with **Evaporation**: inside a liquid, molecules do not all move at the same speed. Fast, high-energy molecules near the open surface overcome neighboring attractions and escape into vapor *at any temperature*! Because only the hottest molecules leave, the average kinetic energy of the remaining liquid drops—meaning **evaporation causes cooling** (that is why sweating cools your body, unless high air humidity slows net evaporation!). Rate of evaporation **increases** with larger surface area, higher temperature, and weaker IMFs (diethyl ether flashes away far faster than water).',
            'Now clamp a lid over that beaker. Escaping vapor molecules bounce against the lid and dive back into the liquid (**condensation**). Soon, **rate of evaporation = rate of condensation**—a state of **dynamic equilibrium**. The pressure exerted by those equilibrium vapor molecules at a given temperature is called **vapor pressure**. Crucially, vapor pressure depends ONLY on **temperature** and the **nature/IMFs of the liquid**—it is completely independent of liquid volume or beaker surface area!',
            'Heat the liquid further until its vapor pressure climbs all the way up to equal the **external atmospheric pressure** ($760\\text{ torr}$ at sea level)—now bubbles of vapor can survive deep *inside* the liquid, and **boiling** begins! Therefore, raising external pressure raises boiling point (a **pressure cooker** at $1489\\text{ torr}$ boils water at $120^\\circ\\text{C}$, cooking food fast), whereas lowering external pressure lowers boiling point (**Murree hills** at $700\\text{ torr} \\to 98^\\circ\\text{C}$; **Mount Everest** at $323\\text{ torr} \\to 69^\\circ\\text{C}$). Chemists exploit this via **vacuum distillation**: glycerin decomposes at its $290^\\circ\\text{C}$ sea-level boiling point, so pumping pressure down to $50\\text{ torr}$ lets it boil cleanly at **$210^\\circ\\text{C}$ without decomposing**!',
            'Two more liquid properties track IMFs: **Viscosity** is internal friction/resistance to flow between fluid layers—stronger IMFs, extensive hydrogen bonding (glycerol has three $\\text{–OH}$ groups per molecule!), and tangled large chains increase viscosity, while **heating lowers viscosity** (warm honey pours faster). **Surface tension** ($\\text{J m}^{-2} \\equiv \\text{N m}^{-1}$) arises because surface molecules lack neighbors *above* them and experience an unbalanced **inward pull**, shrinking the surface to the smallest possible area per unit volume—a **sphere** (raindrops and mercury beads). And in **water**, dense 3D hydrogen bonding grants abnormally **high surface tension ($7.275 \\times 10^{-2}\\text{ N m}^{-1}$), high specific heat ($4.184\\text{ J g}^{-1}\\text{ K}^{-1}$), low vapor pressure ($17.54\\text{ torr}$ at $20^\\circ\\text{C}$), high heat of vaporization ($40.7\\text{ kJ mol}^{-1}$), and high boiling point ($100^\\circ\\text{C}$)**!',
          ],
          analogyTitle: 'Why Water Acts as Earth’s Thermal Thermostat (Specific Heat & H-Bonds)',
          analogyPoints: [
            '**High Specific Heat:** In liquid water, much of the heat energy you pump in goes into **stretching and bending hydrogen bonds** rather than boosting molecular translational speed—so water’s temperature climbs slowly! That stabilizes ocean climates and human body temperature.',
            '**Surface Tension Skin:** Insects like water striders walk on ponds not because they float by Archimedes buoyancy, but because water’s inward H-bonded surface tension acts like a taut trampoline membrane.',
            '**Evaporation vs. Boiling:** Evaporation is *surface-only*, quiet, occurs at *all temperatures*, and causes cooling; Boiling occurs *throughout the bulk*, forms bubbles, happens only when $P_{\\text{vap}} = P_{\\text{ext}}$, and stays at *constant temperature*.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Fig. 5.1',
          diagramId: 'u5-vapor-pressure-boil',
          title: 'Vapor Pressure Curves (Ether, Ethanol, Water), Altitude Effects & Surface Tension Pull',
          caption: 'Stronger intermolecular forces suppress vapor pressure and shift the 760 torr boiling intersection rightward (34.6 °C → 78.3 °C → 100 °C). Right insets illustrate inward surface-tension forces and vacuum distillation.',
        },
        {
          type: 'notebook',
          title: 'Liquid Properties & Water’s Hydrogen-Bonded Benchmarks',
          items: [
            {
              kind: 'definition',
              term: 'Vapor Pressure & Boiling Point',
              text: 'Vapor pressure is the pressure exerted by the vapor of a liquid in dynamic equilibrium with its liquid phase at a given temperature. Boiling point is the temperature at which a liquid’s vapor pressure equals the external (atmospheric) pressure.',
            },
            {
              kind: 'definition',
              term: 'Viscosity & Surface Tension',
              text: 'Viscosity is the internal resistance of a liquid to flow ($\\text{SI unit: Pa}\\cdot\\text{s} = \\text{kg m}^{-1}\\text{ s}^{-1} = 10\\text{ poise}$). Surface tension is the inward unbalanced force per unit length (or energy needed to expand surface area by $1\\text{ m}^2$; $\\text{SI unit: N m}^{-1} \\equiv \\text{J m}^{-2}$).',
            },
            {
              kind: 'bullets',
              heading: 'Five Properties of Water Governed by Hydrogen Bonding (SLO C-11-B-65)',
              points: [
                '**High Surface Tension ($7.275 \\times 10^{-2}\\text{ N m}^{-1}$ vs. methanol $2.26 \\times 10^{-2}$):** Multi-directional H-bonds create a strong inward pull on surface $\\text{H}_2\\text{O}$ molecules.',
                '**High Specific Heat Capacity ($4.184\\text{ J g}^{-1}\\text{ K}^{-1}$):** Absorbed heat must break/weaken H-bonds before kinetic energy rises.',
                '**Low Vapor Pressure ($17.54\\text{ torr}$ at $20^\\circ\\text{C}$ vs. ether $442.2\\text{ torr}$):** Strong H-bonds trap molecules in the liquid, slowing escape.',
                '**High Molar Heat of Vaporization ($+40.7\\text{ kJ mol}^{-1}$):** Breaking the 3D H-bond network requires massive enthalpy input.',
                '**High Normal Boiling Point ($100^\\circ\\text{C}$):** Because $P_{\\text{vap}}$ starts very low, water must be heated to $100^\\circ\\text{C}$ before $P_{\\text{vap}}$ reaches $760\\text{ torr}$.',
              ],
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Print Errors Fixed in Section 5.2 (Table 5.1 & Viscosity Units)',
          alerts: [
            {
              label: 'Page 5 Table 5.1 Major Error: Water Vapor Pressure at 20 °C',
              issue: 'Textbook Table 5.1 lists the vapor pressure of **Water at $20^\\circ\\text{C}$ as `43.9` torr**.',
              correction: 'The true vapor pressure of pure water at $20^\\circ\\text{C}$ is **$17.54\\text{ torr}$** (nearly $2.5\\times$ lower!). $43.9\\text{ torr}$ corresponds to water around $35.7^\\circ\\text{C}$ (notice page 5 itself states $23.7\\text{ torr}$ at $25^\\circ\\text{C}$—so $43.9\\text{ torr}$ at $20^\\circ\\text{C}$ contradicts the textbook’s very next paragraph!).',
            },
            {
              label: 'Page 6 Viscosity Poise Sign Error & Spelling',
              issue: 'Textbook prints `1 poise = 0.1 kg m⁻¹s⁻¹ or gcm¹s¹` (missing minus signs on CGS exponents) and `temperate` instead of `temperature`.',
              correction: 'Proper conversion: **$1\\text{ poise} = 1\\text{ g cm}^{-1}\\text{ s}^{-1} = 0.1\\text{ kg m}^{-1}\\text{ s}^{-1} = 0.1\\text{ Pa}\\cdot\\text{s}$**, so **$1\\text{ Pa}\\cdot\\text{s} = 10\\text{ poise}$**.',
            },
            {
              label: 'Liquid Vapor Pressure Independence Trap',
              issue: 'Students often think pouring twice as much water into a wider dish increases vapor pressure.',
              correction: 'Equilibrium vapor pressure depends **only on temperature and liquid identity (IMFs)**—wider surface area increases both evaporation *and* condensation equally, leaving $P_{\\text{vap}}$ unchanged!',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Explaining Boiling Point Shifts & Water vs. Ethanol/Ether Properties',
          problem: '(a) Explain why water boils at $69^\\circ\\text{C}$ on Mount Everest ($323\\text{ torr}$) and at $120^\\circ\\text{C}$ inside a pressure cooker ($1489\\text{ torr}$). (b) Why does water have a much higher surface tension ($7.275 \\times 10^{-2}\\text{ N m}^{-1}$) than ethanol ($2.28 \\times 10^{-2}\\text{ N m}^{-1}$) and hexane ($1.84 \\times 10^{-2}\\text{ N m}^{-1}$)?',
          steps: [
            '**Part (a):** A liquid boils when its equilibrium vapor pressure equals the external pressure pressing on its surface. On Mount Everest ($323\\text{ torr}$), water’s vapor pressure only needs to reach $323\\text{ torr}$, which occurs at $69^\\circ\\text{C}$. Inside a sealed pressure cooker ($1489\\text{ torr}$), water must be heated to $120^\\circ\\text{C}$ before $P_{\\text{vap}}$ climbs to $1489\\text{ torr}$.',
            '**Part (b):** Hexane ($\\text{C}_6\\text{H}_{14}$) is non-polar and held only by weak London dispersion forces ($1.84 \\times 10^{-2}\\text{ N m}^{-1}$). Ethanol has one $\\text{–OH}$ group per molecule ($2.28 \\times 10^{-2}\\text{ N m}^{-1}$). Water has two $\\text{O–H}$ donors and two lone-pair acceptors per molecule, weaving a dense 3D hydrogen-bonded network that exerts a dramatically stronger inward pull on surface molecules ($7.275 \\times 10^{-2}\\text{ N m}^{-1}$).',
          ],
          answer: 'External pressure shifts the $P_{\\text{vap}} = P_{\\text{ext}}$ boiling threshold; extensive 3D H-bonding gives water superior surface tension, high $\\Delta H_v$, high $c$, low $P_{\\text{vap}}$, and high boiling point.',
        },
      ],
    },
    {
      id: '5.3',
      sectionCode: 'Section 5.3',
      title: 'Particle-Level Energetics of Fusion & Vaporization and Polar Ice Sheets',
      sloRefs: ['C-11-B-67', 'C-11-B-68'],
      blocks: [
        {
          type: 'lecture',
          title: 'What Happens to Particles During Melting & Boiling—and Why Glaciers Buffer Earth',
          paragraphs: [
            'Place an ice cube at $-10^\\circ\\text{C}$ on a hotplate and record its temperature every 10 seconds. At $0^\\circ\\text{C}$, the thermometer suddenly **freezes completely flat** even though the burner is roaring! Once all ice turns into water, the temperature climbs steadily to $100^\\circ\\text{C}$, and again **flatlines** while steam forms. Where did all that burner heat disappear while temperature stood still?',
            'Because **temperature measures average kinetic energy ($\\overline{KE}$)** of particles, a flat temperature plateau proves that **kinetic energy stays constant** during a phase change! Instead, all absorbed heat (enthalpy of fusion $\\Delta H_f$ or vaporization $\\Delta H_v$) converts into **potential energy** by loosening or breaking intermolecular attractions and pushing particles farther apart.',
            'Crucially, compare *how* the two phase changes affect particles: **(1) During fusion (melting, $\\text{ice} \\to \\text{water}$, $\\Delta H_f = +6.02\\text{ kJ mol}^{-1}$)**, particles only gain enough vibrational energy to slip out of fixed crystal lattice sites and slide past neighbors; **interparticle spacing barely changes** and roughly $85\\%$ of water’s hydrogen bonds still remain intact! **(2) During vaporization ($\\text{water} \\to \\text{steam}$, $\\Delta H_v = +40.7\\text{ kJ mol}^{-1}$)**, particles must snap **100% of remaining intermolecular forces** and expand into a gas occupying $\\approx 1700\\times$ more volume—requiring a huge jump in interparticle spacing and potential energy. That is why **$\\Delta H_v$ is nearly $7\\times$ larger than $\\Delta H_f$**!',
            'Now scale that $+6.02\\text{ kJ mol}^{-1}$ ($334\\text{ J g}^{-1}$) heat of fusion up to Antarctica and Greenland (**SLO C-11-B-68**). Why do climate scientists rely on heat of fusion when studying glaciers and polar ice sheets? First, **$334\\text{ J g}^{-1}$ acts as a massive planetary brake**: melting just $1\\text{ kg}$ of glacial ice absorbs $334\\text{ kJ}$—the same energy that would heat liquid water from $0^\\circ\\text{C}$ to $80^\\circ\\text{C}$—delaying catastrophic polar collapse and moderating global temperature spikes. Second, calculating exact **meltwater volume** and **sea-level rise projections** under global warming depends directly on dividing incoming solar/oceanic heat flux by $\\Delta H_f$. Third, trapped air bubbles and oxygen-isotope records in **ice cores** preserve thermal and climatic histories calibrated against freeze–melt energetics.',
          ],
          analogyTitle: 'Loosening a Handshake vs. Crossing an Ocean',
          analogyPoints: [
            '**Fusion ($\\Delta H_f = 6.02\\text{ kJ mol}^{-1}$):** Like guests at a packed dinner table standing up and mingling inside the same room—they stay inches apart, so breaking rigid seating takes modest energy.',
            '**Vaporization ($\\Delta H_v = 40.7\\text{ kJ mol}^{-1}$):** Like every guest flying to separate cities—nearly every bond is torn apart and spacing leaps $\\approx 12\\times$ linearly ($\\approx 1700\\times$ in volume), demanding nearly $7\\times$ more energy!',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Fig. 5.2',
          diagramId: 'u5-phase-energetics',
          title: 'Heating Curve of Water, Particle Potential vs. Kinetic Energy, and Polar Glacier Energy Balance',
          caption: 'During fusion (0 °C) and vaporization (100 °C), average kinetic energy remains constant while absorbed enthalpy raises potential energy and particle separation. Polar glaciers use ΔH_f to buffer global sea-level rise.',
        },
        {
          type: 'notebook',
          title: 'Particle Effects of ΔH_f & ΔH_v and Glaciology Applications',
          items: [
            {
              kind: 'bullets',
              heading: 'How $\\Delta H_f$ and $\\Delta H_v$ Affect Matter Particles (SLO C-11-B-67)',
              points: [
                '**Constant Kinetic Energy ($T$ Constant):** During both melting and boiling, added heat does not speed particles up; it goes strictly into increasing **intermolecular potential energy**.',
                '**Fusion Effect:** Loosens rigid 3D lattice order so particles transition from fixed vibration to sliding translational/rotational motion; interparticle distance and volume change only slightly (ice actually contracts by $\\sim 9\\%$ upon melting due to open H-bonded hexagonal cages collapsing!).',
                '**Vaporization Effect:** Completely overcomes residual attractive forces, expanding interparticle separation dramatically ($1\\text{ cm}^3$ water $\\to \\sim 1700\\text{ cm}^3$ steam at $100^\\circ\\text{C}$), explaining why $\\Delta H_v \\gg \\Delta H_f$.',
              ],
            },
            {
              kind: 'bullets',
              heading: 'Role of Heat of Fusion in Polar Ice Caps & Glaciers (SLO C-11-B-68)',
              points: [
                '**Thermal Buffer / Sensitivity to Global Warming:** High latent heat of fusion ($334\\text{ kJ kg}^{-1}$) means glaciers absorb vast summer/oceanic heat before melting completely, stabilizing polar climate.',
                '**Predicting Meltwater Volume & Sea-Level Rise:** Total ice mass melted $= Q_{\\text{absorbed}} / \\Delta H_f$, letting glaciologists forecast coastal sea-level impacts quantitatively.',
                '**Paleoclimate Ice-Core Analysis:** Melt–refreeze layers and trapped atmospheric gases in ice cores help reconstruct historical temperature fluctuations.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: '5.4',
      sectionCode: 'Section 5.4',
      title: 'Crystalline vs. Amorphous Solids & Properties of Crystalline Solids',
      sloRefs: ['C-11-B-73', 'C-11-B-74'],
      blocks: [
        {
          type: 'lecture',
          title: 'Long-Range Crystal Architecture vs. Frozen Chaos (and Flat Cleavage Planes)',
          paragraphs: [
            'Drop a piece of rock salt ($\\text{NaCl}$) or quartz under a chisel and it splits along crisp, mirror-flat planes. Shatter a windowpane of glass ($\\text{SiO}_2$) with a hammer and it breaks into curved, jagged splinters! Why do both count as rigid solids yet behave so differently?',
            '**Crystalline solids** ($\\text{NaCl}$, diamond, ice, glucose, $\\text{ZnSO}_4\\cdot 7\\text{H}_2\\text{O}$) build their atoms, ions, or molecules into a repeating, **long-range 3D geometric lattice**. Because every repeating unit sits in an identical bonding environment, all bonds break at the **exact same temperature**, giving crystalline solids a **sharp melting point**, definite geometric faces with fixed interfacial angles, and **anisotropic** physical properties (electrical conductivity, refractive index, or thermal expansion can differ along different crystal directions).',
            'When a molten solid is cooled **rapidly**, particles lose mobility before they can snap into neat lattice rows, freezing into a disordered **amorphous solid** ("without form": glass, rubber, plastics, pitch). Amorphous solids possess **no sharp melting point**—instead, bonds of varying strengths break over a broad temperature range, so glass *softens gradually* and can be molded. Small pockets of local order inside an amorphous solid are called **crystallites**. Because particles face in all directions randomly, amorphous solids are **isotropic** (same properties in all directions) and are sometimes called **supercooled liquids**.',
            'Five hallmark properties define crystalline solids (**SLO C-11-B-74**): **(1) Definite Geometrical Shape** with constant internal angles regardless of crystal size; **(2) Sharp Melting Point**; **(3) Flat Cleavage Planes**—breaking a crystal along a plane of weak inter-ionic/molecular attraction yields smaller crystals with the **same planar faces and interfacial angles**; **(4) Crystal Habit**—the characteristic external shape in which a crystal naturally grows under given conditions, which can be altered by adding impurities (pure aqueous $\\text{NaCl}$ grows **cubic** crystals, whereas adding **$10\\%$ urea** slows growth on certain faces and turns $\\text{NaCl}$ into **octahedral** crystals!); and **(5) Crystal Growth**—slow evaporation or slow cooling of a saturated solution allows particles enough time to diffuse onto ordered lattice faces, growing large single crystals.',
          ],
          analogyTitle: 'Stacked Bricks vs. a Frozen Traffic Jam',
          analogyPoints: [
            '**Crystalline Solid:** Bricks mortared in exact rows—uniform collapse temperature (sharp $T_m$), clean splitting seams along mortar lines (cleavage planes), and easier walking down straight aisles than cutting diagonally through walls (anisotropy).',
            '**Amorphous Solid:** Cars frozen mid-intersection—no straight seams anywhere (conchoidal curved fracture), gradual thawing over a wide range, and equal difficulty walking in any direction (isotropy).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Fig. 5.3',
          diagramId: 'u5-crystalline-vs-amorphous',
          title: 'Ordered Crystalline Lattice & Cleavage Planes vs. Amorphous Network',
          caption: 'Crystalline solids split cleanly along flat cleavage planes at fixed interfacial angles and melt sharply, whereas amorphous solids lack long-range order, fracture irregularly, and soften gradually upon heating.',
        },
        {
          type: 'notebook',
          title: 'Crystalline vs. Amorphous Differentiation & Crystal Properties',
          items: [
            {
              kind: 'bullets',
              heading: 'Crystalline vs. Amorphous Solids (SLO C-11-B-73)',
              points: [
                '**Arrangement:** Long-range, repeating 3D geometric pattern (**Crystalline**) vs. random short-range disorder with occasional tiny *crystallites* (**Amorphous**).',
                '**Melting Behavior:** Sharp, fixed melting point (**Crystalline**) vs. gradual softening over a temperature range (**Amorphous**).',
                '**Cleavage & Fracture:** Split cleanly along definite flat **cleavage planes** (**Crystalline**) vs. irregular, curved conchoidal fracture (**Amorphous**).',
                '**Examples:** $\\text{NaCl}$, diamond, quartz, glucose, $\\text{ZnSO}_4\\cdot 7\\text{H}_2\\text{O}$ (**Crystalline**) vs. glass, plastics, rubber, glue (**Amorphous**).',
              ],
            },
            {
              kind: 'bullets',
              heading: 'Five Key Properties of Crystalline Solids (SLO C-11-B-74)',
              points: [
                '**1. Geometrical Shape:** Fixed internal interfacial angles between crystal faces regardless of external specimen size.',
                '**2. Sharp Melting Point:** Heat spreads rapidly through uniform lattice bonds so all sites break simultaneously at $T_m$.',
                '**3. Cleavage Planes:** Pressing parallel to lattice planes cleaves crystals into smaller fragments bounded by flat planes at characteristic angles.',
                '**4. Habit of a Crystal:** Characteristic growth shape under specific solvent/additive conditions (e.g., $\\text{NaCl}$ is **cubic** from pure water, **octahedral** in $10\\%$ aqueous urea).',
                '**5. Crystal Growth:** **Slow cooling** or **slow evaporation** of a saturated solution favors large, well-formed crystalline solids; rapid cooling yields tiny crystals or an amorphous solid.',
              ],
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Print Errors Fixed in Section 5.4 (Page 13)',
          alerts: [
            {
              label: 'Page 13 Cleavage Plane Misstatement ("bent towards each other")',
              issue: 'Textbook writes: *"For a given crystalline solid, the cleavage planes are bent towards each other."*',
              correction: 'Cleavage planes are **flat (planar)** crystal surfaces intersecting at fixed **characteristic interfacial angles** (never "bent"!). Only the angle of inclination between two intersecting planes varies from one crystal species to another.',
            },
            {
              label: 'Page 13 Crystal Habit Error ("slow cooling, liquid crystals are formed")',
              issue: 'Under Habit of a Crystal, textbook says: *"With slow cooling, liquid crystals are formed."*',
              correction: 'False! **Slow cooling** (or slow evaporation) of a saturated solution yields **large, well-defined crystalline solids** (ordinary crystals), NOT liquid crystals! Liquid crystals only occur in specific elongated rod-like mesogenic compounds.',
            },
            {
              label: 'Page 13 Chemical Formula Capitalization',
              issue: 'Textbook prints zinc sulfate as `znSo4` under crystalline examples.',
              correction: 'Correct formula capitalization: **$\\text{ZnSO}_4$** (or hydrated white vitriol **$\\text{ZnSO}_4\\cdot 7\\text{H}_2\\text{O}$**).',
            },
          ],
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Master Summary · Unit 5 States & Phases of Matter (Summative Theory)',
    headers: ['Topic / Property', 'Governing Mechanism', 'Water / Key Benchmark', 'Exam Distinction / Trap'],
    rows: [
      ['London Dispersion Forces', 'Instantaneous dipole–induced dipole; rises with $e^-$ count & surface area', 'Explains $\\text{F}_2(\\text{g}), \\text{Br}_2(\\text{l}), \\text{I}_2(\\text{s})$ & $n$-pentane vs. neopentane', 'Present in **ALL** molecules; dominates non-polar & heavy species.'],
      ['Dipole–Dipole & H-Bonding', '$\\delta^+\\cdots\\delta^-$ attraction; H-bonding requires $\\text{H}$ bonded to $\\text{N, O, F}$', 'DNA base pairs, water, alcohols, $\\text{HF}, \\text{NH}_3$', 'Boiling breaks IMFs ($\\sim 41\\text{ kJ}$), never covalent bonds ($464\\text{ kJ}$).'],
      ['Evaporation vs. Vapor Pressure', 'Surface escape causes cooling; closed container reaches dynamic equilibrium', 'Water $P_{\\text{vap}}(20^\\circ\\text{C}) = 17.54\\text{ torr}$', 'Textbook Table 5.1 erroneously prints `43.9` torr! $P_{\\text{vap}}$ depends only on $T$ & IMF.'],
      ['Boiling Point & Pressure', 'Occurs when $P_{\\text{vap}} = P_{\\text{external}}$', 'Sea level $100^\\circ\\text{C}$; Everest $69^\\circ\\text{C}$; Cooker $120^\\circ\\text{C}$', 'Vacuum distillation drops glycerin b.p. ($290 \\to 210^\\circ\\text{C}$) without decomposition.'],
      ['Viscosity & Surface Tension', 'Internal layer friction vs. inward pull on surface particles', 'Water $\\gamma = 7.275 \\times 10^{-2}\\text{ N m}^{-1}$; $1\\text{ Pa}\\cdot\\text{s} = 10\\text{ poise}$', 'Higher $T$ lowers viscosity & surface tension; $1\\text{ N m}^{-1} \\equiv 1\\text{ J m}^{-2}$.'],
      ['$\\Delta H_f$ vs. $\\Delta H_v$ & Glaciers', 'Constant $T$ ($\overline{KE}$ fixed); heat boosts $PE$ & interparticle spacing', '$\\Delta H_v (+40.7) \\gg \\Delta H_f (+6.02\\text{ kJ mol}^{-1})$', 'High ice $\\Delta H_f$ ($334\\text{ kJ kg}^{-1}$) buffers glacier melt & predicts sea-level rise.'],
      ['Crystalline vs. Amorphous', '3D long-range periodic order vs. disordered supercooled network', 'Crystalline: sharp $T_m$, flat cleavage; Amorphous: softens', 'Cleavage planes are **flat** at fixed angles; slow cooling grows crystals (not liquid crystals).'],
    ],
  },
  quiz: [
    {
      id: 'u5-q1',
      question: 'Which property is characteristic of crystalline solids but NOT amorphous solids? *(FBISE Model Paper Q36)*',
      options: [
        'They have irregular shapes',
        'They show cleavage along definite planes',
        'They soften gradually when heated',
        'They possess isotropic physical properties',
      ],
      correctIndex: 1,
      explanation: 'Crystalline solids have an ordered 3D lattice that splits along flat, definite cleavage planes and melts sharply, whereas amorphous solids have irregular fracture, gradual softening, and isotropic properties.',
    },
    {
      id: 'u5-q2',
      question: 'Why does water exhibit unusually high surface tension ($7.275 \\times 10^{-2}\\text{ N m}^{-1}$), high specific heat ($4.184\\text{ J g}^{-1}\\text{ K}^{-1}$), low vapor pressure, and high boiling point ($100^\\circ\\text{C}$)? *(FBISE Model Paper Q39 context)*',
      options: [
        'Very strong $\\text{O–H}$ covalent bonds break upon boiling',
        'Water has higher molar mass than hexane and ethanol',
        'Extensive 3D intermolecular hydrogen bonding between $\\text{H}_2\\text{O}$ molecules',
        'Strong London dispersion forces caused by oxygen’s large radius',
      ],
      correctIndex: 2,
      explanation: 'Each $\\text{H}_2\\text{O}$ can form up to 4 hydrogen bonds with neighbors. Breaking/stretching this 3D H-bond network requires extra energy (raising specific heat, $\\Delta H_v$, and b.p.), traps liquid molecules (lowering vapor pressure), and creates strong inward surface pull.',
    },
    {
      id: 'u5-q3',
      question: 'Which pair of halogens exists as gases at room temperature due to relatively weak London dispersion forces? *(Textbook Ex 1(iii))*',
      options: ['Fluorine and Iodine', 'Chlorine and Bromine', 'Fluorine and Chlorine', 'Iodine and Bromine'],
      correctIndex: 2,
      explanation: 'Smaller halogens $\\text{F}_2$ ($18\\,e^-$) and $\\text{Cl}_2$ ($34\\,e^-$) have low polarizability and weak London dispersion forces, making them gases at $25^\\circ\\text{C}$, whereas $\\text{Br}_2$ is liquid and $\\text{I}_2$ is solid.',
    },
    {
      id: 'u5-q4',
      question: 'Glycerin boils at $290^\\circ\\text{C}$ at $760\\text{ torr}$ (where it decomposes), but distills cleanly at $210^\\circ\\text{C}$ when pressure is reduced to $50\\text{ torr}$. What is this technique called? *(Textbook Ex 1(vii))*',
      options: ['Fractional distillation', 'Vacuum distillation', 'Steam distillation', 'Pressure distillation'],
      correctIndex: 1,
      explanation: 'Lowering external pressure lowers the temperature required for vapor pressure to equal external pressure—known as **vacuum distillation** (distillation under reduced pressure).',
    },
    {
      id: 'u5-q5',
      question: 'Why is the molar heat of vaporization of water ($+40.7\\text{ kJ mol}^{-1}$) nearly seven times larger than its molar heat of fusion ($+6.02\\text{ kJ mol}^{-1}$)?',
      options: [
        'Melting breaks covalent bonds while boiling only stretches ionic bonds',
        'Fusion only loosens the lattice with small spacing change, whereas vaporization breaks nearly all IMFs and vastly increases particle separation',
        'The average kinetic energy of water molecules rises steeply during boiling',
        'Steam has a much higher specific heat than liquid water',
      ],
      correctIndex: 1,
      explanation: 'Both phase changes occur at constant $T$ (constant average $KE$), but melting leaves most H-bonds intact with little volume change, whereas vaporization separates molecules completely into a gas ($\\sim 1700\\times$ volume increase).',
    },
    {
      id: 'u5-q6',
      question: 'How does the crystal habit of $\\text{NaCl}$ change when crystallized from an aqueous solution containing $10\\%$ urea instead of pure water?',
      options: [
        'It forms an amorphous glass with no faces',
        'It changes from cubic crystals to octahedral crystals',
        'It converts into a thermotropic liquid crystal',
        'It becomes needle-like crystals with a bent cleavage plane',
      ],
      correctIndex: 1,
      explanation: 'From pure water, $\\text{NaCl}$ grows **cubic** crystals; adding $10\\%$ urea selectively alters face growth rates, changing the habit to **octahedral** crystals.',
    },
    {
      id: 'u5-q7',
      question: 'Which statement correctly relates the two common SI units of surface tension and the conversion of viscosity?',
      options: [
        'Surface tension is $\\text{N m}^{-1} \\equiv \\text{J m}^{-2}$, and $1\\text{ Pa}\\cdot\\text{s} = 10\\text{ poise}$',
        'Surface tension is $\\text{N m}^{-2}$, and $1\\text{ poise} = 10\\text{ Pa}\\cdot\\text{s}$',
        'Surface tension is $\\text{J m}^{-1}$, and $1\\text{ Pa}\\cdot\\text{s} = 0.1\\text{ poise}$',
        'Surface tension increases when temperature increases',
      ],
      correctIndex: 0,
      explanation: 'Force per unit length ($\\text{N m}^{-1}$) equals surface energy per unit area ($\\text{J m}^{-2}$ since $1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$), and $1\\text{ Pa}\\cdot\\text{s} = 1\\text{ kg m}^{-1}\\text{ s}^{-1} = 10\\text{ g cm}^{-1}\\text{ s}^{-1} = 10\\text{ poise}$.',
    },
    {
      id: 'u5-q8',
      question: 'Which factor does NOT alter the equilibrium vapor pressure of water inside a sealed flask at $25^\\circ\\text{C}$?',
      options: [
        'Raising temperature from $25^\\circ\\text{C}$ to $50^\\circ\\text{C}$',
        'Doubling the surface area and volume of liquid water in the flask',
        'Replacing water with ethanol ($P_{\\text{vap}}$ rises due to weaker IMFs)',
        'Dissolving a large amount of non-volatile solute',
      ],
      correctIndex: 1,
      explanation: 'At constant temperature, vapor pressure is independent of liquid amount or surface area (larger area speeds up evaporation and condensation equally). Increasing temperature or weakening IMFs increases $P_{\\text{vap}}$.',
    },
    {
      id: 'u5-q9',
      question: 'Why does polar $\\text{O}_2$ solubility in river water—vital for aquatic respiration—depend on Debye (dipole–induced dipole) forces?',
      options: [
        '$\\text{O}_2$ forms covalent bonds with $\\text{H}_2\\text{O}$',
        'Permanent dipoles of $\\text{H}_2\\text{O}$ distort the non-polar $\\text{O}_2$ electron cloud to create an induced dipole',
        '$\\text{O}_2$ forms hydrogen bonds directly as a hydrogen donor',
        'Water freezes around $\\text{O}_2$ via amorphous crystallites',
      ],
      correctIndex: 1,
      explanation: 'Non-polar $\\text{O}_2$ lacks a permanent dipole, but polar $\\text{H}_2\\text{O}$ induces a temporary dipole in $\\text{O}_2$ (Debye dipole–induced dipole force), enabling modest aqueous dissolution.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 4,
      question: 'Apply the concept of hydrogen bonding to explain why water exhibits: (a) an abnormally high boiling point ($100^\\circ\\text{C}$) and high molar heat of vaporization ($40.7\\text{ kJ mol}^{-1}$), (b) low vapor pressure at $20^\\circ\\text{C}$, and (c) high surface tension and high specific heat.',
      modelAnswer: [
        '1. **3D H-bond network:** Each $\\text{H}_2\\text{O}$ molecule has two $\\delta^+$ hydrogen donors and two oxygen lone-pair acceptors, allowing up to four strong intermolecular hydrogen bonds per molecule.',
        '2. **High $\\Delta H_v$ & Boiling Point:** Vaporizing water requires breaking this extensive H-bond network so molecules can escape completely into vapor; thus $\\Delta H_v = +40.7\\text{ kJ mol}^{-1}$ is unusually high and water must be heated to $100^\\circ\\text{C}$ for $P_{\\text{vap}}$ to reach $760\\text{ torr}$.',
        '3. **Low Vapor Pressure:** Because H-bonds hold surface molecules tightly, fewer molecules possess sufficient kinetic energy to escape at $20^\\circ\\text{C}$, keeping equilibrium vapor pressure low ($17.54\\text{ torr}$, not the errant `43.9` torr printed in Table 5.1).',
        '4. **High Surface Tension & Specific Heat:** Unbalanced downward H-bond pull creates a tough surface skin ($7.275 \\times 10^{-2}\\text{ N m}^{-1}$), while extra added heat goes into stretching/breaking H-bonds before raising temperature ($4.184\\text{ J g}^{-1}\\text{ K}^{-1}$).',
      ],
    },
    {
      type: 'SRQ',
      marks: 4,
      question: '(a) Compare the particle-level effects of molar heat of fusion ($\\Delta H_f$) and molar heat of vaporization ($\\Delta H_v$) on matter, explaining why $\\Delta H_v \\gg \\Delta H_f$. (b) Outline why heat of fusion is crucial in studying glaciers and polar ice sheets.',
      modelAnswer: [
        '1. **Constant Kinetic Energy:** During both fusion and vaporization, temperature remains constant—meaning average kinetic energy does not rise; absorbed heat increases intermolecular potential energy.',
        '2. **Why $\\Delta H_v \\gg \\Delta H_f$:** Fusion ($+6.02\\text{ kJ mol}^{-1}$ for ice) only loosens fixed lattice positions so molecules slide past each other with minor spacing change and most H-bonds intact. Vaporization ($+40.7\\text{ kJ mol}^{-1}$) breaks virtually 100% of IMFs and expands interparticle spacing $\\sim 1700\\times$ in volume.',
        '3. **Glaciers & Polar Ice Caps:** Because melting $1\\text{ kg}$ of ice absorbs $334\\text{ kJ}$ without raising temperature, $\\Delta H_f$ buffers polar regions against rapid heat surges, lets scientists calculate exact glacial meltwater volumes and sea-level rise under global warming, and underpins paleoclimate analysis from ice cores.',
      ],
    },
    {
      type: 'SRQ',
      marks: 4,
      question: 'Differentiate between crystalline and amorphous solids on four clear criteria, and explain what is meant by (i) cleavage planes and (ii) crystal habit (with one additive example).',
      modelAnswer: [
        '1. **Crystalline vs. Amorphous:** Crystalline solids ($\\text{NaCl}$, quartz) possess long-range repeating 3D order, sharp melting points, flat cleavage along definite planes, and anisotropic physical properties; amorphous solids (glass, plastics) have random short-range disorder, soften gradually over a temperature range, shatter irregularly, and are isotropic.',
        '2. **Cleavage Planes:** Flat lattice planes of weaker bonding along which a crystal splits cleanly under pressure to yield smaller fragments with the same planar geometry and characteristic interfacial angles (they are flat planes, not bent).',
        '3. **Crystal Habit:** The characteristic external geometrical shape in which a crystal grows under given conditions; e.g., $\\text{NaCl}$ grows **cubic** crystals from pure water, whereas adding **$10\\%$ urea** alters face growth rates to yield **octahedral** crystals.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '(a) Compare the origin, relative strength, and real-world applications of London dispersion forces, dipole–dipole forces, and hydrogen bonding. (b) Explain how intermolecular forces govern boiling point, vapor pressure, and viscosity of liquids, and describe how vacuum distillation exploits external pressure to purify heat-sensitive liquids like glycerin.',
      modelAnswer: [
        '**Part (a) Intermolecular Forces (3 marks):** London dispersion forces (id–id) arise from instantaneous fluctuations in electron clouds inducing neighboring dipoles; universal in all species, rising with electron count and surface area (explains $\\text{F}_2/\\text{Cl}_2$ gases vs. $\\text{Br}_2$ liquid vs. $\\text{I}_2$ solid and higher b.p. of straight-chain alkanes). Dipole–dipole forces align permanent $\\delta^+\\cdots\\delta^-$ poles in polar molecules (raising b.p. of acetone over isobutane). Hydrogen bonding ($\\text{H}$ bonded to $\\text{N, O, F}$) is strongest ($10\\text{–}40\\text{ kJ mol}^{-1}$), stabilizing DNA, proteins, and water.',
        '**Part (b) Liquid Properties & Vacuum Distillation (3 marks):** Stronger IMFs lower equilibrium vapor pressure, raise normal boiling point, and increase internal flow resistance (viscosity, e.g., tri-hydroxyl glycerol vs. water). Because a liquid boils when $P_{\\text{vap}} = P_{\\text{external}}$, glycerin—which decomposes at its $760\\text{ torr}$ boiling point of $290^\\circ\\text{C}$—is distilled under reduced pressure (**vacuum distillation**) at $50\\text{ torr}$, dropping its boiling point safely to $210^\\circ\\text{C}$ without decomposition.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Intermolecular forces (dipole–dipole, Debye, London, H-bonding)', sectionId: '5.1' },
    { term: 'London dispersion forces & polarizability', sectionId: '5.1' },
    { term: 'Evaporation, dynamic equilibrium & vapor pressure', sectionId: '5.2' },
    { term: 'Boiling point & vacuum distillation (glycerin)', sectionId: '5.2' },
    { term: 'Viscosity ($\\text{Pa}\\cdot\\text{s}$, poise) & surface tension ($\\text{N m}^{-1}$)', sectionId: '5.2' },
    { term: 'Water properties via hydrogen bonding', sectionId: '5.2' },
    { term: 'Heat of fusion ($\\Delta H_f$) vs. heat of vaporization ($\\Delta H_v$) particle effects', sectionId: '5.3' },
    { term: 'Glaciers & polar ice sheets ($\\Delta H_f$ climate buffer)', sectionId: '5.3' },
    { term: 'Crystalline vs. amorphous solids', sectionId: '5.4' },
    { term: 'Cleavage planes, crystal habit ($\\text{NaCl}$ in urea) & crystal growth', sectionId: '5.4' },
  ],
};
