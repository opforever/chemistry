import React from 'react';

export const Unit05VaporPressureBoilDiagram: React.FC = () => (
  <svg viewBox="0 0 760 285" className="w-full max-w-[720px] mx-auto" role="img" aria-label="Vapor pressure vs temperature curves for diethyl ether, ethanol, and water showing normal boiling points and pressure effects">
    <rect x="4" y="4" width="752" height="277" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Vapor Pressure Curves, Boiling Point &amp; Surface Tension Force Balance
    </text>

    {/* Left: Graph */}
    <rect x="20" y="38" width="465" height="228" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="252" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
      Vapor Pressure vs. Temperature (External Pressure Controls Boiling Point)
    </text>

    {/* Axes */}
    <line x1="72" y1="226" x2="462" y2="226" stroke="#334155" strokeWidth="1.5" />
    <line x1="72" y1="70" x2="72" y2="226" stroke="#334155" strokeWidth="1.5" />
    <text x="267" y="254" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">Temperature (°C)</text>
    <text x="36" y="150" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155" transform="rotate(-90 36 150)">Vapor Pressure (torr)</text>

    {/* 760 torr line */}
    <line x1="72" y1="96" x2="455" y2="96" stroke="#991B1B" strokeWidth="1.3" strokeDasharray="5 3" />
    <text x="68" y="99" textAnchor="end" fontSize="9.2" fontWeight="700" fill="#991B1B">760</text>
    <text x="453" y="91" textAnchor="end" fontSize="8.8" fontWeight="700" fill="#991B1B">1 atm (Sea Level)</text>

    {/* 323 torr Everest line */}
    <line x1="72" y1="164" x2="455" y2="164" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
    <text x="68" y="167" textAnchor="end" fontSize="8.8" fill="#475569">323</text>
    <text x="155" y="159" fontSize="8.3" fill="#475569">Everest (Water boils at 69 °C)</text>

    {/* Curves */}
    {/* Diethyl ether (weakest IMF -> boils 34.6°C, mapped to x=180) */}
    <path d="M 76 196 Q 135 162, 180 96 L 195 72" fill="none" stroke="#B45309" strokeWidth="2.4" />
    <text x="165" y="80" fontSize="9.3" fontWeight="700" fill="#B45309">Diethyl Ether (34.6 °C)</text>

    {/* Ethanol (H-bonds, 1 per molecule -> boils 78.3°C, x=305) */}
    <path d="M 76 218 Q 210 202, 305 96 L 325 74" fill="none" stroke="#166534" strokeWidth="2.4" />
    <text x="275" y="81" fontSize="9.3" fontWeight="700" fill="#166534">Ethanol (78.3 °C)</text>

    {/* Water (extensive 3D H-bonding -> boils 100°C, x=395) */}
    <path d="M 76 222 Q 260 218, 345 164 Q 375 136, 395 96 L 414 74" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
    <text x="385" y="81" fontSize="9.3" fontWeight="700" fill="#1D4ED8">Water (100 °C)</text>

    {/* Dots at normal bp */}
    <circle cx="180" cy="96" r="4" fill="#B45309" />
    <circle cx="305" cy="96" r="4" fill="#166534" />
    <circle cx="395" cy="96" r="4" fill="#1D4ED8" />
    <circle cx="345" cy="164" r="3.5" fill="#1D4ED8" />

    {/* X ticks */}
    <text x="72" y="239" textAnchor="middle" fontSize="8.8" fill="#475569">0</text>
    <text x="148" y="239" textAnchor="middle" fontSize="8.8" fill="#475569">25</text>
    <text x="224" y="239" textAnchor="middle" fontSize="8.8" fill="#475569">50</text>
    <text x="305" y="239" textAnchor="middle" fontSize="8.8" fill="#475569">78</text>
    <text x="395" y="239" textAnchor="middle" fontSize="8.8" fill="#475569">100</text>
    <text x="448" y="239" textAnchor="middle" fontSize="8.8" fill="#475569">120°C</text>

    {/* Right: Surface Tension & Dynamic Equilibrium Insets */}
    <rect x="498" y="38" width="242" height="110" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="619" y="55" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#166534">
      Unbalanced Force → Surface Tension
    </text>
    {/* Liquid surface */}
    <rect x="520" y="74" width="198" height="58" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
    {/* Bulk molecule */}
    <circle cx="574" cy="108" r="7" fill="#1D4ED8" />
    <line x1="574" y1="92" x2="574" y2="124" stroke="#0F172A" strokeWidth="1.3" />
    <line x1="558" y1="108" x2="590" y2="108" stroke="#0F172A" strokeWidth="1.3" />
    <text x="574" y="143" textAnchor="middle" fontSize="8.5" fill="#1E3A8A">Bulk: Net force = 0</text>

    {/* Surface molecule */}
    <circle cx="666" cy="74" r="7" fill="#991B1B" />
    <line x1="650" y1="74" x2="682" y2="74" stroke="#991B1B" strokeWidth="1.4" />
    <line x1="666" y1="74" x2="666" y2="96" stroke="#991B1B" strokeWidth="2.2" />
    <polygon points="662,94 666,102 670,94" fill="#991B1B" />
    <text x="666" y="143" textAnchor="middle" fontSize="8.5" fill="#991B1B">Surface: Inward pull</text>

    {/* Bottom-right: Dynamic Equilibrium Box */}
    <rect x="498" y="156" width="242" height="110" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="619" y="174" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#B45309">
      Vacuum Distillation &amp; Murree/Everest
    </text>
    <text x="510" y="193" fontSize="9.2" fill="#1E293B">• Strong IMF → Low Pᵥₐₚ → High B.P.</text>
    <text x="510" y="209" fontSize="9.2" fill="#1E293B">• Pressure cooker (1489 torr): 120 °C</text>
    <text x="510" y="225" fontSize="9.2" fill="#1E293B">• Vacuum (50 torr): Glycerine boils</text>
    <text x="519" y="238" fontSize="9.2" fill="#166534" fontWeight="600">at 210 °C instead of 290 °C (no decomp.)</text>
    <text x="510" y="255" fontSize="8.8" fontWeight="700" fill="#991B1B">Correct 20 °C Water Pᵥₐₚ = 17.54 torr!</text>
  </svg>
);

export const Unit05PhaseEnergeticsDiagram: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full max-w-[720px] mx-auto" role="img" aria-label="Heating curve and particle spacing comparing Molar Heat of Fusion vs Molar Heat of Vaporization of water and role in polar glaciers">
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Particle-Level Energetics: Why ΔHᵥ (+40.7 kJ/mol) ≫ ΔH_f (+6.02 kJ/mol)
    </text>

    {/* Left: Heating Curve of Water */}
    <rect x="20" y="38" width="445" height="222" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <line x1="65" y1="226" x2="445" y2="226" stroke="#334155" strokeWidth="1.4" />
    <line x1="65" y1="54" x2="65" y2="226" stroke="#334155" strokeWidth="1.4" />
    <text x="255" y="249" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">Heat Energy Added (q, kJ mol⁻¹)</text>
    <text x="34" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155" transform="rotate(-90 34 142)">Temperature (°C)</text>

    {/* Curve segments */}
    <polyline points="72,218 106,182 152,182 222,102 415,102 442,68" fill="none" stroke="#1E3A8A" strokeWidth="2.8" />
    <circle cx="106" cy="182" r="3.5" fill="#1D4ED8" />
    <circle cx="152" cy="182" r="3.5" fill="#1D4ED8" />
    <circle cx="222" cy="102" r="3.5" fill="#991B1B" />
    <circle cx="415" cy="102" r="3.5" fill="#991B1B" />

    {/* T ticks */}
    <text x="58" y="185" textAnchor="end" fontSize="9.2" fontWeight="700" fill="#1D4ED8">0 °C</text>
    <text x="58" y="105" textAnchor="end" fontSize="9.2" fontWeight="700" fill="#991B1B">100 °C</text>

    {/* Brackets / Labels for Plateaus */}
    <line x1="106" y1="194" x2="152" y2="194" stroke="#166534" strokeWidth="2" />
    <text x="129" y="210" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#166534">ΔH_f = +6.02</text>
    <text x="129" y="173" textAnchor="middle" fontSize="8.8" fill="#166534">Ice → Water</text>

    <line x1="222" y1="115" x2="415" y2="115" stroke="#991B1B" strokeWidth="2" />
    <text x="318" y="131" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">ΔHᵥ = +40.7 kJ mol⁻¹ (6.8× longer!)</text>
    <text x="318" y="93" textAnchor="middle" fontSize="8.8" fill="#991B1B">Water → Steam (T constant; PE rises)</text>

    <text x="195" y="155" fontSize="8.5" fill="#334155" transform="rotate(-48 195 155)">KE ↑ (Liquid warms)</text>

    {/* Right: Particle View & Polar Ice Caps */}
    <rect x="478" y="38" width="262" height="106" rx="6" fill="#FFFFFF" stroke="#1D4ED8" />
    <text x="609" y="55" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#1E3A8A">
      What Heat Does to Particles (Constant T)
    </text>
    <text x="490" y="74" fontSize="9.2" fill="#1E293B"><tspan fontWeight="700" fill="#166534">• Fusion (ΔH_f):</tspan> Breaks ~15% of H-bonds;</text>
    <text x="498" y="88" fontSize="9" fill="#334155">spacing increases slightly; particles slide.</text>
    <text x="490" y="106" fontSize="9.2" fill="#1E293B"><tspan fontWeight="700" fill="#991B1B">• Vaporization (ΔHᵥ):</tspan> Breaks 100% of</text>
    <text x="498" y="120" fontSize="9" fill="#334155">IMFs; ~1700× volume leap; huge PE gain.</text>
    <text x="490" y="136" fontSize="8.8" fontWeight="700" fill="#1E3A8A">Average KE stays fixed during both plateaus!</text>

    <rect x="478" y="152" width="262" height="108" rx="6" fill="#EFF6FF" stroke="#1E3A8A" />
    <text x="609" y="170" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#1E3A8A">
      Glaciers &amp; Polar Ice Sheets (SLO B-68)
    </text>
    <text x="490" y="188" fontSize="9" fill="#1E293B">• Melting 1 kg ice absorbs 334 kJ without</text>
    <text x="498" y="201" fontSize="9" fill="#1E293B">raising T → slows rapid sea-level rise.</text>
    <text x="490" y="218" fontSize="9" fill="#1E293B">• Meltwater volume &amp; isotopic ice cores</text>
    <text x="498" y="231" fontSize="9" fill="#1E293B">quantify Earth’s past climate energy</text>
    <text x="498" y="244" fontSize="9" fill="#1E293B">and model future glacier retreat.</text>
  </svg>
);

export const Unit05CrystallineAmorphousDiagram: React.FC = () => (
  <svg viewBox="0 0 760 250" className="w-full max-w-[720px] mx-auto" role="img" aria-label="Comparison of Crystalline long-range order with planar cleavage versus Amorphous disordered structure">
    <rect x="4" y="4" width="752" height="242" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Crystalline Solids (Long-Range Order &amp; Cleavage Planes) vs. Amorphous Solids
    </text>

    {/* Left: Crystalline Solid */}
    <rect x="20" y="38" width="350" height="196" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.4" />
    <text x="195" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      Crystalline Solid (e.g., NaCl, Diamond, Quartz)
    </text>
    {/* Ordered 5x3 Lattice */}
    {[0, 1, 2].map((row) =>
      [0, 1, 2, 3, 4].map((col) => {
        const cx = 62 + col * 36;
        const cy = 84 + row * 32;
        const isCation = (row + col) % 2 === 0;
        return (
          <g key={`cryst-${row}-${col}`}>
            {col < 4 && <line x1={cx} y1={cy} x2={cx + 36} y2={cy} stroke="#CBD5E1" strokeWidth="1.3" />}
            {row < 2 && <line x1={cx} y1={cy} x2={cx} y2={cy + 32} stroke="#CBD5E1" strokeWidth="1.3" />}
            <circle cx={cx} cy={cy} r={isCation ? 7 : 10} fill={isCation ? '#DBEAFE' : '#DCFCE7'} stroke={isCation ? '#1D4ED8' : '#166534'} strokeWidth="1.4" />
          </g>
        );
      })
    )}
    {/* Flat cleavage plane cut line */}
    <line x1="152" y1="68" x2="152" y2="164" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 3" />
    <text x="242" y="88" fontSize="9.3" fontWeight="700" fill="#DC2626">Flat Cleavage Plane</text>
    <text x="242" y="102" fontSize="8.8" fill="#334155">Splits along clean</text>
    <text x="242" y="115" fontSize="8.8" fill="#334155">flat planes (fixed angles;</text>
    <text x="242" y="128" fontSize="8.8" fill="#991B1B" fontWeight="600">NOT "bent"!)</text>

    <text x="34" y="182" fontSize="9.4" fill="#1E293B">• <tspan fontWeight="700">Sharp melting point</tspan> (identical bond energies)</text>
    <text x="34" y="198" fontSize="9.4" fill="#1E293B">• <tspan fontWeight="700">Anisotropic</tspan> &amp; true solids with geometric habit</text>
    <text x="34" y="214" fontSize="9.4" fill="#1E293B">• <tspan fontWeight="700">NaCl habit:</tspan> Cubic (pure H₂O) → Octahedral (10% urea)</text>

    {/* Right: Amorphous Solid */}
    <rect x="390" y="38" width="350" height="196" rx="6" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.4" />
    <text x="565" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">
      Amorphous Solid (e.g., Glass, Plastics, Rubber)
    </text>
    {/* Random Network */}
    <path d="M 432 92 L 468 80 L 502 104 L 474 134 L 440 124 Z" fill="none" stroke="#94A3B8" strokeWidth="1.4" />
    <path d="M 502 104 L 542 86 L 566 118 L 526 146 L 474 134" fill="none" stroke="#94A3B8" strokeWidth="1.4" />
    <path d="M 566 118 L 605 94 L 598 142 L 550 155 L 526 146" fill="none" stroke="#94A3B8" strokeWidth="1.4" />
    {[
      [432, 92], [468, 80], [502, 104], [474, 134], [440, 124],
      [542, 86], [566, 118], [526, 146], [605, 94], [598, 142], [550, 155],
    ].map(([cx, cy], idx) => (
      <circle key={`am-${idx}`} cx={cx} cy={cy} r={idx % 2 === 0 ? 7.5 : 5.5} fill="#FEF3C7" stroke="#B45309" strokeWidth="1.3" />
    ))}
    <text x="625" y="100" fontSize="9.3" fontWeight="700" fill="#92400E">No Cleavage Plane</text>
    <text x="625" y="114" fontSize="8.8" fill="#334155">Irregular / curved</text>
    <text x="625" y="127" fontSize="8.8" fill="#334155">conchoidal fracture</text>
    <text x="625" y="140" fontSize="8.8" fill="#334155">on impact</text>

    <text x="404" y="182" fontSize="9.4" fill="#1E293B">• <tspan fontWeight="700">No sharp melting point:</tspan> softens over T range</text>
    <text x="404" y="198" fontSize="9.4" fill="#1E293B">• <tspan fontWeight="700">Isotropic</tspan> (supercooled liquids; tiny local crystallites)</text>
    <text x="404" y="214" fontSize="9.4" fill="#1E293B">• Formed by <tspan fontWeight="700">rapid cooling</tspan> (no time for 3D ordering)</text>
  </svg>
);
