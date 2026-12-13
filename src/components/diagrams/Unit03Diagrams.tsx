import React from 'react';

export const Unit03EnBondScaleDiagram: React.FC = () => (
  <svg viewBox="0 0 760 255" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Pauling electronegativity bond-type scale and dipole cancellation in CO2, BF3, and H2O">
    <rect x="4" y="4" width="752" height="247" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Pauling ΔEN Bond-Type Continuum &amp; Molecular Symmetry Dipole Cancellation
    </text>

    {/* Top Scale Bar */}
    <rect x="30" y="42" width="210" height="24" rx="4" fill="#DCFCE7" stroke="#166534" />
    <rect x="240" y="42" width="270" height="24" fill="#DBEAFE" stroke="#1E3A8A" />
    <rect x="510" y="42" width="220" height="24" rx="4" fill="#FEE2E2" stroke="#991B1B" />
    <text x="135" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#166534">
      Non-Polar Covalent (0 – 0.4)
    </text>
    <text x="375" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
      Polar Covalent (0.4 – 1.7)
    </text>
    <text x="620" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#991B1B">
      Predominantly Ionic (&gt; 1.7)
    </text>
    <text x="135" y="81" textAnchor="middle" fontSize="9.5" fill="#475569">
      Cl₂ (ΔEN=0), C–H (ΔEN=0.35)
    </text>
    <text x="375" y="81" textAnchor="middle" fontSize="9.5" fill="#475569">
      H–Cl (0.96), O–H (1.24), H–F (1.78*)
    </text>
    <text x="620" y="81" textAnchor="middle" fontSize="9.5" fill="#475569">
      NaCl (2.23), CsF (3.19) · SI unit: C·m
    </text>

    {/* Three Dipole Boxes */}
    {/* CO2 */}
    <rect x="20" y="98" width="230" height="140" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="135" y="117" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      CO₂ (Linear, 180° → μ = 0)
    </text>
    <circle cx="62" cy="158" r="16" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.5" />
    <text x="62" y="162" textAnchor="middle" fontSize="11" fontWeight="700">O</text>
    <line x1="78" y1="158" x2="119" y2="158" stroke="#0F172A" strokeWidth="2.4" />
    <circle cx="135" cy="158" r="16" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
    <text x="135" y="162" textAnchor="middle" fontSize="11" fontWeight="700">C</text>
    <line x1="151" y1="158" x2="192" y2="158" stroke="#0F172A" strokeWidth="2.4" />
    <circle cx="208" cy="158" r="16" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.5" />
    <text x="208" y="162" textAnchor="middle" fontSize="11" fontWeight="700">O</text>
    {/* Dipole arrows */}
    <line x1="122" y1="186" x2="66" y2="186" stroke="#DC2626" strokeWidth="2" />
    <polygon points="68,182 59,186 68,190" fill="#DC2626" />
    <line x1="148" y1="186" x2="204" y2="186" stroke="#DC2626" strokeWidth="2" />
    <polygon points="202,182 211,186 202,190" fill="#DC2626" />
    <text x="135" y="210" textAnchor="middle" fontSize="9.5" fill="#334155">Equal &amp; opposite bond dipoles cancel</text>
    <text x="135" y="226" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">Non-polar molecule (polar bonds)</text>

    {/* BF3 */}
    <rect x="265" y="98" width="230" height="140" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="380" y="117" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      BF₃ (Trigonal Planar, 120° → μ = 0)
    </text>
    <line x1="380" y1="168" x2="380" y2="132" stroke="#0F172A" strokeWidth="2" />
    <line x1="380" y1="168" x2="345" y2="192" stroke="#0F172A" strokeWidth="2" />
    <line x1="380" y1="168" x2="415" y2="192" stroke="#0F172A" strokeWidth="2" />
    <circle cx="380" cy="168" r="13" fill="#FEF3C7" stroke="#92400E" />
    <text x="380" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700">B</text>
    <circle cx="380" cy="130" r="11" fill="#DCFCE7" stroke="#166534" />
    <text x="380" y="134" textAnchor="middle" fontSize="10" fontWeight="700">F</text>
    <circle cx="342" cy="195" r="11" fill="#DCFCE7" stroke="#166534" />
    <text x="342" y="199" textAnchor="middle" fontSize="10" fontWeight="700">F</text>
    <circle cx="418" cy="195" r="11" fill="#DCFCE7" stroke="#166534" />
    <text x="418" y="199" textAnchor="middle" fontSize="10" fontWeight="700">F</text>
    <text x="380" y="218" textAnchor="middle" fontSize="9.5" fill="#334155">3 planar vectors at 120° sum to zero</text>
    <text x="380" y="231" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">Non-polar molecule (0 D)</text>

    {/* H2O & NH3 */}
    <rect x="510" y="98" width="230" height="140" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="625" y="117" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#991B1B">
      H₂O (Bent, 104.5° → μ = 1.85 D)
    </text>
    <circle cx="625" cy="150" r="15" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.5" />
    <text x="625" y="154" textAnchor="middle" fontSize="11" fontWeight="700">O</text>
    <line x1="613" y1="160" x2="585" y2="188" stroke="#0F172A" strokeWidth="2.2" />
    <line x1="637" y1="160" x2="665" y2="188" stroke="#0F172A" strokeWidth="2.2" />
    <circle cx="581" cy="192" r="10" fill="#EFF6FF" stroke="#1E3A8A" />
    <text x="581" y="196" textAnchor="middle" fontSize="10" fontWeight="700">H</text>
    <circle cx="669" cy="192" r="10" fill="#EFF6FF" stroke="#1E3A8A" />
    <text x="669" y="196" textAnchor="middle" fontSize="10" fontWeight="700">H</text>
    <line x1="625" y1="196" x2="625" y2="128" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="3 2" />
    <polygon points="621,132 625,123 629,132" fill="#DC2626" />
    <text x="625" y="216" textAnchor="middle" fontSize="9.5" fill="#334155">Lone pairs break symmetry → dipoles add</text>
    <text x="625" y="230" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">Polar (6.17 × 10⁻³⁰ C·m)</text>
  </svg>
);

export const Unit03VseprDiagram: React.FC = () => (
  <svg viewBox="0 0 760 285" className="w-full max-w-[700px] mx-auto" role="img" aria-label="VSEPR molecular shapes and bond angles from linear AB2 to octahedral AB6 and lone-pair compression">
    <rect x="4" y="4" width="752" height="277" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      VSEPR Electron-Domain Geometries, Lone-Pair Repulsion &amp; Bond Angle Compression
    </text>

    {[
      { x: 18, y: 40, title: 'BeCl₂ / CO₂ (AX₂)', angle: '180° · Linear', lp: '0 LP', col: '#1E3A8A' },
      { x: 202, y: 40, title: 'BF₃ / NO₃⁻ (AX₃)', angle: '120° · Trig. Planar', lp: '0 LP', col: '#1E3A8A' },
      { x: 386, y: 40, title: 'CH₄ / NH₄⁺ (AX₄)', angle: '109.5° · Tetrahedral', lp: '0 LP', col: '#166534' },
      { x: 570, y: 40, title: 'NH₃ (AX₃E)', angle: '107° · Trig. Pyramidal', lp: '1 LP', col: '#92400E' },
    ].map((c, idx) => (
      <g key={c.title}>
        <rect x={c.x} y={c.y} width="172" height="110" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
        <text x={c.x + 86} y={c.y + 18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={c.col}>
          {c.title}
        </text>
        {idx === 0 && (
          <g>
            <line x1={c.x + 35} y1={c.y + 56} x2={c.x + 137} y2={c.y + 56} stroke="#334155" strokeWidth="2.2" />
            <circle cx={c.x + 86} cy={c.y + 56} r="10" fill="#DBEAFE" stroke="#1E3A8A" />
            <circle cx={c.x + 35} cy={c.y + 56} r="8" fill="#1E3A8A" />
            <circle cx={c.x + 137} cy={c.y + 56} r="8" fill="#1E3A8A" />
          </g>
        )}
        {idx === 1 && (
          <g>
            <line x1={c.x + 86} y1={c.y + 58} x2={c.x + 86} y2={c.y + 30} stroke="#334155" strokeWidth="2" />
            <line x1={c.x + 86} y1={c.y + 58} x2={c.x + 56} y2={c.y + 76} stroke="#334155" strokeWidth="2" />
            <line x1={c.x + 86} y1={c.y + 58} x2={c.x + 116} y2={c.y + 76} stroke="#334155" strokeWidth="2" />
            <circle cx={c.x + 86} cy={c.y + 58} r="10" fill="#DBEAFE" stroke="#1E3A8A" />
            <circle cx={c.x + 86} cy={c.y + 30} r="7" fill="#1E3A8A" />
            <circle cx={c.x + 56} cy={c.y + 76} r="7" fill="#1E3A8A" />
            <circle cx={c.x + 116} cy={c.y + 76} r="7" fill="#1E3A8A" />
          </g>
        )}
        {idx === 2 && (
          <g>
            <line x1={c.x + 86} y1={c.y + 56} x2={c.x + 86} y2={c.y + 28} stroke="#334155" strokeWidth="2" />
            <line x1={c.x + 86} y1={c.y + 56} x2={c.x + 55} y2={c.y + 72} stroke="#334155" strokeWidth="2" />
            <line x1={c.x + 86} y1={c.y + 56} x2={c.x + 117} y2={c.y + 72} stroke="#334155" strokeWidth="2" />
            <line x1={c.x + 86} y1={c.y + 56} x2={c.x + 92} y2={c.y + 82} stroke="#334155" strokeWidth="1.6" strokeDasharray="3 2" />
            <circle cx={c.x + 86} cy={c.y + 56} r="10" fill="#DCFCE7" stroke="#166534" />
            <circle cx={c.x + 86} cy={c.y + 28} r="7" fill="#166534" />
            <circle cx={c.x + 55} cy={c.y + 72} r="7" fill="#166534" />
            <circle cx={c.x + 117} cy={c.y + 72} r="7" fill="#166534" />
            <circle cx={c.x + 92} cy={c.y + 82} r="6" fill="#166534" />
          </g>
        )}
        {idx === 3 && (
          <g>
            <ellipse cx={c.x + 86} cy={c.y + 36} rx="11" ry="8" fill="#FEF3C7" stroke="#D97706" strokeDasharray="3 2" />
            <text x={c.x + 86} y={c.y + 39} textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400E">••</text>
            <line x1={c.x + 86} y1={c.y + 58} x2={c.x + 56} y2={c.y + 78} stroke="#334155" strokeWidth="2" />
            <line x1={c.x + 86} y1={c.y + 58} x2={c.x + 116} y2={c.y + 78} stroke="#334155" strokeWidth="2" />
            <line x1={c.x + 86} y1={c.y + 58} x2={c.x + 88} y2={c.y + 82} stroke="#334155" strokeWidth="1.6" strokeDasharray="3 2" />
            <circle cx={c.x + 86} cy={c.y + 58} r="10" fill="#FEF3C7" stroke="#92400E" />
            <circle cx={c.x + 56} cy={c.y + 78} r="7" fill="#92400E" />
            <circle cx={c.x + 116} cy={c.y + 78} r="7" fill="#92400E" />
            <circle cx={c.x + 88} cy={c.y + 82} r="6" fill="#92400E" />
          </g>
        )}
        <text x={c.x + 86} y={c.y + 101} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#334155">
          {c.angle} ({c.lp})
        </text>
      </g>
    ))}

    {/* Bottom row */}
    {[
      { x: 18, y: 162, title: 'H₂O / ICl₂⁺ (AX₂E₂)', angle: '104.5° · Bent (2 LP)', col: '#991B1B' },
      { x: 202, y: 162, title: 'PCl₅ (AX₅)', angle: '90° & 120° · Trig. Bipyramidal', col: '#1E3A8A' },
      { x: 386, y: 162, title: 'SF₆ / ICl₄⁻* (AX₆)', angle: '90° · Octahedral / Sq. Planar', col: '#166534' },
    ].map((c, idx) => (
      <g key={c.title}>
        <rect x={c.x} y={c.y} width="172" height="108" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
        <text x={c.x + 86} y={c.y + 18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={c.col}>
          {c.title}
        </text>
        {idx === 0 && (
          <g>
            <ellipse cx={c.x + 69} cy={c.y + 38} rx="9" ry="7" fill="#FEE2E2" stroke="#DC2626" strokeDasharray="3 2" />
            <ellipse cx={c.x + 103} cy={c.y + 38} rx="9" ry="7" fill="#FEE2E2" stroke="#DC2626" strokeDasharray="3 2" />
            <line x1={c.x + 86} y1={c.y + 56} x2={c.x + 56} y2={c.y + 78} stroke="#334155" strokeWidth="2.2" />
            <line x1={c.x + 86} y1={c.y + 56} x2={c.x + 116} y2={c.y + 78} stroke="#334155" strokeWidth="2.2" />
            <circle cx={c.x + 86} cy={c.y + 56} r="10" fill="#FEE2E2" stroke="#991B1B" />
            <circle cx={c.x + 56} cy={c.y + 78} r="7" fill="#991B1B" />
            <circle cx={c.x + 116} cy={c.y + 78} r="7" fill="#991B1B" />
          </g>
        )}
        {idx === 1 && (
          <g>
            <line x1={c.x + 86} y1={c.y + 26} x2={c.x + 86} y2={c.y + 84} stroke="#334155" strokeWidth="1.8" />
            <line x1={c.x + 48} y1={c.y + 55} x2={c.x + 114} y2={c.y + 55} stroke="#334155" strokeWidth="1.8" />
            <line x1={c.x + 86} y1={c.y + 55} x2={c.x + 120} y2={c.y + 66} stroke="#334155" strokeWidth="1.6" strokeDasharray="3 2" />
            <circle cx={c.x + 86} cy={c.y + 55} r="9" fill="#DBEAFE" stroke="#1E3A8A" />
            <circle cx={c.x + 86} cy={c.y + 26} r="6" fill="#1E3A8A" />
            <circle cx={c.x + 86} cy={c.y + 84} r="6" fill="#1E3A8A" />
            <circle cx={c.x + 48} cy={c.y + 55} r="6" fill="#1E3A8A" />
            <circle cx={c.x + 114} cy={c.y + 55} r="6" fill="#1E3A8A" />
            <circle cx={c.x + 120} cy={c.y + 66} r="6" fill="#1E3A8A" />
          </g>
        )}
        {idx === 2 && (
          <g>
            <line x1={c.x + 86} y1={c.y + 26} x2={c.x + 86} y2={c.y + 84} stroke="#334155" strokeWidth="1.8" />
            <line x1={c.x + 50} y1={c.y + 55} x2={c.x + 122} y2={c.y + 55} stroke="#334155" strokeWidth="1.8" />
            <line x1={c.x + 62} y1={c.y + 67} x2={c.x + 110} y2={c.y + 43} stroke="#334155" strokeWidth="1.6" strokeDasharray="3 2" />
            <circle cx={c.x + 86} cy={c.y + 55} r="9" fill="#DCFCE7" stroke="#166534" />
            <circle cx={c.x + 86} cy={c.y + 26} r="6" fill="#166534" />
            <circle cx={c.x + 86} cy={c.y + 84} r="6" fill="#166534" />
            <circle cx={c.x + 50} cy={c.y + 55} r="6" fill="#166534" />
            <circle cx={c.x + 122} cy={c.y + 55} r="6" fill="#166534" />
            <circle cx={c.x + 62} cy={c.y + 67} r="6" fill="#166534" />
            <circle cx={c.x + 110} cy={c.y + 43} r="6" fill="#166534" />
          </g>
        )}
        <text x={c.x + 86} y={c.y + 99} textAnchor="middle" fontSize="9.3" fontWeight="600" fill="#334155">
          {c.angle}
        </text>
      </g>
    ))}

    {/* Summary Box on Bottom Right */}
    <rect x="570" y="162" width="172" height="108" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="656" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
      VSEPR Priority Rules
    </text>
    <text x="580" y="199" fontSize="9.3" fontWeight="700" fill="#0F172A">1. Repulsion Order:</text>
    <text x="580" y="213" fontSize="9.3" fill="#334155">   LP–LP &gt; LP–BP &gt; BP–BP</text>
    <text x="580" y="231" fontSize="9.3" fontWeight="700" fill="#991B1B">2. Multiple Bonds:</text>
    <text x="580" y="244" fontSize="9" fill="#334155">   = or ≡ count as 1 domain</text>
    <text x="580" y="259" fontSize="8.8" fontWeight="600" fill="#166534">
      *ICl₄⁻ has 4 BP + 2 LP → Sq. Planar
    </text>
  </svg>
);

export const Unit03VbtSigmaPiDiagram: React.FC = () => (
  <svg viewBox="0 0 760 215" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Axial sigma overlap vs lateral pi orbital overlap in Valence Bond Theory">
    <rect x="4" y="4" width="752" height="207" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Valence Bond Theory: Head-On Sigma (σ) Overlap vs. Sideways Pi (π) Overlap
    </text>

    {/* Sigma Panel */}
    <rect x="18" y="38" width="355" height="162" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
    <text x="195" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      Sigma (σ) Bond — Axial / Head-On Overlap
    </text>
    {/* Internuclear axis */}
    <line x1="50" y1="108" x2="340" y2="108" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
    <ellipse cx="145" cy="108" rx="45" ry="18" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.6" />
    <ellipse cx="245" cy="108" rx="45" ry="18" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.6" />
    <ellipse cx="195" cy="108" rx="16" ry="13" fill="#1E3A8A" fillOpacity="0.65" />
    <circle cx="135" cy="108" r="3" fill="#0F172A" />
    <circle cx="255" cy="108" r="3" fill="#0F172A" />
    <text x="195" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
      Maximum electron density ON the internuclear axis
    </text>
    <text x="195" y="164" textAnchor="middle" fontSize="9.5" fill="#334155">
      • Greater overlap → Stronger bond (C–C σ ≈ 348 kJ/mol)
    </text>
    <text x="195" y="180" textAnchor="middle" fontSize="9.5" fill="#334155">
      • Cylindrically symmetrical → Free rotation allowed
    </text>

    {/* Pi Panel */}
    <rect x="388" y="38" width="355" height="162" rx="6" fill="#FFFFFF" stroke="#FCA5A5" />
    <text x="565" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#991B1B">
      Pi (π) Bond — Lateral / Sideways Overlap (p–p)
    </text>
    <line x1="425" y1="108" x2="705" y2="108" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
    <ellipse cx="520" cy="108" rx="13" ry="34" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.6" />
    <ellipse cx="610" cy="108" rx="13" ry="34" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.6" />
    <path d="M 520 79 Q 565 70 610 79" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="3 2" />
    <path d="M 520 137 Q 565 146 610 137" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="3 2" />
    <circle cx="520" cy="108" r="3" fill="#0F172A" />
    <circle cx="610" cy="108" r="3" fill="#0F172A" />
    <text x="565" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">
      Electron clouds lie ABOVE &amp; BELOW the nodal plane
    </text>
    <text x="565" y="173" textAnchor="middle" fontSize="9.5" fill="#334155">
      • Smaller overlap → Weaker than σ (~264 kJ/mol)
    </text>
    <text x="565" y="188" textAnchor="middle" fontSize="9.5" fill="#334155">
      • Exposed π cloud → Restricts rotation &amp; drives alkene reactivity
    </text>
  </svg>
);

export const Unit03HybridizationDiagram: React.FC = () => (
  <svg viewBox="0 0 760 250" className="w-full max-w-[700px] mx-auto" role="img" aria-label="sp3 tetrahedral, sp2 trigonal planar with pi bond in ethene, and sp linear with two pi bonds in ethyne">
    <rect x="4" y="4" width="752" height="242" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Orbital Hybridization: sp³ (Tetrahedral), sp² (Trigonal Planar), and sp (Linear)
    </text>

    {/* sp3 */}
    <rect x="18" y="40" width="230" height="194" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="133" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      sp³ Hybridization (109.5°)
    </text>
    <text x="133" y="75" textAnchor="middle" fontSize="9.5" fill="#475569">
      1s + 3p → 4 eq. sp³ (25% s, 75% p)
    </text>
    <line x1="133" y1="125" x2="133" y2="90" stroke="#1E3A8A" strokeWidth="2.2" />
    <line x1="133" y1="125" x2="96" y2="148" stroke="#1E3A8A" strokeWidth="2.2" />
    <line x1="133" y1="125" x2="170" y2="148" stroke="#1E3A8A" strokeWidth="2.2" />
    <line x1="133" y1="125" x2="142" y2="162" stroke="#1E3A8A" strokeWidth="1.8" strokeDasharray="3 2" />
    <circle cx="133" cy="125" r="11" fill="#DBEAFE" stroke="#1E3A8A" />
    <text x="133" y="129" textAnchor="middle" fontSize="10" fontWeight="700">C</text>
    <text x="133" y="186" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0F172A">
      CH₄ (4σ), NH₃ (3σ + 1 LP)
    </text>
    <text x="133" y="202" textAnchor="middle" fontSize="9.5" fill="#475569">
      H₂O (2σ + 2 LP): 104.5°
    </text>
    <text x="133" y="220" textAnchor="middle" fontSize="9" fontWeight="600" fill="#166534">
      All single σ bonds
    </text>

    {/* sp2 */}
    <rect x="265" y="40" width="230" height="194" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="380" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">
      sp² Hybridization (120°)
    </text>
    <text x="380" y="75" textAnchor="middle" fontSize="9.5" fill="#475569">
      1s + 2p → 3 sp² + 1 unhybridized p
    </text>
    {/* C=C in Ethene */}
    <ellipse cx="348" cy="126" rx="7" ry="26" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
    <ellipse cx="412" cy="126" rx="7" ry="26" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
    <line x1="348" y1="126" x2="412" y2="126" stroke="#0F172A" strokeWidth="2.4" />
    <path d="M 348 103 Q 380 94 412 103" fill="none" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
    <path d="M 348 149 Q 380 158 412 149" fill="none" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
    <line x1="348" y1="126" x2="318" y2="104" stroke="#0F172A" strokeWidth="2" />
    <line x1="348" y1="126" x2="318" y2="148" stroke="#0F172A" strokeWidth="2" />
    <line x1="412" y1="126" x2="442" y2="104" stroke="#0F172A" strokeWidth="2" />
    <line x1="412" y1="126" x2="442" y2="148" stroke="#0F172A" strokeWidth="2" />
    <circle cx="348" cy="126" r="9" fill="#FEF3C7" stroke="#92400E" />
    <circle cx="412" cy="126" r="9" fill="#FEF3C7" stroke="#92400E" />
    <text x="380" y="186" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0F172A">
      Ethene C₂H₄ (5σ + 1π), BF₃
    </text>
    <text x="380" y="202" textAnchor="middle" fontSize="9.5" fill="#475569">
      Planar · 33.3% s character
    </text>
    <text x="380" y="220" textAnchor="middle" fontSize="9" fontWeight="600" fill="#991B1B">
      C=C bond length: 134 pm
    </text>

    {/* sp */}
    <rect x="512" y="40" width="230" height="194" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="627" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#991B1B">
      sp Hybridization (180°)
    </text>
    <text x="627" y="75" textAnchor="middle" fontSize="9.5" fill="#475569">
      1s + 1p → 2 sp + 2 unhybridized p
    </text>
    {/* H-C≡C-H */}
    <ellipse cx="595" cy="126" rx="6" ry="26" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.2" />
    <ellipse cx="659" cy="126" rx="6" ry="26" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.2" />
    <line x1="556" y1="126" x2="698" y2="126" stroke="#0F172A" strokeWidth="2.5" />
    <line x1="595" y1="119" x2="659" y2="119" stroke="#DC2626" strokeWidth="1.8" />
    <line x1="595" y1="133" x2="659" y2="133" stroke="#1E3A8A" strokeWidth="1.8" />
    <circle cx="595" cy="126" r="9" fill="#FEE2E2" stroke="#991B1B" />
    <circle cx="659" cy="126" r="9" fill="#FEE2E2" stroke="#991B1B" />
    <text x="545" cy="130" y="130" textAnchor="middle" fontSize="10" fontWeight="700">H</text>
    <text x="709" y="130" textAnchor="middle" fontSize="10" fontWeight="700">H</text>
    <text x="627" y="186" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0F172A">
      Ethyne C₂H₂ (3σ + 2π), BeCl₂
    </text>
    <text x="627" y="202" textAnchor="middle" fontSize="9.5" fill="#475569">
      Linear · 50% s (highest EN!)
    </text>
    <text x="627" y="220" textAnchor="middle" fontSize="9" fontWeight="600" fill="#991B1B">
      C≡C shortest &amp; strongest: 120 pm
    </text>
  </svg>
);

export const Unit03HydrogenBondingDiagram: React.FC = () => (
  <svg viewBox="0 0 760 250" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Hydrogen bonding open ice lattice vs liquid water and Group 14 to 17 hydride boiling point trends">
    <rect x="4" y="4" width="752" height="242" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Hydrogen Bonding: Open Tetrahedral Ice Lattice &amp; Hydride Boiling Point Anomaly
    </text>

    {/* Left: Water & Ice H-bonding */}
    <rect x="18" y="40" width="320" height="194" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="178" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      4 Tetrahedral H-Bonds per H₂O in Ice
    </text>
    {/* Central O */}
    <circle cx="178" cy="126" r="14" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.8" />
    <text x="178" y="130" textAnchor="middle" fontSize="11" fontWeight="700">O</text>
    {/* 2 Covalent H */}
    <line x1="167" y1="136" x2="144" y2="156" stroke="#0F172A" strokeWidth="2.5" />
    <line x1="189" y1="136" x2="212" y2="156" stroke="#0F172A" strokeWidth="2.5" />
    <circle cx="139" cy="161" r="8" fill="#FFFFFF" stroke="#0F172A" />
    <text x="139" y="164" textAnchor="middle" fontSize="9" fontWeight="700">H</text>
    <circle cx="217" cy="161" r="8" fill="#FFFFFF" stroke="#0F172A" />
    <text x="217" y="164" textAnchor="middle" fontSize="9" fontWeight="700">H</text>
    {/* 4 dashed H-bonds */}
    <line x1="178" y1="112" x2="178" y2="85" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
    <circle cx="178" cy="76" r="9" fill="#FEE2E2" stroke="#991B1B" />
    <text x="178" y="79" textAnchor="middle" fontSize="8.5" fontWeight="700">H–O</text>
    <line x1="164" y1="120" x2="108" y2="96" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
    <circle cx="96" cy="92" r="10" fill="#FEE2E2" stroke="#991B1B" />
    <text x="96" y="95" textAnchor="middle" fontSize="8.5" fontWeight="700">O(H₂)</text>
    <line x1="131" y1="166" x2="94" y2="184" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
    <circle cx="82" cy="188" r="10" fill="#DBEAFE" stroke="#1E3A8A" />
    <text x="82" y="191" textAnchor="middle" fontSize="8.5" fontWeight="700">O</text>
    <line x1="225" y1="166" x2="262" y2="184" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
    <circle cx="274" cy="188" r="10" fill="#DBEAFE" stroke="#1E3A8A" />
    <text x="274" y="191" textAnchor="middle" fontSize="8.5" fontWeight="700">O</text>
    <text x="178" y="212" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#991B1B">
      Empty hexagonal cages → 9% volume expansion
    </text>
    <text x="178" y="226" textAnchor="middle" fontSize="9" fill="#475569">
      Density of ice (0.917) &lt; liquid water (max at 4 °C)
    </text>

    {/* Right: Boiling point graph */}
    <rect x="352" y="40" width="390" height="194" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="547" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      Boiling Points (K) of Period 2–5 Binary Hydrides
    </text>
    <line x1="400" y1="202" x2="718" y2="202" stroke="#334155" strokeWidth="1.5" />
    <line x1="400" y1="202" x2="400" y2="74" stroke="#334155" strokeWidth="1.5" />
    <text x="380" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569" transform="rotate(-90 380 140)">
      Boiling Point (K)
    </text>
    {/* X ticks: Period 2, 3, 4, 5 */}
    {['Period 2', 'Period 3', 'Period 4', 'Period 5'].map((p, i) => (
      <text key={p} x={445 + i * 80} y="218" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">
        {p}
      </text>
    ))}
    {/* Group 16 line: H2O (373K -> y=82), H2S (212K -> y=166), H2Se (232K -> y=156), H2Te (271K -> y=135) */}
    <polyline fill="none" stroke="#DC2626" strokeWidth="2.4" points="445,82 525,166 605,156 685,135" />
    <circle cx="445" cy="82" r="4.5" fill="#DC2626" />
    <text x="456" y="84" fontSize="9.5" fontWeight="700" fill="#991B1B">H₂O (373 K)</text>
    <text x="525" y="160" textAnchor="middle" fontSize="8.5" fill="#991B1B">H₂S</text>
    <text x="685" y="128" textAnchor="middle" fontSize="8.5" fill="#991B1B">H₂Te</text>

    {/* Group 17 line: HF (293K -> y=124), HCl (188K -> y=179), HBr (206K -> y=170), HI (238K -> y=153) */}
    <polyline fill="none" stroke="#1E3A8A" strokeWidth="2" points="445,124 525,179 605,170 685,153" />
    <circle cx="445" cy="124" r="4" fill="#1E3A8A" />
    <text x="456" y="124" fontSize="9" fontWeight="700" fill="#1E3A8A">HF (293 K)</text>

    {/* Group 15 line: NH3 (240K -> y=151), PH3 (185K -> y=181) */}
    <polyline fill="none" stroke="#059669" strokeWidth="2" points="445,151 525,181 605,172 685,162" />
    <circle cx="445" cy="151" r="4" fill="#059669" />
    <text x="456" y="151" fontSize="9" fontWeight="700" fill="#059669">NH₃ (240 K)</text>

    {/* Group 14 line (no H-bonds): CH4 (111K -> y=195), SiH4 (161K -> y=188), GeH4 (185K -> y=181), SnH4 (221K -> y=162) */}
    <polyline fill="none" stroke="#64748B" strokeWidth="1.8" strokeDasharray="4 2" points="445,195 525,188 605,181 685,165" />
    <text x="445" y="191" textAnchor="end" fontSize="8.5" fill="#475569">CH₄</text>
    <text x="694" y="170" fontSize="8.5" fill="#475569">SnH₄</text>
  </svg>
);

export const Unit03MotDiagram: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Molecular Orbital Theory energy diagrams comparing N2 s-p mixing and O2 paramagnetic unpaired electrons">
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Molecular Orbital Theory (2p Region): Diamagnetic N₂ (BO = 3) vs. Paramagnetic O₂ (BO = 2)
    </text>

    {/* Left: N2 Diagram */}
    <rect x="18" y="38" width="352" height="224" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
    <text x="194" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      N₂ Molecule (s–p Mixing: π₂ₚ BELOW σ₂ₚₓ)
    </text>
    {/* sigma*2px */}
    <line x1="164" y1="78" x2="224" y2="78" stroke="#991B1B" strokeWidth="2" />
    <text x="232" y="81" fontSize="9.5" fill="#991B1B" fontWeight="700">σ*2pₓ (0 e⁻)</text>
    {/* pi*2py pi*2pz */}
    <line x1="145" y1="104" x2="185" y2="104" stroke="#991B1B" strokeWidth="2" />
    <line x1="203" y1="104" x2="243" y2="104" stroke="#991B1B" strokeWidth="2" />
    <text x="250" y="107" fontSize="9.5" fill="#991B1B" fontWeight="700">π*2pᵧ, π*2p_z (0 e⁻)</text>
    {/* sigma 2px ABOVE pi 2p */}
    <line x1="164" y1="142" x2="224" y2="142" stroke="#1E3A8A" strokeWidth="2.4" />
    <text x="194" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">↑↓</text>
    <text x="232" y="145" fontSize="9.5" fill="#1E3A8A" fontWeight="700">σ2pₓ (2 e⁻)</text>
    {/* pi 2py pi 2pz */}
    <line x1="145" y1="176" x2="185" y2="176" stroke="#1E3A8A" strokeWidth="2.4" />
    <line x1="203" y1="176" x2="243" y2="176" stroke="#1E3A8A" strokeWidth="2.4" />
    <text x="165" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">↑↓</text>
    <text x="223" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">↑↓</text>
    <text x="250" y="179" fontSize="9.5" fill="#1E3A8A" fontWeight="700">π2pᵧ, π2p_z (4 e⁻)</text>

    {/* AO sides for N2 */}
    <line x1="44" y1="126" x2="104" y2="126" stroke="#64748B" strokeWidth="1.5" />
    <text x="74" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700">↑  ↑  ↑</text>
    <text x="74" y="140" textAnchor="middle" fontSize="9" fill="#475569">N (2p³)</text>

    <rect x="34" y="198" width="320" height="52" rx="4" fill="#EFF6FF" />
    <text x="194" y="216" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
      Bond Order = (6 − 0)/2 + (2 − 2)/2 = 3 (Triple Bond)
    </text>
    <text x="194" y="234" textAnchor="middle" fontSize="9.5" fill="#334155">
      Zero unpaired electrons → DIAMAGNETIC (110 pm, 945 kJ/mol)
    </text>

    {/* Right: O2 Diagram */}
    <rect x="390" y="38" width="352" height="224" rx="6" fill="#FFFFFF" stroke="#FCA5A5" />
    <text x="566" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#991B1B">
      O₂ Molecule (No Mixing: σ₂ₚₓ BELOW π₂ₚ)
    </text>
    {/* sigma*2px */}
    <line x1="536" y1="78" x2="596" y2="78" stroke="#991B1B" strokeWidth="2" />
    <text x="604" y="81" fontSize="9.5" fill="#991B1B" fontWeight="700">σ*2pₓ (0 e⁻)</text>
    {/* pi*2py pi*2pz WITH 2 UNPAIRED */}
    <line x1="517" y1="108" x2="557" y2="108" stroke="#DC2626" strokeWidth="2.4" />
    <line x1="575" y1="108" x2="615" y2="108" stroke="#DC2626" strokeWidth="2.4" />
    <text x="537" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DC2626">↑</text>
    <text x="595" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DC2626">↑</text>
    <text x="622" y="111" fontSize="9.5" fill="#DC2626" fontWeight="700">π*2p (2 unpaired!)</text>
    {/* pi 2p ABOVE sigma 2px */}
    <line x1="517" y1="142" x2="557" y2="142" stroke="#1E3A8A" strokeWidth="2.4" />
    <line x1="575" y1="142" x2="615" y2="142" stroke="#1E3A8A" strokeWidth="2.4" />
    <text x="537" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">↑↓</text>
    <text x="595" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">↑↓</text>
    <text x="622" y="145" fontSize="9.5" fill="#1E3A8A" fontWeight="700">π2pᵧ, π2p_z (4 e⁻)</text>
    {/* sigma 2px */}
    <line x1="536" y1="176" x2="596" y2="176" stroke="#1E3A8A" strokeWidth="2.4" />
    <text x="566" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">↑↓</text>
    <text x="604" y="179" fontSize="9.5" fill="#1E3A8A" fontWeight="700">σ2pₓ (2 e⁻)</text>

    {/* AO side for O2 */}
    <line x1="416" y1="126" x2="476" y2="126" stroke="#64748B" strokeWidth="1.5" />
    <text x="446" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700">↑↓  ↑  ↑</text>
    <text x="446" y="140" textAnchor="middle" fontSize="9" fill="#475569">O (2p⁴)</text>

    <rect x="406" y="198" width="320" height="52" rx="4" fill="#FEF2F2" />
    <text x="566" y="216" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">
      Bond Order = (6 − 2)/2 = 2 (Double Bond)
    </text>
    <text x="566" y="234" textAnchor="middle" fontSize="9.5" fill="#7F1D1D">
      2 unpaired e⁻ in π*2p → PARAMAGNETIC (F₂ BO=1, He₂ BO=0)
    </text>
  </svg>
);
