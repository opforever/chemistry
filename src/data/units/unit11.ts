import { BookUnit } from '../../types/book';

export const unit11: BookUnit = {
  unitNumber: 11,
  domain: 'Domain C · Environmental & Applied Inorganic Chemistry',
  title: 'Nitrogen and Sulphur',
  subtitle: 'Role of NO and NO₂ in Photochemical Smog (Peroxyacetyl Nitrate, PAN) and Industrial, Agricultural, Food & Synthetic Organic Applications of Sulphur Compounds',
  overview:
    'While Chapter 11 in the printed textbook surveys general nitrogen and sulfur chemistry, the **official FBISE Assessment Framework** marks ten of its twelve SLOs as Formative and designates **strictly two high-yield Summative Theory SLOs (`C-11-C-35` and `C-11-C-41`)** for HSSC-I board testing. Accordingly, this chapter delivers a deep, mechanism-first mastery of: **(1) how nitric oxide ($\\text{NO}$) and nitrogen dioxide ($\\text{NO}_2$) react with sunlight and unburned volatile organic compounds (VOCs) to generate tropospheric ozone and Peroxyacetyl Nitrate (PAN)**, including the crucial correction of the textbook’s radical equation; and **(2) the strategic applications of sulfur compounds across fertilizers, black gunpowder, rubber vulcanization, antioxidant food preservation, and synthetic organic chemistry (thiols, sulfonyl chlorides, sulfa drugs, dyes, and fragrances)**.',
  slos: [
    {
      code: 'C-11-C-35',
      statement:
        'Explain the role of $\\text{NO}$ and $\\text{NO}_2$ in the formation of photochemical smog, specifically in the reaction with unburned hydrocarbons to form peroxyacetyl nitrate (PAN).',
      cognitive: 'U',
    },
    {
      code: 'C-11-C-41',
      statement:
        'Explain the uses of sulfur compounds in industry and everyday life, such as in fertilizers, gunpowder, and rubber, and in synthetic organic chemistry, including the synthesis of dyes, drugs, and fragrances.',
      cognitive: 'U',
    },
  ],
  excludedFormativeOrPba: [
    'C-11-C-30 (Formative): Lack of reactivity of N₂ due to N≡N triple bond energy and non-polarity.',
    'C-11-C-31 (Formative): Basicity of ammonia using Brønsted–Lowry theory.',
    'C-11-C-32 (Formative): Structure and formation of ammonium ion NH₄⁺.',
    'C-11-C-33 (Formative): Displacement of ammonia from ammonium salts by acid–base reaction.',
    'C-11-C-34 (Formative): Natural and man-made occurrence of nitrogen oxides & catalytic converter removal.',
    'C-11-C-36 (Formative): Nitrification and denitrification processes in the nitrogen cycle.',
    'C-11-C-37 (Formative): Lack of reactivity of S₈ sulfur and stability of sulfur compounds.',
    'C-11-C-38 (Formative): Different oxidation states of sulfur (-2, +2, +4, +6) and relative stability.',
    'C-11-C-39 (Formative): Properties, Contact process manufacture, and industrial uses of sulfuric acid (H₂SO₄).',
    'C-11-C-40 (Formative): Chemical reactions and redox behavior of elemental sulfur (combustion, oxidation/reduction).',
  ],
  sections: [
    {
      id: '11.1',
      sectionCode: 'Section 11.1',
      title: 'Role of $\\text{NO}$ and $\\text{NO}_2$ in Photochemical Smog & Peroxyacetyl Nitrate (PAN) Formation',
      sloRefs: ['C-11-C-35'],
      blocks: [
        {
          type: 'lecture',
          title: 'From Tailpipe $\\text{NO}_x$ and Unburned Hydrocarbons to Sunny-Afternoon Brown Haze and PAN',
          paragraphs: [
            'Most students hear the word *smog* and picture London coal smoke mixed with winter fog. That is classical **industrial (reducing) smog** driven by sulfur dioxide and soot. **Photochemical smog** (`C-11-C-35`) is a completely different chemical beast: it is an **oxidizing brown haze** formed in **warm, bright, stagnant summer afternoons** when sunlight (**photo** = UV light) drives radical chain reactions among three essential ingredients: **(1) nitrogen oxides ($\\text{NO}_x = \\text{NO} + \\text{NO}_2$)**, **(2) unburned hydrocarbons / volatile organic compounds (VOCs)** from fuel evaporation and incomplete combustion, and **(3) intense ultraviolet (UV) radiation**.',
            'How does the chemical clockwork run across a sunny city day? During the early **morning rush hour**, high combustion temperatures inside vehicle cylinders force atmospheric $\\text{N}_2$ and $\\text{O}_2$ to combine endothermically into **nitric oxide ($\\text{NO}$, colorless)**. Alongside $\\text{NO}$, tailpipes and fuel pumps release **unburned hydrocarbons (RH)**. Once in open air, $\\text{NO}$ reacts with atmospheric oxygen (and even faster with peroxy radicals!) to build up **nitrogen dioxide ($\\text{NO}_2$)**, the reddish-brown gas responsible for the brownish tint of urban smog.',
            'By late morning, UV sunlight strikes $\\text{NO}_2$ and triggers **photodissociation**—the spark plug of all photochemical smog: $$\\text{NO}_2(g) + h\\nu\\,(\\text{UV}) \\longrightarrow \\text{NO}(g) + \\text{O}^{\\bullet}(g)$$ That single reactive oxygen atom $\\text{O}^{\\bullet}$ does two devastating things simultaneously: **(a)** it combines with $\\text{O}_2$ (assisted by a third body $\\text{M}$, usually $\\text{N}_2$) to manufacture **tropospheric (ground-level) ozone ($\\text{O}_3$)**, and **(b)** it oxidizes water vapor or hydrocarbons to launch **hydroxyl ($^{\\bullet}\\text{OH}$)** and organic **peroxy radicals**. Under normal unpolluted air, fresh $\\text{NO}$ would immediately destroy ozone back into $\\text{NO}_2 + \\text{O}_2$ (a steady null cycle). **Why doesn’t ozone stay low in polluted cities?** Because **unburned hydrocarbons** convert into reactive **peroxy radicals** that oxidize $\\text{NO} \\rightarrow \\text{NO}_2$ *without consuming $\\text{O}_3$*, letting ozone climb to toxic afternoon peaks!',
            'Now zoom in on **Peroxyacetyl Nitrate (PAN)** (`C-11-C-35`), the signature secondary pollutant tested directly in FBISE MCQs and Section B answers. Unburned hydrocarbons (such as alkenes and aldehydes from VOC oxidation) get oxidized by $^{\\bullet}\\text{OH}$ / $\\text{O}^{\\bullet}$ and $\\text{O}_2$ into **acetyl radicals ($\\text{CH}_3\\text{C(=O)}^{\\bullet}$)**, which instantaneously add atmospheric $\\text{O}_2$ to form **peroxyacetyl radicals ($\\text{CH}_3\\text{C(=O)OO}^{\\bullet}$, generically $\\text{RCO}_3^{\\bullet}$)**. Next, the peroxyacetyl radical combines reversibly with **nitrogen dioxide ($\\text{NO}_2$)**—NOT $\\text{NO}$!—to lock in **Peroxyacetyl Nitrate (PAN)**: $$\\text{CH}_3\\text{C(=O)OO}^{\\bullet} + \\text{NO}_2(g) \\rightleftharpoons \\text{CH}_3\\text{C(=O)OONO}_2(g)\\quad(\\text{PAN})$$',
            'Notice three high-yield properties of **PAN** that make it environmentally treacherous: **(1) Secondary pollutant:** PAN is never emitted directly out of an exhaust pipe; it forms strictly inside sunlit atmospheric air. **(2) Acute physiological hazard:** Even at parts-per-billion concentrations, PAN is a potent **lachrymator (severe eye irritant)**, respiratory toxin, and phytotoxin that bleaches and kills leafy crops. **(3) Long-range $\\text{NO}_x$ reservoir:** Because PAN’s formation is reversible and its thermal decomposition slows dramatically in cold upper air, winds can transport PAN hundreds of kilometers away from cities; when that air sinks and warms over distant rural forests, PAN decomposes back into $\\text{NO}_2$ and radicals—exporting smog and ozone far downwind!',
          ],
          analogyTitle: 'The Rush-Hour Relay Race Analogy',
          analogyPoints: [
            '**6–8 AM (Runner 1 — Engine):** Tailpipes drop $\\text{NO}$ + unburned VOCs onto the city track.',
            '**9–11 AM (Runner 2 — Oxidation):** $\\text{NO}$ oxidizes to brown $\\text{NO}_2$; UV photons shatter $\\text{NO}_2$ into $\\text{NO} + \\text{O}^{\\bullet}$.',
            '**12–3 PM (Anchor Leg — Smog Peak):** VOCs turn into peroxyacetyl radicals $\\text{CH}_3\\text{C(=O)OO}^{\\bullet}$, which skip consuming ozone and pair with $\\text{NO}_2$ to synthesize eye-stinging **PAN** alongside peak $\\text{O}_3$.',
          ],
          keyTakeaways: [
            '**Three Prerequisites for Photochemical Smog:** $\\text{NO}_x$ ($\\text{NO} + \\text{NO}_2$) + unburned hydrocarbons (VOCs) + UV sunlight.',
            '**Key Initiation:** $\\text{NO}_2 + h\\nu \\rightarrow \\text{NO} + \\text{O}^{\\bullet}$; $\\text{O}^{\\bullet} + \\text{O}_2 \\rightarrow \\text{O}_3$.',
            '**PAN Synthesis:** Peroxyacetyl radical ($\\text{CH}_3\\text{C(=O)OO}^{\\bullet}$) reacts reversibly with **$\\text{NO}_2$** to yield **$\\text{CH}_3\\text{C(=O)OONO}_2$ (PAN)**.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 11.1',
          diagramId: 'u11-photochemical-smog-pan',
          title: 'Photochemical Smog Cascade, Diurnal Peak Timeline & Peroxyacetyl Nitrate (PAN) Mechanism',
          caption: 'Nitrogen oxides and unburned VOCs interact under UV light: NO₂ photodissociation initiates ozone buildup while oxidized VOC fragments (peroxyacetyl radicals) trap NO₂ as PAN, an eye irritant and long-range NOₓ carrier.',
        },
        {
          type: 'notebook',
          title: 'Photochemical Smog & PAN Synthesis — Exam Notebook',
          items: [
            {
              kind: 'definition',
              term: 'Photochemical Smog',
              text: 'A sunlit **oxidizing brown haze** of secondary pollutants (chiefly tropospheric ozone $\\text{O}_3$, aldehydes, and peroxyacetyl nitrate $\\text{PAN}$) produced when primary pollutants—**nitrogen oxides ($\\text{NO}_x$)** and **unburned hydrocarbons (VOCs)**—undergo UV-driven free-radical reactions.',
            },
            {
              kind: 'definition',
              term: 'Peroxyacetyl Nitrate (PAN)',
              text: 'A lachrymatory (eye-irritating), toxic **secondary pollutant** with formula **$\\text{CH}_3\\text{C(=O)OONO}_2$** (or $\\text{CH}_3\\text{COO}_2\\text{NO}_2$), formed reversibly when peroxyacetyl radicals combine with $\\text{NO}_2$ in photochemical smog.',
            },
            {
              kind: 'chem-eq',
              left: '\\text{NO}_2(g)',
              condition: 'h\\nu\\;(\\text{UV sunlight})',
              right: '\\text{NO}(g) + \\text{O}^{\\bullet}(g)',
              highlight: 'Photodissociation step triggering ozone & radical chain reactions',
            },
            {
              kind: 'chem-eq',
              left: '\\text{O}^{\\bullet}(g) + \\text{O}_2(g) + \\text{M}',
              right: '\\text{O}_3(g) + \\text{M}',
              highlight: 'Ground-level ozone formation (irritant; toxic oxidizer)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{C(=O)}^{\\bullet} + \\text{O}_2(g)',
              right: '\\text{CH}_3\\text{C(=O)OO}^{\\bullet}',
              highlight: 'Formation of peroxyacetyl radical from oxidized VOC (aldehyde/alkene)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{CH}_3\\text{C(=O)OO}^{\\bullet} + \\text{NO}_2(g)',
              right: '\\text{CH}_3\\text{C(=O)OONO}_2\\;(\\text{PAN})',
              highlight: 'Reversible formation of Peroxyacetyl Nitrate (PAN)',
            },
            {
              kind: 'bullets',
              heading: 'Distinct Roles of NO vs. NO₂ in Smog & PAN Chemistry',
              points: [
                '**Nitric oxide ($\\text{NO}$):** Primary combustion emission; oxidizes to $\\text{NO}_2$ ($2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2$) and reacts with peroxy radicals ($\\text{RO}_2^{\\bullet} + \\text{NO} \\rightarrow \\text{RO}^{\\bullet} + \\text{NO}_2$) to regenerate $\\text{NO}_2$ rapidly during daylight.',
                '**Nitrogen dioxide ($\\text{NO}_2$):** Absorbs UV light ($\\lambda < 420\\text{ nm}$) to initiate smog photochemistry AND directly bonds with $\\text{CH}_3\\text{C(=O)OO}^{\\bullet}$ to produce PAN.',
                '**Environmental Harm:** Causes eye watering/burning, asthma & lung damage, plant leaf necrosis, visibility loss, and long-range downwind $\\text{NO}_x$ transport via cold-air stability of PAN.',
              ],
            },
          ],
        },
        {
          type: 'trap',
          title: 'Textbook Errata & Board Exam Traps — Section 11.1',
          alerts: [
            {
              label: 'Textbook Page 6 Equation Error: "(RCO₃·) + NO → R–CO₂ONO₂ (PAN)"',
              issue: 'The textbook states that peroxyacyl radical ($\\text{RCO}_3^{\\bullet}$) combines directly with $\\text{NO}$ to yield `R–CO2ONO2` as PAN.',
              correction: 'Chemically, $\\text{RCO}_3^{\\bullet} + \\text{NO} \\rightarrow \\text{RCO}_2^{\\bullet} + \\text{NO}_2$ (oxidizing $\\text{NO}$ to $\\text{NO}_2$). PAN is actually formed by reversible combination with **$\\text{NO}_2$**: $\\text{CH}_3\\text{C(=O)OO}^{\\bullet} + \\text{NO}_2 \\rightleftharpoons \\text{CH}_3\\text{C(=O)OONO}_2$ (note the peroxide $-\\text{O}-\\text{O}-$ bridge before $-\\text{NO}_2$, giving 5 oxygen atoms in acetyl + peroxy + nitrate, i.e., $\\text{C}_2\\text{H}_3\\text{NO}_5$!).',
            },
            {
              label: 'Primary vs. Secondary Pollutant Trap',
              issue: 'Students mistakenly label PAN or ground-level ozone ($\\text{O}_3$) as primary vehicle emissions.',
              correction: '$\\text{NO}$ and unburned hydrocarbons are **primary** pollutants emitted directly; **$\\text{O}_3$ and PAN** are **secondary pollutants** synthesized chemically inside the atmosphere under sunlight.',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 11.1 · Tracing NOₓ and Hydrocarbon Roles in PAN Smog Synthesis',
          problem:
            'Explain in ordered chemical stages why intense midday sunlight over traffic-heavy cities causes both **ozone ($\\text{O}_3$)** and **Peroxyacetyl Nitrate (PAN)** concentrations to peak several hours after morning rush hour.',
          steps: [
            '**Stage 1 (Morning Primary Pulse):** High-temperature vehicle combustion produces $\\text{NO}$ ($\\text{N}_2 + \\text{O}_2 \\rightarrow 2\\text{NO}$) alongside unburned hydrocarbons (VOCs).',
            '**Stage 2 ($\\text{NO} \\rightarrow \\text{NO}_2$ Conversion):** $\\text{NO}$ oxidizes via $2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2$ (and via peroxy radicals $\\text{RO}_2^{\\bullet} + \\text{NO} \\rightarrow \\text{RO}^{\\bullet} + \\text{NO}_2$), accumulating brown $\\text{NO}_2$ gas.',
            '**Stage 3 (UV Initiation):** Midday UV light cleaves $\\text{NO}_2 + h\\nu \\rightarrow \\text{NO} + \\text{O}^{\\bullet}$; $\\text{O}^{\\bullet}$ reacts with $\\text{O}_2$ to form $\\text{O}_3$ and attacks VOCs to produce reactive radicals.',
            '**Stage 4 (VOC $\\rightarrow$ Peroxyacetyl $\\rightarrow$ PAN):** Oxidized VOC fragments form acetyl radicals $\\text{CH}_3\\text{C(=O)}^{\\bullet}$, add $\\text{O}_2$ to form $\\text{CH}_3\\text{C(=O)OO}^{\\bullet}$, and reversibly trap $\\text{NO}_2$ as **$\\text{CH}_3\\text{C(=O)OONO}_2$ (PAN)**.',
          ],
          answer: 'Rush-hour $\\text{NO}$ + VOCs require time to oxidize into $\\text{NO}_2$ and peroxyacetyl radicals before peak midday UV drives $\\text{O}_3$ and $\\text{PAN}$ maxima.',
        },
      ],
    },
    {
      id: '11.2',
      sectionCode: 'Section 11.2',
      title: 'Uses of Sulfur Compounds in Industry, Everyday Life & Synthetic Organic Chemistry',
      sloRefs: ['C-11-C-41'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why Sulfur Atoms Power Everything from Tires and Crops to Sulfa Antibiotics and Fragrances',
          paragraphs: [
            'Look around a single modern city block and sulfur chemistry is holding it together (`C-11-C-41`). Unlike nitrogen, whose $N\\equiv N$ triple bond resists easy incorporation, sulfur effortlessly adopts covalent chains, disulfide bridges ($-\\text{S}-\\text{S}-$), nucleophilic thiol groups ($-\\text{SH}$), and high-oxidation-state sulfates ($+6$) and sulfonates. FBISE’s Summative SLO `C-11-C-41` tests five major application arenas spanning both heavy industry and fine synthetic organic chemistry.',
            '**1. Agricultural Fertilizers:** Plants cannot synthesize the sulfur-containing essential amino acids **cysteine** and **methionine**—or cofactors/vitamins like **biotin** and **thiamine (B₁)**—without bioavailable sulfate ($\\text{SO}_4^{2-}$) in soil. Industry converts sulfuric acid with ammonia into **ammonium sulfate, $(\\text{NH}_4)_2\\text{SO}_4$** (a dual N + S fertilizer) and uses it to acidulate phosphate rock into **superphosphate** fertilizers, boosting crop protein yield and oilseed quality.',
            '**2. Rubber Vulcanization (Charles Goodyear, 1839):** Natural raw rubber (cis-polyisoprene) is soft, sticky in summer heat, brittle in cold winter, and snaps under load because long polymer chains slide freely past one another. Heating raw rubber with **$1\\text{–}5\\%$ elemental sulfur** (plus zinc oxide/accelerators) creates strong covalent **sulfur–sulfur ($-\\text{S}_n-$) cross-links** bridging neighboring hydrocarbon chains (`vulcanization`). Those molecular cross-bridges force stretched chains to snap back elastically, delivering tough, heat-resistant automobile tires, conveyor belts, seals, and shoe soles!',
            '**3. Black Gunpowder (Deflagration Propellant):** Traditional black powder blends three finely milled solids: **potassium nitrate ($\\text{KNO}_3$, $\\approx 75\\%$)** as the solid oxidizer, **charcoal ($\\text{C}$, $\\approx 15\\%$)** as primary fuel, and **elemental sulfur ($\\text{S}_8$, $\\approx 10\\%$)**. Why add sulfur if charcoal already burns? **Sulfur drastically lowers the ignition temperature** (from $\\sim 340\\,^{\\circ}\\text{C}$ down to $\\sim 250\\,^{\\circ}\\text{C}$) and reacts exothermically with $\\text{KNO}_3$ and $\\text{C}$ to accelerate flame propagation and maximize hot gas expansion ($\\text{N}_2, \\text{CO}_2$) alongside solid potassium sulfide/sulfate residues.',
            '**4. Food Preservation & Wood-Pulp Bleaching:** **Sulfur dioxide ($\\text{SO}_2$)** and aqueous/solid **sulfites ($\\text{Na}_2\\text{SO}_3$, $\\text{NaHSO}_3$, $\\text{K}_2\\text{S}_2\\text{O}_5$)** serve globally as food preservatives for dried apricots, raisins, fruit juices, and wines. **Crucial FBISE Exam Question (Chapter Exercise 1(iv) & 5(d)):** *Which chemical property makes $\\text{SO}_2$ / $\\text{Na}_2\\text{SO}_3$ effective as a food preservative?* **Because it is a REDUCING AGENT (antioxidant)!** Sulfur is in its $+4$ state and readily oxidizes to $+6$ ($\\text{SO}_4^{2-}$), scavenging atmospheric oxygen so food lipids/enzymes cannot oxidize, spoil, or brown—while also gently bleaching wood pulp in papermaking (Chapter Exercise 1(x)).',
            '**5. Synthetic Organic Chemistry — Dyes, Drugs & Fragrances:** Sulfur-bearing functional groups unlock reactions impossible with pure C/H/O chemistry: **(a) Thiols ($\\text{R–SH}$)** act as soft, super-nucleophiles to build thioethers, metal-binding pharmaceuticals (e.g., captopril, penicillamine), agrochemicals, and high-impact trace **aroma/fragrance molecules** (roasted coffee furfuryl mercaptan, grapefruit terpene thiols, garlic diallyl disulfide); **(b) Sulfonyl chlorides ($\\text{R–SO}_2\\text{Cl}$)** react cleanly with primary/secondary amines to forge **sulfonamides ($\\text{R–SO}_2\\text{NHR}^{\\prime}$)**—the pioneering **sulfa antibiotic drugs** that block bacterial folic acid synthesis; **(c) Sulfonic acid groups ($-\\text{SO}_3^-\\text{Na}^+$)** and **sulfur-vat chromophores** attach water-solubility and lightfast color to **azo textile dyes, food colorants, and pigments** (Model Paper MCQ 34 specifically tests sulfur dyes/drugs/fragrances!).',
          ],
          keyTakeaways: [
            '**Fertilizers:** $(\\text{NH}_4)_2\\text{SO}_4$ & superphosphates supply $\\text{SO}_4^{2-}$ for plant cysteine/methionine amino acids & vitamins.',
            '**Vulcanization:** Sulfur creates covalent $-\\text{S}-\\text{S}-$ cross-links between rubber polymer chains for elasticity & strength.',
            '**Gunpowder ($75:15:10$):** $\\text{KNO}_3 + \\text{C} + \\text{S}$; sulfur lowers ignition temperature and speeds combustion.',
            '**Food Preservatives:** $\\text{SO}_2$ and $\\text{Na}_2\\text{SO}_3$ act as **reducing agents (antioxidants)** inhibiting oxidation & microbial spoilage.',
            '**Synthetic Organic Chemistry:** Thiols ($-\\text{SH}$), sulfonyl chlorides $\\rightarrow$ **sulfonamide antibiotics**, **sulfonated dyes/pigments**, and **thiols/thioesters in fragrances**.',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 11.2',
          diagramId: 'u11-sulfur-uses',
          title: 'Five Pillars of Sulfur Chemistry: Fertilizers, Vulcanization, Gunpowder, Food Preservation & Organic Synthesis',
          caption: 'Sulfur spans bulk inorganic commodities (sulfate fertilizers, black powder, disulfide rubber cross-linking, antioxidant food sulfites) and precision organic synthesis (thiols, sulfonamide drugs, water-soluble dyes, and aroma compounds).',
        },
        {
          type: 'table',
          tableNo: 'Table 11.1',
          title: 'Key Sulfur Compounds, Functional Groups & Board-Exam Applications (SLO C-11-C-41)',
          headers: ['Domain / Application', 'Key Sulfur Species / Formula', 'Chemical Role / Mechanism', 'Everyday / Industrial Product'],
          rows: [
            ['Fertilizers', '$(\\text{NH}_4)_2\\text{SO}_4$, $\\text{CaSO}_4$ / superphosphates', 'Supplies bioavailable $\\text{SO}_4^{2-}$ for amino acids (cysteine, methionine) & vitamins', 'Nitrogen–sulfur crop fertilizers boosting protein & oilseed yield'],
            ['Rubber Industry', 'Elemental sulfur ($\\text{S}_8$) + heat', 'Builds covalent $-\\text{S}_n-$ disulfide cross-links between polyisoprene chains (vulcanization)', 'Vehicle tires, elastic hoses, shock seals, shoe soles'],
            ['Gunpowder', '$\\text{KNO}_3$ (~75%), $\\text{C}$ (~15%), $\\text{S}$ (~10%)', 'Lowers ignition threshold & reacts exothermically to generate expanding $\\text{N}_2/\\text{CO}_2$', 'Black-powder propellants, mining fuses, pyrotechnics'],
            ['Food Preservative & Pulp Bleaching', '$\\text{SO}_2(g)$, $\\text{Na}_2\\text{SO}_3(aq)$', 'Strong **reducing agent** ($\\text{S}^{+4} \\rightarrow \\text{S}^{+6}$); inhibits $\\text{O}_2$ browning & microbes', 'Dried fruits, fruit concentrates, bleached wood pulp/paper'],
            ['Pharmaceuticals (Drugs)', 'Sulfonyl chlorides ($\\text{R–SO}_2\\text{Cl}$) $\\rightarrow$ **Sulfonamides** ($\\text{R–SO}_2\\text{NHR}^{\\prime}$); Thiols ($\\text{R–SH}$)', 'Sulfonamides mimic PABA to halt bacterial folate synthesis; thiols act as chelators/nucleophiles', 'Sulfa antibiotics (sulfamethoxazole), diuretics, ACE inhibitors'],
            ['Dyes & Pigments', 'Aromatic sulfonic acids ($\\text{Ar–SO}_3\\text{Na}$), Sulfur dyes', '$-\\text{SO}_3^-$ makes large organic azo chromophores water-soluble; sulfide linkages resist washing', 'Denim sulfur-black dyes, textile & food colorants'],
            ['Fragrances & Flavors', 'Organosulfur **thiols ($-\\text{SH}$)** & thioesters', 'Ultra-low human odor threshold; mimics natural roasted/citrus sulfur volatiles', 'Synthetic coffee, tropical fruit, grapefruit & savory flavorings'],
          ],
          caption: 'Directly mapped to textbook Section 11.3.4 and FBISE Model Paper MCQ 34 / Exercise Q1(iv), Q1(x), Q5(d).',
        },
        {
          type: 'notebook',
          title: 'Sulfur Applications in Industry & Organic Synthesis — Exam Notebook',
          items: [
            {
              kind: 'definition',
              term: 'Vulcanization of Rubber',
              text: 'The industrial heating of raw rubber (polyisoprene) with elemental sulfur ($1\\text{–}5\\%$) to form **covalent sulfur ($-\\text{S}_n-$) cross-links** between polymer chains, dramatically increasing tensile strength, elasticity, abrasion resistance, and thermal stability.',
            },
            {
              kind: 'definition',
              term: 'Sulfonamides (Sulfa Drugs)',
              text: 'Synthetic organosulfur antibiotics containing the $-\\text{SO}_2\\text{NH}-$ linkage, prepared industrially by reacting **sulfonyl chlorides ($\\text{R–SO}_2\\text{Cl}$)** with ammonia or amines.',
            },
            {
              kind: 'chem-eq',
              left: '2\\text{KNO}_3(s) + \\text{S}(s) + 3\\text{C}(s)',
              condition: '\\text{ignition}',
              right: '\\text{K}_2\\text{S}(s) + \\text{N}_2(g) + 3\\text{CO}_2(g)',
              highlight: 'Classic simplified black gunpowder combustion stoichiometry (sulfur acts as sensitizer/fuel)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{R–SO}_2\\text{Cl} + 2\\text{R}^{\\prime}\\text{NH}_2',
              right: '\\text{R–SO}_2\\text{NHR}^{\\prime} + \\text{R}^{\\prime}\\text{NH}_3^+\\text{Cl}^-',
              highlight: 'Synthetic organic conversion of sulfonyl chlorides into sulfonamide antibiotics',
            },
            {
              kind: 'chem-eq',
              left: '2\\text{SO}_3^{2-}(aq) + \\text{O}_2(g)',
              right: '2\\text{SO}_4^{2-}(aq)',
              highlight: 'Antioxidant reducing action of SO₂ / Na₂SO₃ protecting food from oxygen spoilage',
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 11.2 · Linking Sulfur Functional Groups to Board-Exam Scenarios (Model Paper MCQ 34 & Text Ex. 1(iv))',
          problem:
            '(a) Why is **$\\text{SO}_2$ / $\\text{Na}_2\\text{SO}_3$** added to dried fruits rather than an oxidizing agent?\n(b) Identify the sulfur intermediates used to synthesize **sulfonamide antibiotics** and distinguish their role from **sulfur used in tire manufacturing**.',
          steps: [
            '**Part (a):** In both $\\text{SO}_2$ and $\\text{SO}_3^{2-}$, sulfur is in the intermediate **$+4$** oxidation state, which readily oxidizes to **$+6$ ($\\text{SO}_4^{2-}$)**. Therefore, $\\text{SO}_2$ and $\\text{Na}_2\\text{SO}_3$ behave as **reducing agents (antioxidants)** that scavenge oxygen and inhibit oxidative browning and microbial growth.',
            '**Part (b):** In synthetic organic chemistry, **sulfonyl chlorides ($\\text{R–SO}_2\\text{Cl}$)** condense with amines to yield **sulfonamide antibiotics**, while **thiols ($-\\text{SH}$)** deliver nucleophilic coupling for drugs and trace fragrances. By contrast, tire manufacturing uses **elemental sulfur ($\\text{S}_8$)** for **vulcanization**—forming covalent $-\\text{S}-\\text{S}-$ cross-links between rubber chains so tires stay elastic across hot and cold temperatures.',
          ],
          answer: '(a) $\\text{SO}_2/\\text{Na}_2\\text{SO}_3$ act as reducing agents (antioxidants); (b) Sulfonyl chlorides $\\rightarrow$ sulfonamide drugs vs. elemental sulfur $\\rightarrow$ rubber disulfide cross-links.',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Chapter 11 Master Summary — Summative Theory Focus (SLOs C-11-C-35 & C-11-C-41)',
    headers: ['SLO Code', 'Core Concept', 'Key Chemical Species / Balanced Equations', 'High-Yield Board Takeaway'],
    rows: [
      [
        'C-11-C-35',
        'Photochemical Smog Initiation',
        '$2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2$; $\\text{NO}_2 + h\\nu \\rightarrow \\text{NO} + \\text{O}^{\\bullet}$; $\\text{O}^{\\bullet} + \\text{O}_2 \\rightarrow \\text{O}_3$',
        'Warm sunny summer haze driven by $\\text{NO}_x$ + VOCs + UV light; $\\text{O}_3$ & PAN are secondary pollutants.',
      ],
      [
        'C-11-C-35',
        'Peroxyacetyl Nitrate (PAN) Formation',
        '$\\text{CH}_3\\text{C(=O)}^{\\bullet} + \\text{O}_2 \\rightarrow \\text{CH}_3\\text{C(=O)OO}^{\\bullet}$; $+ \\text{NO}_2 \\rightleftharpoons \\text{CH}_3\\text{C(=O)OONO}_2$',
        'Potent eye/respiratory irritant; radical binds **$\\text{NO}_2$** reversibly, acting as long-range $\\text{NO}_x$ reservoir.',
      ],
      [
        'C-11-C-41',
        'Fertilizers & Gunpowder',
        '$(\\text{NH}_4)_2\\text{SO}_4$ ($\\text{SO}_4^{2-}$ nutrient); $\\text{KNO}_3 + \\text{C} + \\text{S}$ propellant',
        'Plants need S for cysteine/methionine/vitamins; S in gunpowder lowers ignition temperature.',
      ],
      [
        'C-11-C-41',
        'Rubber Vulcanization & Preservatives',
        'Polyisoprene $+ \\text{S}_8 \\xrightarrow{\\Delta} -\\text{S}_n-$ cross-links; $\\text{SO}_2 / \\text{Na}_2\\text{SO}_3$ ($\\text{S}^{+4}\\rightarrow\\text{S}^{+6}$)',
        'Vulcanization hardens/elasticizes rubber; $\\text{SO}_2$ preserves dried fruit because it is a **reducing agent**.',
      ],
      [
        'C-11-C-41',
        'Synthetic Organic Chemistry',
        'Thiols ($\\text{R–SH}$), Sulfonyl chlorides ($\\text{R–SO}_2\\text{Cl}$) $\\rightarrow$ Sulfonamides, $-\\text{SO}_3\\text{Na}$ dyes',
        'Synthesizes sulfa antibiotics, water-soluble dyes/pigments, and potent trace fragrances.',
      ],
    ],
  },
  quiz: [
    {
      id: 'u11-q1',
      question: '(FBISE Model Paper MCQ 52) What is the name of the compound formed by the reaction of oxides of nitrogen ($\\text{NO}_2$) with unburned hydrocarbons (via peroxyacetyl radicals) in photochemical smog?',
      options: [
        'Chlorofluorocarbons (CFCs)',
        'Peroxyacetyl nitrate (PAN)',
        'Sulfur trioxide',
        'Ammonium nitrate',
      ],
      correctIndex: 1,
      explanation: 'Under UV sunlight, oxidized unburned hydrocarbons form peroxyacetyl radicals $\\text{CH}_3\\text{C(=O)OO}^{\\bullet}$ that combine with $\\text{NO}_2$ to form **Peroxyacetyl Nitrate (PAN)**, a potent eye irritant in photochemical smog.',
    },
    {
      id: 'u11-q2',
      question: '(FBISE Model Paper MCQ 34) Sulfur compounds are used in synthetic organic chemistry for the synthesis of:',
      options: [
        'Only stainless steel alloys',
        'Dyes, drugs (sulfonamides), and fragrances',
        'Noble gas discharge lamps',
        'Portland cement clinker',
      ],
      correctIndex: 1,
      explanation: 'According to SLO C-11-C-41, organosulfur intermediates such as thiols ($-\\text{SH}$) and sulfonyl chlorides ($-\\text{SO}_2\\text{Cl}$) are widely used to synthesize **dyes, drugs (e.g., sulfa antibiotics), and fragrances**.',
    },
    {
      id: 'u11-q3',
      question: '(Textbook Exercise Q1-iv) Sulphur dioxide ($\\text{SO}_2$) and sodium sulphite ($\\text{Na}_2\\text{SO}_3$) are important food preservatives. Which chemical property makes them effective in this role?',
      options: [
        'They are strong oxidizing agents that chlorinate food sugars.',
        'They are reducing agents (antioxidants) that inhibit oxidation of food.',
        'They polymerize fruit starches into cross-linked rubber.',
        'They lower soil pH around the food container.',
      ],
      correctIndex: 1,
      explanation: 'Because sulfur is in the $+4$ oxidation state in $\\text{SO}_2$ and $\\text{SO}_3^{2-}$, it acts as a **reducing agent (antioxidant)**, reacting with dissolved $\\text{O}_2$ before food molecules can oxidize or spoil.',
    },
    {
      id: 'u11-q4',
      question: 'Which nitrogen oxide species directly undergoes UV photodissociation ($+ h\\nu$) to supply reactive oxygen atoms ($\\text{O}^{\\bullet}$) and ALSO combines reversibly with peroxyacetyl radicals to form PAN?',
      options: [
        '$\\text{N}_2\\text{O}$',
        '$\\text{NO}_2$',
        '$\\text{NH}_3$',
        '$\\text{N}_2$',
      ],
      correctIndex: 1,
      explanation: 'Nitrogen dioxide ($\\text{NO}_2$) absorbs UV sunlight ($\\text{NO}_2 + h\\nu \\rightarrow \\text{NO} + \\text{O}^{\\bullet}$) to launch ozone and radical formation, AND reacts reversibly with $\\text{CH}_3\\text{C(=O)OO}^{\\bullet}$ to form PAN ($\\text{CH}_3\\text{C(=O)OONO}_2$).',
    },
    {
      id: 'u11-q5',
      question: '(Textbook Exercise Q1-x) Which compound of sulfur is commonly used to bleach wood pulp for paper production?',
      options: [
        'Sulfuric acid ($\\text{H}_2\\text{SO}_4$)',
        'Hydrogen sulfide ($\\text{H}_2\\text{S}$)',
        'Sulfur dioxide ($\\text{SO}_2$)',
        'Potassium sulfide ($\\text{K}_2\\text{S}$)',
      ],
      correctIndex: 2,
      explanation: 'Sulfur dioxide ($\\text{SO}_2$) acts as a mild reducing bleach for delicate organic fibers such as wood pulp, straw, and silk.',
    },
    {
      id: 'u11-q6',
      question: 'During the **vulcanization** of natural rubber, what structural role does heating with elemental sulfur accomplish?',
      options: [
        'It oxidizes carbon chains completely into $\\text{CO}_2$ gas.',
        'It forms covalent disulfide ($-\\text{S}_n-$) cross-links between polymer chains, increasing elasticity and tensile strength.',
        'It hydrolyzes polyisoprene into liquid glucose monomers.',
        'It extracts atmospheric nitrogen to form ammonia.',
      ],
      correctIndex: 1,
      explanation: 'Vulcanization introduces covalent sulfur cross-bridges ($-\\text{S}_n-$) between adjacent polyisoprene chains, preventing chains from slipping permanently past one another and making rubber tough, elastic, and heat-stable.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 3,
      question: '(FBISE Model Paper Section B · Q2 OR) What are the effects of photochemical smog, and explain the role of nitrogen oxides ($\\text{NO}$ and $\\text{NO}_2$) in its formation including PAN.',
      modelAnswer: [
        '**1. Role of $\\text{NO}$ and $\\text{NO}_2$ (1.5 marks):** Nitric oxide ($\\text{NO}$) from vehicle engines oxidizes in air to reddish-brown $\\text{NO}_2$ ($2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2$). Under UV sunlight, $\\text{NO}_2$ undergoes photodissociation ($\\text{NO}_2 + h\\nu \\rightarrow \\text{NO} + \\text{O}^{\\bullet}$), generating atomic oxygen that forms ground-level ozone ($\\text{O}^{\\bullet} + \\text{O}_2 \\rightarrow \\text{O}_3$) and oxidizes unburned hydrocarbons (VOCs) into peroxyacetyl radicals ($\\text{CH}_3\\text{C(=O)OO}^{\\bullet}$). These radicals combine reversibly with $\\text{NO}_2$ to synthesize **Peroxyacetyl Nitrate (PAN)**: $\\text{CH}_3\\text{C(=O)OO}^{\\bullet} + \\text{NO}_2 \\rightleftharpoons \\text{CH}_3\\text{C(=O)OONO}_2$.',
        '**2. Harmful Effects of Photochemical Smog (1.5 marks):** (i) **Human health:** PAN and ozone cause severe **eye irritation (lachrymation)**, coughing, chest tightness, and worsening of asthma/lung inflammation. (ii) **Ecosystems & Crops:** Oxidants damage plant stomata and bleach leaves, slashing agricultural yields; PAN also acts as a long-range carrier of $\\text{NO}_x$. (iii) **Visibility & Materials:** Creates a dense brown haze over cities and cracks rubber/polymer materials.',
      ],
    },
    {
      type: 'ERQ',
      marks: 7,
      question: '(SLO C-11-C-41 Comprehensive ERQ) Describe five major applications of sulfur and its compounds spanning fertilizers, gunpowder, rubber vulcanization, food preservation, and synthetic organic chemistry (dyes, drugs, and fragrances).',
      modelAnswer: [
        '**1. Fertilizers (1.5 marks):** Ammonium sulfate, $(\\text{NH}_4)_2\\text{SO}_4$, and sulfate-rich superphosphates provide plants with absorbable $\\text{SO}_4^{2-}$ ions required to synthesize sulfur-containing amino acids (**cysteine**, **methionine**) and vitamins (**biotin**, **thiamine**), supporting healthy protein growth.',
        '**2. Rubber Vulcanization (1.5 marks):** Raw natural rubber is soft and tacky. Heating it with $1\\text{–}5\\%$ elemental sulfur creates covalent **disulfide cross-links ($-\\text{S}_n-$)** connecting adjacent polyisoprene chains, giving tires and industrial elastomers high elasticity, tensile strength, and thermal stability.',
        '**3. Black Gunpowder (1 mark):** Traditional black powder mixes potassium nitrate ($\\text{KNO}_3 \\sim 75\\%$), charcoal ($\\text{C} \\sim 15\\%$), and sulfur ($\\text{S} \\sim 10\\%$). Sulfur lowers the ignition temperature and reacts rapidly to drive exothermic gas generation ($\\text{N}_2, \\text{CO}_2$).',
        '**4. Food Preservation (1 mark):** Sulfur dioxide ($\\text{SO}_2$) and sodium sulfite ($\\text{Na}_2\\text{SO}_3$) preserve dried fruits and juices because their $+4$ sulfur center acts as a **reducing agent (antioxidant)**, preventing oxygen-induced browning and microbial spoilage.',
        '**5. Synthetic Organic Chemistry — Drugs, Dyes & Fragrances (2 marks):** (i) **Drugs:** **Sulfonyl chlorides ($\\text{R–SO}_2\\text{Cl}$)** react with amines to produce **sulfonamides (sulfa antibiotics)**, while **thiols ($-\\text{SH}$)** serve as pharmaceutical intermediates. (ii) **Dyes:** Sulfonate ($-\\text{SO}_3^-$) groups impart water solubility to textile/food azo dyes, and sulfur vat dyes give colorfast shades. (iii) **Fragrances:** Volatile organosulfur thiols and thioesters supply intense trace aroma notes in roasted coffee and citrus/savory flavorings.',
      ],
    },
  ],
  indexTerms: [
    { term: 'Photochemical Smog', subterm: 'role of NO, NO2 and VOCs', sectionId: '11.1' },
    { term: 'Peroxyacetyl Nitrate (PAN)', subterm: 'synthesis from CH3C(=O)OO· + NO2', sectionId: '11.1' },
    { term: 'Nitric Oxide & Nitrogen Dioxide', subterm: 'UV photodissociation in smog', sectionId: '11.1' },
    { term: 'Vulcanization of Rubber', subterm: 'disulfide cross-links with sulfur', sectionId: '11.2' },
    { term: 'Gunpowder', subterm: 'KNO3, charcoal and sulfur propellant', sectionId: '11.2' },
    { term: 'Sulfonamides & Thiols', subterm: 'synthetic organic drugs, dyes and fragrances', sectionId: '11.2' },
    { term: 'Sulfur Dioxide & Sulfites', subterm: 'reducing agent food preservatives', sectionId: '11.2' },
    { term: 'Ammonium Sulfate Fertilizer', subterm: 'sulfur amino acid synthesis in crops', sectionId: '11.2' },
  ],
};
