import React from 'react';

export const Unit02ElectricFieldDiagram: React.FC = () => (
  <svg viewBox="0 0 760 250" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Deflection of proton, neutron, and electron beams in a uniform electric field">
    <rect x="4" y="4" width="752" height="242" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="26" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Behavior of Subatomic Beams at Equal Velocity in a Uniform Electric Field
    </text>

    {/* Negative Top Plate */}
    <rect x="210" y="46" width="280" height="16" rx="3" fill="#1E3A8A" />
    <text x="350" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
      NEGATIVE PLATE ( − )
    </text>

    {/* Positive Bottom Plate */}
    <rect x="210" y="198" width="280" height="16" rx="3" fill="#991B1B" />
    <text x="350" y="210" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
      POSITIVE PLATE ( + )
    </text>

    {/* Field Arrows */}
    <g stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3">
      <line x1="250" y1="66" x2="250" y2="194" />
      <line x1="350" y1="66" x2="350" y2="194" />
      <line x1="450" y1="66" x2="450" y2="194" />
    </g>

    {/* Beam Entry */}
    <rect x="26" y="114" width="122" height="32" rx="4" fill="#E2E8F0" stroke="#64748B" />
    <text x="87" y="134" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
      Beam (p⁺, n⁰, e⁻)
    </text>
    <line x1="148" y1="130" x2="215" y2="130" stroke="#0F172A" strokeWidth="2.4" />

    {/* Neutron (undeflected) */}
    <line x1="215" y1="130" x2="555" y2="130" stroke="#475569" strokeWidth="2.4" strokeDasharray="6 3" />
    <polygon points="555,126 565,130 555,134" fill="#475569" />
    <text x="572" y="134" fontSize="11.5" fontWeight="700" fill="#334155">
      n⁰ (Neutron: charge 0 → Undeflected)
    </text>

    {/* Proton (small deflection toward negative plate) */}
    <path d="M 215 130 Q 380 124 545 86" fill="none" stroke="#1E3A8A" strokeWidth="2.8" />
    <polygon points="541,82 553,84 544,91" fill="#1E3A8A" />
    <text x="560" y="84" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      p⁺ (Proton: +1, heavy)
    </text>
    <text x="560" y="99" fontSize="10" fill="#475569">
      Small angle toward (−) plate
    </text>

    {/* Electron (large deflection toward positive plate) */}
    <path d="M 215 130 Q 320 135 425 192" fill="none" stroke="#DC2626" strokeWidth="2.8" />
    <polygon points="424,186 432,195 420,194" fill="#DC2626" />
    <text x="442" y="180" fontSize="11.5" fontWeight="700" fill="#991B1B">
      e⁻ (Electron: −1, mass 1/1836)
    </text>
    <text x="442" y="194" fontSize="10" fill="#475569">
      Sharp curvature toward (+) plate (a ∝ |q|/m)
    </text>
  </svg>
);

export const Unit02RadiusDiagram: React.FC = () => (
  <svg viewBox="0 0 760 230" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Comparison of parent atoms with cations and anions, and periodic radius trends">
    <rect x="4" y="4" width="752" height="222" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Ionic vs. Parent Atomic Radius &amp; Isoelectronic Size Shrinkage
    </text>

    {/* Left panel: Cation vs Parent */}
    <rect x="18" y="40" width="230" height="172" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="133" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      Cation &lt; Parent Atom
    </text>
    <circle cx="80" cy="118" r="38" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.8" />
    <text x="80" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">Na (11e⁻)</text>
    <text x="80" y="131" textAnchor="middle" fontSize="9.5" fill="#334155">186 pm</text>

    <path d="M 124 118 L 146 118" stroke="#0F172A" strokeWidth="1.6" />
    <polygon points="145,114 152,118 145,122" fill="#0F172A" />
    <text x="138" y="110" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">−1e⁻</text>

    <circle cx="185" cy="118" r="22" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="1.8" />
    <text x="185" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Na⁺</text>
    <text x="185" y="154" textAnchor="middle" fontSize="9.5" fill="#334155">102 pm (10e⁻)</text>
    <text x="133" y="198" textAnchor="middle" fontSize="9.5" fill="#475569">
      Loses 3s shell + higher Z_eff/e⁻
    </text>

    {/* Middle panel: Anion vs Parent */}
    <rect x="264" y="40" width="230" height="172" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="379" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#991B1B">
      Anion &gt; Parent Atom
    </text>
    <circle cx="322" cy="118" r="23" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.8" />
    <text x="322" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#991B1B">Cl</text>
    <text x="322" y="154" textAnchor="middle" fontSize="9.5" fill="#334155">99 pm (17e⁻)</text>

    <path d="M 351 118 L 372 118" stroke="#0F172A" strokeWidth="1.6" />
    <polygon points="371,114 378,118 371,122" fill="#0F172A" />
    <text x="364" y="110" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">+1e⁻</text>

    <circle cx="426" cy="118" r="39" fill="#FECACA" stroke="#991B1B" strokeWidth="1.8" />
    <text x="426" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7F1D1D">Cl⁻ (18e⁻)</text>
    <text x="426" y="131" textAnchor="middle" fontSize="9.5" fill="#334155">181 pm</text>
    <text x="379" y="198" textAnchor="middle" fontSize="9.5" fill="#475569">
      Increased e⁻–e⁻ repulsion expands cloud
    </text>

    {/* Right panel: Isoelectronic Trend */}
    <rect x="510" y="40" width="232" height="172" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="626" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#166534">
      Isoelectronic Series (10 e⁻)
    </text>
    <circle cx="545" cy="116" r="24" fill="#DCFCE7" stroke="#166534" strokeWidth="1.5" />
    <text x="545" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700">N³⁻</text>
    <text x="545" y="152" textAnchor="middle" fontSize="8.5" fill="#475569">7p⁺</text>

    <circle cx="595" cy="116" r="19" fill="#DCFCE7" stroke="#166534" strokeWidth="1.5" />
    <text x="595" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700">F⁻</text>
    <text x="595" y="152" textAnchor="middle" fontSize="8.5" fill="#475569">9p⁺</text>

    <circle cx="642" cy="116" r="15" fill="#BBF7D0" stroke="#166534" strokeWidth="1.5" />
    <text x="642" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700">Na⁺</text>
    <text x="642" y="152" textAnchor="middle" fontSize="8.5" fill="#475569">11p⁺</text>

    <circle cx="688" cy="116" r="11" fill="#86EFAC" stroke="#166534" strokeWidth="1.5" />
    <text x="688" y="119" textAnchor="middle" fontSize="8.5" fontWeight="700">Al³⁺</text>
    <text x="688" y="152" textAnchor="middle" fontSize="8.5" fill="#475569">13p⁺</text>

    <text x="626" y="181" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#166534">
      N³⁻ &gt; O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺ &gt; Al³⁺
    </text>
    <text x="626" y="198" textAnchor="middle" fontSize="9" fill="#475569">
      More protons pulling same 10e⁻ → smaller
    </text>
  </svg>
);

export const Unit02AufbauDiagram: React.FC = () => (
  <svg viewBox="0 0 760 270" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Aufbau n+l diagonal filling order and corrected shell names K L M N">
    <rect x="4" y="4" width="752" height="262" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Aufbau (n + l) Subshell Filling Order &amp; Corrected Shell Labels
    </text>

    {/* Left: Diagonal chart */}
    <g fontSize="11" fontWeight="700" textAnchor="middle">
      {/* Column headers */}
      <text x="135" y="48" fill="#475569">l = 0 (s)</text>
      <text x="205" y="48" fill="#475569">l = 1 (p)</text>
      <text x="275" y="48" fill="#475569">l = 2 (d)</text>
      <text x="345" y="48" fill="#475569">l = 3 (f)</text>

      {/* Row labels */}
      <text x="62" y="75" fill="#1E3A8A">n = 1 (K)</text>
      <text x="62" y="109" fill="#1E3A8A">n = 2 (L)</text>
      <text x="62" y="143" fill="#1E3A8A">n = 3 (M)</text>
      <text x="62" y="177" fill="#991B1B">n = 4 (N*)</text>
      <text x="62" y="211" fill="#1E3A8A">n = 5 (O)</text>
      <text x="62" y="245" fill="#1E3A8A">n = 6 (P)</text>

      {/* Diagonal lines */}
      <g stroke="#93C5FD" strokeWidth="2.2">
        <line x1="150" y1="62" x2="118" y2="85" />
        <line x1="150" y1="96" x2="118" y2="119" />
        <line x1="220" y1="96" x2="118" y2="153" />
        <line x1="220" y1="130" x2="118" y2="187" />
        <line x1="290" y1="130" x2="118" y2="221" />
        <line x1="290" y1="164" x2="118" y2="255" />
        <line x1="360" y1="164" x2="188" y2="255" />
      </g>

      {/* Orbital bubbles */}
      {[
        { x: 135, y: 71, t: '1s', c: '#1E3A8A' },
        { x: 135, y: 105, t: '2s', c: '#1E3A8A' },
        { x: 205, y: 105, t: '2p', c: '#0369A1' },
        { x: 135, y: 139, t: '3s', c: '#1E3A8A' },
        { x: 205, y: 139, t: '3p', c: '#0369A1' },
        { x: 275, y: 139, t: '3d', c: '#047857' },
        { x: 135, y: 173, t: '4s', c: '#1E3A8A' },
        { x: 205, y: 173, t: '4p', c: '#0369A1' },
        { x: 275, y: 173, t: '4d', c: '#047857' },
        { x: 345, y: 173, t: '4f', c: '#92400E' },
        { x: 135, y: 207, t: '5s', c: '#1E3A8A' },
        { x: 205, y: 207, t: '5p', c: '#0369A1' },
        { x: 275, y: 207, t: '5d', c: '#047857' },
        { x: 345, y: 207, t: '5f', c: '#92400E' },
        { x: 135, y: 241, t: '6s', c: '#1E3A8A' },
        { x: 205, y: 241, t: '6p', c: '#0369A1' },
        { x: 275, y: 241, t: '6d', c: '#047857' },
      ].map((o) => (
        <g key={o.t}>
          <circle cx={o.x} cy={o.y} r="13.5" fill={o.c} />
          <text x={o.x} y={o.y + 4} fill="#FFFFFF" fontSize="10.5">{o.t}</text>
        </g>
      ))}
    </g>

    {/* Right: Explanation box */}
    <rect x="405" y="45" width="335" height="208" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="420" y="68" fontSize="12" fontWeight="700" fill="#0F172A">
      Why 4s Fills Before 3d (n + l Rule):
    </text>
    <text x="420" y="90" fontSize="11" fill="#334155">• 4s: n = 4, l = 0  →  n + l = 4 + 0 = 4 (lower!)</text>
    <text x="420" y="109" fontSize="11" fill="#334155">• 3d: n = 3, l = 2  →  n + l = 3 + 2 = 5 (higher)</text>
    <text x="420" y="132" fontSize="11" fontWeight="700" fill="#1E3A8A">Tie-Breaker Rule (equal n + l):</text>
    <text x="420" y="150" fontSize="10.5" fill="#334155">• 3d (3+2=5) vs 4p (4+1=5): 3d has lower n → fills first!</text>
    <text x="420" y="176" fontSize="11" fontWeight="700" fill="#991B1B">Textbook Typo Fixed (*):</text>
    <text x="420" y="194" fontSize="10.5" fill="#7F1D1D">Page 8 table mislabels n = 4 as &quot;L-shell&quot;.</text>
    <text x="420" y="210" fontSize="10.5" fill="#7F1D1D">Correct order: K (n=1), L (n=2), M (n=3), N (n=4)!</text>
    <text x="420" y="236" fontSize="10.5" fontWeight="600" fill="#166534">
      Ionization rule: 4s electrons are STILL lost before 3d!
    </text>
  </svg>
);

export const Unit02OrbitalShapesDiagram: React.FC = () => (
  <svg viewBox="0 0 760 280" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Shapes of s, px, py, pz, and five d orbitals">
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Boundary Surface Shapes of s, p (Degenerate Trio), and d (Degenerate Quintet) Orbitals
    </text>

    {/* Row 1: s and 3 p orbitals */}
    <g transform="translate(22, 38)">
      {/* s orbital */}
      <rect x="0" y="0" width="164" height="102" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
      <line x1="28" y1="50" x2="136" y2="50" stroke="#CBD5E1" strokeWidth="1" />
      <line x1="82" y1="14" x2="82" y2="84" stroke="#CBD5E1" strokeWidth="1" />
      <circle cx="82" cy="50" r="24" fill="#93C5FD" fillOpacity="0.6" stroke="#1E3A8A" strokeWidth="1.8" />
      <text x="82" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">s orbital (Spherical, l=0)</text>

      {/* px orbital */}
      <rect x="180" y="0" width="164" height="102" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
      <line x1="204" y1="50" x2="320" y2="50" stroke="#94A3B8" strokeWidth="1" />
      <line x1="262" y1="16" x2="262" y2="82" stroke="#CBD5E1" strokeWidth="1" />
      <ellipse cx="240" cy="50" rx="20" ry="12" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.6" />
      <ellipse cx="284" cy="50" rx="20" ry="12" fill="#1E3A8A" fillOpacity="0.75" stroke="#1E3A8A" strokeWidth="1.6" />
      <text x="262" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">pₓ (Dumbbell along x)</text>

      {/* py orbital */}
      <rect x="360" y="0" width="164" height="102" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
      <line x1="384" y1="50" x2="500" y2="50" stroke="#CBD5E1" strokeWidth="1" />
      <line x1="442" y1="14" x2="442" y2="84" stroke="#94A3B8" strokeWidth="1" />
      <ellipse cx="442" cy="31" rx="11" ry="17" fill="#1E3A8A" fillOpacity="0.75" stroke="#1E3A8A" strokeWidth="1.6" />
      <ellipse cx="442" cy="67" rx="11" ry="17" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.6" />
      <text x="442" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">pᵧ (Dumbbell along y)</text>

      {/* pz orbital */}
      <rect x="540" y="0" width="176" height="102" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
      <line x1="572" y1="72" x2="684" y2="28" stroke="#94A3B8" strokeWidth="1" />
      <ellipse cx="645" cy="43" rx="18" ry="10" transform="rotate(-22 645 43)" fill="#1E3A8A" fillOpacity="0.75" stroke="#1E3A8A" strokeWidth="1.6" />
      <ellipse cx="611" cy="57" rx="18" ry="10" transform="rotate(-22 611 57)" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.6" />
      <text x="628" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">p_z (Dumbbell along z)</text>
    </g>

    {/* Row 2: 5 d orbitals */}
    <g transform="translate(22, 152)">
      {[
        { name: 'd_xy (between x,y)', rot: 45, ring: false },
        { name: 'd_yz (between y,z)', rot: 45, ring: false },
        { name: 'd_xz (between x,z)', rot: 45, ring: false },
        { name: 'd_x²-y² (on x,y axes)', rot: 0, ring: false },
        { name: 'd_z² (z-axis + torus)', rot: 0, ring: true },
      ].map((orb, idx) => {
        const x0 = idx * 144;
        const cx = x0 + 68;
        const cy = 50;
        return (
          <g key={orb.name}>
            <rect x={x0} y="0" width="138" height="114" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
            <line x1={x0 + 18} y1={cy} x2={x0 + 118} y2={cy} stroke="#CBD5E1" strokeWidth="1" />
            <line x1={cx} y1="14" x2={cx} y2="86" stroke="#CBD5E1" strokeWidth="1" />
            {!orb.ring ? (
              <g transform={`rotate(${orb.rot} ${cx} ${cy})`}>
                <ellipse cx={cx - 17} cy={cy} rx="15" ry="7.5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.4" />
                <ellipse cx={cx + 17} cy={cy} rx="15" ry="7.5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.4" />
                <ellipse cx={cx} cy={cy - 17} rx="7.5" ry="15" fill="#D97706" fillOpacity="0.65" stroke="#92400E" strokeWidth="1.4" />
                <ellipse cx={cx} cy={cy + 17} rx="7.5" ry="15" fill="#D97706" fillOpacity="0.65" stroke="#92400E" strokeWidth="1.4" />
              </g>
            ) : (
              <g>
                <ellipse cx={cx} cy={cy - 19} rx="9" ry="16" fill="#D97706" fillOpacity="0.7" stroke="#92400E" strokeWidth="1.4" />
                <ellipse cx={cx} cy={cy + 19} rx="9" ry="16" fill="#D97706" fillOpacity="0.7" stroke="#92400E" strokeWidth="1.4" />
                <ellipse cx={cx} cy={cy} rx="22" ry="6.5" fill="#FEF3C7" fillOpacity="0.85" stroke="#92400E" strokeWidth="1.4" />
              </g>
            )}
            <text x={cx} y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">
              {orb.name}
            </text>
          </g>
        );
      })}
    </g>
  </svg>
);

export const Unit02IonizationDiagram: React.FC = () => (
  <svg viewBox="0 0 760 235" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Period 2 first ionization energy sawtooth trend and Magnesium successive IE jump">
    <rect x="4" y="4" width="752" height="227" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Period 2 First Ionization Energy Anomalies &amp; Successive IE Shell Jump (Mg)
    </text>

    {/* Left: Period 2 IE1 graph */}
    <rect x="18" y="38" width="380" height="180" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="208" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      IE₁ Across Period 2 (kJ mol⁻¹)
    </text>
    <line x1="56" y1="186" x2="380" y2="186" stroke="#334155" strokeWidth="1.5" />
    <line x1="56" y1="186" x2="56" y2="70" stroke="#334155" strokeWidth="1.5" />

    {/* Points: Li(520), Be(899), B(801), C(1086), N(1402), O(1314), F(1681), Ne(2081) */}
    <polyline
      fill="none"
      stroke="#1E3A8A"
      strokeWidth="2.4"
      points="75,163 115,142 155,148 195,131 235,112 275,118 315,96 355,74"
    />
    {[
      { x: 75, y: 163, l: 'Li', dip: false },
      { x: 115, y: 142, l: 'Be', dip: false },
      { x: 155, y: 148, l: 'B ↓', dip: true },
      { x: 195, y: 131, l: 'C', dip: false },
      { x: 235, y: 112, l: 'N', dip: false },
      { x: 275, y: 118, l: 'O ↓', dip: true },
      { x: 315, y: 96, l: 'F', dip: false },
      { x: 355, y: 74, l: 'Ne', dip: false },
    ].map((pt) => (
      <g key={pt.l}>
        <circle cx={pt.x} cy={pt.y} r="4.2" fill={pt.dip ? '#DC2626' : '#1E3A8A'} />
        <text x={pt.x} y={pt.y - 8} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={pt.dip ? '#991B1B' : '#0F172A'}>
          {pt.l}
        </text>
      </g>
    ))}
    <text x="218" y="206" textAnchor="middle" fontSize="9.5" fill="#991B1B" fontWeight="600">
      Dips: B (2p¹ higher E than 2s²) &amp; O (2p⁴ spin-pair repulsion)
    </text>

    {/* Right: Successive IE jump for Mg */}
    <rect x="414" y="38" width="328" height="180" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="578" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#166534">
      Successive IEs of Mg (1s² 2s² 2p⁶ 3s²)
    </text>
    <line x1="450" y1="186" x2="725" y2="186" stroke="#334155" strokeWidth="1.5" />
    <line x1="450" y1="186" x2="450" y2="70" stroke="#334155" strokeWidth="1.5" />

    {/* Bars (log-like visual scale) */}
    <rect x="470" y="168" width="44" height="18" fill="#16A34A" />
    <text x="492" y="163" textAnchor="middle" fontSize="9" fontWeight="700">738</text>
    <text x="492" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700">IE₁</text>

    <rect x="530" y="152" width="44" height="34" fill="#16A34A" />
    <text x="552" y="147" textAnchor="middle" fontSize="9" fontWeight="700">1451</text>
    <text x="552" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700">IE₂</text>

    {/* Big Jump Marker */}
    <line x1="582" y1="75" x2="582" y2="186" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
    <text x="582" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B" transform="rotate(-90 582 122)">
      5.3× JUMP (n=2 shell!)
    </text>

    <rect x="598" y="88" width="44" height="98" fill="#DC2626" fillOpacity="0.85" />
    <text x="620" y="83" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">7733</text>
    <text x="620" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700">IE₃</text>

    <rect x="658" y="74" width="44" height="112" fill="#991B1B" />
    <text x="680" y="69" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">10540</text>
    <text x="680" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700">IE₄</text>
  </svg>
);

export const Unit02MassSpecDiagram: React.FC = () => (
  <svg viewBox="0 0 760 225" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Mass spectrometer 5-stage schematic and Magnesium isotope mass spectrum">
    <rect x="4" y="4" width="752" height="217" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Mass Spectrometry: 5 Functional Stages &amp; Isotopic Spectrum of Magnesium
    </text>

    {/* Left: 5 Stages Flow */}
    <g transform="translate(18, 42)">
      {[
        { step: '1. Vaporization', desc: 'Heater turns sample into gas', color: '#E2E8F0' },
        { step: '2. Ionization (EI)', desc: 'e⁻ beam knocks out e⁻ → M⁺', color: '#DBEAFE' },
        { step: '3. Acceleration', desc: 'Electric plates speed up ions', color: '#E0F2FE' },
        { step: '4. Deflection (B)', desc: 'Lighter m/z bends MOST', color: '#FEF3C7' },
        { step: '5. Detection', desc: 'Current ∝ % abundance', color: '#DCFCE7' },
      ].map((s, i) => (
        <g key={s.step} transform={`translate(0, ${i * 33})`}>
          <rect x="0" y="0" width="330" height="27" rx="4" fill={s.color} stroke="#94A3B8" />
          <text x="10" y="17" fontSize="10.5" fontWeight="700" fill="#0F172A">{s.step}:</text>
          <text x="128" y="17" fontSize="10.2" fill="#334155">{s.desc}</text>
        </g>
      ))}
    </g>

    {/* Right: Mg Mass Spectrum */}
    <rect x="372" y="40" width="370" height="168" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <text x="557" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
      Mass Spectrum of Natural Magnesium (Aᵣ = 24.31)
    </text>
    <line x1="422" y1="172" x2="718" y2="172" stroke="#334155" strokeWidth="1.6" />
    <line x1="422" y1="172" x2="422" y2="68" stroke="#334155" strokeWidth="1.6" />
    <text x="394" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569" transform="rotate(-90 394 124)">
      Abundance (%)
    </text>
    <text x="570" y="198" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
      Mass-to-Charge Ratio (m/z)
    </text>

    {/* 24Mg = 79% */}
    <rect x="468" y="88" width="34" height="84" fill="#1E3A8A" />
    <text x="485" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E3A8A">79.0%</text>
    <text x="485" y="185" textAnchor="middle" fontSize="10" fontWeight="700">24 (²⁴Mg)</text>

    {/* 25Mg = 10% */}
    <rect x="554" y="159" width="34" height="13" fill="#0284C7" />
    <text x="571" y="153" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0284C7">10.0%</text>
    <text x="571" y="185" textAnchor="middle" fontSize="10" fontWeight="700">25 (²⁵Mg)</text>

    {/* 26Mg = 11% */}
    <rect x="640" y="157" width="34" height="15" fill="#059669" />
    <text x="657" y="151" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">11.0%</text>
    <text x="657" y="185" textAnchor="middle" fontSize="10" fontWeight="700">26 (²⁶Mg)</text>
  </svg>
);

export const Unit02SemiconductorDiagram: React.FC = () => (
  <svg viewBox="0 0 760 220" className="w-full max-w-[700px] mx-auto" role="img" aria-label="Silicon n-type Phosphorus donor vs p-type Boron acceptor semiconductor doping">
    <rect x="4" y="4" width="752" height="212" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Silicon (1s² 2s² 2p⁶ 3s² 3p²) Semiconductor Doping — Correct Donor vs. Acceptor Roles
    </text>

    {/* Left: n-type (P doped) */}
    <rect x="18" y="38" width="350" height="168" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="193" y="57" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
      n-Type Silicon (Doped with Phosphorus, Group 15)
    </text>
    {/* Si grid */}
    <circle cx="110" cy="112" r="16" fill="#FFFFFF" stroke="#64748B" />
    <text x="110" y="116" textAnchor="middle" fontSize="11" fontWeight="700">Si</text>
    <circle cx="276" cy="112" r="16" fill="#FFFFFF" stroke="#64748B" />
    <text x="276" y="116" textAnchor="middle" fontSize="11" fontWeight="700">Si</text>
    <circle cx="193" cy="112" r="20" fill="#1E3A8A" />
    <text x="193" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">P (5v)</text>
    <line x1="126" y1="112" x2="173" y2="112" stroke="#334155" strokeWidth="2" />
    <line x1="213" y1="112" x2="260" y2="112" stroke="#334155" strokeWidth="2" />
    {/* Extra electron */}
    <circle cx="222" cy="84" r="9" fill="#DC2626" />
    <text x="222" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">e⁻</text>
    <text x="242" y="88" fontSize="9.5" fontWeight="700" fill="#991B1B">Free 5th e⁻</text>
    <text x="193" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
      Phosphorus is an ELECTRON DONOR (not acceptor!)
    </text>
    <text x="193" y="178" textAnchor="middle" fontSize="9.5" fill="#334155">
      Donates 5th valence e⁻ into conduction band → negative charge carriers
    </text>

    {/* Right: p-type (B doped) */}
    <rect x="392" y="38" width="350" height="168" rx="6" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="567" y="57" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991B1B">
      p-Type Silicon (Doped with Boron, Group 13)
    </text>
    <circle cx="484" cy="112" r="16" fill="#FFFFFF" stroke="#64748B" />
    <text x="484" y="116" textAnchor="middle" fontSize="11" fontWeight="700">Si</text>
    <circle cx="650" cy="112" r="16" fill="#FFFFFF" stroke="#64748B" />
    <text x="650" y="116" textAnchor="middle" fontSize="11" fontWeight="700">Si</text>
    <circle cx="567" cy="112" r="20" fill="#991B1B" />
    <text x="567" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">B (3v)</text>
    <line x1="500" y1="112" x2="547" y2="112" stroke="#334155" strokeWidth="2" />
    <line x1="587" y1="112" x2="634" y2="112" stroke="#334155" strokeWidth="2" strokeDasharray="4 3" />
    {/* Positive hole */}
    <circle cx="602" cy="84" r="9" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2" strokeDasharray="3 2" />
    <text x="602" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">+</text>
    <text x="636" y="88" fontSize="9.5" fontWeight="700" fill="#991B1B">Electron Hole</text>
    <text x="567" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#991B1B">
      Boron is an ELECTRON ACCEPTOR (not donor!)
    </text>
    <text x="567" y="178" textAnchor="middle" fontSize="9.5" fill="#334155">
      3 valence e⁻ leave a vacancy (hole) that accepts e⁻ from valence band
    </text>
  </svg>
);
