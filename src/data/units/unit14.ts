import { BookUnit } from '../../types/book';

export const unit14: BookUnit = {
  unitNumber: 14,
  domain: 'Domain D · Environmental Chemistry',
  title: 'Environmental Chemistry – Water',
  subtitle: 'Conservation and Integrated Management Strategies for Protecting and Preserving Scarce Freshwater Resources',
  overview:
    'Of the eight SLOs printed in Chapter 14, seven (`C-11-D-15` through `C-11-D-20` and `C-11-D-22`) are Formative in the **official FBISE Assessment Framework**, leaving **strictly one high-priority Summative Theory SLO (`C-11-D-21`)**: explaining conservation and management strategies for protecting and preserving Earth’s water resources. Rather than treating conservation as a generic slogan list, this chapter connects Earth’s tight **$< 1\\%$ accessible surface freshwater budget** to ten concrete, chemistry- and engineering-backed management pillars—from drip irrigation and closed-loop wastewater recycling to reverse-osmosis desalination, watershed reforestation, NEQS effluent regulation, and transboundary basin diplomacy—while correcting factual errors in the textbook’s summary and international-treaty section.',
  slos: [
    {
      code: 'C-11-D-21',
      statement: 'Explain conservation and management strategies for protecting and preserving water resources.',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [
    'C-11-D-15 (Formative): Identification of point-source vs. nonpoint-source water pollution.',
    'C-11-D-16 (Formative): Catalog of common water pollutants (oil, pesticides, heavy metals).',
    'C-11-D-17 (Formative): Toxicological health and eutrophication effects of water pollutants.',
    'C-11-D-18 (Formative): Detailed municipal raw-water and wastewater treatment plant unit operations.',
    'C-11-D-19 (Formative): Standalone survey of national/global water laws and regulatory acts.',
    'C-11-D-20 (Formative): Standalone evaluation of agricultural and industrial stress on water bodies.',
    'C-11-D-22 (Formative): Chemical properties of water (polarity, dielectric constant, H-bonding) in relation to pollution.',
  ],
  sections: [
    {
      id: '14.1',
      sectionCode: 'Section 14.1',
      title: 'Why Freshwater Preservation Is Urgent & The Four-Pillar Conservation Strategy Framework',
      sloRefs: ['C-11-D-21'],
      blocks: [
        {
          type: 'lecture',
          title: 'Less Than 1% Is Easily Accessible—How Integrated Chemistry, Engineering & Policy Protect Every Drop',
          paragraphs: [
            'Look at Earth from orbit and it resembles a limitless blue water world. Yet **$97\\%$ of planetary water is salty oceanic seawater** unsuitable for drinking or crop irrigation (`C-11-D-21` context). Only **$3\\%$ is freshwater**, and nearly **$70\\%$ of that freshwater is locked in polar ice caps and glaciers**, with another **$\\sim 29\\%$ deep underground** in aquifers. That leaves **barely $1\\%$ of Earth’s freshwater (about $0.03\\%$ of total planetary water!)** cycling through accessible lakes, rivers, soil moisture, and shallow wells. Meanwhile, irrigated agriculture alone consumes roughly $70\\%$ of global freshwater withdrawals, while industrial cooling, rapid urbanization, and untreated sewage degrade the remaining rivers.',
            'To prevent physical depletion (*quantitative scarcity*) and chemical contamination (*qualitative scarcity*), modern environmental management (`C-11-D-21`) combines **demand-side efficiency**, **circular treatment and reuse**, **supply augmentation & ecological watershed care**, and **enforceable governance**:',
            '**Pillar A — Demand Reduction & Smart Water Efficiency (Strategies 1 & 2):**\n1. **Smart Agricultural Irrigation & Low-Flow Domestic Tech:** Traditional flood irrigation wastes nearly half of applied water through surface evaporation and deep percolation—and causes soil waterlogging and salinity! Switching to **drip (trickle) irrigation** and micro-sprinklers delivers water slowly right to crop root zones, cutting agricultural water demand by **$40\\text{–}60\\%$** without hurting yields. In homes and commercial buildings, installing **low-flow faucet aerators, dual-flush toilets, water-efficient appliances, and acoustic leak sensors** cuts municipal wastage dramatically.\n2. **Public Awareness & Responsible Household Chemistry:** Educating citizens to turn off running taps, fix dripping valves, and **never pour used cooking oils, paints, solvents, pesticides, or unused pharmaceuticals down drains** keeps domestic wastewater far easier and cheaper to purify.',
            '**Pillar B — Circular Reuse, Treatment & Catchment Capture (Strategies 3, 4 & 5):**\n3. **Wastewater Treatment Before Discharge:** Every liter of untreated municipal sewage or factory effluent dumped into a river contaminates many liters of downstream freshwater with pathogens, nitrates/phosphates (eutrophication), and heavy metals. Constructing decentralized **wastewater treatment plants** protects clean river volume directly at the source.\n4. **Industrial & Agricultural Water Recycling:** Treated effluent (*reclaimed greywater* or nutrient-stabilized treated sewage) should not simply flow out to sea—it can be recycled in **closed-loop industrial cooling towers**, boiler make-up water (after ion-exchange softening), factory washing lines, urban parks, and fodder irrigation, freeing pristine freshwater for drinking.\n5. **Rainwater Harvesting & Aquifer Recharge:** Monsoon storms wash massive volumes of clean rainwater over urban rooftops and paved streets into storm drains. Capturing **rooftop rainwater** into cisterns for non-potable household uses (gardening, flushing) and channeling runoff into permeable **aquifer recharge wells** actively restores falling groundwater water tables depleted by excessive tubewell pumping.',
          ],
          analogyTitle: 'The Household Bank-Account Analogy for Water Management',
          analogyPoints: [
            '**Smart Use & Leak Repair = Cutting Wasteful Spending:** Stops losing water before it reaches crops or taps.',
            '**Wastewater Recycling & Rainwater Harvesting = Earning Cashback & Reinvesting:** Reuses every liter multiple times and refills the underground aquifer savings account.',
            '**Watershed Protection & Laws = Fraud Protection:** Prevents polluters from ruining the shared vault.',
          ],
          keyTakeaways: [
            '**Freshwater Scarcity Reality:** $97\\%$ oceans, $3\\%$ freshwater ($\\sim 70\\%$ ice + $29\\%$ groundwater $\\Rightarrow \\le 1\\%$ easily accessible surface freshwater).',
            '**Efficiency Gains:** Drip irrigation cuts agricultural losses by $40\\text{–}60\\%$; closed-loop industrial recycling multiplies freshwater lifespan.',
            '**Rainwater Harvesting:** Captures seasonal rain for non-potable uses and artificial aquifer recharge.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 14.1',
          diagramId: 'u14-water-conservation',
          title: 'Planetary Freshwater Budget & Four-Pillar Water Conservation Strategy Matrix',
          caption: 'Effective preservation combines demand reduction (drip irrigation, low-flow tech), circular reuse (wastewater recycling, rainwater harvesting), supply protection (watershed reforestation, desalination), and governance (NEQS, basin treaties).',
        },
      ],
    },
    {
      id: '14.2',
      sectionCode: 'Section 14.2',
      title: 'Watershed Ecology, Desalination Technology, Legislation (NEQS) & Transboundary Management',
      sloRefs: ['C-11-D-21'],
      blocks: [
        {
          type: 'lecture',
          title: 'From Mountain Forests and Reverse-Osmosis Membranes to River-Basin Treaties',
          paragraphs: [
            'Demand efficiency and local recycling work best when backed by **landscape-scale watershed protection, alternative coastal supply engineering, strict chemical discharge regulation, and cooperative basin treaties** (`C-11-D-21`).',
            '**Pillar C — Ecological Watershed Care, Coastal Supply & Research Innovation (Strategies 6, 7 & 8):**\n6. **Watershed Protection & Reforestation:** Every major river (including the Indus basin) begins in upland mountain **watersheds**. When hillside forests are stripped, monsoon rains slam onto bare soil, triggering rapid flash floods and washing millions of tons of **eroded silt** downstream—choking dams and shrinking reservoir capacity (e.g., Tarbela and Mangla siltation). **Reforestation, terracing, and wetland restoration** slow runoff, anchor topsoil, filter sediment naturally, and force rainwater to infiltrate slowly into underground aquifers for steady year-round baseflow.\n7. **Seawater Desalination for Arid Coastal Cities:** For water-starved coastal megacities and ports (such as Karachi, Gwadar, or Gulf cities), converting abundant $3.5\\%$ saline seawater into potable freshwater relieves pressure on overdrawn inland rivers. Modern **Reverse Osmosis (RO)** applies high hydraulic pressure ($\\sim 55\\text{–}80\\text{ bar}$, exceeding seawater’s osmotic pressure) to force pure $\\text{H}_2\\text{O}$ molecules through semi-permeable polymer membranes while rejecting $\\text{Na}^+$ and $\\text{Cl}^-$ ions; coastal thermal plants also use **multi-stage flash distillation**.\n8. **Research & Smart Monitoring Technology:** Government and university R&D drives precision water management—satellite soil-moisture mapping, automated canal-gate telemetry, zero-liquid-discharge (ZLD) industrial membranes, and breeding **drought- and salt-tolerant crop varieties** that need less irrigation per ton of grain.',
            '**Pillar D — Legal Enforcement & Transboundary Basin Cooperation (Strategies 9 & 10):**\n9. **Legislation, Metering & NEQS Enforcement:** Voluntary conservation alone fails if factories save money by dumping dyes, chromium salts, or hot cooling water untreated. Governments enforce statutory limits—in Pakistan, the **Pakistan Environmental Protection Act (PEPA 1997)** and **National Environmental Quality Standards (NEQS)** set strict maximum permissible concentrations for industrial wastewater $\\text{pH}$, $\\text{BOD/COD}$, suspended solids, oil/grease, and toxic heavy metals, backed by discharge permits, fines, and groundwater abstraction metering.\n10. **International & Transboundary Water Cooperation:** Major river systems cross provincial and national borders. Neighboring regions and states must maintain transparent **hydrometeorological data sharing, joint flood/drought warning systems, and equitable allocation treaties** (such as the **Indus Waters Treaty** framework) so upstream withdrawals, dam operations, or industrial spills never collapse downstream agriculture and drinking supplies.',
          ],
          keyTakeaways: [
            '**Watershed Reforestation:** Stabilizes slopes, prevents reservoir siltation, and enhances aquifer groundwater recharge.',
            '**Desalination (RO / Distillation):** Supplies coastal cities without draining inland rivers, using semi-permeable membranes under high pressure.',
            '**Enforcement & Diplomacy:** **NEQS / PEPA** caps toxic industrial discharges domestically, while **transboundary treaties** protect shared river basins.',
          ],
        },
        {
          type: 'table',
          tableNo: 'Table 14.1',
          title: 'Complete Ten-Point Water Conservation & Management Toolkit (SLO C-11-D-21)',
          headers: ['Strategy', 'Core Mechanism / Action', 'Primary Water Problem Solved', 'Concrete Example'],
          rows: [
            ['1. Smart Water Use', 'Drip/sprinkler irrigation & low-flow home fixtures', 'Evaporative loss & over-withdrawal', 'Drip lines delivering water to orchard roots ($40\\text{–}60\\%$ savings)'],
            ['2. Wastewater Treatment', 'Purifying sewage/industrial effluent prior to release', 'Pathogen & heavy-metal contamination of rivers', 'Municipal activated-sludge & effluent plants'],
            ['3. Water Recycling', 'Reusing treated greywater / cooling water in closed loops', 'Freshwater demand in industry & urban parks', 'Power-plant recirculating cooling towers'],
            ['4. Rainwater Harvesting', 'Collecting roof runoff into cisterns & recharge wells', 'Monsoon flash loss & falling groundwater tables', 'Urban rooftop storage + aquifer recharge pits'],
            ['5. Watershed Protection', 'Reforestation & erosion control in catchment hills', 'Reservoir siltation & erratic flood/drought flow', 'Upland tree planting & wetland buffers'],
            ['6. Legislation & NEQS', 'Enforcing effluent standards, permits & fines', 'Unregulated toxic chemical dumping', 'PEPA 1997 / NEQS industrial $\\text{Cr/Pb}$ discharge caps'],
            ['7. Public Awareness', 'Conservation campaigns & household disposal habits', 'Domestic tap wastage & drain pollution', 'No flushing of oils, paints, or medicines'],
            ['8. Desalination', 'Reverse osmosis (RO) membranes / thermal distillation', 'Acute scarcity in arid coastal cities', 'Coastal RO seawater plants (e.g., Gwadar)'],
            ['9. Research & Tech', 'Leak sensors, soil telemetry & drought-hardy crops', 'Distribution leaks & high farm water intensity', 'Pipe pressure telemetry & salt-tolerant wheat'],
            ['10. Transboundary Cooperation', 'Data sharing & equitable shared-river treaties', 'Upstream–downstream conflicts & shared droughts', 'Joint river-basin flow monitoring & treaties'],
          ],
          caption: 'Structured synthesis of textbook Section 14.7 expanded with operational mechanisms for high-scoring ERQs.',
        },
        {
          type: 'notebook',
          title: 'Water Conservation & Management — Exam Notebook',
          items: [
            {
              kind: 'definition',
              term: 'Water Conservation & Resource Management',
              text: 'The coordinated set of technological, ecological, legal, and behavioral practices designed to **reduce unnecessary freshwater consumption**, **prevent chemical/biological degradation of aquatic reserves**, **recycle treated wastewater**, and **ensure sustainable long-term water security**.',
            },
            {
              kind: 'bullets',
              heading: 'High-Scoring Examination Principles (SLO C-11-D-21)',
              points: [
                '**Distinguish Conservation vs. Augmentation:** **Efficiency, recycling, and pollution control** preserve existing freshwater; **desalination and rainwater harvesting** expand usable local supply.',
                '**Chemistry Link in Desalination (RO):** High mechanical pressure overcomes natural **osmotic pressure** across a semi-permeable membrane, separating pure $\\text{H}_2\\text{O}$ from hydrated $\\text{Na}^+/\\text{Cl}^-$ brine.',
                '**Chemistry Link in Watersheds & NEQS:** Monitoring pH, dissolved oxygen, heavy metals, and nutrient loads under **NEQS** prevents eutrophication and toxic aquifer leaching.',
              ],
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata & Fact-Check Alerts — Unit 14',
          alerts: [
            {
              label: 'Textbook Page 11 Key Points Contradiction ("2% ice + 1% fresh") vs. Page 2 Diagram',
              issue: 'Page 11 Key Point 1 claims Earth has $97\\%$ ocean, $2\\%$ ice caps, and "$1\\%$ fresh water"—incorrectly splitting glaciers out from freshwater.',
              correction: 'Globally, **$97\\%$ is saline ocean water** and **$\\sim 3\\%$ is total freshwater**; within that $3\\%$ freshwater, $\\sim 70\\%$ is ice caps/glaciers, $\\sim 29\\%$ is groundwater, leaving **$\\le 1\\%$ of freshwater ($\\sim 0.03\\%$ of Earth’s water)** easily accessible in lakes and rivers.',
            },
            {
              label: 'Textbook Page 7 Kyoto Protocol Misattribution',
              issue: 'Section 14.5 lists the **Kyoto Protocol** first under *"Laws and regulations related to water pollution"* claiming it focuses on air & water pollution globally.',
              correction: 'The **Kyoto Protocol (1997)** is an international UN climate treaty limiting **greenhouse gas emissions** ($\\text{CO}_2, \\text{CH}_4, \\text{N}_2\\text{O}$), NOT a water-pollution treaty! Correct national/international water instruments include the **Pakistan Environmental Protection Act (PEPA 1997) / NEQS**, the **US Clean Water Act**, and transboundary river treaties.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 14.1 · Designing a Regional Water Conservation Plan (SLO C-11-D-21)',
          problem:
            'A semi-arid agricultural and industrial city draws groundwater faster than monsoon rains replenish its aquifer, while untreated textile dye effluent contaminates the nearby river.\nRecommend **four complementary conservation and management strategies** (covering agriculture, industry, rainwater, and governance) and explain how each protects the water supply.',
          steps: [
            '**1. Agriculture (Smart Use):** Replace open flood irrigation with **drip irrigation** and laser-leveled fields to cut evaporative losses by $40\\text{–}60\\%$ and shrink groundwater tubewell pumping.',
            '**2. Industry (Treatment & Closed-Loop Recycling):** Require textile factories to pass effluent through treatment plants before any discharge, and **recycle treated greywater** in dyeing/cooling loops rather than drawing fresh river water.',
            '**3. Urban Runoff (Rainwater Harvesting & Recharge):** Install rooftop catchment tanks for non-potable needs and direct monsoon stormwater through filtration pits into **aquifer recharge wells** to halt falling water tables.',
            '**4. Governance (Legislation & Watersheds):** Enforce **NEQS discharge caps** with metering/penalties on textile effluents while **reforesting upstream catchment hills** to stabilize river baseflow and curb siltation.',
          ],
          answer: 'Drip irrigation + closed-loop industrial wastewater recycling + rainwater recharge wells + NEQS enforcement & watershed reforestation.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 14 Master Summary — Water Conservation & Management (SLO C-11-D-21)',
    headers: ['Management Domain', 'Primary Strategies', 'How It Preserves Water Resources'],
    rows: [
      [
        'Demand Efficiency',
        'Drip/sprinkler irrigation, low-flow plumbing, leak repair, public awareness',
        'Slashes agricultural evaporation ($40\\text{–}60\\%$) and cuts daily household wastage.',
      ],
      [
        'Circular Reuse & Capture',
        'Wastewater treatment, industrial/irrigation greywater recycling, rainwater harvesting',
        'Stops raw sewage/toxins from spoiling rivers and restores depleted groundwater aquifers.',
      ],
      [
        'Watersheds & Supply Tech',
        'Reforestation, coastal RO/thermal desalination, drought-tolerant crop R&D',
        'Prevents dam siltation, supplies arid coastal cities, and lowers irrigation demand.',
      ],
      [
        'Governance & Treaties',
        'PEPA / NEQS enforcement, groundwater metering, transboundary basin cooperation',
        'Curbs toxic industrial dumping and secures equitable shared-river water flow.',
      ],
    ],
  },
  quiz: [
    {
      id: 'u14-q1',
      question: 'Why does replacing traditional flood irrigation with **drip (trickle) irrigation** dramatically improve agricultural water conservation?',
      options: [
        'It increases ocean salinity to grow salt-tolerant crops.',
        'It delivers water directly to plant roots at low flow, cutting evaporation and percolation losses by 40–60%.',
        'It converts atmospheric nitrogen gas directly into liquid water.',
        'It eliminates the need for watershed forests altogether.',
      ],
      correctIndex: 1,
      explanation: 'Flooding open fields loses huge water volumes to surface evaporation and runoff; drip irrigation targets root zones directly, maximizing crop output per liter.',
    },
    {
      id: 'u14-q2',
      question: 'Which strategy simultaneously reduces seasonal urban stormwater flooding AND actively replenishes depleted underground aquifers?',
      options: [
        'Rainwater harvesting channeled into cisterns and recharge wells',
        'Discharging raw factory dye effluent directly into dry riverbeds',
        'Deforesting mountain watershed slopes',
        'Increasing flood-irrigation frequency during summer heatwaves',
      ],
      correctIndex: 0,
      explanation: 'Rainwater harvesting captures monsoon runoff for non-potable use and routes filtered excess into groundwater recharge wells, raising falling water tables.',
    },
    {
      id: 'u14-q3',
      question: 'How does **reforesting degraded upstream watersheds** protect long-term freshwater storage in downstream dams and reservoirs?',
      options: [
        'Tree roots anchor soil, curbing erosion/siltation that shrinks reservoir capacity while enhancing rainwater infiltration into groundwater.',
        'Trees convert seawater directly into pure distilled water.',
        'Reforestation completely replaces the need for industrial wastewater treatment.',
        'Tree canopies prevent all rain from ever reaching soil.',
      ],
      correctIndex: 0,
      explanation: 'Intact watershed vegetation slows surface runoff, binds hillside soil so reservoirs do not fill with mud/silt, and boosts groundwater recharge for steady dry-season river flow.',
    },
    {
      id: 'u14-q4',
      question: 'Which pair of statements accurately evaluates **water governance and desalination** in water-scarce regions?',
      options: [
        'The Kyoto Protocol regulates factory heavy-metal wastewater discharge, while desalination works only in landlocked mountains.',
        'National Environmental Quality Standards (NEQS) enforce industrial effluent limits domestically, while Reverse Osmosis (RO) desalination supplies coastal cities without straining inland rivers.',
        'Coastal desalination uses rainwater harvesting without semi-permeable membranes.',
        'Wastewater recycling increases river contamination compared with raw discharge.',
      ],
      correctIndex: 1,
      explanation: 'Domestically, NEQS under PEPA 1997 limits toxic industrial effluent; for arid coastal cities, RO desalination applies pressure across semi-permeable membranes to generate potable water from seawater.',
    },
    {
      id: 'u14-q5',
      question: 'Which breakdown correctly states Earth’s **freshwater distribution** relevant to why conservation is urgent?',
      options: [
        '$50\\%$ oceans, $50\\%$ accessible lakes and rivers',
        '$97\\%$ saline oceans and $\\sim 3\\%$ freshwater (nearly $70\\%$ in ice caps, $29\\%$ deep groundwater, leaving $\\le 1\\%$ easily accessible surface freshwater)',
        '$97\\%$ freshwater glaciers and $3\\%$ saline oceans',
        '$78\\%$ rivers, $21\\%$ oceans, $1\\%$ atmosphere',
      ],
      correctIndex: 1,
      explanation: 'Roughly $97\\%$ of Earth’s water is salty oceanic water and only $3\\%$ is freshwater—most locked in glaciers ($\\sim 70\\%$) and underground aquifers ($\\sim 29\\%$), leaving less than $1\\%$ of freshwater readily accessible at the surface.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 3,
      question: '(SLO C-11-D-21) Explain three high-impact water conservation practices—covering agriculture, urban households/industry, and watershed management—that help preserve dwindling freshwater reserves.',
      modelAnswer: [
        '**1. Agricultural Smart Use (1 mark):** Adopting **drip irrigation** and low-pressure sprinklers delivers water directly to crop roots, cutting evaporative and runoff losses by $40\\text{–}60\\%$ and preventing soil waterlogging.',
        '**2. Industrial Wastewater Treatment & Recycling (1 mark):** Treating factory and sewage effluent before discharge protects rivers from contamination, while **reusing treated greywater** in industrial cooling loops and park irrigation cuts fresh river withdrawals.',
        '**3. Rainwater Harvesting & Watershed Reforestation (1 mark):** Capturing rooftop monsoon runoff for recharge wells restores aquifers, and **reforesting upland watersheds** prevents dam siltation while increasing natural groundwater infiltration.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '(SLO C-11-D-21) Evaluate a comprehensive national water management framework integrating technological, ecological, regulatory, and international strategies to secure long-term water resources.',
      modelAnswer: [
        '**1. Efficiency & Demand Reduction (1.5 marks):** Promote smart irrigation (drip/sprinkler systems), low-flow domestic fixtures, rapid municipal pipe-leak detection, and public education against household tap wastage and improper chemical/oil disposal into drains.',
        '**2. Circular Reuse & Supply Augmentation (1.5 marks):** Expand wastewater treatment plants so reclaimed effluent is recycled in cooling towers and non-potable irrigation; deploy **rainwater harvesting** and aquifer recharge wells inland, alongside **Reverse Osmosis (RO) desalination** for arid coastal cities.',
        '**3. Ecological Watershed Protection & R&D (1.5 marks):** Reforest mountain catchments and restore wetlands to curb soil erosion, prevent reservoir siltation, and stabilize dry-season river flow; invest in drought/salt-tolerant crops and sensor-guided irrigation.',
        '**4. Legislation & Transboundary Cooperation (1.5 marks):** Strictly enforce **PEPA 1997 / NEQS effluent standards** and groundwater extraction permits, complemented by equitable **transboundary river-basin treaties** and shared hydrological monitoring with neighboring states.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Water Conservation Strategies', subterm: 'drip irrigation, recycling and rainwater harvesting', sectionId: '14.1' },
    { term: 'Freshwater Distribution', subterm: '97% ocean vs <1% accessible freshwater', sectionId: '14.1' },
    { term: 'Rainwater Harvesting', subterm: 'cistern storage and aquifer recharge', sectionId: '14.1' },
    { term: 'Watershed Protection', subterm: 'reforestation and reservoir siltation control', sectionId: '14.2' },
    { term: 'Desalination (Reverse Osmosis)', subterm: 'coastal potable supply via membranes', sectionId: '14.2' },
    { term: 'National Environmental Quality Standards (NEQS)', subterm: 'effluent regulation under PEPA 1997', sectionId: '14.2' },
  ],
};
