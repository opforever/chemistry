import React from 'react';

export const Unit17StructureReactivityPrepDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 295"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Classification of primary secondary tertiary halogenoalkanes, bond energy vs bond polarity reactivity paradox, and three synthetic pathways to RX"
  >
    <rect x="4" y="4" width="752" height="287" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Halogenoalkanes: 1°/2°/3° Classification, C–X Bond Energy Reactivity &amp; Synthesis (C-11-E-30, E-31)
    </text>

    {/* Top-Left: Classification */}
    <rect x="18" y="38" width="356" height="122" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="196" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">
      1. Structural Classification (by Alkyl Groups on α-Carbon)
    </text>
    <rect x="28" y="64" width="106" height="86" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="81" y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1E3A8A">Primary (1°)</text>
    <text x="81" y="94" textAnchor="middle" fontSize="7.6" fill="#1E293B">0 or 1 R on α-C</text>
    <text x="81" y="110" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0F172A">CH₃CH₂–Br</text>
    <text x="81" y="123" textAnchor="middle" fontSize="7.5" fill="#334155">1-Chlorobutane</text>
    <text x="81" y="140" textAnchor="middle" fontSize="7.2" fill="#0369A1">Predom. Sₙ2 route</text>

    <rect x="143" y="64" width="106" height="86" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="196" y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#166534">Secondary (2°)</text>
    <text x="196" y="94" textAnchor="middle" fontSize="7.6" fill="#1E293B">2 R groups on α-C</text>
    <text x="196" y="110" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0F172A">(CH₃)₂CH–Cl</text>
    <text x="196" y="123" textAnchor="middle" fontSize="7.5" fill="#334155">2-Chlorobutane</text>
    <text x="196" y="140" textAnchor="middle" fontSize="7.2" fill="#15803D">Mixed Sₙ1 / Sₙ2</text>

    <rect x="258" y="64" width="106" height="86" rx="4" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="311" y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#92400E">Tertiary (3°)</text>
    <text x="311" y="94" textAnchor="middle" fontSize="7.6" fill="#1E293B">3 R groups on α-C</text>
    <text x="311" y="110" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0F172A">(CH₃)₃C–Cl</text>
    <text x="311" y="123" textAnchor="middle" fontSize="7.3" fill="#334155">2-Chloro-2-methylpropane</text>
    <text x="311" y="140" textAnchor="middle" fontSize="7.2" fill="#B45309">Fast Sₙ1 (3° cation)</text>

    {/* Top-Right: Polarity vs Bond Energy */}
    <rect x="386" y="38" width="356" height="122" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.2" />
    <text x="564" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#991B1B">
      2. Reactivity Control: Bond Energy Beats Bond Polarity!
    </text>
    <rect x="396" y="64" width="336" height="36" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="406" y="79" fontSize="7.9" fill="#991B1B" fontWeight="700">
      By Polarity Alone (ΔEN): R–F (1.43) &gt; R–Cl &gt; R–Br &gt; R–I (0.11)
    </text>
    <text x="406" y="92" fontSize="7.5" fill="#475569">
      Polarity attracts nucleophiles to C^δ+, yet R–F is almost completely INERT!
    </text>

    <rect x="396" y="106" width="336" height="44" rx="4" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
    <text x="406" y="121" fontSize="8.3" fontWeight="700" fill="#166534">
      TRUE Reactivity (Bond Energy):  R–I  &gt;  R–Br  &gt;  R–Cl  ≫  R–F
    </text>
    <text x="406" y="137" fontSize="7.7" fill="#0F172A">
      Bond Enthalpies: C–I (238) &lt; C–Br (276) &lt; C–Cl (339) &lt; C–F (485 kJ/mol)
    </text>

    {/* Bottom: Three Synthetic Pathways */}
    <rect x="18" y="170" width="724" height="110" rx="6" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
    <text x="380" y="187" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      3. Three General Preparations of Halogenoalkanes (SLO C-11-E-31)
    </text>

    <rect x="28" y="196" width="218" height="74" rx="5" fill="#FFFFFF" stroke="#0284C7" />
    <text x="137" y="211" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#0369A1">A. Free-Radical Alkane Sub.</text>
    <text x="137" y="227" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A">C₂H₆ + Cl₂  (hν) → C₂H₅Cl + HCl</text>
    <text x="137" y="242" textAnchor="middle" fontSize="7.3" fill="#475569">Gives polyhalogenated mixtures;</text>
    <text x="137" y="254" textAnchor="middle" fontSize="7.3" fill="#475569">F₂ explodes; I₂ does not react directly.</text>

    <rect x="256" y="196" width="228" height="74" rx="5" fill="#FFFFFF" stroke="#16A34A" />
    <text x="370" y="211" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#166534">B. Electrophilic Alkene Addition</text>
    <text x="370" y="227" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="#0F172A">R–CH=CH₂ + HX → R–CH(X)–CH₃</text>
    <text x="370" y="242" textAnchor="middle" fontSize="7.7" fill="#0F172A">C₂H₄ + X₂ (CCl₄) → XCH₂–CH₂X</text>
    <text x="370" y="256" textAnchor="middle" fontSize="7.2" fill="#15803D">HX order: HI &gt; HBr &gt; HCl (Markovnikov)</text>

    <rect x="494" y="196" width="238" height="74" rx="5" fill="#FFFFFF" stroke="#7C3AED" />
    <text x="613" y="211" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#5B21B6">C. Alcohol Substitution (Cleanest!)</text>
    <text x="613" y="226" textAnchor="middle" fontSize="7.5" fill="#0F172A">• ROH + SOCl₂ (pyr.) → RCl + SO₂↑ + HCl↑</text>
    <text x="613" y="240" textAnchor="middle" fontSize="7.5" fill="#0F172A">• ROH + PCl₅ / PCl₃(Δ) → RCl</text>
    <text x="613" y="254" textAnchor="middle" fontSize="7.5" fill="#0F172A">• ROH + HCl(ZnCl₂) or KBr + H₂SO₄ → RX</text>
  </svg>
);

export const Unit17SnVsEliminationDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Nucleophilic substitution (SN) pathways with aqueous NaOH, ethanolic KCN, ethanolic NH3, and AgNO3 halide test versus beta-elimination with hot ethanolic NaOH on bromoethane"
  >
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Bromoethane Reactions: Nucleophilic Substitution (Sₙ) vs. β-Elimination (C-11-E-32, E-33)
    </text>

    {/* Left Side: 4 SN Pathways */}
    <rect x="18" y="38" width="460" height="226" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="248" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">
      Nucleophilic Substitution (:Nu⁻ attacks C^δ+ ; Br⁻ leaves) — 4 Exam Pathways
    </text>

    {/* Center Substrate */}
    <rect x="184" y="132" width="124" height="40" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
    <text x="246" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">CH₃CH₂–Br</text>
    <text x="246" y="164" textAnchor="middle" fontSize="7.6" fill="#1D4ED8">Bromoethane (R–X)</text>

    <rect x="28" y="68" width="194" height="52" rx="4" fill="#FFFFFF" stroke="#16A34A" />
    <text x="125" y="83" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#166534">1. NaOH(aq), Heat → Alcohol</text>
    <text x="125" y="98" textAnchor="middle" fontSize="8" fill="#0F172A">CH₃CH₂OH + NaBr</text>
    <text x="125" y="111" textAnchor="middle" fontSize="7.2" fill="#475569">(Ethanol; aqueous solvent favors Sₙ)</text>

    <rect x="274" y="68" width="194" height="52" rx="4" fill="#FFFFFF" stroke="#0284C7" />
    <text x="371" y="83" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#0369A1">2. KCN in Ethanol, Heat → Nitrile</text>
    <text x="371" y="98" textAnchor="middle" fontSize="8" fill="#0F172A">CH₃CH₂–C≡N + KBr</text>
    <text x="371" y="111" textAnchor="middle" fontSize="7.2" fill="#0369A1">(Propanenitrile: steps chain UP +1 C!)</text>

    <rect x="28" y="186" width="194" height="66" rx="4" fill="#FFFFFF" stroke="#7C3AED" />
    <text x="125" y="201" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#5B21B6">3. Excess NH₃ (ethanol, heat, P)</text>
    <text x="125" y="216" textAnchor="middle" fontSize="8" fill="#0F172A">CH₃CH₂–NH₂ + HBr (NH₄Br)</text>
    <text x="125" y="230" textAnchor="middle" fontSize="7.2" fill="#475569">Ethanamine (1° amine); excess NH₃</text>
    <text x="125" y="242" textAnchor="middle" fontSize="7.2" fill="#475569">suppresses 2°/3° over-alkylation</text>

    <rect x="274" y="186" width="194" height="66" rx="4" fill="#FFFFFF" stroke="#D97706" />
    <text x="371" y="201" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#92400E">4. AgNO₃(aq) in Ethanol → Halide Test</text>
    <text x="371" y="215" textAnchor="middle" fontSize="7.6" fill="#1E293B">• Cl⁻: White AgCl (sol. dil NH₃)</text>
    <text x="371" y="228" textAnchor="middle" fontSize="7.6" fill="#1E293B">• Br⁻: Cream AgBr (sol. conc NH₃)</text>
    <text x="371" y="241" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#B45309">• I⁻: Yellow AgI (INSOL. in conc NH₃!)</text>

    {/* Connectors */}
    <line x1="184" y1="138" x2="125" y2="120" stroke="#16A34A" strokeWidth="1.4" />
    <line x1="308" y1="138" x2="371" y2="120" stroke="#0284C7" strokeWidth="1.4" />
    <line x1="184" y1="166" x2="125" y2="186" stroke="#7C3AED" strokeWidth="1.4" />
    <line x1="308" y1="166" x2="371" y2="186" stroke="#D97706" strokeWidth="1.4" />

    {/* Right Side: Elimination */}
    <rect x="490" y="38" width="252" height="226" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
    <text x="616" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#92400E">
      β-Elimination (Hot Ethanolic NaOH)
    </text>
    <text x="616" y="72" textAnchor="middle" fontSize="8.1" fill="#1E293B">
      HO⁻ acts as a BASE (not nucleophile!),
    </text>
    <text x="616" y="85" textAnchor="middle" fontSize="8.1" fill="#1E293B">
      plucking slightly acidic β-H next to C–Br:
    </text>

    <rect x="504" y="98" width="224" height="74" rx="5" fill="#FFFFFF" stroke="#F59E0B" />
    <text x="616" y="116" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F172A">
      H–CH₂–CH₂–Br  +  NaOH(ethanol)
    </text>
    <text x="616" y="133" textAnchor="middle" fontSize="8" fill="#B45309">
      ────── Heat (Reflux) ──────▶
    </text>
    <text x="616" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">
      CH₂=CH₂  +  NaBr  +  H₂O
    </text>
    <text x="616" y="165" textAnchor="middle" fontSize="7.3" fill="#475569">
      Ethene formed by removing H⁺ &amp; Br⁻ across Cα–Cβ
    </text>

    <rect x="504" y="182" width="224" height="70" rx="5" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="616" y="198" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#991B1B">
      Exam Solvent Alert!
    </text>
    <text x="514" y="214" fontSize="7.7" fill="#1E293B">• <tspan fontWeight="700">Water solvent (NaOH aq):</tspan> Substitution → Alcohol</text>
    <text x="514" y="229" fontSize="7.7" fill="#1E293B">• <tspan fontWeight="700">Ethanol solvent (NaOH alc, Δ):</tspan> Elimination → Alkene</text>
    <text x="514" y="244" fontSize="7.5" fill="#991B1B">Note: CH₃–Br has NO β-C, so it cannot eliminate!</text>
  </svg>
);
