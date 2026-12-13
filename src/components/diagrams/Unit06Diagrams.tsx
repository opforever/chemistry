import React from 'react';

export const Unit06ReactionPathwayDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Reaction pathway diagrams comparing exothermic and endothermic enthalpy changes, activation energies, and transition state"
  >
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Reaction Pathway Diagrams: Exothermic vs. Endothermic &amp; Bond-Energy Balance
    </text>

    {/* Left Panel: Exothermic */}
    <rect x="20" y="38" width="352" height="226" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.3" />
    <text x="196" y="57" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#166534">
      Exothermic Reaction (ΔH° &lt; 0, Heat Released)
    </text>

    {/* Axes */}
    <line x1="60" y1="226" x2="345" y2="226" stroke="#334155" strokeWidth="1.4" />
    <line x1="60" y1="68" x2="60" y2="226" stroke="#334155" strokeWidth="1.4" />
    <text x="202" y="244" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155">Reaction Progress (Coordinate)</text>
    <text x="35" y="148" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155" transform="rotate(-90 35 148)">Enthalpy (H)</text>

    {/* Reactants level y=132, Peak y=82, Products level y=194 */}
    <line x1="68" y1="132" x2="128" y2="132" stroke="#1E3A8A" strokeWidth="2.4" />
    <line x1="252" y1="194" x2="336" y2="194" stroke="#166534" strokeWidth="2.4" />
    <path d="M 128 132 C 156 132, 164 82, 190 82 C 216 82, 226 194, 252 194" fill="none" stroke="#0F172A" strokeWidth="2.4" />

    {/* Dashed guides */}
    <line x1="128" y1="132" x2="255" y2="132" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="150" y1="82" x2="232" y2="82" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />

    {/* Ea forward arrow */}
    <line x1="154" y1="132" x2="154" y2="85" stroke="#B45309" strokeWidth="1.8" />
    <polygon points="150,89 154,82 158,89" fill="#B45309" />
    <text x="148" y="109" textAnchor="end" fontSize="9" fontWeight="700" fill="#B45309">Eₐ(fwd)</text>

    {/* Delta H arrow (Reactants -> Products downward) */}
    <line x1="238" y1="132" x2="238" y2="190" stroke="#991B1B" strokeWidth="2" />
    <polygon points="234,186 238,194 242,186" fill="#991B1B" />
    <text x="245" y="164" fontSize="9.2" fontWeight="700" fill="#991B1B">ΔH &lt; 0</text>

    {/* Labels */}
    <text x="98" y="124" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1E3A8A">Reactants (Hᵣ)</text>
    <text x="294" y="186" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">Products (Hₚ)</text>
    <circle cx="190" cy="82" r="3.5" fill="#B45309" />
    <text x="190" y="75" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E">Transition State</text>
    <text x="202" y="258" textAnchor="middle" fontSize="8.6" fill="#166534">Energy released (making) &gt; Energy absorbed (breaking)</text>

    {/* Right Panel: Endothermic */}
    <rect x="388" y="38" width="352" height="226" rx="6" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.3" />
    <text x="564" y="57" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#991B1B">
      Endothermic Reaction (ΔH° &gt; 0, Heat Absorbed)
    </text>

    {/* Axes */}
    <line x1="428" y1="226" x2="715" y2="226" stroke="#334155" strokeWidth="1.4" />
    <line x1="428" y1="68" x2="428" y2="226" stroke="#334155" strokeWidth="1.4" />
    <text x="571" y="244" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155">Reaction Progress (Coordinate)</text>
    <text x="403" y="148" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155" transform="rotate(-90 403 148)">Enthalpy (H)</text>

    {/* Reactants level y=194, Peak y=82, Products level y=130 */}
    <line x1="436" y1="194" x2="498" y2="194" stroke="#1E3A8A" strokeWidth="2.4" />
    <line x1="622" y1="130" x2="706" y2="130" stroke="#991B1B" strokeWidth="2.4" />
    <path d="M 498 194 C 526 194, 536 82, 560 82 C 584 82, 596 130, 622 130" fill="none" stroke="#0F172A" strokeWidth="2.4" />

    {/* Dashed guides */}
    <line x1="498" y1="194" x2="640" y2="194" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="518" y1="82" x2="604" y2="82" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />

    {/* Ea forward arrow */}
    <line x1="522" y1="194" x2="522" y2="86" stroke="#B45309" strokeWidth="1.8" />
    <polygon points="518,90 522,82 526,90" fill="#B45309" />
    <text x="516" y="140" textAnchor="end" fontSize="9" fontWeight="700" fill="#B45309">Eₐ(fwd)</text>

    {/* Ea reverse & Delta H arrows */}
    <line x1="600" y1="130" x2="600" y2="86" stroke="#64748B" strokeWidth="1.4" />
    <polygon points="597,90 600,82 603,90" fill="#64748B" />
    <text x="605" y="106" fontSize="8.5" fontWeight="600" fill="#475569">Eₐ(rev)</text>

    <line x1="636" y1="194" x2="636" y2="134" stroke="#991B1B" strokeWidth="2" />
    <polygon points="632,138 636,130 640,138" fill="#991B1B" />
    <text x="642" y="164" fontSize="9.2" fontWeight="700" fill="#991B1B">ΔH &gt; 0</text>

    {/* Labels */}
    <text x="467" y="186" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1E3A8A">Reactants (Hᵣ)</text>
    <text x="666" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">Products (Hₚ)</text>
    <circle cx="560" cy="82" r="3.5" fill="#B45309" />
    <text x="560" y="75" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E">Eₐ(fwd) = ΔH + Eₐ(rev)</text>
    <text x="571" y="258" textAnchor="middle" fontSize="8.6" fill="#991B1B">Energy absorbed (breaking) &gt; Energy released (making)</text>
  </svg>
);

export const Unit06HessCycleDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 270"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Hess's Law enthalpy ladder for carbon oxidation and indirect Hess combustion cycle for formation of methane"
  >
    <rect x="4" y="4" width="752" height="262" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Hess’s Law: Enthalpy Is a State Function (Path-Independent, ΣΔH_cycle = 0)
    </text>

    {/* Left: Carbon oxidation two-step ladder */}
    <rect x="20" y="38" width="340" height="216" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.3" />
    <text x="190" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
      Two-Step Oxidation of Carbon (Corrected State: O₂(g))
    </text>

    {/* Levels */}
    <line x1="65" y1="84" x2="325" y2="84" stroke="#1E3A8A" strokeWidth="2.2" />
    <text x="195" y="77" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">C(s) + O₂(g)  [Initial State]</text>

    <line x1="185" y1="142" x2="325" y2="142" stroke="#B45309" strokeWidth="2" />
    <text x="255" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">CO(g) + ½O₂(g)</text>

    <line x1="65" y1="216" x2="325" y2="216" stroke="#166534" strokeWidth="2.2" />
    <text x="195" y="232" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#166534">CO₂(g)  [Final State]</text>

    {/* Direct Arrow */}
    <line x1="100" y1="84" x2="100" y2="210" stroke="#991B1B" strokeWidth="2.2" />
    <polygon points="96,207 100,215 104,207" fill="#991B1B" />
    <text x="108" y="148" fontSize="9.5" fontWeight="700" fill="#991B1B">Direct ΔH°</text>
    <text x="108" y="162" fontSize="9.5" fontWeight="700" fill="#991B1B">= −393.5 kJ</text>

    {/* Indirect Steps */}
    <line x1="215" y1="84" x2="215" y2="136" stroke="#B45309" strokeWidth="2" />
    <polygon points="211,133 215,141 219,133" fill="#B45309" />
    <text x="223" y="114" fontSize="9.2" fontWeight="700" fill="#B45309">ΔH₁° = −110.5 kJ</text>

    <line x1="215" y1="142" x2="215" y2="210" stroke="#166534" strokeWidth="2" />
    <polygon points="211,207 215,215 219,207" fill="#166534" />
    <text x="223" y="180" fontSize="9.2" fontWeight="700" fill="#166534">ΔH₂° = −283.0 kJ</text>

    <text x="190" y="247" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#334155">
      ΔH₁° + ΔH₂° = −110.5 + (−283.0) = −393.5 kJ mol⁻¹
    </text>

    {/* Right: Indirect ΔHf of CH4 via Combustion Cycle */}
    <rect x="376" y="38" width="364" height="216" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.3" />
    <text x="558" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">
      Indirect ΔHf°(CH₄) from Combustion Enthalpies (Example 6.7)
    </text>

    {/* Top left box: Elements */}
    <rect x="392" y="72" width="142" height="44" rx="5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.3" />
    <text x="463" y="91" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#1E3A8A">C(s) + 2H₂(g)</text>
    <text x="463" y="106" textAnchor="middle" fontSize="8.5" fill="#475569">(+ 2O₂(g) excess)</text>

    {/* Top right box: Compound */}
    <rect x="598" y="72" width="128" height="44" rx="5" fill="#DCFCE7" stroke="#166534" strokeWidth="1.3" />
    <text x="662" y="91" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#166534">CH₄(g)</text>
    <text x="662" y="106" textAnchor="middle" fontSize="8.5" fill="#475569">(+ 2O₂(g) excess)</text>

    {/* Direct formation arrow */}
    <line x1="534" y1="94" x2="592" y2="94" stroke="#991B1B" strokeWidth="2.2" />
    <polygon points="589,90 597,94 589,98" fill="#991B1B" />
    <text x="566" y="86" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#991B1B">ΔHf° = ?</text>

    {/* Bottom Box: Combustion Products */}
    <rect x="468" y="176" width="184" height="42" rx="5" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.3" />
    <text x="560" y="195" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#92400E">CO₂(g) + 2H₂O(l)</text>
    <text x="560" y="209" textAnchor="middle" fontSize="8.3" fill="#78350F">Common Combustion Sink</text>

    {/* Combustion Arrows downward */}
    <line x1="463" y1="116" x2="510" y2="172" stroke="#1D4ED8" strokeWidth="1.9" />
    <polygon points="505,171 513,176 511,167" fill="#1D4ED8" />
    <text x="435" y="143" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1D4ED8">ΔHc°(C) + 2ΔHc°(H₂)</text>
    <text x="435" y="156" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1D4ED8">= −393.5 + 2(−285.8)</text>
    <text x="435" y="169" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1D4ED8">= −965.1 kJ</text>

    <line x1="662" y1="116" x2="612" y2="172" stroke="#B45309" strokeWidth="1.9" />
    <polygon points="611,167 608,176 616,172" fill="#B45309" />
    <text x="684" y="146" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#B45309">ΔHc°(CH₄)</text>
    <text x="684" y="159" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#B45309">= −890.4 kJ</text>

    {/* Formula Footer */}
    <text x="558" y="236" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#991B1B">
      ΔHf°(CH₄) = ΣΔHc°(reactants) − ΔHc°(product) = −965.1 − (−890.4) = −74.7 kJ mol⁻¹
    </text>
  </svg>
);

export const Unit06BornHaberDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 295"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Born-Haber energy cycle ladder for NaCl(s) showing atomization, ionization, electron affinity, and lattice energy, plus KF Model Paper summary and charge-density factors"
  >
    <rect x="4" y="4" width="752" height="287" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Born–Haber Cycle for Ionic Solids: Step-by-Step Ladder &amp; Lattice Energy Factors
    </text>

    {/* Left: NaCl Ladder */}
    <rect x="18" y="38" width="465" height="242" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.3" />
    <text x="250" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
      Born–Haber Cycle for NaCl(s) (Standard Formation ΔHf° = −411 kJ mol⁻¹)
    </text>

    {/* Level 4 (Highest): Na+(g) + e- + Cl(g) at y=80 */}
    <line x1="150" y1="80" x2="455" y2="80" stroke="#991B1B" strokeWidth="2" />
    <text x="302" y="73" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#991B1B">Na⁺(g) + e⁻ + Cl(g)</text>

    {/* Level 3: Na+(g) + e- + 1/2 Cl2(g) at y=114 */}
    <line x1="65" y1="114" x2="295" y2="114" stroke="#B45309" strokeWidth="1.6" />
    <text x="178" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fill="#B45309">Na⁺(g) + e⁻ + ½Cl₂(g)</text>

    {/* Level 3.5 (Right, after EA1): Na+(g) + Cl-(g) at y=132 */}
    <line x1="315" y1="132" x2="465" y2="132" stroke="#166534" strokeWidth="1.8" />
    <text x="392" y="126" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#166534">Na⁺(g) + Cl⁻(g)</text>

    {/* Level 2: Na(g) + 1/2 Cl2(g) at y=176 */}
    <line x1="65" y1="176" x2="255" y2="176" stroke="#334155" strokeWidth="1.6" />
    <text x="160" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">Na(g) + ½Cl₂(g)</text>

    {/* Level 1 (Elements Ref): Na(s) + 1/2 Cl2(g) at y=206 */}
    <line x1="40" y1="206" x2="265" y2="206" stroke="#1D4ED8" strokeWidth="2.2" />
    <text x="135" y="200" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#1D4ED8">Na(s) + ½Cl₂(g)  [0 kJ ref]</text>

    {/* Level 0 (Bottom): NaCl(s) at y=258 */}
    <line x1="40" y1="258" x2="465" y2="258" stroke="#0F172A" strokeWidth="2.4" />
    <text x="252" y="272" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0F172A">NaCl(s) Crystal Lattice</text>

    {/* Upward arrows (Endothermic steps 1, 2, 3) */}
    <line x1="80" y1="206" x2="80" y2="181" stroke="#B45309" strokeWidth="1.7" />
    <polygon points="77,184 80,176 83,184" fill="#B45309" />
    <text x="86" y="192" fontSize="8.5" fontWeight="700" fill="#B45309">1) ΔHₛ = +108</text>

    <line x1="80" y1="176" x2="80" y2="119" stroke="#B45309" strokeWidth="1.7" />
    <polygon points="77,122 80,114 83,122" fill="#B45309" />
    <text x="86" y="148" fontSize="8.5" fontWeight="700" fill="#B45309">2) IE₁ = +496</text>

    <line x1="168" y1="114" x2="168" y2="85" stroke="#B45309" strokeWidth="1.7" />
    <polygon points="165,88 168,80 171,88" fill="#B45309" />
    <text x="174" y="99" fontSize="8.5" fontWeight="700" fill="#B45309">3) ΔHₐₜ(Cl) = +121</text>

    {/* Downward Formation arrow */}
    <line x1="56" y1="206" x2="56" y2="252" stroke="#1D4ED8" strokeWidth="2.2" />
    <polygon points="52,249 56,257 60,249" fill="#1D4ED8" />
    <text x="64" y="236" fontSize="9" fontWeight="700" fill="#1D4ED8">ΔHf° = −411 kJ</text>

    {/* Downward EA1 arrow */}
    <line x1="355" y1="80" x2="355" y2="127" stroke="#166534" strokeWidth="1.9" />
    <polygon points="351,124 355,132 359,124" fill="#166534" />
    <text x="362" y="106" fontSize="8.7" fontWeight="700" fill="#166534">4) EA₁ = −349 kJ</text>

    {/* Downward Lattice arrow */}
    <line x1="395" y1="132" x2="395" y2="252" stroke="#991B1B" strokeWidth="2.4" />
    <polygon points="391,249 395,257 399,249" fill="#991B1B" />
    <text x="387" y="192" textAnchor="end" fontSize="9.2" fontWeight="700" fill="#991B1B">5) ΔH°ₗₐₜ</text>
    <text x="387" y="206" textAnchor="end" fontSize="9.2" fontWeight="700" fill="#991B1B">= −787 kJ mol⁻¹</text>

    {/* Right Panel: Model Paper KF & Charge Density */}
    <rect x="495" y="38" width="247" height="122" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="618" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#166534">
      Model Paper Sec-C Q9(OR): KF(s) Cycle
    </text>
    <text x="506" y="75" fontSize="8.8" fill="#1E293B">ΔHf° = ΔHₐₜ(K) + ΔHₐₜ(F) + IE₁ + EA₁ + ΔHₗₐₜ</text>
    <text x="506" y="92" fontSize="8.8" fill="#1E293B">−567 = (+89) + (+79) + (+419) + (−328) + ΔHₗₐₜ</text>
    <text x="506" y="109" fontSize="8.8" fill="#1E293B">−567 = +259 + ΔHₗₐₜ</text>
    <text x="506" y="128" fontSize="9.5" fontWeight="700" fill="#991B1B">⇒ ΔHₗₐₜ(KF) = −826 kJ mol⁻¹</text>
    <text x="506" y="147" fontSize="8.3" fill="#475569">Note: Exothermic lattice sign (−) fits M⁺(g)+X⁻(g)→MX(s).</text>

    <rect x="495" y="168" width="247" height="112" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.2" />
    <text x="618" y="186" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">
      Factors Affecting |ΔHₗₐₜ| &amp; |ΔHₕᵧd|
    </text>
    <text x="506" y="205" fontSize="8.9" fill="#1E293B">• <tspan fontWeight="700">Higher Ionic Charge (|q⁺q⁻|):</tspan> Strongest boost!</text>
    <text x="514" y="219" fontSize="8.6" fill="#334155">MgO (2+, 2−: −3916) ≫ NaCl (1+, 1−: −787)</text>
    <text x="506" y="238" fontSize="8.9" fill="#1E293B">• <tspan fontWeight="700">Smaller Ionic Radius (r):</tspan> Higher charge density</text>
    <text x="514" y="252" fontSize="8.6" fill="#334155">LiF (−1036) &gt; NaF &gt; KF (−826) &gt; CsI</text>
    <text x="506" y="269" fontSize="8.5" fontWeight="700" fill="#991B1B">Same charge density rule governs |ΔHₕᵧd|!</text>
  </svg>
);

export const Unit06SolutionEntropyDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 270"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Solution-Hydration-Lattice Hess energy cycle and Entropy / Gibbs Free Energy sign guide"
  >
    <rect x="4" y="4" width="752" height="262" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Enthalpy of Solution Cycle vs. Entropy (ΔS) &amp; Gibbs Free Energy (ΔG° = ΔH° − TΔS°)
    </text>

    {/* Left: Hydration-Solution Hess Cycle */}
    <rect x="18" y="38" width="358" height="216" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.3" />
    <text x="197" y="56" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#1E3A8A">
      Hess Cycle for Dissolving Ionic Solids (MX or SrF₂)
    </text>

    {/* Top vertex */}
    <rect x="115" y="70" width="164" height="34" rx="5" fill="#EFF6FF" stroke="#1D4ED8" />
    <text x="197" y="91" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">M⁺(g) + X⁻(g)  [Gaseous Ions]</text>

    {/* Bottom left */}
    <rect x="30" y="162" width="110" height="36" rx="5" fill="#FEF3C7" stroke="#B45309" />
    <text x="85" y="184" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#92400E">MX(s)  [Solid]</text>

    {/* Bottom right */}
    <rect x="242" y="162" width="122" height="36" rx="5" fill="#DCFCE7" stroke="#166534" />
    <text x="303" y="184" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#166534">M⁺(aq) + X⁻(aq)</text>

    {/* Up-right arrow (Reverse lattice = breaking crystal, +ve) */}
    <line x1="95" y1="162" x2="148" y2="109" stroke="#991B1B" strokeWidth="2" />
    <polygon points="142,109 151,105 148,115" fill="#991B1B" />
    <text x="108" y="128" textAnchor="end" fontSize="8.7" fontWeight="700" fill="#991B1B">−ΔHₗₐₜ(exo)</text>
    <text x="108" y="140" textAnchor="end" fontSize="8.3" fill="#991B1B">(Endo +ve)</text>

    {/* Down-right arrow (Hydration, -ve) */}
    <line x1="246" y1="104" x2="296" y2="157" stroke="#166534" strokeWidth="2" />
    <polygon points="291,157 300,161 297,151" fill="#166534" />
    <text x="278" y="128" fontSize="8.7" fontWeight="700" fill="#166534">ΣΔHₕᵧd</text>
    <text x="278" y="140" fontSize="8.3" fill="#166534">(Exo −ve)</text>

    {/* Horizontal solution arrow */}
    <line x1="140" y1="180" x2="236" y2="180" stroke="#1E3A8A" strokeWidth="2.2" />
    <polygon points="233,176 241,180 233,184" fill="#1E3A8A" />
    <text x="191" y="173" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1E3A8A">ΔH°ₛₒₗₙ</text>

    <text x="197" y="217" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F172A">
      ΔH°ₛₒₗₙ = −ΔH°ₗₐₜ(exo) + ΔHₕᵧd(cation) + ν·ΔHₕᵧd(anion)
    </text>
    <text x="197" y="233" textAnchor="middle" fontSize="8.4" fill="#475569">
      NaCl: +786 + (−783) = +3 kJ mol⁻¹ | SrF₂: +2492 + [−1480 + 2(−506)] = 0 kJ mol⁻¹
    </text>
    <text x="197" y="246" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#991B1B">
      Remember stoich multiplier (×2 for F⁻ in SrF₂)!
    </text>

    {/* Right: Entropy & Gibbs Spontaneity */}
    <rect x="388" y="38" width="354" height="216" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
    <text x="565" y="56" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#0F172A">
      Entropy (S in J K⁻¹ mol⁻¹) &amp; Gibbs Free Energy (ΔG°)
    </text>

    {/* Entropy order bar */}
    <rect x="404" y="68" width="96" height="44" rx="5" fill="#EFF6FF" stroke="#1D4ED8" />
    <text x="452" y="86" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#1E3A8A">Solid (s)</text>
    <text x="452" y="101" textAnchor="middle" fontSize="8.3" fill="#334155">Lowest S (Ordered)</text>

    <line x1="500" y1="90" x2="514" y2="90" stroke="#334155" strokeWidth="1.6" />
    <polygon points="512,87 518,90 512,93" fill="#334155" />

    <rect x="518" y="68" width="96" height="44" rx="5" fill="#DCFCE7" stroke="#166534" />
    <text x="566" y="86" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#166534">Liquid (l)</text>
    <text x="566" y="101" textAnchor="middle" fontSize="8.3" fill="#334155">Medium S</text>

    <line x1="614" y1="90" x2="628" y2="90" stroke="#334155" strokeWidth="1.6" />
    <polygon points="626,87 632,90 626,93" fill="#334155" />

    <rect x="632" y="68" width="96" height="44" rx="5" fill="#FEF3C7" stroke="#B45309" />
    <text x="680" y="86" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#92400E">Gas (g)</text>
    <text x="680" y="101" textAnchor="middle" fontSize="8.3" fill="#334155">Highest S (Disorder)</text>

    <text x="565" y="130" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1E3A8A">
      ΔS° = Σn·S°(products) − Σm·S°(reactants)   [Units: J K⁻¹ mol⁻¹!]
    </text>
    <text x="565" y="145" textAnchor="middle" fontSize="8.4" fill="#334155">
      ΔS &gt; 0 when: solid→liquid→gas, T rises, or Δn_gas &gt; 0
    </text>

    {/* Gibbs Spontaneity Box */}
    <rect x="404" y="156" width="324" height="86" rx="5" fill="#F8FAFC" stroke="#64748B" />
    <text x="566" y="173" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#991B1B">
      Gibbs–Helmholtz Equation: ΔG° = ΔH° − TΔS°  (T in Kelvin!)
    </text>
    <text x="414" y="191" fontSize="8.7" fill="#166534" fontWeight="700">• ΔG° &lt; 0: Spontaneous forward (ice melts above 0 °C!)</text>
    <text x="414" y="207" fontSize="8.7" fill="#1D4ED8" fontWeight="700">• ΔG° = 0: Equilibrium (ice ⇌ water at 0 °C / 273.15 K)</text>
    <text x="414" y="223" fontSize="8.7" fill="#991B1B" fontWeight="700">• ΔG° &gt; 0: Non-spontaneous (ice will NOT melt below 0 °C)</text>
    <text x="566" y="237" textAnchor="middle" fontSize="8" fill="#475569">(Unit 6 textbook p. 25 omits T and reverses ice-melting ΔG signs — fixed above!)</text>
  </svg>
);
