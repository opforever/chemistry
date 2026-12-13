import React from 'react';

export const Unit18ClassificationAcidityPrepDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 300"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Primary secondary tertiary and polyhydric alcohol classification, inductive +I explanation of why alcohols are weaker acids than water, and six synthetic routes to alcohols"
  >
    <rect x="4" y="4" width="752" height="292" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Alcohol Classification, Acidity vs. Water &amp; Six Preparations (SLOs C-11-E-34, E-40, E-43)
    </text>

    {/* Top Left: Classification */}
    <rect x="18" y="38" width="356" height="122" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="196" y="55" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#1E3A8A">
      1. Classification by α-Carbon Degree &amp; Polyhydric –OH Count
    </text>
    <text x="28" y="73" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700" fill="#166534">Primary (1°):</tspan> –OH on C with 0 or 1 R: Ethanol (CH₃CH₂OH)
    </text>
    <text x="28" y="88" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700" fill="#0369A1">Secondary (2°):</tspan> –OH on C with 2 R: Propan-2-ol (CH₃CH(OH)CH₃)
    </text>
    <text x="28" y="103" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700" fill="#B45309">Tertiary (3°):</tspan> –OH on C with 3 R: 2-Methylpropan-2-ol
    </text>
    <rect x="28" y="112" width="336" height="40" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="38" y="127" fontSize="7.9" fontWeight="700" fill="#1E3A8A">
      Polyhydric Example (Model Paper MCQ 77): Propane-1,2-diol
    </text>
    <text x="38" y="142" fontSize="7.7" fill="#0F172A">
      HO–CH₂–CH(OH)–CH₃  →  C1 is <tspan fontWeight="700">1°</tspan> (–CH₂OH) + C2 is <tspan fontWeight="700">2°</tspan> (–CH(OH)–)
    </text>

    {/* Top Right: Acidity compared with water */}
    <rect x="386" y="38" width="356" height="122" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
    <text x="564" y="55" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#991B1B">
      2. Why Alcohols Are WEAKER Acids Than Water (SLO C-11-E-43)
    </text>
    <text x="396" y="74" fontSize="8.3" fontWeight="700" fill="#0F172A">
      H–O–H (pKₐ = 15.7)   &gt;   R→O–H (pKₐ ≈ 16–18)
    </text>
    <text x="396" y="92" fontSize="7.8" fill="#1E293B">
      1. Alkyl group (R→) has a <tspan fontWeight="700">+I electron-donating effect</tspan>, pushing e⁻
    </text>
    <text x="404" y="104" fontSize="7.8" fill="#1E293B">
      toward O, decreasing O–H bond polarity &amp; holding H⁺ tighter.
    </text>
    <text x="396" y="120" fontSize="7.8" fill="#1E293B">
      2. In alkoxide (R→O⁻), +I intensifies negative charge on O,
    </text>
    <text x="404" y="132" fontSize="7.8" fill="#1E293B">
      making <tspan fontWeight="700">RO⁻ LESS stable</tspan> (and a stronger base) than OH⁻.
    </text>
    <text x="396" y="149" fontSize="7.6" fontWeight="700" fill="#B91C1C">
      Acidity order: H₂O &gt; CH₃OH &gt; 1° ROH &gt; 2° ROH &gt; 3° ROH
    </text>

    {/* Bottom: Six Preparation Routes */}
    <rect x="18" y="170" width="724" height="114" rx="6" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
    <text x="380" y="187" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#166534">
      3. Six Summative Preparations of Alcohols (SLO C-11-E-34 a–f)
    </text>
    <g fontSize="7.6" fill="#0F172A">
      <rect x="28" y="196" width="228" height="38" rx="4" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="36" y="210" fontWeight="700" fill="#166534">(a) Alkene + Steam (H₃PO₄, 300°C, 65 atm)</text>
      <text x="36" y="224">CH₂=CH₂ + H₂O → CH₃CH₂OH</text>

      <rect x="266" y="196" width="228" height="38" rx="4" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="274" y="210" fontWeight="700" fill="#166534">(b) Alkene + Cold Dil. Acid. KMnO₄</text>
      <text x="274" y="224">CH₂=CH₂ → HOCH₂CH₂OH (Diol · MCQ 29)</text>

      <rect x="504" y="196" width="228" height="38" rx="4" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="512" y="210" fontWeight="700" fill="#166534">(c) Haloalkane + NaOH(aq), Heat</text>
      <text x="512" y="224">CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻</text>

      <rect x="28" y="240" width="228" height="38" rx="4" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="36" y="254" fontWeight="700" fill="#0369A1">(d) Aldehyde / Ketone + NaBH₄ or LiAlH₄</text>
      <text x="36" y="268">RCHO → 1° ROH; R₂CO → 2° ROH (MCQ 7)</text>

      <rect x="266" y="240" width="228" height="38" rx="4" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="274" y="254" fontWeight="700" fill="#DC2626">(e) Carboxylic Acid + LiAlH₄ ONLY!</text>
      <text x="274" y="268">RCOOH + 4[H] → RCH₂OH + H₂O (no NaBH₄!)</text>

      <rect x="504" y="240" width="228" height="38" rx="4" fill="#FFFFFF" stroke="#86EFAC" />
      <text x="512" y="254" fontWeight="700" fill="#0369A1">(f) Ester Hydrolysis (H⁺ or NaOH, Heat)</text>
      <text x="512" y="268">RCOOR′ → RCOOH (or RCOO⁻Na⁺) + R′OH</text>
    </g>
  </svg>
);

export const Unit18ReactionsDehydrationDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 270"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Comprehensive reaction map of ethanol showing sodium alkoxide formation, combustion, halogenation, esterification, and temperature-dependent dehydration to diethyl ether at 140 C vs ethene at 180 C"
  >
    <rect x="4" y="4" width="752" height="262" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Reactions of Ethanol &amp; Temperature-Controlled Dehydration (SLOs C-11-E-35 to E-39)
    </text>

    {/* Center Node */}
    <rect x="305" y="114" width="150" height="44" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
    <text x="380" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">CH₃CH₂–OH</text>
    <text x="380" y="148" textAnchor="middle" fontSize="7.8" fill="#0369A1">Ethanol (O–H vs C–O cleavage)</text>

    {/* 4 Reactions */}
    <rect x="18" y="42" width="248" height="62" rx="5" fill="#FFFFFF" stroke="#16A34A" />
    <text x="142" y="57" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#166534">1. With Sodium Metal (O–H Cleavage)</text>
    <text x="142" y="73" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0F172A">2 CH₃CH₂OH + 2 Na → 2 CH₃CH₂O⁻Na⁺ + H₂↑</text>
    <text x="142" y="88" textAnchor="middle" fontSize="7.3" fill="#475569">Sodium ethoxide + effervescence of H₂(g)</text>
    <text x="142" y="99" textAnchor="middle" fontSize="7.1" fill="#DC2626">(Fixes textbook p. 4 unbalanced R-OH equation!)</text>

    <rect x="18" y="114" width="248" height="62" rx="5" fill="#FFFFFF" stroke="#D97706" />
    <text x="142" y="129" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#92400E">2. Combustion (High-Octane Fuel)</text>
    <text x="142" y="145" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A">CH₃CH₂OH + 3 O₂ → 2 CO₂ + 3 H₂O + heat</text>
    <text x="142" y="160" textAnchor="middle" fontSize="7.3" fill="#475569">Methanol: 2 CH₃OH + 3 O₂ → 2 CO₂ + 4 H₂O</text>

    <rect x="18" y="186" width="248" height="66" rx="5" fill="#FFFFFF" stroke="#7C3AED" />
    <text x="142" y="201" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#5B21B6">3. Halogenation (C–O Cleavage → R–X)</text>
    <text x="142" y="216" textAnchor="middle" fontSize="7.8" fill="#0F172A">• + SOCl₂ (pyr.) → CH₃CH₂Cl + SO₂ + HCl</text>
    <text x="142" y="229" textAnchor="middle" fontSize="7.8" fill="#0F172A">• + PCl₅ → CH₃CH₂Cl + POCl₃ + HCl↑</text>
    <text x="142" y="242" textAnchor="middle" fontSize="7.8" fill="#0F172A">• + KBr + H₂SO₄(Δ) → CH₃CH₂Br + KHSO₄ + H₂O</text>

    <rect x="494" y="42" width="248" height="62" rx="5" fill="#FFFFFF" stroke="#0284C7" />
    <text x="618" y="57" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#0369A1">4. Esterification (+ RCOOH, conc. H₂SO₄)</text>
    <text x="618" y="73" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0F172A">CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</text>
    <text x="618" y="89" textAnchor="middle" fontSize="7.4" fill="#475569">Reversible condensation · ethyl ethanoate (fruity)</text>

    <rect x="494" y="114" width="248" height="138" rx="5" fill="#FFFBEB" stroke="#DC2626" strokeWidth="1.2" />
    <text x="618" y="131" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#991B1B">5. Temperature-Controlled Dehydration</text>
    <rect x="504" y="140" width="228" height="48" rx="4" fill="#FFFFFF" stroke="#F59E0B" />
    <text x="618" y="155" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#B45309">Excess Ethanol @ 140°C (conc. H₂SO₄)</text>
    <text x="618" y="171" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#0F172A">2 C₂H₅OH → C₂H₅–O–C₂H₅ + H₂O</text>
    <text x="618" y="182" textAnchor="middle" fontSize="7" fill="#475569">Intermolecular substitution → Ethoxyethane (ether)</text>

    <rect x="504" y="196" width="228" height="48" rx="4" fill="#FFFFFF" stroke="#DC2626" />
    <text x="618" y="211" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#DC2626">Excess conc. H₂SO₄ @ 180°C (or Al₂O₃, 350°C)</text>
    <text x="618" y="227" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="#0F172A">CH₃CH₂OH → CH₂=CH₂ + H₂O</text>
    <text x="618" y="238" textAnchor="middle" fontSize="7" fill="#475569">Intramolecular β-elimination → Ethene</text>

    {/* Connectors */}
    <line x1="266" y1="74" x2="305" y2="124" stroke="#16A34A" strokeWidth="1.3" />
    <line x1="266" y1="140" x2="305" y2="136" stroke="#D97706" strokeWidth="1.3" />
    <line x1="266" y1="215" x2="305" y2="148" stroke="#7C3AED" strokeWidth="1.3" />
    <line x1="455" y1="124" x2="494" y2="74" stroke="#0284C7" strokeWidth="1.3" />
    <line x1="455" y1="140" x2="494" y2="165" stroke="#DC2626" strokeWidth="1.3" />
  </svg>
);

export const Unit18DiagnosticTestsDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Three chemical tests distinguishing primary, secondary, and tertiary alcohols: acidified K2Cr2O7 oxidation, Lucas test with ZnCl2/HCl, and alkaline iodoform test"
  >
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Diagnostic Alcohol Tests: Dichromate Oxidation, Lucas Test &amp; Iodoform (SLOs C-11-E-37, E-41, E-42)
    </text>

    {/* Column 1: Acidified K2Cr2O7 Oxidation */}
    <rect x="18" y="38" width="244" height="226" rx="6" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.2" />
    <text x="140" y="55" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">
      1. Oxidation (H⁺ / K₂Cr₂O₇ or KMnO₄)
    </text>
    <text x="140" y="69" textAnchor="middle" fontSize="7.6" fill="#15803D" fontWeight="700">
      Cr₂O₇²⁻ (Orange) → Cr³⁺ (Green) if oxidized!
    </text>

    <rect x="26" y="78" width="228" height="58" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="34" y="92" fontSize="8.1" fontWeight="700" fill="#166534">Primary (1°) RCH₂OH: Turns Green ✓</text>
    <text x="34" y="106" fontSize="7.5" fill="#0F172A">• <tspan fontWeight="700">Distill immediately:</tspan> RCHO (Aldehyde)</text>
    <text x="34" y="119" fontSize="7.5" fill="#0F172A">• <tspan fontWeight="700">Heat under reflux:</tspan> RCOOH (Carboxylic acid)</text>

    <rect x="26" y="142" width="228" height="52" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="34" y="156" fontSize="8.1" fontWeight="700" fill="#1E3A8A">Secondary (2°) R₂CHOH: Turns Green ✓</text>
    <text x="34" y="170" fontSize="7.5" fill="#0F172A">• Oxidizes to <tspan fontWeight="700">Ketone (R₂C=O)</tspan>; resists</text>
    <text x="34" y="182" fontSize="7.5" fill="#0F172A">further oxidation (no α-H left on C–OH!)</text>

    <rect x="26" y="200" width="228" height="54" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="34" y="214" fontSize="8.1" fontWeight="700" fill="#991B1B">Tertiary (3°) R₃COH: Stays Orange ✗</text>
    <text x="34" y="228" fontSize="7.5" fill="#1E293B">NO oxidation! (Strong hot acid dehydrates</text>
    <text x="34" y="241" fontSize="7.5" fill="#1E293B">to alkene. Note textbook Key Point 5 error!)</text>

    {/* Column 2: Lucas Test */}
    <rect x="272" y="38" width="218" height="226" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="381" y="55" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
      2. Lucas Test (Conc. HCl + Anhyd. ZnCl₂)
    </text>
    <text x="381" y="69" textAnchor="middle" fontSize="7.6" fill="#334155">
      Rate of oily R–Cl turbidity follows carbocation!
    </text>

    <rect x="280" y="78" width="202" height="52" rx="4" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="288" y="93" fontSize="8.2" fontWeight="700" fill="#92400E">Tertiary (3°) Alcohol (Fastest!):</text>
    <text x="288" y="107" fontSize="7.7" fill="#0F172A">Oily layer forms <tspan fontWeight="700">IMMEDIATELY</tspan> at RT</text>
    <text x="288" y="120" fontSize="7.2" fill="#475569">(via super-stable 3° carbocation Sₙ1)</text>

    <rect x="280" y="138" width="202" height="52" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="288" y="153" fontSize="8.2" fontWeight="700" fill="#1E3A8A">Secondary (2°) Alcohol:</text>
    <text x="288" y="167" fontSize="7.7" fill="#0F172A">Oily layer forms in <tspan fontWeight="700">5 to 10 minutes</tspan></text>
    <text x="288" y="180" fontSize="7.2" fill="#475569">(moderate 2° carbocation barrier)</text>

    <rect x="280" y="198" width="202" height="56" rx="4" fill="#F8FAFC" stroke="#94A3B8" />
    <text x="288" y="213" fontSize="8.2" fontWeight="700" fill="#334155">Primary (1°) Alcohol (Slowest):</text>
    <text x="288" y="227" fontSize="7.7" fill="#0F172A">No cloudiness at RT; forms oily layer</text>
    <text x="288" y="240" fontSize="7.7" fontWeight="700" fill="#DC2626">ONLY ON HEATING!</text>

    {/* Column 3: Iodoform Reaction */}
    <rect x="500" y="38" width="242" height="226" rx="6" fill="#FEFCE8" stroke="#CA8A04" strokeWidth="1.3" />
    <text x="621" y="55" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#854D0E">
      3. Alkaline Iodoform Test (I₂ + NaOH, Δ)
    </text>
    <text x="621" y="69" textAnchor="middle" fontSize="7.6" fill="#713F12">
      Detects CH₃CH(OH)–R  (or CH₃C=O) unit!
    </text>

    <rect x="508" y="78" width="226" height="62" rx="4" fill="#FFFFFF" stroke="#EAB308" />
    <text x="516" y="93" fontSize="8" fontWeight="700" fill="#854D0E">Positive → Yellow CHI₃↓ + RCOO⁻Na⁺</text>
    <text x="516" y="107" fontSize="7.3" fill="#0F172A">CH₃CH(OH)R + 4 I₂ + 6 NaOH →</text>
    <text x="516" y="119" fontSize="7.4" fontWeight="700" fill="#B45309">CHI₃↓ (yellow) + RCOONa + 5 NaI + 5 H₂O</text>
    <text x="516" y="132" fontSize="7.1" fill="#475569">Tri-iodomethane antiseptic yellow solid</text>

    <rect x="508" y="148" width="226" height="106" rx="4" fill="#FFFFFF" stroke="#16A34A" />
    <text x="516" y="163" fontSize="8" fontWeight="700" fill="#166534">Which Alcohols Pass? (MCQs 79–80!)</text>
    <text x="516" y="177" fontSize="7.5" fill="#166534">✓ <tspan fontWeight="700">1° Ethanol ONLY</tspan> (R=H: CH₃CH₂OH)</text>
    <text x="516" y="191" fontSize="7.5" fill="#166534">✓ <tspan fontWeight="700">2° Methyl alcohols:</tspan> Propan-2-ol,</text>
    <text x="524" y="203" fontSize="7.5" fill="#166534">Butan-2-ol (also turns Cr₂O₇²⁻ green!)</text>
    <text x="516" y="219" fontSize="7.5" fill="#DC2626">✗ <tspan fontWeight="700">FAIL:</tspan> Methanol, Propan-1-ol,</text>
    <text x="524" y="231" fontSize="7.5" fill="#DC2626">Butan-1-ol, Pentan-3-ol &amp; all 3° alcohols!</text>
  </svg>
);
