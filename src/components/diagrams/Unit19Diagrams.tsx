import React from 'react';

export const Unit19CarbonylAdditionsTestsDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 325"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Carbonyl reactivity trend, true curved-arrow nucleophilic addition of HCN to ethanal, and diagnostic tests with 2,4-DNPH, Tollens, Fehling, and iodoform reagents"
  >
    <defs>
      <marker id="u19-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#1E293B" />
      </marker>
      <marker id="u19-curved" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="#DC2626" />
      </marker>
    </defs>

    <rect x="4" y="4" width="752" height="317" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
      Aldehydes &amp; Ketones: C=O Polarity, HCN Mechanism &amp; Diagnostic Tests (SLOs C-11-E-44 to E-49)
    </text>

    {/* Top-Left: Reactivity Order */}
    <rect x="16" y="36" width="230" height="128" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="131" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
      1. Why Aldehydes &gt; Ketones (Nu⁻ Attack)
    </text>
    <text x="131" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      R → C(δ⁺) = O(δ⁻)
    </text>
    <text x="131" y="88" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#1D4ED8">
      HCHO  &gt;  RCHO  &gt;  R–CO–R′
    </text>
    <text x="26" y="106" fontSize="7.4" fill="#334155">• Electronic (+I): Two R groups on ketone</text>
    <text x="32" y="118" fontSize="7.4" fill="#334155">push e⁻ density onto C^δ⁺ (less electrophilic).</text>
    <text x="26" y="133" fontSize="7.4" fill="#334155">• Steric Hindrance: Bulky R groups block</text>
    <text x="32" y="145" fontSize="7.4" fill="#334155">approaching nucleophile trajectory.</text>

    {/* Top-Right: True Curved-Arrow HCN Mechanism */}
    <rect x="256" y="36" width="488" height="128" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.2" />
    <text x="500" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">
      2. Mechanism: Nucleophilic Addition of HCN (Base / KCN Catalyst) — Correct Curved Arrows!
    </text>

    {/* Step 1 Reactants */}
    <text x="272" y="88" fontSize="9" fontWeight="700" fill="#0F172A">CH₃</text>
    <text x="272" y="118" fontSize="9" fontWeight="700" fill="#0F172A">H</text>
    <line x1="292" y1="86" x2="308" y2="97" stroke="#0F172A" strokeWidth="1.4" />
    <line x1="286" y1="113" x2="308" y2="103" stroke="#0F172A" strokeWidth="1.4" />
    <text x="310" y="104" fontSize="10" fontWeight="700" fill="#1D4ED8">C</text>
    <text x="313" y="90" fontSize="7" fontWeight="700" fill="#1D4ED8">δ+</text>
    <line x1="322" y1="98" x2="345" y2="98" stroke="#0F172A" strokeWidth="1.4" />
    <line x1="322" y1="103" x2="345" y2="103" stroke="#0F172A" strokeWidth="1.4" />
    <text x="348" y="104" fontSize="10" fontWeight="700" fill="#DC2626">O</text>
    <text x="351" y="90" fontSize="7" fontWeight="700" fill="#DC2626">δ−</text>

    {/* Nucleophile :CN- */}
    <text x="294" y="140" fontSize="9.5" fontWeight="700" fill="#047857">:C≡N⁻</text>
    {/* Curved arrow from :CN- to carbonyl C */}
    <path d="M 304,129 Q 297,114 311,106" fill="none" stroke="#DC2626" strokeWidth="1.3" markerEnd="url(#u19-curved)" />
    {/* Curved arrow from C=O pi bond to O */}
    <path d="M 334,97 Q 340,84 351,92" fill="none" stroke="#DC2626" strokeWidth="1.3" markerEnd="url(#u19-curved)" />

    <text x="380" y="94" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">Step 1</text>
    <line x1="364" y1="100" x2="400" y2="100" stroke="#1E293B" strokeWidth="1.4" markerEnd="url(#u19-arrow)" />
    <text x="380" y="114" textAnchor="middle" fontSize="6.8" fill="#64748B">(slow)</text>

    {/* Alkoxide Intermediate */}
    <text x="412" y="88" fontSize="8.8" fontWeight="700" fill="#0F172A">CH₃</text>
    <text x="412" y="118" fontSize="8.8" fontWeight="700" fill="#0F172A">H</text>
    <line x1="432" y1="86" x2="448" y2="97" stroke="#0F172A" strokeWidth="1.4" />
    <line x1="425" y1="113" x2="448" y2="103" stroke="#0F172A" strokeWidth="1.4" />
    <text x="450" y="104" fontSize="10" fontWeight="700" fill="#0F172A">C</text>
    <line x1="454" y1="107" x2="454" y2="125" stroke="#0F172A" strokeWidth="1.4" />
    <text x="448" y="137" fontSize="9" fontWeight="700" fill="#047857">CN</text>
    <line x1="461" y1="100" x2="482" y2="100" stroke="#0F172A" strokeWidth="1.4" />
    <text x="484" y="104" fontSize="10" fontWeight="700" fill="#DC2626">O:⁻</text>

    {/* Proton transfer from H-CN */}
    <text x="515" y="104" fontSize="9" fontWeight="700" fill="#0F172A">+ H–CN</text>
    <path d="M 495,93 Q 512,77 526,93" fill="none" stroke="#DC2626" strokeWidth="1.3" markerEnd="url(#u19-curved)" />
    <path d="M 538,95 Q 545,84 553,94" fill="none" stroke="#DC2626" strokeWidth="1.3" markerEnd="url(#u19-curved)" />

    <text x="577" y="94" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">Step 2</text>
    <line x1="560" y1="100" x2="596" y2="100" stroke="#1E293B" strokeWidth="1.4" markerEnd="url(#u19-arrow)" />
    <text x="577" y="114" textAnchor="middle" fontSize="6.8" fill="#64748B">(fast)</text>

    {/* Cyanohydrin Product */}
    <rect x="603" y="68" width="132" height="74" rx="5" fill="#F0FDF4" stroke="#16A34A" />
    <text x="669" y="84" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#166534">
      2-Hydroxypropanenitrile
    </text>
    <text x="669" y="103" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F172A">
      CH₃–CH(OH)–CN
    </text>
    <text x="669" y="118" textAnchor="middle" fontSize="7.4" fill="#15803D">
      + CN⁻ regenerated!
    </text>
    <text x="669" y="133" textAnchor="middle" fontSize="7.1" fill="#475569">
      (+ H₃O⁺ → Lactic Acid!)
    </text>

    {/* Bottom Panel: 3 Diagnostic Tests */}
    <rect x="16" y="174" width="728" height="136" rx="6" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
    <text x="380" y="191" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      3. Complete Carbonyl Qualitative Identification Suite (C-11-E-47, E-48, E-49)
    </text>

    {/* 2,4-DNPH */}
    <rect x="28" y="200" width="224" height="100" rx="5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.2" />
    <text x="140" y="216" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#C2410C">
      A. 2,4-DNPH (Brady&apos;s Reagent)
    </text>
    <text x="140" y="232" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0F172A">
      Tests: ANY Aldehyde OR Ketone
    </text>
    <rect x="44" y="240" width="192" height="22" rx="4" fill="#FFEDD5" stroke="#FB923C" />
    <text x="140" y="255" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#9A3412">
      Yellow / Orange Hydrazone Precipitate
    </text>
    <text x="140" y="276" textAnchor="middle" fontSize="7.1" fill="#475569">
      Condensation (−H₂O) confirms C=O group.
    </text>
    <text x="140" y="289" textAnchor="middle" fontSize="7.1" fill="#475569">
      Recrystallize m.p. to identify exact isomer.
    </text>

    {/* Tollens & Fehling */}
    <rect x="264" y="200" width="232" height="100" rx="5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.2" />
    <text x="380" y="216" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#5B21B6">
      B. Mild Oxidants (Aldehyde vs. Ketone)
    </text>
    <rect x="274" y="224" width="212" height="32" rx="4" fill="#F5F3FF" stroke="#C4B5FD" />
    <text x="380" y="237" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#4C1D95">
      Tollens&apos; [Ag(NH₃)₂]⁺ / OH⁻ (warm)
    </text>
    <text x="380" y="250" textAnchor="middle" fontSize="7.3" fill="#0F172A">
      Aldehyde → Silver Mirror (Ag↓) | Ketone: None
    </text>
    <rect x="274" y="261" width="212" height="32" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="380" y="274" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#991B1B">
      Fehling&apos;s Cu²⁺(tartrate) / OH⁻ (warm)
    </text>
    <text x="380" y="287" textAnchor="middle" fontSize="7.3" fill="#0F172A">
      Aliphatic Aldehyde → Brick-Red Cu₂O↓ | Ketone: None
    </text>

    {/* Iodoform */}
    <rect x="508" y="200" width="224" height="100" rx="5" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="1.2" />
    <text x="620" y="216" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#854D0E">
      C. Alkaline Iodoform (I₂ + NaOH)
    </text>
    <text x="620" y="232" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0F172A">
      Detects ONLY: CH₃–C(=O)–R
    </text>
    <rect x="524" y="240" width="192" height="22" rx="4" fill="#FEF9C3" stroke="#EAB308" />
    <text x="620" y="255" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#713F12">
      Yellow CHI₃(s)↓ + RCOO⁻ + 3I⁻ + 3H₂O
    </text>
    <text x="620" y="276" textAnchor="middle" fontSize="7.1" fill="#15803D" fontWeight="700">
      PASS: Ethanal, Propanone, Butanone
    </text>
    <text x="620" y="289" textAnchor="middle" fontSize="7.1" fill="#DC2626">
      FAIL: Methanal, Propanal, Pentan-3-one
    </text>
  </svg>
);

export const Unit19CarboxylicAcidsEstersDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 290"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Three synthetic routes to carboxylic acids, five characteristic reactions including carbonate effervescence and LiAlH4 reduction, and reversible acid versus irreversible alkaline ester hydrolysis"
  >
    <rect x="4" y="4" width="752" height="282" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
      Carboxylic Acids &amp; Esters: Preparations, Reactions &amp; Hydrolysis Switch (SLOs C-11-E-50 to E-53)
    </text>

    {/* Left: 3 Syntheses */}
    <rect x="16" y="36" width="234" height="238" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.2" />
    <text x="133" y="54" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0369A1">
      1. Three Syntheses of RCOOH
    </text>

    <rect x="26" y="64" width="214" height="58" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="34" y="79" fontSize="8" fontWeight="700" fill="#1E3A8A">a. Oxidation (Reflux!)</text>
    <text x="34" y="94" fontSize="7.5" fill="#0F172A">RCH₂OH or RCHO + [O] (excess)</text>
    <text x="34" y="108" fontSize="7.4" fill="#0369A1">K₂Cr₂O₇/H⁺ or KMnO₄/H⁺, Reflux → RCOOH</text>

    <rect x="26" y="130" width="214" height="66" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="34" y="145" fontSize="8" fontWeight="700" fill="#166534">b. Hydrolysis of Nitriles (+1 Carbon)</text>
    <text x="34" y="160" fontSize="7.4" fill="#0F172A">• Acid: RCN + 2H₂O + HCl → RCOOH + NH₄Cl</text>
    <text x="34" y="174" fontSize="7.4" fill="#0F172A">• Alkali: RCN + OH⁻ + H₂O → RCOO⁻ + NH₃</text>
    <text x="34" y="187" fontSize="7.2" fontWeight="700" fill="#DC2626">  + Must acidify (H⁺) to get free RCOOH!</text>

    <rect x="26" y="204" width="214" height="60" rx="4" fill="#FAF5FF" stroke="#D8B4FE" />
    <text x="34" y="219" fontSize="8" fontWeight="700" fill="#6B21A8">c. Hydrolysis of Esters</text>
    <text x="34" y="234" fontSize="7.4" fill="#0F172A">• Dil. H₂SO₄(aq), Heat ⇌ RCOOH + R′OH</text>
    <text x="34" y="248" fontSize="7.4" fill="#0F172A">• Dil. NaOH(aq), Heat → RCOO⁻Na⁺ + R′OH</text>
    <text x="34" y="259" fontSize="7.1" fill="#7E22CE">(Then add HCl(aq) → RCOOH)</text>

    {/* Middle: 5 Reactions of RCOOH */}
    <rect x="260" y="36" width="246" height="238" rx="6" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.2" />
    <text x="383" y="54" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#166534">
      2. Five Core Reactions of RCOOH
    </text>

    <rect x="270" y="64" width="226" height="36" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="278" y="78" fontSize="7.8" fontWeight="700" fill="#0F172A">a. Reactive Metals (Na, Mg)</text>
    <text x="278" y="92" fontSize="7.5" fill="#334155">2CH₃COOH + 2Na → 2CH₃COONa + H₂↑</text>

    <rect x="270" y="106" width="226" height="36" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="278" y="120" fontSize="7.8" fontWeight="700" fill="#0F172A">b. Alkalis (Neutralization)</text>
    <text x="278" y="134" fontSize="7.5" fill="#334155">CH₃COOH + NaOH → CH₃COONa + H₂O</text>

    <rect x="270" y="148" width="226" height="40" rx="4" fill="#FEF9C3" stroke="#EAB308" />
    <text x="278" y="162" fontSize="7.8" fontWeight="700" fill="#854D0E">c. Carbonates (Distinguishes from Alcohol!)</text>
    <text x="278" y="176" fontSize="7.4" fill="#0F172A">CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑</text>

    <rect x="270" y="194" width="226" height="36" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="278" y="208" fontSize="7.8" fontWeight="700" fill="#166534">d. Esterification (Condensation, Conc. H₂SO₄)</text>
    <text x="278" y="222" fontSize="7.4" fill="#0F172A">CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</text>

    <rect x="270" y="236" width="226" height="30" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="278" y="249" fontSize="7.8" fontWeight="700" fill="#1E3A8A">e. Reduction: LiAlH₄ ONLY (NOT NaBH₄!)</text>
    <text x="278" y="261" fontSize="7.3" fill="#0F172A">RCOOH + 4[H] (LiAlH₄/ether) → RCH₂OH + H₂O</text>

    {/* Right: Ester Hydrolysis Contrast */}
    <rect x="516" y="36" width="228" height="238" rx="6" fill="#FFFFFF" stroke="#9333EA" strokeWidth="1.2" />
    <text x="630" y="54" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#6B21A8">
      3. Ester Hydrolysis Contrast (E-53)
    </text>

    <rect x="526" y="64" width="208" height="96" rx="5" fill="#FFFBEB" stroke="#F59E0B" />
    <text x="630" y="80" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#92400E">
      Dilute Acid Hydrolysis (Reversible ⇌)
    </text>
    <text x="630" y="96" textAnchor="middle" fontSize="7.5" fill="#0F172A">
      RCOOR′ + H₂O ⇌ RCOOH + R′OH
    </text>
    <text x="536" y="113" fontSize="7.2" fill="#334155">• Reagent: Dil. HCl or H₂SO₄ + Heat</text>
    <text x="536" y="126" fontSize="7.2" fill="#334155">• Incomplete equilibrium yield</text>
    <text x="536" y="139" fontSize="7.2" fill="#334155">• Gives free carboxylic acid directly</text>

    <rect x="526" y="168" width="208" height="98" rx="5" fill="#F0FDF4" stroke="#16A34A" />
    <text x="630" y="184" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#166534">
      Dilute Alkali Saponification (Irreversible →)
    </text>
    <text x="630" y="200" textAnchor="middle" fontSize="7.5" fill="#0F172A">
      RCOOR′ + NaOH → RCOO⁻Na⁺ + R′OH
    </text>
    <text x="536" y="217" fontSize="7.2" fill="#334155">• Reagent: Dil. NaOH(aq) + Heat (reflux)</text>
    <text x="536" y="230" fontSize="7.2" fill="#334155">• Goes 100% to completion (salt formed)</text>
    <text x="536" y="243" fontSize="7.2" fontWeight="700" fill="#15803D">• Add HCl/H⁺ after to isolate RCOOH!</text>
  </svg>
);
