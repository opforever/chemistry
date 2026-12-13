import React from 'react';

export const Unit12RedoxHxStabilityDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Halogen oxidizing power and halide reducing power opposing trends, reaction vigor with hydrogen, and HX bond thermal stability vs acid strength"
  >
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Group 17 Redox Opposition, H₂ + X₂ Reactivity &amp; HX Bond Strength vs. Acid Strength
    </text>

    {/* Left: Oxidizing Power X2 vs Reducing Power X- */}
    <rect x="18" y="38" width="356" height="122" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="196" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
      1. Opposing Redox Trends (SLOs C-11-C-22 &amp; C-11-C-25)
    </text>

    <rect x="28" y="64" width="164" height="86" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="110" y="79" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="#1D4ED8">
      Oxidizing Power (X₂ + 2e⁻ → 2X⁻)
    </text>
    <text x="110" y="95" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0F172A">
      F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂
    </text>
    <text x="36" y="111" fontSize="7.7" fill="#334155">• Small radius + high EN draws e⁻ best.</text>
    <text x="36" y="124" fontSize="7.7" fill="#334155">• Cl₂ displaces Br⁻ &amp; I⁻; Br₂ displaces</text>
    <text x="42" y="136" fontSize="7.7" fill="#334155">only I⁻; I₂ displaces NO halide ion.</text>

    <rect x="200" y="64" width="164" height="86" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="282" y="79" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="#991B1B">
      Reducing Power (2X⁻ → X₂ + 2e⁻)
    </text>
    <text x="282" y="95" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0F172A">
      I⁻ &gt; Br⁻ &gt; Cl⁻ &gt; F⁻
    </text>
    <text x="208" y="111" fontSize="7.7" fill="#334155">• Largest ionic radius + extra shielding</text>
    <text x="214" y="124" fontSize="7.7" fill="#334155">→ weakest nuclear pull on outer e⁻.</text>
    <text x="208" y="137" fontSize="7.7" fontWeight="700" fill="#991B1B">• I⁻ loses e⁻ easiest (reduces H₂SO₄→H₂S)</text>

    {/* Right: Reaction with H2 */}
    <rect x="386" y="38" width="356" height="122" rx="6" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.2" />
    <text x="564" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
      2. Reaction with Hydrogen: H₂ + X₂ → 2HX (SLO C-11-C-23)
    </text>
    <text x="398" y="73" fontSize="8.4" fill="#1E293B">
      • <tspan fontWeight="700" fill="#991B1B">H₂ + F₂ → 2HF:</tspan> Violent explosion even in cold &amp; darkness!
    </text>
    <text x="398" y="91" fontSize="8.4" fill="#1E293B">
      • <tspan fontWeight="700" fill="#B45309">H₂ + Cl₂ → 2HCl:</tspan> Slow in dark; explodes in UV sunlight / flame.
    </text>
    <text x="398" y="109" fontSize="8.4" fill="#1E293B">
      • <tspan fontWeight="700" fill="#1D4ED8">H₂ + Br₂ → 2HBr:</tspan> Needs ~200–300 °C or Pt catalyst; mild flame.
    </text>
    <text x="398" y="127" fontSize="8.4" fill="#1E293B">
      • <tspan fontWeight="700" fill="#475569">H₂ + I₂ ⇌ 2HI:</tspan> Reversible &amp; incomplete even with sustained heat.
    </text>
    <text x="398" y="147" fontSize="7.9" fontWeight="700" fill="#92400E">
      Vigor drops down group (F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂) as atom size grows &amp; EN falls.
    </text>

    {/* Bottom Panel: HX Thermal Stability vs Acid Strength */}
    <rect x="18" y="168" width="724" height="96" rx="6" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
    <text x="380" y="186" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#166534">
      3. Hydrogen Halides: Bond Energy &amp; Thermal Stability vs. Aqueous Acid Strength (SLO C-11-C-24)
    </text>

    <rect x="30" y="196" width="162" height="58" rx="4" fill="#FFFFFF" stroke="#86EFAC" />
    <text x="111" y="211" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#166534">HF (BE: 565 kJ/mol)</text>
    <text x="111" y="225" textAnchor="middle" fontSize="7.9" fill="#1E293B">Shortest H–F bond (92 pm)</text>
    <text x="111" y="238" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#1D4ED8">Highest thermal stability</text>
    <text x="111" y="249" textAnchor="middle" fontSize="7.4" fill="#991B1B">Weak acid in water!</text>

    <rect x="208" y="196" width="162" height="58" rx="4" fill="#FFFFFF" stroke="#86EFAC" />
    <text x="289" y="211" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#047857">HCl (BE: 431 kJ/mol)</text>
    <text x="289" y="225" textAnchor="middle" fontSize="7.9" fill="#1E293B">Longer H–Cl bond (127 pm)</text>
    <text x="289" y="238" textAnchor="middle" fontSize="7.9" fill="#334155">Stable to ~1500 °C</text>
    <text x="289" y="249" textAnchor="middle" fontSize="7.4" fill="#166534">Strong acid</text>

    <rect x="386" y="196" width="162" height="58" rx="4" fill="#FFFFFF" stroke="#FCD34D" />
    <text x="467" y="211" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#92400E">HBr (BE: 366 kJ/mol)</text>
    <text x="467" y="225" textAnchor="middle" fontSize="7.9" fill="#1E293B">Longer H–Br bond (141 pm)</text>
    <text x="467" y="238" textAnchor="middle" fontSize="7.9" fill="#B45309">Decomposes slightly ~800 °C</text>
    <text x="467" y="249" textAnchor="middle" fontSize="7.4" fill="#166534">Stronger acid</text>

    <rect x="564" y="196" width="166" height="58" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="647" y="211" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#991B1B">HI (BE: 299 kJ/mol)</text>
    <text x="647" y="225" textAnchor="middle" fontSize="7.9" fill="#1E293B">Longest H–I bond (161 pm)</text>
    <text x="647" y="238" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#991B1B">Decomposes at 400 °C → purple I₂</text>
    <text x="647" y="249" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#166534">STRONGEST HX acid!</text>
  </svg>
);

export const Unit12HalideTestsChlorinationDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Halide ion diagnostics with AgNO3 and concentrated H2SO4 plus chlorine water disinfection mechanism generating HOCl and ClO-"
  >
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Halide Ion Reactions (Ag⁺ &amp; Conc. H₂SO₄) and Chlorine Water Purification (SLOs C-11-C-26 &amp; C-11-C-29)
    </text>

    {/* Top Left: Ag+ Test */}
    <rect x="18" y="38" width="290" height="130" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="163" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">
      A. Aqueous AgNO₃ Test (Acidified w/ dil. HNO₃)
    </text>
    <text x="30" y="72" fontSize="8" fill="#475569">
      Ag⁺(aq) + X⁻(aq) → AgX(s)  [HNO₃ removes CO₃²⁻/OH⁻]
    </text>

    <rect x="28" y="80" width="270" height="18" rx="3" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="36" y="92" fontSize="8" fontWeight="700" fill="#334155">F⁻(aq)  →  No precipitate (AgF is water-soluble!)</text>

    <rect x="28" y="102" width="270" height="18" rx="3" fill="#FFFFFF" stroke="#94A3B8" />
    <text x="36" y="114" fontSize="8" fontWeight="700" fill="#0F172A">Cl⁻(aq) →  AgCl(s): Crisp White Curdy Precipitate</text>

    <rect x="28" y="124" width="270" height="18" rx="3" fill="#FEFCE8" stroke="#EAB308" />
    <text x="36" y="136" fontSize="8" fontWeight="700" fill="#854D0E">Br⁻(aq) →  AgBr(s): Cream / Pale Buff Precipitate</text>

    <rect x="28" y="146" width="270" height="18" rx="3" fill="#FEF08A" stroke="#CA8A04" />
    <text x="36" y="158" fontSize="8" fontWeight="700" fill="#713F12">I⁻(aq)  →  AgI(s): Bright Canary-Yellow Precipitate</text>

    {/* Top Right: Conc H2SO4 Redox Cascade */}
    <rect x="320" y="38" width="422" height="130" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.2" />
    <text x="531" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#991B1B">
      B. Halide Salts + Conc. H₂SO₄(l): Acid–Base vs. Sulfur Reduction Cascade
    </text>

    <rect x="330" y="64" width="402" height="28" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="338" y="76" fontSize="8" fontWeight="700" fill="#1E3A8A">
      F⁻ / Cl⁻ (Weak Reducers): Acid–Base Displacement ONLY (S stays +6)
    </text>
    <text x="338" y="88" fontSize="7.8" fill="#1E293B">
      NaCl(s) + H₂SO₄(l) → NaHSO₄(s) + HCl(g)↑  [Steamy white fumes; NO redox]
    </text>

    <rect x="330" y="96" width="402" height="29" rx="3" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="338" y="108" fontSize="8" fontWeight="700" fill="#92400E">
      Br⁻ (Moderate Reducer): Reduces S(+6) → S(+4) in SO₂
    </text>
    <text x="338" y="120" fontSize="7.7" fill="#1E293B">
      2HBr + H₂SO₄ → Br₂(g) [red-brown] + SO₂(g) [choking] + 2H₂O
    </text>

    <rect x="330" y="129" width="402" height="33" rx="3" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="338" y="141" fontSize="8" fontWeight="700" fill="#991B1B">
      I⁻ (Strongest Reducer): Reduces S(+6) → +4 (SO₂) → 0 (S) → −2 (H₂S)!
    </text>
    <text x="338" y="154" fontSize="7.7" fontWeight="700" fill="#7F1D1D">
      8HI + H₂SO₄ → 4I₂ [violet vapor / black solid] + H₂S(g) [rotten-egg] + 4H₂O
    </text>

    {/* Bottom: Water Purification with Cl2 */}
    <rect x="18" y="176" width="724" height="88" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.2" />
    <text x="380" y="194" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#065F46">
      C. Chlorine in Water Purification — Active Species HOCl &amp; ClO⁻ (SLO C-11-C-29)
    </text>

    <rect x="30" y="203" width="235" height="50" rx="4" fill="#FFFFFF" stroke="#6EE7B7" />
    <text x="147" y="218" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#065F46">
      1. Disproportionation in Water
    </text>
    <text x="147" y="232" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0F172A">
      Cl₂(g) + H₂O(l) ⇌ HCl(aq) + HOCl(aq)
    </text>
    <text x="147" y="245" textAnchor="middle" fontSize="7.4" fill="#475569">
      Ox. state of Cl splits: 0 → −1 (Cl⁻) &amp; +1 (HOCl)
    </text>

    <path d="M 268 228 L 288 228" stroke="#059669" strokeWidth="1.8" />
    <polygon points="288,224 296,228 288,232" fill="#059669" />

    <rect x="298" y="203" width="205" height="50" rx="4" fill="#FFFFFF" stroke="#6EE7B7" />
    <text x="400" y="218" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#065F46">
      2. Active Hypochlorite Equilibrium
    </text>
    <text x="400" y="232" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#1D4ED8">
      HOCl(aq) ⇌ H⁺(aq) + ClO⁻(aq)
    </text>
    <text x="400" y="245" textAnchor="middle" fontSize="7.4" fill="#475569">
      Optimal municipal pH 6.5–7.5 favors HOCl
    </text>

    <path d="M 506 228 L 526 228" stroke="#059669" strokeWidth="1.8" />
    <polygon points="526,224 534,228 526,232" fill="#059669" />

    <rect x="536" y="203" width="196" height="50" rx="4" fill="#FFFFFF" stroke="#047857" />
    <text x="634" y="218" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#065F46">
      3. Pathogen Destruction (Bactericide)
    </text>
    <text x="634" y="232" textAnchor="middle" fontSize="7.7" fill="#1E293B">
      Neutral HOCl &amp; ClO⁻ oxidize bacterial
    </text>
    <text x="634" y="244" textAnchor="middle" fontSize="7.7" fill="#1E293B">
      cell walls/enzymes (HOCl ~80× faster!).
    </text>
  </svg>
);
