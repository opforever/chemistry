import React from 'react';

export const Unit08DynamicEquilibriumDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 270"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Forward and reverse reaction rates converging to dynamic equilibrium alongside concentration vs time graphs and physical phase equilibrium"
  >
    <rect x="4" y="4" width="752" height="262" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Dynamic Equilibrium: Equal Rates (R_f = R_r &gt; 0) &amp; Constant Macroscopic Concentrations
    </text>

    {/* Panel 1: Rates vs Time */}
    <rect x="18" y="36" width="246" height="218" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="141" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#1E3A8A">
      1. Rate vs. Time (R_f = R_r at t_eq)
    </text>
    <line x1="50" y1="196" x2="246" y2="196" stroke="#334155" strokeWidth="1.3" />
    <line x1="50" y1="68" x2="50" y2="196" stroke="#334155" strokeWidth="1.3" />
    <text x="148" y="212" textAnchor="middle" fontSize="8.8" fill="#334155">Time (t)</text>
    <text x="30" y="134" textAnchor="middle" fontSize="8.8" fill="#334155" transform="rotate(-90 30 134)">Reaction Rate</text>

    <path d="M 52 80 Q 86 130, 152 134 L 242 134" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="5 3" />
    <path d="M 52 194 Q 88 138, 152 134 L 242 134" fill="none" stroke="#166534" strokeWidth="2.4" />
    <line x1="152" y1="68" x2="152" y2="196" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />

    <text x="112" y="88" fontSize="8.5" fontWeight="700" fill="#DC2626">Forward Rate (R_f)</text>
    <text x="108" y="182" fontSize="8.5" fontWeight="700" fill="#166534">Reverse Rate (R_r)</text>
    <text x="196" y="124" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#0F172A">R_f = R_r</text>
    <text x="152" y="207" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1D4ED8">t_eq</text>
    <text x="141" y="238" textAnchor="middle" fontSize="8.3" fill="#334155">Both reactions keep running nonstop!</text>

    {/* Panel 2: Concentration vs Time */}
    <rect x="276" y="36" width="246" height="218" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="399" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#166534">
      2. Concentration vs. Time (Flat, NOT Equal!)
    </text>
    <line x1="308" y1="196" x2="504" y2="196" stroke="#334155" strokeWidth="1.3" />
    <line x1="308" y1="68" x2="308" y2="196" stroke="#334155" strokeWidth="1.3" />
    <text x="406" y="212" textAnchor="middle" fontSize="8.8" fill="#334155">Time (t)</text>
    <text x="288" y="134" textAnchor="middle" fontSize="8.8" fill="#334155" transform="rotate(-90 288 134)">Concentration (M)</text>

    {/* Product ends higher than reactant in K > 1 case */}
    <path d="M 310 194 Q 345 104, 410 96 L 498 96" fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
    <text x="454" y="88" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1D4ED8">[Products] const.</text>

    <path d="M 310 80 Q 345 154, 410 162 L 498 162" fill="none" stroke="#991B1B" strokeWidth="2.4" />
    <text x="454" y="176" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#991B1B">[Reactants] const.</text>

    <line x1="410" y1="68" x2="410" y2="196" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
    <text x="399" y="234" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#991B1B">[Products] need NOT equal [Reactants]!</text>
    <text x="399" y="246" textAnchor="middle" fontSize="8" fill="#475569">Only their rates become equal.</text>

    {/* Panel 3: Conditions & Physical Equilibrium */}
    <rect x="534" y="36" width="208" height="218" rx="6" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.2" />
    <text x="638" y="54" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="#92400E">
      3. Physical Eq. &amp; Conditions
    </text>
    <rect x="546" y="66" width="184" height="78" rx="5" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="638" y="82" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="#1E3A8A">
      Liquid ⇌ Vapor (Closed Flask)
    </text>
    <text x="638" y="99" textAnchor="middle" fontSize="8.5" fill="#1E293B">Rate(evaporation) = Rate(condensation)</text>
    <text x="638" y="115" textAnchor="middle" fontSize="8.5" fill="#1E293B">Vapor pressure stays constant at T</text>
    <text x="638" y="132" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#166534">Also Saturated Solution: Dissolve ⇌ Cryst.</text>

    <text x="546" y="164" fontSize="8.9" fontWeight="700" fill="#0F172A">Necessary Conditions (SLO B-118):</text>
    <text x="546" y="180" fontSize="8.5" fill="#334155">1. Closed system (no matter escapes)</text>
    <text x="546" y="195" fontSize="8.5" fill="#334155">2. Constant Temperature (keeps K fixed)</text>
    <text x="546" y="210" fontSize="8.5" fill="#334155">3. Reversible reaction</text>
    <text x="546" y="227" fontSize="8.4" fontWeight="700" fill="#991B1B">Recognized by constant color/absorbance</text>
    <text x="546" y="241" fontSize="8.4" fontWeight="700" fill="#991B1B">(N₂O₄ ⇌ 2NO₂) or titration plateau!</text>
  </svg>
);

export const Unit08LeChatelierDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Le Chatelier's Principle four stresses: concentration, pressure/volume, temperature effect on Kc, and catalyst invariance"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Le Chatelier’s Principle: How Equilibrium Shifts vs. What Actually Changes K_c
    </text>

    {/* Card 1: Concentration */}
    <rect x="18" y="38" width="356" height="106" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.2" />
    <text x="196" y="56" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#1E3A8A">
      1. Concentration Change (K_c stays CONSTANT!)
    </text>
    <text x="30" y="75" fontSize="8.9" fill="#1E293B">• <tspan fontWeight="700" fill="#166534">Add reactant / Remove product:</tspan> Shifts RIGHT (→)</text>
    <text x="30" y="92" fontSize="8.9" fill="#1E293B">• <tspan fontWeight="700" fill="#991B1B">Add product / Remove reactant:</tspan> Shifts LEFT (←)</text>
    <text x="30" y="109" fontSize="8.7" fill="#334155">• <tspan fontWeight="700">Chromate Check (Q15):</tspan> Cr₂O₇²⁻(orange) + H₂O ⇌ 2CrO₄²⁻(yellow) + 2H⁺</text>
    <text x="38" y="124" fontSize="8.4" fill="#1D4ED8" fontWeight="700">Add NaOH (removes H⁺) → Yellow | Add HCl (+H⁺) → Orange!</text>
    <text x="30" y="137" fontSize="8.2" fill="#475569">• Pure solids/liquids (CaCO₃, H₂O(l)) added do NOT shift equilibrium.</text>

    {/* Card 2: Pressure / Volume */}
    <rect x="386" y="38" width="356" height="106" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="564" y="56" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#166534">
      2. Pressure / Volume Change (K_c stays CONSTANT!)
    </text>
    <text x="398" y="76" fontSize="8.9" fill="#1E293B">• <tspan fontWeight="700" fill="#166534">Increase Pressure (Decrease V):</tspan> Shifts to side with</text>
    <text x="408" y="90" fontSize="8.8" fontWeight="700" fill="#166534">FEWER gas moles (e.g. N₂ + 3H₂ [4] → 2NH₃ [2])</text>
    <text x="398" y="108" fontSize="8.9" fill="#1E293B">• <tspan fontWeight="700" fill="#B45309">Decrease Pressure (Increase V):</tspan> Shifts to MORE gas moles</text>
    <text x="398" y="126" fontSize="8.8" fontWeight="700" fill="#991B1B">• If Δn_gas = 0 (e.g. H₂ + I₂ ⇌ 2HI [2 vs 2]): NO SHIFT!</text>

    {/* Card 3: Temperature (ONLY factor that alters Kc!) */}
    <rect x="18" y="154" width="444" height="104" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.3" />
    <text x="240" y="172" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#991B1B">
      3. Temperature Change — THE ONLY FACTOR THAT CHANGES K_c &amp; K_p!
    </text>
    <text x="30" y="191" fontSize="9" fill="#1E293B">• <tspan fontWeight="700" fill="#991B1B">Exothermic (ΔH &lt; 0, heat is product):</tspan> R ⇌ P + Heat</text>
    <text x="38" y="205" fontSize="8.7" fill="#334155">Raise T → shifts LEFT → <tspan fontWeight="700" fill="#991B1B">K_c DECREASES!</tspan> (e.g. SO₃ drops from 10²⁶ at 298K to 280 at 1000K)</text>
    <text x="30" y="224" fontSize="9" fill="#1E293B">• <tspan fontWeight="700" fill="#166534">Endothermic (ΔH &gt; 0, heat is reactant):</tspan> Heat + N₂O₄ ⇌ 2NO₂</text>
    <text x="38" y="238" fontSize="8.7" fill="#334155">Raise T → shifts RIGHT → <tspan fontWeight="700" fill="#166534">K_c INCREASES!</tspan> (7.7×10⁻⁵ at 0°C → 0.4 at 100°C)</text>

    {/* Card 4: Catalyst */}
    <rect x="474" y="154" width="268" height="104" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
    <text x="608" y="172" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#92400E">
      4. Addition of Catalyst
    </text>
    <text x="486" y="192" fontSize="8.9" fill="#1E293B">• Accelerates forward AND reverse</text>
    <text x="494" y="206" fontSize="8.9" fill="#1E293B">rates equally.</text>
    <text x="486" y="223" fontSize="8.9" fontWeight="700" fill="#991B1B">• NO shift in equilibrium position!</text>
    <text x="486" y="239" fontSize="8.9" fontWeight="700" fill="#166534">• NO change in K_c or yield %;</text>
    <text x="494" y="252" fontSize="8.4" fill="#334155">merely cuts time to reach equilibrium.</text>
  </svg>
);

export const Unit08HaberContactHydrolysisDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Industrial equilibrium compromise optimization in Haber and Contact processes plus aqueous salt hydrolysis classes"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Industrial Compromise Engineering (Haber &amp; Contact) &amp; Salt Hydrolysis (SLO B-129)
    </text>

    {/* Left: Industrial Optimization */}
    <rect x="18" y="36" width="406" height="224" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="221" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#1E3A8A">
      Kinetics vs. Equilibrium Yield Compromise (SLOs B-127, B-128)
    </text>

    {/* Haber box */}
    <rect x="30" y="64" width="382" height="88" rx="5" fill="#EFF6FF" stroke="#3B82F6" />
    <text x="40" y="80" fontSize="9.6" fontWeight="700" fill="#1E3A8A">
      Haber Process: N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   (ΔH° = −92.46 kJ, Δn = −2)
    </text>
    <text x="40" y="96" fontSize="8.5" fill="#1E293B">• <tspan fontWeight="700">Temp (400–450 °C):</tspan> Exo prefers cold, but 400 °C + <tspan fontWeight="700">Fe catalyst</tspan> gives fast rate.</text>
    <text x="40" y="112" fontSize="8.5" fill="#1E293B">• <tspan fontWeight="700">Pressure (200–300 atm):</tspan> 4 mol → 2 mol gas shifts right (high yield &amp; safe pipe cost).</text>
    <text x="40" y="128" fontSize="8.5" fill="#166534" fontWeight="700">• Continuous NH₃ Liquefaction (−33.4 °C) &amp; H₂/N₂ Recycling → ~100% conversion,</text>
    <text x="48" y="141" fontSize="8.3" fill="#166534">minimizing unreacted reactant waste!</text>

    {/* Contact box */}
    <rect x="30" y="160" width="382" height="88" rx="5" fill="#FFFBEB" stroke="#D97706" />
    <text x="40" y="176" fontSize="9.6" fontWeight="700" fill="#92400E">
      Contact Process: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)   (ΔH° = −198 kJ, Δn = −1)
    </text>
    <text x="40" y="192" fontSize="8.5" fill="#1E293B">• <tspan fontWeight="700">Temp (450–500 °C) &amp; V₂O₅ Catalyst:</tspan> Compromise for fast SO₂ oxidation.</text>
    <text x="40" y="208" fontSize="8.5" fill="#1E293B">• <tspan fontWeight="700">Pressure (~2 atm):</tspan> Yield already &gt;98% at 2 atm; extreme pressure is uneconomical.</text>
    <text x="40" y="224" fontSize="8.5" fill="#991B1B" fontWeight="700">• Stoichiometry (~1:1 SO₂:O₂): Excess O₂ pushes right without overly diluting [SO₂].</text>
    <text x="40" y="239" fontSize="8.3" fill="#475569">  Then SO₃ + H₂SO₄ → H₂S₂O₇ (oleum) + H₂O → 2H₂SO₄ (safe absorption!).</text>

    {/* Right: Salt Hydrolysis (SLO B-129) */}
    <rect x="436" y="36" width="306" height="224" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="589" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#166534">
      Salt Hydrolysis → Acidic / Basic pH (SLO B-129)
    </text>

    <rect x="448" y="65" width="282" height="44" rx="4" fill="#F8FAFC" stroke="#94A3B8" />
    <text x="458" y="81" fontSize="9" fontWeight="700" fill="#334155">1. Strong Acid + Strong Base (e.g. NaCl, KNO₃)</text>
    <text x="458" y="97" fontSize="8.3" fill="#475569">Neither Na⁺ nor Cl⁻ hydrolyzes water → <tspan fontWeight="700" fill="#0F172A">Neutral (pH = 7)</tspan></text>

    <rect x="448" y="116" width="282" height="60" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="458" y="132" fontSize="9" fontWeight="700" fill="#991B1B">2. Strong Acid + Weak Base (NH₄Cl, AlCl₃, FeCl₃)</text>
    <text x="458" y="147" fontSize="8.3" fill="#1E293B">Cation donates H⁺ to water:</text>
    <text x="458" y="162" fontSize="8.3" fontWeight="700" fill="#991B1B">NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ → Acidic (pH &lt; 7)</text>

    <rect x="448" y="183" width="282" height="64" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="458" y="199" fontSize="9" fontWeight="700" fill="#1E3A8A">3. Weak Acid + Strong Base (CH₃COONa, Na₂CO₃)</text>
    <text x="458" y="214" fontSize="8.3" fill="#1E293B">Anion abstracts H⁺ from water:</text>
    <text x="458" y="229" fontSize="8.3" fontWeight="700" fill="#1E3A8A">CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ → Basic (pH &gt; 7)</text>
    <text x="458" y="242" fontSize="7.9" fill="#475569">4. Weak Acid + Weak Base: Kₐ &gt; K_b (acidic) or K_b &gt; Kₐ (basic).</text>
  </svg>
);
