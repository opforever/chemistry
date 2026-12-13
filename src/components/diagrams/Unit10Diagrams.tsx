import React from 'react';

export const Unit10BlocksStaircaseDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 270"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Periodic table four valence subshell blocks s, p, d, f alongside the metalloid staircase separating metals and non-metals plus configuration decoding rules"
  >
    <rect x="4" y="4" width="752" height="262" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Periodic Table Architecture: s, p, d, f Sub-Shell Blocks &amp; Metal–Metalloid–Non-Metal Regions
    </text>

    {/* Mini Block Schematic (Left) */}
    <rect x="18" y="38" width="420" height="218" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="228" y="55" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
      Block Map by Valence Sub-Shell &amp; Metalloid Staircase
    </text>

    {/* s-block */}
    <rect x="34" y="70" width="54" height="122" rx="3" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.3" />
    <text x="61" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">s-Block</text>
    <text x="61" y="106" textAnchor="middle" fontSize="8" fill="#1E293B">Groups 1–2</text>
    <text x="61" y="119" textAnchor="middle" fontSize="8" fill="#1E293B">(+ He in 1s²)</text>
    <text x="61" y="138" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#1D4ED8">ns¹ to ns²</text>
    <text x="61" y="156" textAnchor="middle" fontSize="7.6" fill="#334155">Alkali &amp;</text>
    <text x="61" y="167" textAnchor="middle" fontSize="7.6" fill="#334155">Alkaline Earth</text>
    <text x="61" y="182" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#991B1B">H is non-metal!</text>

    {/* d-block */}
    <rect x="92" y="108" width="188" height="84" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
    <text x="186" y="134" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">d-Block (Transition Metals)</text>
    <text x="186" y="150" textAnchor="middle" fontSize="8.3" fill="#1E293B">Groups 3–12 (Group B)</text>
    <text x="186" y="166" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#92400E">(n−1)d¹⁻¹⁰ ns¹⁻²</text>
    <text x="186" y="181" textAnchor="middle" fontSize="7.7" fill="#475569">Periods 4–7 • All conductive metals</text>

    {/* p-block with staircase */}
    <rect x="284" y="70" width="140" height="122" rx="3" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.3" />
    <text x="354" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#166534">p-Block (Gr 13–18)</text>
    <text x="354" y="99" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#166534">ns² np¹⁻⁶ (He excluded)</text>

    {/* Staircase inside p-block */}
    <path d="M 296 108 L 316 108 L 316 124 L 338 124 L 338 140 L 360 140 L 360 156 L 382 156 L 382 174"
      fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
    <text x="348" y="118" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#1D4ED8">Metalloids:</text>
    <text x="366" y="130" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#1D4ED8">B, Si, Ge, As, Sb, Te</text>
    <text x="314" y="176" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#334155">Metals</text>
    <text x="314" y="186" textAnchor="middle" fontSize="7.3" fill="#475569">(Al, Ga, Pb)</text>
    <text x="401" y="160" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#991B1B">Non-</text>
    <text x="401" y="170" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#991B1B">metals</text>
    <text x="401" y="182" textAnchor="middle" fontSize="7" fill="#475569">(C, N, O, F)</text>

    {/* f-block */}
    <rect x="92" y="202" width="286" height="42" rx="3" fill="#FCE7F3" stroke="#BE185D" strokeWidth="1.2" />
    <text x="235" y="219" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#9D174D">
      f-Block (Inner Transition): Lanthanides (4f) &amp; Actinides (5f)
    </text>
    <text x="235" y="234" textAnchor="middle" fontSize="7.9" fill="#475569">
      Valence electrons enter (n−2)f sub-shell • Period 6 (Z=57–71) &amp; Period 7 (Z=89–103)
    </text>

    {/* Right Panel: Decoding Position <-> Configuration */}
    <rect x="450" y="38" width="292" height="218" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="596" y="55" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#166534">
      Configuration ↔ Position Rules (SLOs C-03, C-04, C-08)
    </text>

    <rect x="462" y="66" width="268" height="58" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="472" y="81" fontSize="8.9" fontWeight="700" fill="#1E3A8A">1. Period Number = Largest Principal Quantum No. (n)</text>
    <text x="472" y="96" fontSize="8.2" fill="#1E293B">• Sulfur (Z=16): 1s² 2s² 2p⁶ <tspan fontWeight="700" fill="#1D4ED8">3s² 3p⁴</tspan> → <tspan fontWeight="700">n = 3 (Period 3)</tspan></text>
    <text x="472" y="111" fontSize="8.2" fill="#1E293B">• Bromine (Z=35): ...<tspan fontWeight="700" fill="#1D4ED8">4s²</tspan> 3d¹⁰ <tspan fontWeight="700" fill="#1D4ED8">4p⁵</tspan> → <tspan fontWeight="700">n = 4 (Period 4)</tspan></text>

    <rect x="462" y="131" width="268" height="62" rx="4" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="472" y="146" fontSize="8.9" fontWeight="700" fill="#92400E">2. Group Number from Valence Electrons (n_val):</text>
    <text x="472" y="161" fontSize="8.2" fill="#1E293B">• <tspan fontWeight="700">s-block:</tspan> IUPAC Group = n_val (1 or 2)</text>
    <text x="472" y="175" fontSize="8.2" fill="#1E293B">• <tspan fontWeight="700">p-block:</tspan> Old Group = n_val (IIIA–VIIIA); <tspan fontWeight="700" fill="#991B1B">IUPAC = n_val + 10</tspan></text>
    <text x="472" y="188" fontSize="7.9" fill="#475569">  e.g. S (3s² 3p⁴ → 6 val. e⁻) → Group VI-A = <tspan fontWeight="700">Group 16</tspan>!</text>

    <rect x="462" y="199" width="268" height="46" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="472" y="214" fontSize="8.6" fontWeight="700" fill="#0F172A">3. Valence e⁻ Dictates Metallic Character (C-07):</text>
    <text x="472" y="229" fontSize="8" fill="#334155">1–3 val. e⁻ → lose e⁻ (Metals) | 5–7 val. e⁻ → gain/share (Non-metals)</text>
    <text x="472" y="240" fontSize="7.6" fill="#475569">Period lengths: 2, 8, 8, 18, 18, 32, 32 elements.</text>
  </svg>
);

export const Unit10PeriodicTrendsDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Periodic trends across periods and down groups for atomic radius, ionic radius, ionization energy, electron affinity with fluorine-chlorine anomaly, and electronegativity"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Periodic &amp; Group Trends (Z_eff vs. Shielding) + Group 17 Electron Affinity Anomaly
    </text>

    {/* Card 1: Atomic & Ionic Radius */}
    <rect x="18" y="38" width="356" height="106" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="196" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
      1. Atomic &amp; Ionic Radii (SLO C-11-C-06)
    </text>
    <text x="30" y="74" fontSize="8.6" fill="#1E293B">• <tspan fontWeight="700" fill="#1D4ED8">Across Period (→):</tspan> DECREASES (higher Z_eff pulls same shell tighter).</text>
    <text x="30" y="90" fontSize="8.6" fill="#1E293B">• <tspan fontWeight="700" fill="#166534">Down Group (↓):</tspan> INCREASES (new shell n + stronger inner shielding).</text>
    <text x="30" y="107" fontSize="8.5" fontWeight="700" fill="#991B1B">• Cation &lt; Parent Atom (Na⁺ &lt; Na): loses outer shell + higher Z/e⁻ pull.</text>
    <text x="30" y="123" fontSize="8.5" fontWeight="700" fill="#92400E">• Anion &gt; Parent Atom (Cl⁻ &gt; Cl): extra e⁻ boosts e⁻–e⁻ repulsion.</text>
    <text x="30" y="137" fontSize="7.9" fill="#475569">Isoelectronic rule: higher nuclear charge Z = smaller radius (Al³⁺ &lt; Mg²⁺ &lt; Na⁺ &lt; F⁻ &lt; O²⁻).</text>

    {/* Card 2: Ionization Energy & Electronegativity */}
    <rect x="386" y="38" width="356" height="106" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="564" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#166534">
      2. Ionization Energy (IE) &amp; Electronegativity (EN)
    </text>
    <text x="398" y="74" fontSize="8.6" fill="#1E293B">• <tspan fontWeight="700" fill="#166534">Across Period (→):</tspan> Both IE &amp; EN INCREASE (smaller r, stronger nuclear pull).</text>
    <text x="398" y="90" fontSize="8.6" fill="#1E293B">• <tspan fontWeight="700" fill="#991B1B">Down Group 1 (↓):</tspan> IE DECREASES (Li &gt; Na &gt; K &gt; Rb &gt; Cs) as r &amp; shielding rise</text>
    <text x="406" y="104" fontSize="8.2" fill="#334155">→ valence e⁻ lost far more easily → Group 1 reactivity INCREASES down group!</text>
    <text x="398" y="120" fontSize="8.5" fontWeight="700" fill="#1D4ED8">• Peak EN = Fluorine (3.98 / 4.0) — strictly highest EN in Periodic Table!</text>
    <text x="398" y="136" fontSize="8.1" fill="#475569">• ΔEN Bond Rule (C-14): &gt;1.8 Ionic (NaCl 2.23) | 0.4–1.8 Polar | &lt;0.4 Non-polar (C–H 0.35).</text>

    {/* Card 3: Electron Affinity & Exceptions (Full Bottom) */}
    <rect x="18" y="152" width="724" height="106" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
    <text x="380" y="170" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#991B1B">
      3. Electron Affinity (EA) Trends &amp; Must-Know Board Exceptions (SLOs C-06, C-18)
    </text>

    <rect x="30" y="180" width="340" height="68" rx="4" fill="#FFFFFF" stroke="#FCA5A5" />
    <text x="40" y="196" fontSize="9.1" fontWeight="700" fill="#991B1B">Group 17 Anomaly: Why Cl &gt; F in Electron Affinity!</text>
    <text x="40" y="212" fontSize="8.3" fill="#1E293B">
      • Trend down Group 17 normally drops: <tspan fontWeight="700" fill="#1D4ED8">Cl (−349) &gt; F (−328) &gt; Br (−325) &gt; I (−295) kJ/mol</tspan>
    </text>
    <text x="40" y="227" fontSize="8.2" fill="#334155">
      • <tspan fontWeight="700">Why F is LESS exothermic than Cl:</tspan> Fluorine’s tiny 2p sub-shell has high electron
    </text>
    <text x="46" y="239" fontSize="8.1" fill="#334155">
      density → strong e⁻–e⁻ repulsion against the incoming electron! (Iodine = lowest EA.)
    </text>

    <rect x="382" y="180" width="348" height="68" rx="4" fill="#FFFFFF" stroke="#93C5FD" />
    <text x="392" y="196" fontSize="9.1" fontWeight="700" fill="#1E3A8A">Horizontal EA Irregularities (Be = 0, N = +7 kJ/mol):</text>
    <text x="392" y="212" fontSize="8.3" fill="#1E293B">
      • General rule: EA becomes more negative across a period (tighter Z_eff attraction).
    </text>
    <text x="392" y="227" fontSize="8.2" fill="#334155">
      • <tspan fontWeight="700">Group 2 (Be, Mg) &amp; Group 15 (N):</tspan> Extra stability of filled ns² (Be) and
    </text>
    <text x="398" y="239" fontSize="8.1" fill="#334155">
      exact half-filled 2p³ (N) resists adding an e⁻; Noble gases (ns² np⁶) = 0!
    </text>
  </svg>
);

export const Unit10Period3OxidesChloridesDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Period 3 oxides and chlorides progression from Na to Cl showing oxidation numbers, ionic-to-covalent bonding shift, amphoteric aluminum oxide, and aqueous chloride pH drop"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Period 3 Continuity (Na → Cl): Oxidation State (+1 to +7), Oxide Acid–Base Shift &amp; Chloride Hydrolysis pH
    </text>

    {/* Column Headers */}
    <rect x="18" y="38" width="724" height="22" rx="4" fill="#1E293B" />
    <text x="72" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">Group IA (Na)</text>
    <text x="174" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">IIA (Mg)</text>
    <text x="276" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FDE68A">IIIA (Al)</text>
    <text x="378" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">IVA (Si)</text>
    <text x="480" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">VA (P)</text>
    <text x="582" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">VIA (S)</text>
    <text x="684" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">VIIA (Cl)</text>

    {/* Row 1: Highest Oxide + Ox State */}
    <rect x="18" y="64" width="102" height="62" rx="4" fill="#DBEAFE" stroke="#3B82F6" />
    <text x="69" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">Na₂O (+1)</text>
    <text x="69" y="96" textAnchor="middle" fontSize="8" fill="#1E293B">Giant Ionic</text>
    <text x="69" y="110" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1D4ED8">Strongly Basic</text>
    <text x="69" y="122" textAnchor="middle" fontSize="7.4" fill="#334155">NaOH (pH 13–14)</text>

    <rect x="122" y="64" width="102" height="62" rx="4" fill="#E0F2FE" stroke="#0284C7" />
    <text x="173" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0369A1">MgO (+2)</text>
    <text x="173" y="96" textAnchor="middle" fontSize="8" fill="#1E293B">Giant Ionic</text>
    <text x="173" y="110" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0369A1">Basic</text>
    <text x="173" y="122" textAnchor="middle" fontSize="7.4" fill="#334155">Mg(OH)₂ (pH ~9)</text>

    <rect x="226" y="64" width="102" height="62" rx="4" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
    <text x="277" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#92400E">Al₂O₃ (+3)</text>
    <text x="277" y="96" textAnchor="middle" fontSize="8" fill="#1E293B">Ionic / Covalent</text>
    <text x="277" y="110" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#B45309">AMPHOTERIC</text>
    <text x="277" y="122" textAnchor="middle" fontSize="7.3" fill="#475569">Reacts w/ HCl &amp; NaOH</text>

    <rect x="330" y="64" width="102" height="62" rx="4" fill="#FEF2F2" stroke="#F87171" />
    <text x="381" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#991B1B">SiO₂ (+4)</text>
    <text x="381" y="96" textAnchor="middle" fontSize="8" fill="#1E293B">Giant Covalent</text>
    <text x="381" y="110" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#991B1B">Weakly Acidic</text>
    <text x="381" y="122" textAnchor="middle" fontSize="7.3" fill="#475569">Insoluble; hot NaOH</text>

    <rect x="434" y="64" width="102" height="62" rx="4" fill="#FEE2E2" stroke="#EF4444" />
    <text x="485" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#991B1B">P₄O₁₀ (+5)</text>
    <text x="485" y="96" textAnchor="middle" fontSize="8" fill="#1E293B">Molecular Cov.</text>
    <text x="485" y="110" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#991B1B">Acidic</text>
    <text x="485" y="122" textAnchor="middle" fontSize="7.3" fill="#475569">H₃PO₄ (pH ~1–2)</text>

    <rect x="538" y="64" width="102" height="62" rx="4" fill="#FECACA" stroke="#DC2626" />
    <text x="589" y="81" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#7F1D1D">SO₂(+4)/SO₃(+6)</text>
    <text x="589" y="96" textAnchor="middle" fontSize="8" fill="#1E293B">Molecular Cov.</text>
    <text x="589" y="110" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#7F1D1D">Strongly Acidic</text>
    <text x="589" y="122" textAnchor="middle" fontSize="7.3" fill="#475569">H₂SO₃ / H₂SO₄ (pH ~1)</text>

    <rect x="642" y="64" width="100" height="62" rx="4" fill="#FCA5A5" stroke="#B91C1C" />
    <text x="692" y="81" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#7F1D1D">Cl₂O₇ (+7)</text>
    <text x="692" y="96" textAnchor="middle" fontSize="8" fill="#1E293B">Molecular Cov.</text>
    <text x="692" y="110" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#7F1D1D">V. Strongly Acidic</text>
    <text x="692" y="122" textAnchor="middle" fontSize="7.3" fill="#475569">HClO₄ (pH ~0–1)</text>

    {/* Bonding arrow banner */}
    <rect x="18" y="134" width="724" height="22" rx="4" fill="#F1F5F9" stroke="#CBD5E1" />
    <text x="380" y="149" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="#0F172A">
      Across Period 3: ΔEN decreases → Bonding shifts Giant Ionic (high m.p., molten conductor) ⟶ Giant Network (SiO₂) ⟶ Simple Molecular Covalent (low m.p., insulator)
    </text>

    {/* Row 2: Period 3 Chlorides + Hydrolysis pH */}
    <rect x="18" y="164" width="724" height="96" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
    <text x="380" y="182" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="#0F172A">
      Period 3 Chlorides in Water (SLOs C-11-C-13, C-15)
    </text>

    <rect x="28" y="191" width="144" height="58" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="100" y="207" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#166534">NaCl(s) • Ionic</text>
    <text x="100" y="222" textAnchor="middle" fontSize="8" fill="#1E293B">Simple dissolution (no hydrol.)</text>
    <text x="100" y="238" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#166534">Neutral: pH = 7</text>

    <rect x="178" y="191" width="136" height="58" rx="4" fill="#ECFDF5" stroke="#6EE7B7" />
    <text x="246" y="207" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#047857">MgCl₂(s) • Ionic</text>
    <text x="246" y="222" textAnchor="middle" fontSize="8" fill="#1E293B">Dissolves; slight Mg²⁺ hydrol.</text>
    <text x="246" y="238" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#047857">pH ≈ 6.5 (near 7)</text>

    <rect x="320" y="191" width="140" height="58" rx="4" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="390" y="207" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#92400E">AlCl₃ (Al₂Cl₆) • Cov.</text>
    <text x="390" y="222" textAnchor="middle" fontSize="7.8" fill="#1E293B">AlCl₃ + 3H₂O → Al(OH)₃ + 3HCl</text>
    <text x="390" y="238" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#B45309">Acidic: pH ≈ 3</text>

    <rect x="466" y="191" width="132" height="58" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="532" y="207" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#991B1B">SiCl₄(l) • Covalent</text>
    <text x="532" y="222" textAnchor="middle" fontSize="7.8" fill="#1E293B">+ 4H₂O → Si(OH)₄ + 4HCl</text>
    <text x="532" y="238" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#991B1B">Strongly Acidic: pH ≈ 0–2</text>

    <rect x="604" y="191" width="128" height="58" rx="4" fill="#FEE2E2" stroke="#EF4444" />
    <text x="668" y="207" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#7F1D1D">PCl₅(s) • Covalent</text>
    <text x="668" y="222" textAnchor="middle" fontSize="7.8" fill="#1E293B">+ 4H₂O → H₃PO₄ + 5HCl</text>
    <text x="668" y="238" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#7F1D1D">Strongly Acidic: pH ≈ 0–2</text>
  </svg>
);
