import { BookUnit } from '../../types/book';

export const unit13: BookUnit = {
  unitNumber: 13,
  domain: 'Domain D · Environmental Chemistry',
  title: 'Environmental Chemistry – Air',
  subtitle: 'Factors Affecting Urban & Regional Air Quality (Emissions, Meteorology, Thermal Inversions & AQI) and Atmospheric Reaction Pathways (Industrial vs. Photochemical Smog & Acid Rain Chemistry)',
  overview:
    'Out of fourteen SLOs in Chapter 13, the **FBISE Assessment Framework** isolates **strictly two high-leverage Summative Theory SLOs (`C-11-D-02` and `C-11-D-06`)**: understanding the physical, chemical, and meteorological **factors that govern air quality**, and mastering the **balanced chemical reaction mechanisms driving smog and acid rain**. This edition treats those two summative pillars exhaustively—explaining why unpolluted rain sits at $\\text{pH} \\approx 5.6$ rather than $7.0$, how winter temperature inversions trap $\\text{PM}_{2.5}$ and $\\text{SO}_2$, how oxidizing photochemical smog differs chemically from reducing industrial smog, and how to balance the textbook’s incomplete $\\text{HNO}_3$, $\\text{H}_2\\text{SO}_4$, and marble-erosion equations.',
  slos: [
    {
      code: 'C-11-D-02',
      statement: 'Describe the factors that affect air quality.',
      cognitive: 'U',
    },
    {
      code: 'C-11-D-06',
      statement: 'Identify the chemical reactions and processes that occur in the atmosphere (specifically formation of smog and acid rain).',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [
    'C-11-D-01 (Formative): Composition and 4 thermal layers of Earth’s atmosphere.',
    'C-11-D-03 (Formative): Catalog of pollutant toxicology (POPs, PAHs, heavy metals, greenhouse gases).',
    'C-11-D-04 (Formative): Air quality monitoring methods and analytical techniques.',
    'C-11-D-05 (Formative): General human impacts of fossil fuel burning and deforestation.',
    'C-11-D-07 (Formative): Clean Air laws, NAAQS, and emission control policies.',
    'C-11-D-08 (Formative): Quantitative air quality data and trend interpretation.',
    'C-11-D-09 & C-11-D-10 (Formative): Detailed human respiratory/cardiovascular risk evaluation.',
    'C-11-D-11 (Formative): Engineering emission-control technologies and renewable transitions.',
    'C-11-D-12 (Formative): Classroom indoor-plant experimental design.',
    'C-11-D-13 (Formative): Standalone global warming and greenhouse effect mechanics.',
    'C-11-D-14 (Formative): Economic, social, and political policy issues around air pollution.',
  ],
  sections: [
    {
      id: '13.1',
      sectionCode: 'Section 13.1',
      title: 'Factors Affecting Air Quality: Emission Chemistry, Meteorology, Thermal Inversions & AQI Metrics',
      sloRefs: ['C-11-D-02'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why Identical Exhaust Pipe Emissions Can Produce Clear Air One Day and Toxic Haze the Next',
          paragraphs: [
            'Students often imagine that **air quality** depends on a single factor: how many smokestacks or cars are running. In reality (`C-11-D-02`), the air quality over any Pakistani or global city equals a dynamic balance between **(A) Pollutant Emission Rates** and **(B) Atmospheric Dilution, Transformation & Removal Capacity**. Understanding all four interacting factor groups lets you predict and explain air-quality crises rigorously on board exams.',
            '**Factor 1 — Anthropogenic & Natural Pollutant Emissions (Source Strength & Fuel Chemistry):** Fuel composition sets baseline emissions before a single spark plug fires. Burning **high-sulfur coal or furnace oil** pumps sulfur dioxide ($\\text{SO}_2$) and toxic soot/particulate matter ($\\text{PM}_{2.5}, \\text{PM}_{10}$); **high-temperature internal combustion** forces atmospheric $\\text{N}_2 + \\text{O}_2 \\rightarrow 2\\text{NO}$; **incomplete combustion** in poorly tuned engines, brick kilns, and crop-residue burning spikes carbon monoxide ($\\text{CO}$), **volatile organic compounds (VOCs)**, and carcinogenic polycyclic aromatic hydrocarbons (PAHs). Industrial ore smelting adds heavy-metal aerosols ($\\text{Pb, Hg, Cd}$), while natural **desert dust storms, wildfires, and volcanic eruptions** inject pulses of mineral $\\text{PM}_{10}$ and sulfur gases.',
            '**Factor 2 — Meteorological Conditions (Wind Speed, Mixing Height & Temperature Inversions):** Wind is the atmosphere’s broom. Strong horizontal winds and vigorous vertical convection—when warm ground air rises freely into cooler air above—rapidly disperse and dilute pollutants across thousands of cubic kilometers. Conversely, **windless high-pressure anticyclones** and **radiation temperature inversions** (common on calm winter nights across South Asian plains like Lahore, Faisalabad, and Multan) flip normal temperature layering upside down: **a blanket of warmer air sits above cold dense ground air**, acting like an invisible glass lid that traps tailpipe $\\text{NO}_x$, kiln $\\text{SO}_2$, and $\\text{PM}_{2.5}$ right at breathing height! **High relative humidity** swells hygroscopic sulfate/nitrate aerosols into thick light-scattering haze, whereas **rainfall** scavenges particulates and soluble gases back to ground (*wet deposition*).',
            '**Factor 3 — Solar Radiation (UV Intensity) & Atmospheric Photochemistry:** Bright **UV sunlight and high ambient temperatures** transform relatively localized primary emissions ($\\text{NO}$ + VOCs) into potent **secondary pollutants**—tropospheric **ozone ($\\text{O}_3$)** and **PAN**—turning moderate morning emissions into hazardous afternoon photochemical smog.',
            '**Factor 4 — Topography, Urban Geometry & Vegetation Sink:** Cities cradled inside mountain bowls or river basins (such as Quetta, Mexico City, or Los Angeles) suffer chronic stagnation because surrounding ridges block horizontal winds. Dense high-rise street canyons trap vehicle exhaust at sidewalk level. Meanwhile, **urban trees and intact forests** act as natural bio-filters—capturing dry particulate dust on leaf surfaces and absorbing $\\text{CO}_2$ and $\\text{O}_3$—so **deforestation** simultaneously increases airborne dust load and weakens natural pollutant sinks.',
            'To communicate these combined effects to the public, environmental agencies compile five key criteria pollutants into the **Air Quality Index (AQI)**: **fine particulate matter $\\text{PM}_{2.5}$** (diameter $\\le 2.5\\,\\mu\\text{m}$, penetrates deep into lung alveoli and bloodstream), **coarse $\\text{PM}_{10}$** ($\\le 10\\,\\mu\\text{m}$), **ground-level $\\text{O}_3$**, **$\\text{CO}$**, **$\\text{SO}_2$**, and **$\\text{NO}_2$**.',
          ],
          keyTakeaways: [
            '**Four Core Air-Quality Factors:** (1) Source emission strength & fuel sulfur/combustion efficiency; (2) Meteorology (wind speed, humidity, rainfall washout, thermal inversions); (3) UV sunlight intensity driving secondary chemistry; (4) Topography & green vegetation sinks.',
            '**Temperature Inversion Mechanism:** Warm air aloft traps cold stagnant surface air, locking $\\text{PM}_{2.5}$ and combustion gases near the ground.',
            '**AQI Indicators:** Calculated chiefly from $\\text{PM}_{2.5}, \\text{PM}_{10}, \\text{O}_3, \\text{CO}, \\text{SO}_2$, and $\\text{NO}_2$.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 13.1',
          diagramId: 'u13-air-quality-factors',
          title: 'Four Interacting Determinants of Urban Air Quality, Thermal Inversion Mechanics & AQI Pollutants',
          caption: 'Air quality improves with brisk winds, rain washout, clean fuels, and tree cover, and deteriorates drastically when stagnant air, mountain valleys, or winter temperature inversions trap fossil-fuel and industrial emissions.',
        },
        {
          type: 'notebook',
          title: 'Factors Affecting Air Quality — Exam Notebook',
          items: [
            {
              kind: 'definition',
              term: 'Air Quality Index (AQI)',
              text: 'A standardized numerical scale quantifying overall air cleanliness based on measured concentrations of major criteria pollutants: **$\\text{PM}_{2.5}$**, **$\\text{PM}_{10}$**, **tropospheric $\\text{O}_3$**, **$\\text{CO}$**, **$\\text{SO}_2$**, and **$\\text{NO}_2$**.',
            },
            {
              kind: 'definition',
              term: 'Temperature (Thermal) Inversion',
              text: 'A meteorological condition in which a layer of warmer air overlies cooler surface air, suppressing upward convection and trapping primary and secondary pollutants close to the ground.',
            },
            {
              kind: 'bullets',
              heading: 'Summary Checklist for Board Answers (SLO C-11-D-02)',
              points: [
                '**Fuel & Combustion Quality:** Uncontrolled coal/diesel burning, high-sulfur fuels, and incomplete combustion release primary $\\text{SO}_2$, $\\text{NO}_x$, $\\text{CO}$, VOCs, and soot.',
                '**Wind & Dispersion:** Calm winds keep pollutant plumes concentrated locally; fast winds & unstable vertical mixing dilute concentrations rapidly.',
                '**Humidity & Precipitation:** High humidity converts gases into hazy fine aerosols (smog), while rain removes particulates and soluble acidic gases.',
                '**Sunlight & Temperature:** Strong UV drives photochemical reactions converting primary $\\text{NO}_x + \\text{VOCs}$ into secondary $\\text{O}_3$ and PAN.',
                '**Terrain & Land Use:** Valley basins obstruct airflow; green belts/forests trap dust and absorb gaseous pollutants.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: '13.2',
      sectionCode: 'Section 13.2',
      title: 'Atmospheric Chemistry: Industrial vs. Photochemical Smog and Acid Rain Mechanisms',
      sloRefs: ['C-11-D-06'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why Clean Rain Is Already Slightly Acidic (pH 5.6)—and How $\\text{SO}_2$ & $\\text{NO}_x$ Turn Clouds Into Corrosive Acid',
          paragraphs: [
            'The atmosphere is a giant sunlit, water-droplet chemical reactor (`C-11-D-06`). Two flagship atmospheric reaction chains dominate HSSC-I examinations: **(1) Smog chemistry** (distinguishing classical **industrial smog** from **photochemical smog**) and **(2) Acid rain chemistry**.',
            '**1. Two Contrasting Smog Regimes (`C-11-D-06`):**\n• **Industrial (“Black” / Sulfurous) Smog:** Forms in **cool, humid, coal-burning winters** when high-sulfur coal releases heavy loads of **$\\text{SO}_2(g)$** and carbonaceous **soot/particulate matter** that seed fog droplets ($\\text{SO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{SO}_3$). Chemically it is a **reducing smog** dominated by $\\text{SO}_2$.\n• **Photochemical (“Brown”) Smog:** Forms in **warm, bright, sunny conditions** with high traffic exhaust. UV light splits brown $\\text{NO}_2$ ($\\text{NO}_2 + h\\nu \\rightarrow \\text{NO} + \\text{O}^{\\bullet}$); $\\text{O}^{\\bullet} + \\text{O}_2 + \\text{M} \\rightarrow \\text{O}_3 + \\text{M}$ builds toxic ozone, while oxidized unburned hydrocarbons form peroxy radicals ($\\text{RO}_2^{\\bullet}$ and $\\text{CH}_3\\text{C(=O)OO}^{\\bullet}$) that regenerate $\\text{NO}_2$ ($\\text{NO} + \\text{RO}_2^{\\bullet} \\rightarrow \\text{NO}_2 + \\text{RO}^{\\bullet}$) and combine reversibly with $\\text{NO}_2$ to form eye-irritating **PAN ($\\text{CH}_3\\text{C(=O)OONO}_2$)**. Chemically it is a **strongly oxidizing smog**.',
            '**2. Acid Rain Chemistry — First, Why Is Unpolluted Rain pH $\\approx 5.6$, NOT $7.0$?** Pure distilled water has $\\text{pH } 7.0$, yet completely clean natural rainwater is mildly acidic (**$\\text{pH } 5.6$**) because atmospheric $\\text{CO}_2$ dissolves in falling droplets to form weak **carbonic acid**: $$\\text{CO}_2(g) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_2\\text{CO}_3(aq) \\qquad \\text{H}_2\\text{CO}_3(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{HCO}_3^-(aq)$$ Therefore, **acid rain is defined strictly as precipitation with $\\text{pH} < 5.6$** (commonly $3.5\\text{–}4.8$ downwind of power stations)!',
            '**How Strong Acids ($\\text{H}_2\\text{SO}_4$ & $\\text{HNO}_3$) Form in the Atmosphere:** Fossil-fuel combustion releases acidic precursor gases **$\\text{SO}_2$** (~65–70% of acid rain acidity) and **$\\text{NO}_x$** (~25–30%). Inside sunlit humid air and cloud droplets, both oxidize to strong mineral acids:\n• **Sulfuric Acid Pathway:** Gas-phase $\\text{SO}_2$ reacts slowly with $\\text{O}_2$ (catalyzed by $\\text{NO}_2$, trace metal dust/soot, or $^{\\bullet}\\text{OH}$ radicals) to form sulfur trioxide: $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{SO}_3(g)$, which reacts vigorously with water droplets to yield strong **sulfuric acid**: $$\\text{SO}_3(g) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{H}_2\\text{SO}_4(aq) \\longrightarrow 2\\text{H}^+(aq) + \\text{SO}_4^{2-}(aq)$$ (Inside cloud water, dissolved $\\text{SO}_2$ is also rapidly oxidized by $\\text{H}_2\\text{O}_2$ and $\\text{O}_3$ directly into $\\text{H}_2\\text{SO}_4$.)\n• **Nitric Acid Pathway:** Atmospheric $\\text{NO}$ oxidizes to $\\text{NO}_2$ ($2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2$). When $\\text{NO}_2$ dissolves in rain droplets without extra oxygen it disproportionates: $2\\text{NO}_2(g) + \\text{H}_2\\text{O}(l) \\rightarrow \\text{HNO}_3(aq) + \\text{HNO}_2(aq)$, and in presence of atmospheric oxygen/oxidants converts cleanly to **nitric acid**: $$4\\text{NO}_2(g) + 2\\text{H}_2\\text{O}(l) + \\text{O}_2(g) \\longrightarrow 4\\text{HNO}_3(aq)$$',
            '**3. Chemical Attack on Marble Buildings, Soils & Aquatic Ecosystems:** Why does acid rain pit limestone facades and statues such as the Taj Mahal or Badshahi/marble monuments? Because calcium carbonate reacts directly with aqueous acid, dissolving insoluble stone into soluble salts and **liberating carbon dioxide bubbles**: $$\\text{CaCO}_3(s) + \\text{H}_2\\text{SO}_4(aq) \\longrightarrow \\text{CaSO}_4(s/aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow$$ In forests and lakes, acid rain leaches essential soil nutrients ($\\text{Ca}^{2+}, \\text{Mg}^{2+}$) and mobilizes toxic **$Al^{3+}$ ions** from aluminosilicate clays; in slightly higher-pH lake water, $\\text{Al}^{3+}$ precipitates as gelatinous **$\\text{Al(OH)}_3$** that clogs fish gills and causes asphyxiation.',
          ],
          keyTakeaways: [
            '**Normal Rain vs. Acid Rain:** Normal rain is $\\text{pH } 5.6$ (dissolved $\\text{CO}_2 \\rightarrow \\text{H}_2\\text{CO}_3$); **acid rain has $\\text{pH} < 5.6$** due to **$\\text{H}_2\\text{SO}_4$** and **$\\text{HNO}_3$**.',
            '**Balanced Acid Rain Equations:** $2\\text{SO}_2 + \\text{O}_2 \\rightarrow 2\\text{SO}_3$; $\\text{SO}_3 + \\text{H}_2\\text{O} \\rightarrow \\text{H}_2\\text{SO}_4$; and $4\\text{NO}_2 + 2\\text{H}_2\\text{O} + \\text{O}_2 \\rightarrow 4\\text{HNO}_3$.',
            '**Marble Corrosion:** $\\text{CaCO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{CaSO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2(g)\\uparrow$ (never omit $\\text{CO}_2$!).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 13.2',
          diagramId: 'u13-smog-acid-rain',
          title: 'Industrial vs. Photochemical Smog and Balanced Acid Rain Formation & Corrosion Pathways',
          caption: 'Atmospheric reactions partition into reducing coal-fog smog vs. sunlit oxidizing photochemical smog, alongside multi-step H₂SO₄ and HNO₃ acid-rain pathways below pH 5.6.',
        },
        {
          type: 'notebook',
          title: 'Atmospheric Smog & Acid Rain Reactions — Exam Notebook',
          items: [
            {
              kind: 'definition',
              term: 'Acid Rain',
              text: 'Rain, snow, or fog with **$\\text{pH} < 5.6$**, caused when atmospheric sulfur dioxide ($\\text{SO}_2$) and nitrogen oxides ($\\text{NO}_x$) oxidize into aqueous **sulfuric acid ($\\text{H}_2\\text{SO}_4$)** and **nitric acid ($\\text{HNO}_3$)**.',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CO}_2(g) + \\text{H}_2\\text{O}(l)',
              right: '\\text{H}_2\\text{CO}_3(aq) \\rightleftharpoons \\text{H}^+(aq) + \\text{HCO}_3^-(aq)',
              highlight: 'Explains why unpolluted natural rain has pH ≈ 5.6 (NOT acid rain)',
            },
            {
              kind: 'chem-eq',
              left: '2\\text{SO}_2(g) + \\text{O}_2(g)',
              condition: '\\text{NO}_2\\text{ / soot cat.}',
              right: '2\\text{SO}_3(g) \\xrightarrow{+2\\text{H}_2\\text{O}} 2\\text{H}_2\\text{SO}_4(aq)',
              highlight: 'Catalyzed two-step formation of atmospheric sulfuric acid',
            },
            {
              kind: 'chem-eq',
              left: '4\\text{NO}_2(g) + 2\\text{H}_2\\text{O}(l) + \\text{O}_2(g)',
              right: '4\\text{HNO}_3(aq)',
              highlight: 'Balanced atmospheric oxidation/hydration of NO₂ to nitric acid',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CaCO}_3(s) + \\text{H}_2\\text{SO}_4(aq)',
              right: '\\text{CaSO}_4(s/aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow',
              highlight: 'Corrosion of marble/limestone monuments (“stone cancer”)',
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata & Board Exam Traps — Section 13.2',
          alerts: [
            {
              label: 'Textbook Page 9 Incomplete Marble Equation: "CaCO₃ + H₂SO₄ → CaSO₄(aq) + H₂O"',
              issue: 'Page 9 completely omits **carbon dioxide ($+ \\text{CO}_2$)** on the product side, leaving a missing carbon atom and two missing oxygens!',
              correction: 'Every carbonate + acid reaction MUST evolve $\\text{CO}_2$: **$\\text{CaCO}_3(s) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{CaSO}_4(s/aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow$**.',
            },
            {
              label: 'Textbook Page 8 Unbalanced Nitric Acid Equation: "NO₂ + H₂O → HNO₃"',
              issue: 'Page 8 writes `NO2 + H2O -> HNO3`, violating hydrogen and nitrogen mass balance ($2\\text{ H}, 1\\text{ N}, 3\\text{ O} \\neq 1\\text{ H}, 1\\text{ N}, 3\\text{ O}$).',
              correction: 'Write either aqueous disproportionation **$2\\text{NO}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{HNO}_3 + \\text{HNO}_2$** or balanced aerial oxidation **$4\\text{NO}_2 + 2\\text{H}_2\\text{O} + \\text{O}_2 \\rightarrow 4\\text{HNO}_3$**.',
            },
            {
              label: 'Normal Rain pH Trap (7.0 vs. 5.6)',
              issue: 'Students frequently write that acid rain is any rain with $\\text{pH} < 7.0$.',
              correction: 'Incorrect! Natural atmospheric $\\text{CO}_2$ lowers unpolluted rain to **$\\text{pH} \\approx 5.6$**. Acid rain begins strictly at **$\\text{pH} < 5.6$**.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 13.1 · Diagnosing Air-Quality Crises & Acid Rain Stoichiometry',
          problem:
            'In December, a valley city burns high-sulfur furnace oil and coal under calm wind and a strong thermal inversion; rainfall collected afterward shows **$\\text{pH } 4.1$** and damages limestone statues.\n(a) Explain why the December inversion makes air quality far worse than in windy July.\n(b) Classify the precipitation as normal rain or acid rain, identify the major acids, and write balanced equations for both nitric acid formation and limestone corrosion.',
          steps: [
            '**Part (a) Air-Quality Factors (`C-11-D-02`):** High-sulfur fuel raises primary $\\text{SO}_2$ and $\\text{PM}_{2.5}$ emissions; the **mountain valley topography** blocks horizontal advection; calm winds halt dilution; and the **winter temperature inversion** places a warm air lid over dense cold surface air, preventing vertical mixing and trapping pollutants at street level.',
            '**Part (b) Classification & Equations (`C-11-D-06`):** Because $\\text{pH } 4.1 < 5.6$, the rain is **acid rain** (normal rain is $\\text{pH } 5.6$ from $\\text{CO}_2/\\text{H}_2\\text{CO}_3$). The primary acids are **$\\text{H}_2\\text{SO}_4$** ($2\\text{SO}_2 + \\text{O}_2 \\rightarrow 2\\text{SO}_3$; $\\text{SO}_3 + \\text{H}_2\\text{O} \\rightarrow \\text{H}_2\\text{SO}_4$) and **$\\text{HNO}_3$** ($4\\text{NO}_2 + 2\\text{H}_2\\text{O} + \\text{O}_2 \\rightarrow 4\\text{HNO}_3$). Limestone corrosion produces soluble calcium sulfate and $\\text{CO}_2$ gas: $\\text{CaCO}_3(s) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{CaSO}_4(s/aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow$.',
          ],
          answer: 'Valley terrain + winter thermal inversion + high-S combustion trap $\\text{PM}_{2.5}/\\text{SO}_2$; $\\text{pH } 4.1 < 5.6$ confirms acid rain ($\\text{H}_2\\text{SO}_4$ & $\\text{HNO}_3$) eroding $\\text{CaCO}_3$ with $\\text{CO}_2$ evolution.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 13 Master Summary — Summative Air Chemistry (SLOs C-11-D-02 & C-11-D-06)',
    headers: ['SLO Code', 'Atmospheric Concept', 'Controlling Factors / Balanced Equations', 'Key Exam Checkpoint'],
    rows: [
      [
        'C-11-D-02',
        'Factors Affecting Air Quality',
        'Emissions (fuel S, engines, industry, dust) + Meteorology (wind, RH, rain, thermal inversion) + UV + Terrain/Vegetation',
        'Thermal inversions trap cold ground air beneath warm air aloft, spiking AQI ($\\text{PM}_{2.5}, \\text{O}_3, \\text{SO}_2, \\text{NO}_2, \\text{CO}$).',
      ],
      [
        'C-11-D-06',
        'Industrial vs. Photochemical Smog',
        'Industrial: coal $\\text{SO}_2$ + soot + damp fog; Photochemical: $\\text{NO}_2+h\\nu\\rightarrow\\text{NO}+\\text{O}^{\\bullet} \\rightarrow \\text{O}_3$ & $\\text{PAN}$',
        'Industrial smog is **reducing** (winter coal); photochemical smog is **oxidizing** (sunny traffic).',
      ],
      [
        'C-11-D-06',
        'Normal Rain vs. Acid Rain',
        'Normal ($\\text{pH } 5.6$): $\\text{CO}_2+\\text{H}_2\\text{O}\\rightleftharpoons\\text{H}_2\\text{CO}_3$; Acid ($\\text{pH}<5.6$): $2\\text{SO}_2+\\text{O}_2\\rightarrow 2\\text{SO}_3\\xrightarrow{\\text{H}_2\\text{O}}\\text{H}_2\\text{SO}_4$ & $4\\text{NO}_2+2\\text{H}_2\\text{O}+\\text{O}_2\\rightarrow 4\\text{HNO}_3$',
        'Fix textbook $\\text{HNO}_3$ imbalance ($4\\text{NO}_2+2\\text{H}_2\\text{O}+\\text{O}_2\\rightarrow 4\\text{HNO}_3$).',
      ],
      [
        'C-11-D-06',
        'Marble Corrosion & Aquatic Harm',
        '$\\text{CaCO}_3(s) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{CaSO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2(g)\\uparrow$',
        'Never forget $+\\text{CO}_2(g)$! Acidified soils also leach toxic $\\text{Al}^{3+}$ into lakes.',
      ],
    ],
  },
  quiz: [
    {
      id: 'u13-q1',
      question: 'Which meteorological condition causes severe winter urban smog episodes to accumulate rapidly near street level even without a sudden increase in traffic?',
      options: [
        'Strong vertical convection combined with heavy rainfall',
        'A temperature inversion where a warm air layer traps cooler, polluted air underneath',
        'High-speed coastal winds blowing across flat open plains',
        'Total absence of particulate matter in cold air',
      ],
      correctIndex: 1,
      explanation: 'During a thermal inversion, warm air aloft blocks colder surface air from rising and dispersing, trapping vehicle exhaust, kiln smoke, $\\text{SO}_2$, and $\\text{PM}_{2.5}$ at breathing height.',
    },
    {
      id: 'u13-q2',
      question: 'Why is natural, unpolluted rainwater assigned a baseline **$\\text{pH} \\approx 5.6$** rather than $7.0$?',
      options: [
        'Dissolved nitrogen gas reacts vigorously with water to form nitric acid.',
        'Atmospheric $\\text{CO}_2$ dissolves in rainwater to form weak carbonic acid ($\\text{H}_2\\text{CO}_3$).',
        'Stratospheric ozone falls directly into tropospheric clouds.',
        'Rainwater always contains dissolved sulfuric acid from oceans.',
      ],
      correctIndex: 1,
      explanation: 'Atmospheric $\\text{CO}_2$ equilibrates with water droplets ($\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}^+ + \\text{HCO}_3^-$), yielding a natural baseline pH of $\\sim 5.6$. Precipitation is classified as **acid rain** only when $\\text{pH} < 5.6$.',
    },
    {
      id: 'u13-q3',
      question: 'What is the balanced chemical equation representing the net atmospheric conversion of nitrogen dioxide ($\\text{NO}_2$) into nitric acid ($\\text{HNO}_3$) during acid rain formation?',
      options: [
        '$\\text{NO}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{HNO}_3$',
        '$4\\text{NO}_2(g) + 2\\text{H}_2\\text{O}(l) + \\text{O}_2(g) \\rightarrow 4\\text{HNO}_3(aq)$',
        '$2\\text{NO}_2 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HNO}_3 + \\text{H}_2$',
        '$\\text{N}_2 + 3\\text{H}_2\\text{O} \\rightarrow 2\\text{HNO}_3$',
      ],
      correctIndex: 1,
      explanation: 'Unlike the unbalanced textbook print `NO2 + H2O -> HNO3`, aerial oxidation with moisture balances strictly as $4\\text{NO}_2(g) + 2\\text{H}_2\\text{O}(l) + \\text{O}_2(g) \\rightarrow 4\\text{HNO}_3(aq)$ (or via disproportionation $2\\text{NO}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{HNO}_3 + \\text{HNO}_2$).',
    },
    {
      id: 'u13-q4',
      question: 'When sulfuric acid in acid rain corrodes marble or limestone ($\\text{CaCO}_3$) monuments, what are ALL the products of the balanced equation?',
      options: [
        '$\\text{CaSO}_4(aq) + \\text{H}_2\\text{O}(l)$ only',
        '$\\text{CaSO}_4(s/aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)$',
        '$\\text{CaO}(s) + \\text{H}_2\\text{SO}_3(aq)$',
        '$\\text{Ca(OH)}_2(s) + \\text{SO}_2(g)$',
      ],
      correctIndex: 1,
      explanation: 'Acid attack on carbonate rock liberates carbon dioxide gas alongside calcium sulfate and water: $\\text{CaCO}_3(s) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{CaSO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2(g)\\uparrow$.',
    },
    {
      id: 'u13-q5',
      question: 'How does **classical industrial smog** differ chemically and environmentally from **photochemical smog**?',
      options: [
        'Industrial smog is reducing (high $\\text{SO}_2$ & coal soot in damp winter air), whereas photochemical smog is oxidizing (high $\\text{O}_3$ & PAN from $\\text{NO}_x$ + VOCs + UV).',
        'Industrial smog forms only in bright summer sunshine from methane alone.',
        'Photochemical smog contains zero nitrogen oxides or ozone.',
        'Both smogs have identical chemical compositions and require UV sunlight.',
      ],
      correctIndex: 0,
      explanation: 'Classical industrial ("London/black") smog is chemically reducing because of $\\text{SO}_2$ and coal soot in damp winter fog, whereas photochemical ("brown") smog is strongly oxidizing due to sunlight-generated $\\text{O}_3$ and PAN.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 3,
      question: '(SLO C-11-D-02) State and briefly explain three distinct categories of factors (source, meteorological, and geographic/biological) that control the Air Quality Index (AQI) of a city.',
      modelAnswer: [
        '**1. Emission Sources & Fuel Quality (1 mark):** High-sulfur coal/oil burning, poorly tuned vehicles, and industrial smelting raise primary pollutants ($\\text{SO}_2, \\text{NO}_x, \\text{CO}, \\text{VOCs}, \\text{PM}_{2.5}$), directly worsening AQI.',
        '**2. Meteorological Conditions (1 mark):** Brisk winds and rainfall disperse and wash out pollutants (improving AQI), whereas stagnant high-pressure air, **thermal temperature inversions** (warm air lid over cold surface air), and intense UV sunlight trap emissions and generate secondary $\\text{O}_3$/PAN.',
        '**3. Topography & Vegetation (1 mark):** Valley basins surrounded by hills restrict horizontal ventilation, while green belts and forests improve air quality by trapping airborne dust on leaves and absorbing gaseous pollutants.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question: '(SLO C-11-D-06) Define acid rain (specifying its threshold pH relative to natural rainwater), write the complete balanced atmospheric equations for both $\\text{H}_2\\text{SO}_4$ and $\\text{HNO}_3$ formation, and explain two major chemical impacts on stone monuments and aquatic ecosystems.',
      modelAnswer: [
        '**1. Threshold pH & Natural Rainwater Baseline (1.5 marks):** Unpolluted rainwater already has $\\text{pH } \\approx 5.6$ because atmospheric $\\text{CO}_2$ dissolves to form weak carbonic acid ($\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}^+ + \\text{HCO}_3^-$). **Acid rain** is any precipitation with **$\\text{pH} < 5.6$**.',
        '**2. Balanced $\\text{H}_2\\text{SO}_4$ & $\\text{HNO}_3$ Formation Equations (2.5 marks):**\n• **Sulfuric acid pathway:** $2\\text{SO}_2(g) + \\text{O}_2(g) \\xrightarrow{\\text{NO}_2/\\text{PM}} 2\\text{SO}_3(g)$, followed by $\\text{SO}_3(g) + \\text{H}_2\\text{O}(l) \\rightarrow \\text{H}_2\\text{SO}_4(aq)$.\n• **Nitric acid pathway:** $2\\text{NO}(g) + \\text{O}_2(g) \\rightarrow 2\\text{NO}_2(g)$, followed by $4\\text{NO}_2(g) + 2\\text{H}_2\\text{O}(l) + \\text{O}_2(g) \\rightarrow 4\\text{HNO}_3(aq)$.',
        '**3. Impacts on Monuments & Aquatic Life (2 marks):**\n• **Monument Corrosion:** Sulfuric and nitric acids dissolve marble/limestone ($\\text{CaCO}_3$): $\\text{CaCO}_3(s) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{CaSO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2(g)\\uparrow$.\n• **Aquatic & Soil Damage:** Acid runoff lowers lake pH below fish tolerance, leaches soil $\\text{Ca}^{2+}/\\text{Mg}^{2+}$, and dissolves toxic $\\text{Al}^{3+}$ ions that precipitate as gelatinous $\\text{Al(OH)}_3$ clogging fish gills.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Air Quality Index (AQI)', subterm: 'emissions, meteorology and inversion factors', sectionId: '13.1' },
    { term: 'Temperature Inversion', subterm: 'trapping urban PM2.5 and smog', sectionId: '13.1' },
    { term: 'Acid Rain', subterm: 'pH below 5.6; H2SO4 and HNO3 pathways', sectionId: '13.2' },
    { term: 'Carbonic Acid in Rainwater', subterm: 'natural baseline pH 5.6', sectionId: '13.2' },
    { term: 'Industrial vs Photochemical Smog', subterm: 'reducing SO2 vs oxidizing O3/PAN', sectionId: '13.2' },
    { term: 'Marble Corrosion', subterm: 'CaCO3 + H2SO4 reaction releasing CO2', sectionId: '13.2' },
  ],
};
