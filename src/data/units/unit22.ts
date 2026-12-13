import { BookUnit } from '../../types/book';

export const unit22: BookUnit = {
  unitNumber: 22,
  domain: 'Domain F · Energy & Applied Chemistry',
  title: 'Energy — Fossil Fuels',
  subtitle: 'Geological Formation of Coal, Petroleum & Natural Gas, Comparative Properties, Everyday Uses & Strategic Role in Modern Civilization',
  overview:
    '**Crucial FBISE Assessment Framework Notice:** Out of twelve curriculum outcomes printed in Chapter 22, **ONLY ONE SLO (`C-11-F-07`) is designated Summative Theory**—explaining the **formation, properties, and uses of fossil fuels and their importance in the modern world**. All ten remaining SLOs (`C-11-F-01` through `C-11-F-06` and `C-11-F-08` through `C-11-F-11`, covering petrochemical processes, fractional distillation fractions, energy density metrics, nuclear reactors, solar PV cells, and carbon footprints) are **Formative ONLY** and are strictly excluded from this Summative edition. Within `C-11-F-07`, this chapter fills critical gaps left by the textbook—especially **coalification ranks** (peat $\\to$ lignite $\\to$ bituminous $\\to$ anthracite), anaerobic kerogen formation traps for petroleum and natural gas, combustion stoichiometry, comparative chemical properties, and the irreplaceable infrastructural importance of fossil fuels.',
  slos: [
    {
      code: 'C-11-F-07',
      statement: 'Explain the formation, properties, and uses of fossil fuels, and the importance of fossil fuels in the modern world.',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [
    'C-11-F-01 to C-11-F-06 (Formative Only): Petrochemicals vs. derived chemicals, petrochemical raw materials, fractional distillation refining, cracking/steam reforming technology, major petrochemicals list, and energy density vs. specific energy definitions.',
    'C-11-F-08 to C-11-F-11 (Formative Only): Nuclear fission/fusion mechanisms, solar thermal/PV electricity mechanisms, carbon footprint & global warming impact, and evaluating advantages/disadvantages of different energy sources & photocells.',
  ],
  sections: [
    {
      id: '22.1',
      sectionCode: 'Section 22.1',
      title: 'Origin & Geological Formation of Coal, Petroleum & Natural Gas',
      sloRefs: ['C-11-F-07'],
      blocks: [
        {
          type: 'lecture',
          title: 'Locked Ancient Sunlight: Why Burial Without Oxygen Over Geological Time Forges Different Fuels',
          paragraphs: [
            '**Fossil fuels**—**coal**, **petroleum (crude oil)**, and **natural gas**—are hydrocarbon-rich mineral energy stores formed over **hundreds of millions of years** from the undecayed remains of prehistoric organisms buried beneath sediments (`C-11-F-07`). Every joule released when coal or methane burns originally came from **ancient sunlight** captured by photosynthetic plants and algae, preserved only because rapid burial in mud, silt, and sand **excluded atmospheric oxygen ($\\text{O}_2$)** and prevented normal aerobic rotting!',
            'Wait: why did ancient biomass turn into *solid coal* in some geological basins yet *liquid oil and natural gas* in others? Everything depends on the **starting biological material** and **geothermal burial conditions**:\n1. **Formation of Coal (Terrestrial Swamp Plants — Carboniferous Forests):** Dense prehistoric swamp forests (giant ferns, mosses, and woody trees) died and fell into oxygen-poor bog water. Anaerobic bacteria partially decayed cellulose into spongy **peat** ($\\sim 50\\%$ carbon). As rivers piled thick layers of clay, sand, and rock above, **intense overburden pressure and geothermal heat** gradually squeezed out water, methane, and oxygen-bearing volatiles through a progressive metamorphic sequence (*coalification*):\n$$\\text{Plant Matter} \\longrightarrow \\text{Peat } (\\sim 50\\%\\text{ C}) \\longrightarrow \\text{Lignite (brown coal, }\\sim 65\\%\\text{ C)} \\longrightarrow \\text{Bituminous (soft coal, }\\sim 80\\text{–}85\\%\\text{ C)} \\longrightarrow \\mathbf{\\text{Anthracite } (>92\\%\\text{ C})}$$\nNotice the clear trend: as pressure and depth rise, **carbon percentage, hardness, and heat energy per gram increase** while moisture and smoky impurities fall!\n2. **Formation of Petroleum & Natural Gas (Marine Plankton & Algae):** In ancient shallow seas, countless microscopic **marine plants and animals (plankton)** died and sank to stagnant seabed mud. Buried beneath thick layers of silt and sand in **anoxic (oxygen-free) conditions**, anaerobic bacteria stripped away oxygen and nitrogen, while rising **geothermal heat and crustal pressure** over millions of years converted lipids and organic matter into complex hydrocarbon mixtures: dark viscous **petroleum (crude oil**, from Latin *petra* = rock + *oleum* = oil) and light gaseous hydrocarbons (**natural gas**, mainly methane $\\text{CH}_4$ at $85\\text{–}95\\%$ alongside ethane $\\text{C}_2\\text{H}_6$, propane $\\text{C}_3\\text{H}_8$, and butane $\\text{C}_4\\text{H}_{10}$). Buoyant oil and gas migrated upward through porous sandstone until trapped beneath **impermeable cap rock (shale dome)**, forming gas-over-oil-over-brine geological reservoirs.',
          ],
          analogyTitle: 'Compost Heap vs. Pressure Cooker',
          analogyPoints: [
            '**Open Forest Floor (With Oxygen):** Bacteria decompose fallen wood into $\\text{CO}_2$ and soil humus within years—energy escapes immediately.',
            '**Deep Sealed Basin (Zero Oxygen + Millions of Years):** Geothermal heat and rock pressure act like a giant slow pressure cooker, concentrating carbon–hydrogen bonds into dense coal, crude oil, and natural gas.',
          ],
          keyTakeaways: [
            '**Biological Divide:** **Coal** forms from *terrestrial swamp plants*; **Petroleum & Natural Gas** form from *marine plankton/organisms*.',
            '**Coalification Order (Rising Carbon & Heat Value):** **Peat $<$ Lignite $<$ Bituminous $<$ Anthracite**.',
            '**Common Geological Trigger:** Anaerobic burial (no $\\text{O}_2$), bacterial action, high pressure, and geothermal heat over millions of years.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 22.1',
          diagramId: 'u22-fossil-fuels-formation-uses',
          title: 'Fossil Fuels: Formation (Coal vs. Oil/Gas Reservoirs), Properties & Global Role',
          caption: 'Strictly mapped to Summative SLO C-11-F-07: compare terrestrial coal ranks against marine oil-and-gas cap-rock reservoirs.',
        },
      ],
    },
    {
      id: '22.2',
      sectionCode: 'Section 22.2',
      title: 'Properties, Everyday Uses & Strategic Importance of Fossil Fuels in the Modern World',
      sloRefs: ['C-11-F-07'],
      blocks: [
        {
          type: 'lecture',
          title: 'From Dense C–H Bond Energy to Global Power Grids, Transport & Petrochemical Materials',
          paragraphs: [
            '**Physical & Chemical Properties of Fossil Fuels (`C-11-F-07`):**\nAlthough coal is a heterogeneous black-brown solid rock, petroleum a viscous dark liquid mixture of alkanes/cycloalkanes/aromatics, and natural gas a colorless low-density gas, all three share vital chemical properties:\n• **Hydrocarbon & Carbon-Rich Chemistry:** Non-polar, virtually **insoluble in water**, and highly **combustible** in air or oxygen.\n• **High Exothermic Enthalpy of Combustion ($\\Delta H_c < 0$):** Breaking strong $\\text{C–H}$ and $\\text{C–C}$ bonds and forming ultra-stable $\\text{CO}_2$ and $\\text{H}_2\\text{O}$ releases dense heat energy rapidly on demand: **Natural gas ($\\sim 55\\text{ MJ kg}^{-1}$) $>$ Crude oil / diesel / petrol ($\\sim 44\\text{–}46\\text{ MJ kg}^{-1}$) $>$ Coal ($\\sim 24\\text{–}32\\text{ MJ kg}^{-1}$, rank-dependent)**.\n• **Cleanliness & Volatility Gradient:** Natural gas burns almost smokelessly ($\\text{CH}_4 + 2\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O} + \\text{heat}$) with easy pipeline transport; liquid petroleum fractions offer unmatched volumetric portability for mobile vehicles; solid coal stores compactly at ambient pressure for fixed industrial furnaces.',
            '**Core Uses & Irreplaceable Importance in the Modern World (`C-11-F-07`):**\nEven today, fossil fuels supply roughly **$80\\%$ of global primary energy** and underpin nearly every pillar of modern industrial civilization:\n1. **Dispatchable Electricity & Heating:** Coal-fired and natural-gas combined-cycle power stations generate steady $24/7$ baseload electricity regardless of weather or time of day, while natural gas heats homes, cooks food cleanly, and powers district heating boilers.\n2. **Global Transportation:** Liquid petroleum fuels—petrol (gasoline), diesel, aviation kerosene, and heavy marine fuel oil—deliver massive energy per liter, powering cars, freight trucks, trains, cargo ships, and jet aircraft across continents.\n3. **Industrial Metallurgy & Construction:** Bituminous/anthracite coal converts into metallurgical **coke** to smelt iron ore inside blast furnaces for steel bridges, buildings, and machinery; high-temperature kilns burn fossil fuels to manufacture **cement, glass, and ceramics**.\n4. **Synthetic Material Feedstocks (Beyond Burning!):** Roughly $10\\text{–}14\\%$ of crude oil and natural gas serves as raw **carbon-skeleton feedstock** to build **plastics, synthetic fibers (nylon/polyester), rubber, fertilizers (ammonia via steam-reformed $\\text{H}_2$), pharmaceuticals, solvents, detergents, and road bitumen**.\n5. **Finite Stewardship Reality:** Because geological regeneration takes hundreds of millions of years, fossil fuels are strictly **non-renewable**. Improving combustion efficiency and reserving scarce hydrocarbons for high-value chemical feedstocks helps safeguard energy security while alternative sources mature.',
          ],
          keyTakeaways: [
            '**Calorific Order per Kilogram:** **Natural gas ($\\approx 55\\text{ MJ kg}^{-1}$) $>$ Petroleum/Oil ($\\approx 44\\text{ MJ kg}^{-1}$) $>$ Coal ($\\approx 24\\text{ MJ kg}^{-1}$)**.',
            '**Four Civilization Pillars:** Dispatchable **electricity**, portable **transport fuels**, **steel/cement metallurgy**, and **petrochemical feedstocks** (plastics, fertilizers, medicines).',
          ],
        },
        {
          type: 'notebook',
          title: 'Fossil Fuels (SLO C-11-F-07) — Exam Notebook',
          items: [
            {
              kind: 'definition',
              term: 'Fossil Fuels',
              text: 'Non-renewable carbon/hydrocarbon energy stores (**coal, petroleum, natural gas**) formed over millions of years via **anaerobic burial, heat, pressure, and bacterial action** on prehistoric organisms.',
            },
            {
              kind: 'bullets',
              heading: 'Formation Comparison',
              points: [
                '**Coal (Terrestrial Swamp Plants):** Buried under clay/sand without $\\text{O}_2$ $\\rightarrow$ **Peat $\\rightarrow$ Lignite $\\rightarrow$ Bituminous $\\rightarrow$ Anthracite** (rising $\\%\\text{C}$ and energy density).',
                '**Petroleum & Natural Gas (Marine Plankton):** Buried under ocean silt without $\\text{O}_2$ $\\rightarrow$ bacterial decay + heat/pressure $\\rightarrow$ liquid crude oil + natural gas ($\\text{CH}_4$) trapped beneath impermeable cap rock.',
              ],
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_{4(g)} + 2\\,\\text{O}_{2(g)}',
              condition: '\\text{Complete combustion}',
              right: '\\text{CO}_{2(g)} + 2\\,\\text{H}_2\\text{O}_{(g)} + \\text{Heat } (\\approx 890\\text{ kJ mol}^{-1})',
              highlight: 'Highest MJ/kg among fossil fuels (~55 MJ/kg)',
            },
          ],
        },
        {
          type: 'table',
          tableNo: 'Table 22.1',
          title: 'Summative Comparison of the Three Fossil Fuels (SLO C-11-F-07)',
          headers: ['Fossil Fuel', 'Physical State & Composition', 'Precursor & Formation Environment', 'Approx. Heat Value & Major Modern Uses'],
          rows: [
            [
              '**Coal**',
              'Solid rock (carbon $50\\text{–}95\\% + \\text{H, O, N, S}$)',
              '**Terrestrial swamp plants**; anaerobic compaction (**peat $\\to$ lignite $\\to$ bituminous $\\to$ anthracite**)',
              '$\\sim 24\\text{–}32\\text{ MJ kg}^{-1}$; thermal power plants, blast-furnace steel coke, cement kilns.',
            ],
            [
              '**Petroleum (Crude Oil)**',
              'Dark viscous liquid mixture of liquid alkanes, cycloalkanes & aromatics',
              '**Marine plants & animals (plankton)**; anaerobic seabed silt + geothermal heat/pressure under shale cap',
              '$\\sim 44\\text{ MJ kg}^{-1}$; petrol, diesel, jet fuel, heating oil, lubricants, bitumen, plastics/chemical feedstocks.',
            ],
            [
              '**Natural Gas**',
              'Gas ($85\\text{–}95\\%$ **methane $\\text{CH}_4$**, plus $\\text{C}_2\\text{H}_6, \\text{C}_3\\text{H}_8, \\text{C}_4\\text{H}_{10}$)',
              'Formed alongside crude oil (gas cap above oil reservoir) from deep thermal cracking of marine kerogen',
              '$\\sim 55\\text{ MJ kg}^{-1}$; clean domestic cooking/heating, gas-turbine electricity, $\\text{NH}_3$ fertilizer $\\text{H}_2$ feedstock, CNG.',
            ],
          ],
          caption: 'Strictly focused on Summative SLO C-11-F-07; fractional distillation boiling-range details (C-11-F-03) remain Formative.',
        },
        {
          type: 'trap',
          title: 'Scope & Textbook Alert — Focusing Strictly on Summative C-11-F-07',
          alerts: [
            {
              label: '1. Textbook Missing Coalification Sequence Under Section 22.1',
              issue: 'Chapter 22 explains marine formation of petroleum/natural gas on p. 2, yet omits how solid **coal** forms through peat $\\to$ lignite $\\to$ bituminous $\\to$ anthracite—even though SLO `C-11-F-07` tests *all* fossil fuels!',
              correction: 'Always mention both origins in board answers: **terrestrial swamp plants** (coalification ranks raising $\\%\\text{C}$) for **coal**, and **marine organisms** under anaerobic pressure/heat for **crude oil & natural gas**.',
            },
            {
              label: '2. Formative Exclusion Check (10 of 11 Chapter 22 AF SLOs Excluded!)',
              issue: 'Textbook pages 3–12 focus heavily on refinery tower fractions, cracking, nuclear fission/fusion ($^{235}\\text{U}$), solar PV cells (`Soral` typo on pp. 8–9!), and carbon footprints.',
              correction: 'Per the official FBISE Assessment Framework, **only SLO `C-11-F-07` is Summative**; nuclear, solar PV, cracking, and energy-density calculations (`C-11-F-01..06`, `F-08..11`) are **Formative only**.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 22.1 · Comparative Analysis & Modern Importance of Fossil Fuels (SLO C-11-F-07)',
          problem:
            '**(a)** Contrast the **geological origins** of **anthracite coal** versus **crude petroleum**.\n**(b)** Explain why **natural gas** releases more heat per kilogram (~$55\\text{ MJ kg}^{-1}$) and burns cleaner than coal (~$24\\text{ MJ kg}^{-1}$).\n**(c)** Give **four distinct reasons** why fossil fuels remain foundational to modern global society beyond generating electricity.',
          steps: [
            '**(a) Coal vs. Petroleum Origin:** Anthracite forms from **terrestrial woody swamp vegetation** buried in anoxic bogs where pressure and heat expel water/volatiles through peat $\\to$ lignite $\\to$ bituminous $\\to$ high-carbon anthracite ($>92\\%\\text{ C}$). Crude oil forms from **microscopic marine plankton** buried under ocean mud/silt, transformed by anaerobic bacteria, heat, and pressure into liquid hydrocarbons trapped under impermeable cap rock.',
            '**(b) Heating Value & Cleanliness:** Coal has a lower hydrogen-to-carbon ratio plus moisture, ash minerals, and sulfur/nitrogen impurities that lower combustible mass per kg. Natural gas is predominantly pure **methane ($\\text{CH}_4$, highest $\\text{H:C} = 4:1$ ratio)** with minimal sulfur or mineral ash, liberating $\\sim 55\\text{ MJ kg}^{-1}$ cleanly into $\\text{CO}_2 + \\text{H}_2\\text{O}$ without soot.',
            '**(c) Four Non-Electricity Strategic Roles:** (1) High-density portable **transport fuels** (petrol, diesel, jet kerosene); (2) **Metallurgical coke** for reducing iron ore to steel and high-heat **cement/glass kilns**; (3) **Carbon/hydrogen chemical feedstocks** for plastics, synthetic fibers, medicines, and ammonia **fertilizers** sustaining global food production; (4) Direct **domestic cooking and space heating**.',
          ],
          answer: 'Coal = terrestrial plant coalification; Oil/Gas = marine plankton under cap rock; High H:C explains methane’s clean ~55 MJ/kg heat; powers transport, metallurgy, chemicals/fertilizers, and heating.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 22 Master Summary — Fossil Fuels (Summative SLO C-11-F-07 Only)',
    headers: ['Dimension (C-11-F-07)', 'Coal', 'Petroleum & Natural Gas'],
    rows: [
      [
        'Biological Origin',
        'Terrestrial swamp plants (anaerobic bogs $\\rightarrow$ peat $\\to$ lignite $\\to$ bituminous $\\to$ anthracite)',
        'Marine plankton & algae (anoxic seabed silt $\\rightarrow$ oil + gas cap trapped under shale)',
      ],
      [
        'Key Properties',
        'Hard/soft carbon-rich solid; $\\sim 24\\text{–}32\\text{ MJ kg}^{-1}$; contains mineral ash/moisture',
        'Oil: viscous liquid ($\\sim 44\\text{ MJ kg}^{-1}$); Gas: mainly $\\text{CH}_4$ ($\\sim 55\\text{ MJ kg}^{-1}$), clean-burning',
      ],
      [
        'Major Modern Uses',
        'Thermal electricity, steel blast-furnace coke, cement/brick kilns',
        'Transport fuels (petrol/diesel/jet), cooking/heating, plastics, fertilizers, pharmaceuticals',
      ],
    ],
  },
  quiz: [
    {
      id: 'u22-q1',
      question: 'Which statement accurately contrasts the **biological origin** of **coal** with that of **petroleum and natural gas**?',
      options: [
        'Coal formed from marine plankton, while petroleum formed from ancient forest trees.',
        'Coal formed from **terrestrial swamp plants**, while petroleum and natural gas formed from **buried marine organisms** under oxygen-free conditions.',
        'Both formed inside volcanic magma chambers in the presence of excess oxygen.',
        'Petroleum formed over 50 years from modern compost.',
      ],
      correctIndex: 1,
      explanation: 'Terrestrial swamp vegetation undergoes coalification (peat → anthracite), whereas microscopic marine organisms buried under sea silt convert anaerobically into crude oil and natural gas.',
    },
    {
      id: 'u22-q2',
      question: 'Arrange the **four stages/ranks of coal** in order of **increasing carbon percentage and heat content per gram**:',
      options: [
        'Anthracite $<$ Bituminous $<$ Lignite $<$ Peat',
        'Lignite $<$ Peat $<$ Anthracite $<$ Bituminous',
        'Peat $<$ Lignite $<$ Bituminous $<$ Anthracite',
        'Bituminous $<$ Lignite $<$ Peat $<$ Anthracite',
      ],
      correctIndex: 2,
      explanation: 'Progressive burial pressure and geothermal heat drive off moisture and volatiles: Peat (~50% C) → Lignite (~65% C) → Bituminous (~85% C) → Anthracite (>92% C).',
    },
    {
      id: 'u22-q3',
      question: 'Why must prehistoric organic matter be buried rapidly beneath sediment in **anoxic (oxygen-free)** conditions to form fossil fuels?',
      options: [
        'Because atmospheric oxygen would support rapid aerobic decay, releasing all stored chemical energy as $\\text{CO}_2$ and heat immediately',
        'Because nitrogen gas reacts with plants to turn them into limestone',
        'Because oxygen freezes hydrocarbons below $0^\\circ\\text{C}$',
        'Because bacteria only survive at $1000^\\circ\\text{C}$',
      ],
      correctIndex: 0,
      explanation: 'Without oxygen exclusion, aerobic microbes completely decompose dead biomass, preventing the preservation of reduced carbon and hydrocarbon bonds.',
    },
    {
      id: 'u22-q4',
      question: 'Comparing standard fossil fuels by mass, which exhibits the **highest heat energy release per kilogram ($\\approx 55\\text{ MJ kg}^{-1}$)** and cleanest combustion?',
      options: [
        'Wood',
        'Bituminous coal',
        'Natural gas (mainly methane, $\\text{CH}_4$)',
        'Heavy bitumen residue',
      ],
      correctIndex: 2,
      explanation: 'Methane has the highest hydrogen-to-carbon ratio ($4:1$) and lacks solid ash minerals, yielding ~55 MJ/kg vs. ~44 MJ/kg for crude oil and ~24 MJ/kg for coal.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 4,
      question: '*(SLO C-11-F-07)* **(a)** Explain how **petroleum and natural gas** were formed beneath ancient seabeds and why an impermeable rock layer is needed to accumulate them. **(b)** State two industrial uses of **coal** and two modern non-fuel feedstock uses of **petroleum/natural gas**.',
      modelAnswer: [
        '**(a) Origin & Reservoir Trap (2 marks):** Prehistoric marine plants and animals sank after death and were buried under thick layers of sand, silt, and mud in the **absence of oxygen**. Over millions of years, anaerobic bacteria alongside **geothermal heat and overburden pressure** converted organic lipids into liquid **petroleum (crude oil)** and **natural gas** (chiefly $\\text{CH}_4$). Because both are less dense than brine, they migrate upward through porous rock until trapped beneath an **impermeable cap rock (shale seal)**.',
        '**(b) Uses (2 marks):**\n• *Coal:* Thermal power generation and reduction of iron ore (as metallurgical **coke**) inside steel blast furnaces (or cement kilns).\n• *Petroleum/Natural Gas Feedstocks:* Manufacturing **plastics/polymers** (synthetic fibers, packaging) and producing hydrogen for **ammonia fertilizers** (or pharmaceuticals/detergents).',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '*(SLO C-11-F-07)* **(a)** Describe the **formation of coal** from prehistoric swamp vegetation through its four major ranks, noting how carbon percentage and properties change across the series. **(b)** Compare the physical and combustion properties of **coal, crude oil, and natural gas**, and evaluate the **importance of fossil fuels in the modern world**.',
      modelAnswer: [
        '**(a) Formation & Coal Ranks (2 marks):** Ancient swamp trees and ferns fell into oxygen-poor bog water and decayed partially into **peat** ($\\sim 50\\%$ C). Burial under sediment subjected peat to mounting pressure and heat, driving off water and volatiles sequentially into **lignite** ($\\sim 65\\%$ C), **bituminous coal** ($\\sim 80\\text{–}85\\%$ C), and dense **anthracite** ($>92\\%$ C), steadily increasing hardness and heat output per gram.',
        '**(b) Comparative Properties (2 marks):** All three are insoluble in water, carbon/hydrogen-rich, and exothermic on combustion. Heat content rises from **coal** ($\\sim 24\\text{ MJ kg}^{-1}$, smoky solid with ash) to **crude oil** ($\\sim 44\\text{ MJ kg}^{-1}$, portable dark liquid hydrocarbon mixture) to **natural gas** ($\\sim 55\\text{ MJ kg}^{-1}$, clean-burning $\\text{CH}_4$).',
        '**(c) Importance in the Modern World (2 marks):** Fossil fuels supply roughly $80\\%$ of modern global energy—providing **dispatchable $24/7$ electricity**, high-density **transport fuels** (road, sea, and aviation), high-temperature **metallurgy and cement production**, and essential **chemical feedstocks** for plastics, medicines, and synthetic fertilizers—while reminding societies of their **finite, non-renewable nature**.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Fossil Fuels Formation', subterm: 'terrestrial coalification vs marine oil/gas reservoirs', sectionId: '22.1' },
    { term: 'Coal Ranks', subterm: 'peat → lignite → bituminous → anthracite', sectionId: '22.1' },
    { term: 'Properties of Fossil Fuels', subterm: 'calorific heating values (gas > oil > coal)', sectionId: '22.2' },
    { term: 'Importance of Fossil Fuels', subterm: 'power grids, transport, steel, fertilizers & plastics', sectionId: '22.2' },
  ],
};
