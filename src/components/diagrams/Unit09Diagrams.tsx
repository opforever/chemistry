import React from 'react';

export const Unit09ConjugateLewisDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Bronsted-Lowry conjugate acid-base pairs with proton transfer arrows, amphoteric water behavior, and Lewis coordinate covalent adduct formation between ammonia and boron trifluoride"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Brønsted–Lowry Conjugate Pairs (H⁺ Transfer) &amp; Lewis Adducts (Lone-Pair Donation)
    </text>

    {/* Left Panel: Bronsted-Lowry Conjugate Pairs */}
    <rect x="18" y="38" width="406" height="222" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="221" y="56" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#1E3A8A">
      1. Brønsted–Lowry Pairs (Differ by Exactly One H⁺)
    </text>

    {/* Reaction 1 */}
    <rect x="30" y="68" width="382" height="84" rx="5" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="221" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="#0F172A">
      <tspan fill="#991B1B">HCl(aq)</tspan>  +  <tspan fill="#1D4ED8">H₂O(l)</tspan>   ⇌   <tspan fill="#1E3A8A">H₃O⁺(aq)</tspan>  +  <tspan fill="#B45309">Cl⁻(aq)</tspan>
    </text>
    <text x="64" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#991B1B">Acid₁</text>
    <text x="132" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1D4ED8">Base₂</text>
    <text x="278" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1E3A8A">Conj. Acid₂</text>
    <text x="358" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#B45309">Conj. Base₁</text>

    {/* Conjugate Pair Arcs */}
    <path d="M 64 108 C 64 134, 358 134, 358 108" fill="none" stroke="#991B1B" strokeWidth="1.4" />
    <text x="211" y="144" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#991B1B">
      Pair 1: HCl (strong) → loses H⁺ → Cl⁻ (extremely weak conj. base)
    </text>
    <path d="M 132 108 C 132 122, 278 122, 278 108" fill="none" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="3 2" />

    {/* Reaction 2: Amphoteric Water */}
    <rect x="30" y="160" width="382" height="88" rx="5" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="221" y="177" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#166534">
      Amphoteric Water &amp; Conjugate Salt Hydrolysis Link (SLOs B-130–132)
    </text>
    <text x="221" y="196" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      <tspan fill="#1D4ED8">NH₃(aq)</tspan> + <tspan fill="#991B1B">H₂O(l)</tspan>  ⇌  <tspan fill="#991B1B">NH₄⁺(aq)</tspan> + <tspan fill="#1D4ED8">OH⁻(aq)</tspan>
    </text>
    <text x="44" y="214" fontSize="8.3" fill="#334155">
      • <tspan fontWeight="700" fill="#166534">Amphoteric:</tspan> H₂O accepts H⁺ from HCl, yet donates H⁺ to NH₃!
    </text>
    <text x="44" y="229" fontSize="8.3" fill="#334155">
      • <tspan fontWeight="700" fill="#991B1B">Inverse Rule:</tspan> Weak base NH₃ → strong-enough conj. acid NH₄⁺
    </text>
    <text x="52" y="241" fontSize="8.2" fill="#991B1B" fontWeight="700">
      hydrolyzes water: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ (Acidic Salt!)
    </text>

    {/* Right Panel: Lewis Acid-Base Coordinate Covalent Bond */}
    <rect x="436" y="38" width="306" height="222" rx="6" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.2" />
    <text x="589" y="56" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#92400E">
      2. Lewis Acid–Base (Coordinate Covalent Bond)
    </text>

    {/* Lewis Base NH3 */}
    <rect x="448" y="68" width="126" height="90" rx="5" fill="#EFF6FF" stroke="#3B82F6" />
    <text x="511" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#1E3A8A">Lewis Base</text>
    <text x="511" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">H₃N<tspan fill="#DC2626">:</tspan></text>
    <text x="511" y="123" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1D4ED8">Electron-Pair Donor</text>
    <text x="511" y="137" textAnchor="middle" fontSize="7.9" fill="#475569">Has lone pair</text>
    <text x="511" y="150" textAnchor="middle" fontSize="7.9" fill="#475569">(NH₃, H₂O, OH⁻, Cl⁻)</text>

    {/* Lewis Acid BF3 */}
    <rect x="604" y="68" width="126" height="90" rx="5" fill="#FEF2F2" stroke="#EF4444" />
    <text x="667" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#991B1B">Lewis Acid</text>
    <text x="667" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">□BF₃</text>
    <text x="667" y="123" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#991B1B">Electron-Pair Acceptor</text>
    <text x="667" y="137" textAnchor="middle" fontSize="7.9" fill="#475569">Empty orbital (6 e⁻)</text>
    <text x="667" y="150" textAnchor="middle" fontSize="7.9" fill="#475569">(BF₃, AlCl₃, H⁺, Fe³⁺)</text>

    {/* Donor Arrow */}
    <path d="M 576 105 L 601 105" stroke="#DC2626" strokeWidth="2.2" />
    <polygon points="602,105 595,101 595,109" fill="#DC2626" />

    {/* Adduct Result */}
    <rect x="448" y="168" width="282" height="80" rx="5" fill="#FFFBEB" stroke="#D97706" />
    <text x="589" y="185" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#92400E">
      Coordinate Covalent Adduct (Both e⁻ from N!)
    </text>
    <text x="589" y="207" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
      H₃N <tspan fill="#DC2626">→</tspan> BF₃   <tspan fontSize="9.5" fill="#475569">(or H₃N⁺–BF₃⁻)</tspan>
    </text>
    <text x="589" y="226" textAnchor="middle" fontSize="8.1" fill="#334155">
      Zero proton transfer occurs — proves Lewis model is broader
    </text>
    <text x="589" y="239" textAnchor="middle" fontSize="8.1" fill="#334155">
      than Brønsted–Lowry! (Same for H₂O: + H⁺ → H₃O⁺).
    </text>
  </svg>
);

export const Unit09PhWeakBufferDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Water autoionization pH scale, strong versus weak acid ionization algebra, and acidic buffer mechanism resisting pH shifts"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      pH Scale (K_w at 25 °C), Strong vs. Weak Acid Ionization &amp; Buffer Action
    </text>

    {/* Top strip: pH scale */}
    <rect x="18" y="34" width="724" height="58" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.1" />
    <text x="380" y="50" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#0F172A">
      K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴   ⇒   pH + pOH = 14.00 (at 25 °C)
    </text>
    {/* Gradient bar approximation */}
    <rect x="38" y="58" width="228" height="14" rx="2" fill="#FEE2E2" stroke="#DC2626" />
    <rect x="266" y="58" width="228" height="14" rx="2" fill="#F0FDF4" stroke="#16A34A" />
    <rect x="494" y="58" width="228" height="14" rx="2" fill="#DBEAFE" stroke="#2563EB" />
    <text x="152" y="68" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#991B1B">ACIDIC: pH &lt; 7 ([H⁺] &gt; [OH⁻])</text>
    <text x="380" y="68" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#166534">NEUTRAL: pH = 7 (10⁻⁷ M)</text>
    <text x="608" y="68" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1E3A8A">BASIC: pH &gt; 7 ([OH⁻] &gt; [H⁺])</text>
    <text x="380" y="86" textAnchor="middle" fontSize="8" fill="#475569">
      Note (SLO C-11-B-133): pK_a = −log₁₀(K_a); stronger acid = larger K_a = smaller pK_a. (K_b &amp; K_w = K_a × K_b excluded from exam!)
    </text>

    {/* Bottom Left: Strong vs Weak Acid Calculation */}
    <rect x="18" y="100" width="352" height="160" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.2" />
    <text x="194" y="118" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="#1E3A8A">
      Strong vs. Weak Acid [H₃O⁺] &amp; pH Roadmap
    </text>
    <rect x="30" y="126" width="328" height="56" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="40" y="142" fontSize="9" fontWeight="700" fill="#1E3A8A">1. Strong Acids &amp; Alkalis (100% Ionized):</text>
    <text x="40" y="157" fontSize="8.3" fill="#1E293B">• Monoprotic HCl/HNO₃: [H⁺] = C  |  Diprotic H₂SO₄: [H⁺] ≈ 2C</text>
    <text x="40" y="172" fontSize="8.3" fill="#1E293B">• Strong Alkali NaOH: [OH⁻] = C → pOH = −log[OH⁻] → pH = 14 − pOH</text>

    <rect x="30" y="188" width="328" height="62" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="40" y="204" fontSize="9" fontWeight="700" fill="#991B1B">2. Weak Acid HA(aq) + H₂O ⇌ H₃O⁺ + A⁻ (K_a ≪ C):</text>
    <text x="40" y="219" fontSize="8.5" fontWeight="700" fill="#0F172A">K_a = x² / (C − x) ≈ x² / C   ⇒   [H₃O⁺] = √(K_a × C)</text>
    <text x="40" y="234" fontSize="8" fontWeight="700" fill="#991B1B">Check Textbook Ex 9.5 Error: 1.0 M HF (K_a = 7.2×10⁻⁴):</text>
    <text x="40" y="245" fontSize="8" fontWeight="700" fill="#166534">Correct √(7.2×10⁻⁴) = 0.0268 M (pH 1.57), NOT 0.268 M!</text>

    {/* Bottom Right: Acidic Buffer Mechanism */}
    <rect x="382" y="100" width="360" height="160" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="562" y="118" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="#166534">
      Acidic Buffer Action (CH₃COOH + CH₃COONa)
    </text>
    <rect x="394" y="126" width="336" height="44" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="562" y="143" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#166534">
      Henderson–Hasselbalch:  pH = pK_a + log₁₀([Salt] / [Acid])
    </text>
    <text x="562" y="160" textAnchor="middle" fontSize="8.2" fill="#334155">
      Large reservoir of BOTH weak acid (HA) and conjugate base (A⁻)
    </text>

    <rect x="394" y="177" width="162" height="72" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="475" y="193" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="#1E3A8A">Add Strong Acid (+H₃O⁺)</text>
    <text x="475" y="210" textAnchor="middle" fontSize="8.3" fill="#1E293B">Salt anion A⁻ mops up H⁺:</text>
    <text x="475" y="226" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#1E3A8A">CH₃COO⁻ + H⁺ → CH₃COOH</text>
    <text x="475" y="241" textAnchor="middle" fontSize="7.9" fill="#475569">pH barely falls!</text>

    <rect x="568" y="177" width="162" height="72" rx="4" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="649" y="193" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="#92400E">Add Strong Base (+OH⁻)</text>
    <text x="649" y="210" textAnchor="middle" fontSize="8.3" fill="#1E293B">Weak acid HA neutralizes OH⁻:</text>
    <text x="649" y="226" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#92400E">CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</text>
    <text x="649" y="241" textAnchor="middle" fontSize="7.9" fill="#475569">pH barely rises!</text>
  </svg>
);

export const Unit09KspCommonIonDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 270"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Solubility product equilibrium Ksp, ion product Qsp precipitation test, and common ion effect reducing AgCl solubility"
  >
    <rect x="4" y="4" width="752" height="262" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Solubility Product (K_sp), Precipitation Test (Q_sp vs. K_sp) &amp; Common Ion Effect
    </text>

    {/* Left: Ksp expressions & Qsp */}
    <rect x="18" y="38" width="356" height="218" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="196" y="56" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="#1E3A8A">
      1. K_sp Expressions &amp; Precipitation Criterion
    </text>

    <rect x="30" y="66" width="332" height="84" rx="5" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="40" y="82" fontSize="9.1" fontWeight="700" fill="#1E3A8A">Pure Solid (s) Is Omitted — Only Ions Appear:</text>
    <text x="40" y="99" fontSize="8.5" fill="#1E293B">• <tspan fontWeight="700">1:1 Salt</tspan> AgCl(s) ⇌ Ag⁺ + Cl⁻  ⇒  K_sp = [Ag⁺][Cl⁻] = <tspan fontWeight="700" fill="#1D4ED8">s²</tspan></text>
    <text x="40" y="116" fontSize="8.5" fill="#1E293B">• <tspan fontWeight="700">1:2 Salt</tspan> PbCl₂(s) ⇌ Pb²⁺ + 2Cl⁻  ⇒  K_sp = [Pb²⁺][Cl⁻]² = <tspan fontWeight="700" fill="#1D4ED8">4s³</tspan></text>
    <text x="40" y="133" fontSize="8.5" fill="#1E293B">• <tspan fontWeight="700">3:2 Salt</tspan> Ca₃(PO₄)₂ ⇌ 3Ca²⁺ + 2PO₄³⁻  ⇒  K_sp = [Ca²⁺]³[PO₄³⁻]² = <tspan fontWeight="700" fill="#1D4ED8">108s⁵</tspan></text>
    <text x="40" y="146" fontSize="7.9" fill="#475569">  (Remember: stoichiometry exponent applies INSIDE the bracket AND as power!)</text>

    <rect x="30" y="158" width="332" height="88" rx="5" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="40" y="174" fontSize="9.1" fontWeight="700" fill="#92400E">Predicting Precipitate via Ion Product Q_sp:</text>
    <text x="40" y="191" fontSize="8.6" fontWeight="700" fill="#166534">• Q_sp &lt; K_sp : Unsaturated → No precipitate (more solid dissolves)</text>
    <text x="40" y="208" fontSize="8.6" fontWeight="700" fill="#1D4ED8">• Q_sp = K_sp : Saturated equilibrium → Rate_diss = Rate_ppt</text>
    <text x="40" y="225" fontSize="8.6" fontWeight="700" fill="#991B1B">• Q_sp &gt; K_sp : Supersaturated → PRECIPITATE forms until Q_sp = K_sp!</text>
    <text x="40" y="240" fontSize="7.9" fill="#475569">Indus River check: Q_sp = 10⁻⁴⁵ ≪ K_sp(Ca₃(PO₄)₂) = 1.2×10⁻²⁹ → No ppt.</text>

    {/* Right: Common Ion Effect */}
    <rect x="386" y="38" width="356" height="218" rx="6" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.2" />
    <text x="564" y="56" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="#991B1B">
      2. Common Ion Effect: Crushing Solubility (SLOs B-140, B-141)
    </text>

    {/* Pure Water Box */}
    <rect x="398" y="68" width="156" height="106" rx="5" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="476" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">AgCl in Pure H₂O</text>
    <text x="476" y="102" textAnchor="middle" fontSize="8.4" fill="#1E293B">K_sp = 1.8 × 10⁻¹⁰</text>
    <text x="476" y="119" textAnchor="middle" fontSize="8.4" fill="#1E293B">[Ag⁺] = [Cl⁻] = s</text>
    <text x="476" y="136" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#166534">s = √(1.8×10⁻¹⁰)</text>
    <text x="476" y="153" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#166534">= 1.34 × 10⁻⁵ M</text>
    <text x="476" y="168" textAnchor="middle" fontSize="7.8" fill="#475569">(Baseline solubility)</text>

    {/* Arrow */}
    <path d="M 556 120 L 574 120" stroke="#991B1B" strokeWidth="2.2" />
    <polygon points="576,120 569,116 569,124" fill="#991B1B" />

    {/* Common Ion Box */}
    <rect x="576" y="68" width="154" height="106" rx="5" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="653" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">+ 0.10 M NaCl (Cl⁻)</text>
    <text x="653" y="102" textAnchor="middle" fontSize="8.4" fill="#1E293B">Shifts AgCl ⇌ Ag⁺ + Cl⁻ LEFT!</text>
    <text x="653" y="119" textAnchor="middle" fontSize="8.4" fill="#1E293B">[Cl⁻] ≈ 0.10 M, [Ag⁺] = s′</text>
    <text x="653" y="136" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#991B1B">s′ = (1.8×10⁻¹⁰) / 0.10</text>
    <text x="653" y="153" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#991B1B">= 1.8 × 10⁻⁹ M</text>
    <text x="653" y="168" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#991B1B">(7,400× LESS soluble!)</text>

    {/* Bottom examples */}
    <rect x="398" y="182" width="332" height="64" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="408" y="198" fontSize="8.8" fontWeight="700" fill="#0F172A">Classic Common-Ion Applications:</text>
    <text x="408" y="214" fontSize="8.2" fill="#334155">1. Purifying crude NaCl by bubbling HCl(g): high [Cl⁻] precipitates pure NaCl.</text>
    <text x="408" y="229" fontSize="8.2" fill="#334155">2. Adding Na₂CO₃ (CO₃²⁻) to H₂CO₃(aq) suppresses ionization → shifts LEFT.</text>
    <text x="408" y="241" fontSize="7.9" fontWeight="700" fill="#1D4ED8">Key Rule: Common ion lowers solubility, while K_sp stays constant at fixed T!</text>
  </svg>
);
