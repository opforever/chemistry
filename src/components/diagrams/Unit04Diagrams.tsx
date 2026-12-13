import React from 'react';

export const Unit04MoleHubDiagram: React.FC = () => (
  <svg viewBox="0 0 760 320" className="w-full max-w-[720px] mx-auto" role="img" aria-label="The Central Mole Conversion Wheel connecting Mass, Particles, Gas Volume at STP and RTP, Gas Density, and Solution Molarity">
    <rect x="4" y="4" width="752" height="312" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="27" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      The Mole Conversion Wheel (Moles as the Universal Bridge)
    </text>

    {/* Center Hub: MOLES */}
    <circle cx="380" cy="166" r="52" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2" />
    <text x="380" y="160" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">MOLES</text>
    <text x="380" y="179" textAnchor="middle" fontSize="12" fontWeight="600" fill="#DBEAFE">n (mol)</text>

    {/* Top-Left Box: MASS */}
    <rect x="24" y="46" width="215" height="92" rx="6" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.5" />
    <rect x="24" y="46" width="215" height="24" rx="5" fill="#FEF3C7" />
    <text x="131" y="62" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">Mass of Substance (m, g)</text>
    <text x="131" y="84" textAnchor="middle" fontSize="10.5" fill="#1E293B">n = m / M  (m = n × M)</text>
    <text x="131" y="103" textAnchor="middle" fontSize="9.5" fill="#475569">M = molar mass in g mol⁻¹</text>
    <text x="131" y="121" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#92400E">1 mol H₂O = 18.015 g · NaCl = 58.5 g</text>

    {/* Arrows Mass <-> Moles */}
    <line x1="239" y1="88" x2="332" y2="136" stroke="#B45309" strokeWidth="1.8" />
    <polygon points="326,138 335,138 331,130" fill="#B45309" />
    <line x1="326" y1="149" x2="239" y2="104" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 2" />
    <polygon points="245,102 236,102 241,110" fill="#64748B" />
    <text x="275" y="102" fontSize="9.5" fontWeight="700" fill="#92400E">÷ M</text>
    <text x="268" y="138" fontSize="9.5" fontWeight="700" fill="#475569">× M</text>

    {/* Top-Right Box: PARTICLES */}
    <rect x="521" y="46" width="215" height="92" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.5" />
    <rect x="521" y="46" width="215" height="24" rx="5" fill="#DCFCE7" />
    <text x="628" y="62" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#166534">Representative Particles (N)</text>
    <text x="628" y="84" textAnchor="middle" fontSize="10.5" fill="#1E293B">n = N / Nₐ  (N = n × Nₐ)</text>
    <text x="628" y="103" textAnchor="middle" fontSize="9.5" fill="#475569">Nₐ = 6.022 × 10²³ mol⁻¹</text>
    <text x="628" y="121" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#166534">Atoms · Molecules · Ions · Formula Units</text>

    {/* Arrows Particles <-> Moles */}
    <line x1="521" y1="88" x2="428" y2="136" stroke="#166534" strokeWidth="1.8" />
    <polygon points="434,138 425,138 429,130" fill="#166534" />
    <line x1="434" y1="149" x2="521" y2="104" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 2" />
    <polygon points="515,102 524,102 519,110" fill="#64748B" />
    <text x="466" y="102" fontSize="9.5" fontWeight="700" fill="#166534">÷ Nₐ</text>
    <text x="472" y="138" fontSize="9.5" fontWeight="700" fill="#475569">× Nₐ</text>

    {/* Bottom-Left Box: GAS VOLUME & DENSITY */}
    <rect x="24" y="194" width="215" height="106" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
    <rect x="24" y="194" width="215" height="24" rx="5" fill="#DBEAFE" />
    <text x="131" y="210" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">Gas Volume (V, dm³)</text>
    <text x="131" y="232" textAnchor="middle" fontSize="10.2" fill="#1E293B">STP (0 °C, 1 atm): Vₘ = 22.414 dm³/mol</text>
    <text x="131" y="250" textAnchor="middle" fontSize="10.2" fill="#1E293B">RTP (25 °C, 1 atm): Vₘ = 24.0 dm³/mol</text>
    <text x="131" y="269" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">n = V / Vₘ   |   M = dₛₜₚ × 22.414</text>
    <text x="131" y="287" textAnchor="middle" fontSize="9.2" fill="#475569">(1 dm³ = 1 L = 1000 cm³)</text>

    {/* Arrows Gas <-> Moles */}
    <line x1="239" y1="242" x2="332" y2="196" stroke="#1D4ED8" strokeWidth="1.8" />
    <polygon points="326,193 335,194 330,202" fill="#1D4ED8" />
    <line x1="326" y1="184" x2="239" y2="228" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 2" />
    <polygon points="245,230 236,230 241,222" fill="#64748B" />
    <text x="275" y="205" fontSize="9.5" fontWeight="700" fill="#1E3A8A">÷ Vₘ</text>
    <text x="272" y="242" fontSize="9.5" fontWeight="700" fill="#475569">× Vₘ</text>

    {/* Bottom-Right Box: SOLUTION MOLARITY */}
    <rect x="521" y="194" width="215" height="106" rx="6" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.5" />
    <rect x="521" y="194" width="215" height="24" rx="5" fill="#FEE2E2" />
    <text x="628" y="210" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#991B1B">Solution Concentration (M)</text>
    <text x="628" y="233" textAnchor="middle" fontSize="10.5" fill="#1E293B">n = M × V(dm³) = (M × V(cm³)) / 1000</text>
    <text x="628" y="253" textAnchor="middle" fontSize="10" fill="#475569">M = Molarity (mol dm⁻³)</text>
    <text x="628" y="272" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Titration Ratio: M₁V₁ / n₁ = M₂V₂ / n₂</text>
    <text x="628" y="289" textAnchor="middle" fontSize="9.2" fill="#475569">Units of V₁ &amp; V₂ cancel if identical</text>

    {/* Arrows Solution <-> Moles */}
    <line x1="521" y1="242" x2="428" y2="196" stroke="#991B1B" strokeWidth="1.8" />
    <polygon points="434,193 425,194 430,202" fill="#991B1B" />
    <line x1="434" y1="184" x2="521" y2="228" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 2" />
    <polygon points="515,230 524,230 519,222" fill="#64748B" />
    <text x="456" y="204" fontSize="9.5" fontWeight="700" fill="#991B1B">M × V</text>
    <text x="458" y="242" fontSize="9.5" fontWeight="700" fill="#475569">÷ M</text>

    {/* Footer note */}
    <text x="380" y="308" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155">
      Golden Rule: Never convert directly from Mass(A) → Mass(B); ALWAYS pass through the Moles hub via the balanced equation ratio!
    </text>
  </svg>
);

export const Unit04StoichBridgeDiagram: React.FC = () => (
  <svg viewBox="0 0 760 280" className="w-full max-w-[720px] mx-auto" role="img" aria-label="Four-level stoichiometric reading of a balanced chemical equation and the reactant-to-product mole bridge">
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="26" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Balanced Chemical Equation: 4 Quantitative Levels &amp; Stoichiometric Bridge
    </text>

    {/* Top Table: 2H2 + O2 -> 2H2O(g) */}
    <rect x="24" y="40" width="712" height="118" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <rect x="24" y="40" width="712" height="26" rx="5" fill="#EFF6FF" />
    <text x="115" y="57" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">Interpretation Level</text>
    <text x="300" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">2 H₂(g)</text>
    <text x="395" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">+</text>
    <text x="480" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">1 O₂(g)</text>
    <text x="565" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">→</text>
    <text x="655" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">2 H₂O(g)</text>

    <line x1="24" y1="88" x2="736" y2="88" stroke="#E2E8F0" />
    <text x="115" y="81" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">1. Moles (Coefficients)</text>
    <text x="300" y="81" textAnchor="middle" fontSize="10" fill="#1E293B">2 mol</text>
    <text x="480" y="81" textAnchor="middle" fontSize="10" fill="#1E293B">1 mol</text>
    <text x="655" y="81" textAnchor="middle" fontSize="10" fontWeight="600" fill="#166534">2 mol</text>

    <line x1="24" y1="111" x2="736" y2="111" stroke="#E2E8F0" />
    <text x="115" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">2. Molecules (Nₐ)</text>
    <text x="300" y="104" textAnchor="middle" fontSize="9.8" fill="#1E293B">2 × 6.022×10²³</text>
    <text x="480" y="104" textAnchor="middle" fontSize="9.8" fill="#1E293B">1 × 6.022×10²³</text>
    <text x="655" y="104" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#166534">2 × 6.022×10²³</text>

    <line x1="24" y1="134" x2="736" y2="134" stroke="#E2E8F0" />
    <text x="115" y="127" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">3. Mass (Conserved!)</text>
    <text x="300" y="127" textAnchor="middle" fontSize="10" fill="#1E293B">4.032 g (2×2.016)</text>
    <text x="480" y="127" textAnchor="middle" fontSize="10" fill="#1E293B">32.00 g</text>
    <text x="655" y="127" textAnchor="middle" fontSize="10" fontWeight="600" fill="#166534">36.03 g (Total Conserved)</text>

    <text x="115" y="149" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">4. Gas Volume (STP)</text>
    <text x="300" y="149" textAnchor="middle" fontSize="9.8" fill="#1E293B">2 × 22.414 dm³</text>
    <text x="480" y="149" textAnchor="middle" fontSize="9.8" fill="#1E293B">1 × 22.414 dm³</text>
    <text x="655" y="149" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#166534">2 × 22.414 dm³ (3→2 vols)</text>

    {/* Bottom 4-Step Pipeline: aA -> bB */}
    <text x="380" y="177" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      Universal 3-Step Stoichiometric Roadmap (for balanced equation: a A + ... → b B + ...)
    </text>

    <rect x="28" y="190" width="150" height="68" rx="6" fill="#FEF3C7" stroke="#B45309" />
    <text x="103" y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">Given Species A</text>
    <text x="103" y="227" textAnchor="middle" fontSize="9.5" fill="#1E293B">Mass (g), Gas V (dm³),</text>
    <text x="103" y="242" textAnchor="middle" fontSize="9.5" fill="#1E293B">Particles, or M₁V₁</text>

    <line x1="178" y1="224" x2="210" y2="224" stroke="#0F172A" strokeWidth="2" />
    <polygon points="208,220 216,224 208,228" fill="#0F172A" />

    <rect x="218" y="190" width="145" height="68" rx="6" fill="#DBEAFE" stroke="#1E3A8A" />
    <text x="290" y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">Step 1: Find n(A)</text>
    <text x="290" y="227" textAnchor="middle" fontSize="9.5" fill="#1E293B">n(A) = m/M = V/Vₘ</text>
    <text x="290" y="242" textAnchor="middle" fontSize="9.5" fill="#1E293B">= N/Nₐ = M×V(dm³)</text>

    <line x1="363" y1="224" x2="395" y2="224" stroke="#0F172A" strokeWidth="2" />
    <polygon points="393,220 401,224 393,228" fill="#0F172A" />

    <rect x="403" y="190" width="152" height="68" rx="6" fill="#DCFCE7" stroke="#166534" />
    <text x="479" y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#166534">Step 2: Mole Ratio</text>
    <text x="479" y="228" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">n(B) = (b / a) × n(A)</text>
    <text x="479" y="244" textAnchor="middle" fontSize="9.2" fill="#475569">Use balanced coefficients</text>

    <line x1="555" y1="224" x2="587" y2="224" stroke="#0F172A" strokeWidth="2" />
    <polygon points="585,220 593,224 585,228" fill="#0F172A" />

    <rect x="595" y="190" width="138" height="68" rx="6" fill="#F3E8FF" stroke="#6B21A8" />
    <text x="664" y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6B21A8">Step 3: Target B</text>
    <text x="664" y="227" textAnchor="middle" fontSize="9.5" fill="#1E293B">m(B) = n(B) × M(B)</text>
    <text x="664" y="242" textAnchor="middle" fontSize="9.5" fill="#1E293B">or V(B) = n(B) × Vₘ</text>
  </svg>
);

export const Unit04LimitingYieldDiagram: React.FC = () => (
  <svg viewBox="0 0 760 270" className="w-full max-w-[720px] mx-auto" role="img" aria-label="Limiting vs Excess Reactant particle model and Theoretical vs Actual Percentage Yield comparison">
    <rect x="4" y="4" width="752" height="262" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Limiting Reactant (2H₂ + O₂ → 2H₂O) &amp; Percentage Yield Efficiency
    </text>

    {/* Left Panel: Limiting vs Excess Particle Diagram */}
    <rect x="20" y="40" width="420" height="214" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="230" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      Molecular View: Equal Moles Fed (4 H₂ + 4 O₂)
    </text>

    {/* Before Reaction */}
    <rect x="34" y="72" width="175" height="128" rx="5" fill="#F8FAFC" stroke="#94A3B8" />
    <text x="121" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">Before Reaction</text>
    {/* 4 H2 molecules (small blue pairs) */}
    {[0, 1, 2, 3].map((i) => (
      <g key={`h2-${i}`} transform={`translate(${54 + i * 38}, 105)`}>
        <circle cx="0" cy="0" r="6.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
        <circle cx="11" cy="0" r="6.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
        <text x="5.5" y="16" textAnchor="middle" fontSize="8" fill="#1E3A8A">H₂</text>
      </g>
    ))}
    {/* 4 O2 molecules (red pairs) */}
    {[0, 1, 2, 3].map((i) => (
      <g key={`o2-${i}`} transform={`translate(${53 + i * 38}, 152)`}>
        <circle cx="0" cy="0" r="8" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.3" />
        <circle cx="13" cy="0" r="8" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.3" />
        <text x="6.5" y="19" textAnchor="middle" fontSize="8" fill="#991B1B">O₂</text>
      </g>
    ))}

    {/* Arrow */}
    <line x1="215" y1="136" x2="244" y2="136" stroke="#0F172A" strokeWidth="2.2" />
    <polygon points="242,131 251,136 242,141" fill="#0F172A" />

    {/* After Reaction */}
    <rect x="252" y="72" width="175" height="128" rx="5" fill="#F8FAFC" stroke="#166534" />
    <text x="339" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#166534">After Reaction</text>
    {/* 4 H2O molecules */}
    {[0, 1, 2, 3].map((i) => (
      <g key={`h2o-${i}`} transform={`translate(${274 + i * 39}, 110)`}>
        <circle cx="0" cy="0" r="8" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.2" />
        <circle cx="-7" cy="8" r="5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.1" />
        <circle cx="7" cy="8" r="5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.1" />
        <text x="0" y="23" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="#166534">H₂O</text>
      </g>
    ))}
    {/* 2 Excess O2 remaining */}
    {[0, 1].map((i) => (
      <g key={`exo2-${i}`} transform={`translate(${295 + i * 68}, 158)`}>
        <circle cx="0" cy="0" r="8" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.3" strokeDasharray="2 1" />
        <circle cx="13" cy="0" r="8" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.3" strokeDasharray="2 1" />
        <text x="6.5" y="18" textAnchor="middle" fontSize="8" fontWeight="700" fill="#B45309">Excess O₂</text>
      </g>
    ))}

    <text x="230" y="218" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#991B1B">
      H₂ is completely consumed → Limiting Reactant (fixes max 4 H₂O)
    </text>
    <text x="230" y="236" textAnchor="middle" fontSize="9.5" fill="#475569">
      2 O₂ remain unreacted (Excess Reactant). Shortcut: compare n / coeff!
    </text>

    {/* Right Panel: Theoretical vs Actual Yield */}
    <rect x="454" y="40" width="286" height="214" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="597" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#166534">
      Percentage Yield = (Actual / Theoretical) × 100
    </text>

    {/* Theoretical Bar */}
    <text x="472" y="92" fontSize="10" fontWeight="700" fill="#1E3A8A">Theoretical Yield (Calculated Max = 100%)</text>
    <rect x="472" y="99" width="248" height="24" rx="4" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="596" y="115" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">1.06 g NaNO₃ (100% Stoichiometric)</text>

    {/* Actual Bar */}
    <text x="472" y="146" fontSize="10" fontWeight="700" fill="#166534">Actual Yield (Isolated in Lab = 75.5%)</text>
    <rect x="472" y="153" width="187" height="24" rx="4" fill="#DCFCE7" stroke="#166534" strokeWidth="1.2" />
    <rect x="659" y="153" width="61" height="24" rx="3" fill="#FEE2E2" stroke="#991B1B" strokeDasharray="3 2" />
    <text x="565" y="169" textAnchor="middle" fontSize="10" fontWeight="700" fill="#166534">0.80 g Obtained</text>
    <text x="689" y="169" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#991B1B">Loss</text>

    <text x="472" y="198" fontSize="9.3" fontWeight="700" fill="#92400E">Why Actual Yield &lt; Theoretical Yield:</text>
    <text x="472" y="213" fontSize="9.1" fill="#334155">1. Reversible reaction / incomplete conversion</text>
    <text x="472" y="227" fontSize="9.1" fill="#334155">2. Competing side reactions form by-products</text>
    <text x="472" y="241" fontSize="9.1" fill="#334155">3. Losses during filtration, drying, or transfer</text>
  </svg>
);
