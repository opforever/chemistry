import React from 'react';

export const Unit16ClassificationShapesDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 300"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Hydrocarbon taxonomy tree and 3D orbital hybridization shapes of ethane, cyclopropane, and ethene"
  >
    <rect x="4" y="4" width="752" height="292" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Hydrocarbon Classification &amp; Hybridization Shapes of Ethane, Cyclopropane &amp; Ethene
    </text>

    {/* Top half: Classification Taxonomy */}
    <rect x="18" y="36" width="724" height="100" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
    <text x="380" y="52" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0F172A">
      Hydrocarbons (Carbon &amp; Hydrogen Only · SLO C-11-E-13)
    </text>

    <rect x="30" y="62" width="166" height="64" rx="5" fill="#EFF6FF" stroke="#2563EB" />
    <text x="113" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1E3A8A">Open-Chain Saturated</text>
    <text x="113" y="91" textAnchor="middle" fontSize="7.8" fill="#1E293B">Alkanes (Paraffins): CₙH₂ₙ₊₂</text>
    <text x="113" y="104" textAnchor="middle" fontSize="7.5" fill="#334155">sp³ C · σ-bonds only · unreactive</text>
    <text x="113" y="117" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#1D4ED8">e.g., Ethane (C₂H₆)</text>

    <rect x="208" y="62" width="176" height="64" rx="5" fill="#F0FDF4" stroke="#16A34A" />
    <text x="296" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#166534">Open-Chain Unsaturated</text>
    <text x="296" y="91" textAnchor="middle" fontSize="7.8" fill="#1E293B">Alkenes (Olefins, C=C, sp²)</text>
    <text x="296" y="104" textAnchor="middle" fontSize="7.8" fill="#1E293B">&amp; Alkynes (Acetylenes, C≡C, sp)</text>
    <text x="296" y="117" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#15803D">e.g., Ethene · Ethyne</text>

    <rect x="396" y="62" width="166" height="64" rx="5" fill="#FFFBEB" stroke="#D97706" />
    <text x="479" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#92400E">Alicyclic (Closed Ring)</text>
    <text x="479" y="91" textAnchor="middle" fontSize="7.8" fill="#1E293B">Aliphatic rings: Cycloalkanes</text>
    <text x="479" y="104" textAnchor="middle" fontSize="7.5" fill="#334155">CₙH₂ₙ (2 fewer H than alkanes)</text>
    <text x="479" y="117" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#B45309">e.g., Cyclopropane, Cyclohexane</text>

    <rect x="574" y="62" width="156" height="64" rx="5" fill="#F5F3FF" stroke="#7C3AED" />
    <text x="652" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#5B21B6">Aromatic (Arenes)</text>
    <text x="652" y="91" textAnchor="middle" fontSize="7.8" fill="#1E293B">Planar delocalized benzene ring</text>
    <text x="652" y="104" textAnchor="middle" fontSize="7.5" fill="#334155">Each ring C is sp² hybridized</text>
    <text x="652" y="117" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#6D28D9">e.g., Benzene, Ethylbenzene</text>

    {/* Bottom half: Three molecular geometries */}
    {/* Ethane */}
    <rect x="18" y="148" width="232" height="136" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="134" y="165" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">
      Ethane (C₂H₆) · sp³ Tetrahedral
    </text>
    {/* C-C single */}
    <line x1="94" y1="214" x2="174" y2="214" stroke="#0F172A" strokeWidth="2.2" />
    <text x="94" y="218" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">C</text>
    <text x="174" y="218" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">C</text>
    {/* H around C1 */}
    <line x1="94" y1="202" x2="94" y2="180" stroke="#0F172A" strokeWidth="1.5" />
    <line x1="84" y1="218" x2="62" y2="235" stroke="#0F172A" strokeWidth="1.5" />
    <line x1="94" y1="224" x2="108" y2="244" stroke="#64748B" strokeWidth="2" strokeDasharray="3,2" />
    <text x="94" y="177" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">H</text>
    <text x="55" y="242" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">H</text>
    <text x="112" y="253" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">H</text>
    {/* H around C2 */}
    <line x1="174" y1="202" x2="174" y2="180" stroke="#0F172A" strokeWidth="1.5" />
    <line x1="184" y1="218" x2="206" y2="235" stroke="#0F172A" strokeWidth="1.5" />
    <line x1="174" y1="224" x2="160" y2="244" stroke="#64748B" strokeWidth="2" strokeDasharray="3,2" />
    <text x="174" y="177" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">H</text>
    <text x="213" y="242" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">H</text>
    <text x="156" y="253" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">H</text>
    <text x="134" y="206" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#1D4ED8">109.5° · σ only</text>
    <text x="134" y="271" textAnchor="middle" fontSize="7.5" fill="#475569">7 σ bonds (6 sp³–s, 1 sp³–sp³) · Non-planar</text>

    {/* Cyclopropane */}
    <rect x="264" y="148" width="232" height="136" rx="6" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.2" />
    <text x="380" y="165" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#92400E">
      Cyclopropane (C₃H₆) · Ring Strain
    </text>
    {/* Triangle */}
    <polygon points="380,188 340,242 420,242" fill="#FEF3C7" fillOpacity="0.6" stroke="#B45309" strokeWidth="2.2" />
    <text x="380" y="185" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">CH₂</text>
    <text x="328" y="248" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">CH₂</text>
    <text x="432" y="248" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">CH₂</text>
    <text x="380" y="232" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#DC2626">∠C–C–C = 60°!</text>
    <text x="380" y="261" textAnchor="middle" fontSize="7.5" fill="#1E293B">Each C is sp³ (ideal 109.5°; ∠H–C–H ≈ 115°)</text>
    <text x="380" y="274" textAnchor="middle" fontSize="7.4" fill="#B45309">Weak &quot;bent/banana&quot; σ overlap → high ring strain</text>

    {/* Ethene */}
    <rect x="510" y="148" width="232" height="136" rx="6" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.2" />
    <text x="626" y="165" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#166534">
      Ethene (C₂H₄) · sp² Trigonal Planar
    </text>
    {/* π cloud */}
    <ellipse cx="626" cy="197" rx="34" ry="8" fill="#BBF7D0" stroke="#16A34A" strokeDasharray="3,2" />
    <ellipse cx="626" cy="233" rx="34" ry="8" fill="#BBF7D0" stroke="#16A34A" strokeDasharray="3,2" />
    {/* C=C */}
    <line x1="596" y1="213" x2="656" y2="213" stroke="#0F172A" strokeWidth="2.2" />
    <line x1="596" y1="218" x2="656" y2="218" stroke="#16A34A" strokeWidth="1.8" />
    <text x="588" y="219" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">C</text>
    <text x="664" y="219" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">C</text>
    {/* 4 H */}
    <line x1="581" y1="209" x2="555" y2="188" stroke="#0F172A" strokeWidth="1.5" />
    <line x1="581" y1="221" x2="555" y2="242" stroke="#0F172A" strokeWidth="1.5" />
    <line x1="671" y1="209" x2="697" y2="188" stroke="#0F172A" strokeWidth="1.5" />
    <line x1="671" y1="221" x2="697" y2="242" stroke="#0F172A" strokeWidth="1.5" />
    <text x="548" y="187" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">H</text>
    <text x="548" y="249" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">H</text>
    <text x="704" y="187" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">H</text>
    <text x="704" y="249" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">H</text>
    <text x="693" y="219" fontSize="8" fontWeight="700" fill="#166534">≈120°</text>
    <text x="626" y="261" textAnchor="middle" fontSize="7.5" fill="#1E293B">All 6 atoms planar! Exposed p–p π bond</text>
    <text x="626" y="274" textAnchor="middle" fontSize="7.4" fill="#15803D">Strong nucleophile toward electrophiles</text>
  </svg>
);

export const Unit16AlkeneReactionsConjugationDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 305"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Comprehensive reaction map of ethene showing all eight additive conversions and delocalized pi-electron bridge in conjugated hexa-1,3,5-triene"
  >
    <rect x="4" y="4" width="752" height="297" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      The Eight Reactions of Ethene (SLO C-11-E-25) &amp; Conjugated π-Delocalization (SLO C-11-E-26)
    </text>

    {/* Left: 8 Reactions Hub */}
    <rect x="16" y="36" width="468" height="254" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.2" />
    <text x="250" y="53" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0369A1">
      Synthetic &amp; Diagnostic Reactions of Ethene (H₂C=CH₂)
    </text>

    {/* Central Ethene Node */}
    <rect x="192" y="138" width="116" height="38" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
    <text x="250" y="155" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">CH₂=CH₂</text>
    <text x="250" y="169" textAnchor="middle" fontSize="7.5" fill="#0369A1">Ethene (Central Hub)</text>

    {/* 8 Surrounding Reaction Boxes (Left 4, Right 4) */}
    <rect x="26" y="64" width="150" height="44" rx="4" fill="#F0FDF4" stroke="#16A34A" />
    <text x="101" y="78" textAnchor="middle" fontSize="8" fontWeight="700" fill="#166534">1. Hydrogenation (+H₂, Ni, Δ)</text>
    <text x="101" y="92" textAnchor="middle" fontSize="7.8" fill="#0F172A">→ CH₃–CH₃ (Ethane)</text>
    <text x="101" y="103" textAnchor="middle" fontSize="7" fill="#475569">Used for margarine hardening</text>

    <rect x="26" y="116" width="150" height="44" rx="4" fill="#F0FDF4" stroke="#16A34A" />
    <text x="101" y="130" textAnchor="middle" fontSize="8" fontWeight="700" fill="#166534">2. Hydrohalogenation (+HX)</text>
    <text x="101" y="144" textAnchor="middle" fontSize="7.8" fill="#0F172A">→ CH₃–CH₂Br (Bromoethane)</text>
    <text x="101" y="155" textAnchor="middle" fontSize="7" fill="#475569">Follows Markovnikov if unsym.</text>

    <rect x="26" y="168" width="150" height="44" rx="4" fill="#F0FDF4" stroke="#16A34A" />
    <text x="101" y="182" textAnchor="middle" fontSize="8" fontWeight="700" fill="#166534">3. Hydration (+H₂O, H₂SO₄/H₃PO₄)</text>
    <text x="101" y="196" textAnchor="middle" fontSize="7.8" fill="#0F172A">→ CH₃CH₂OH (Ethanol)</text>
    <text x="101" y="207" textAnchor="middle" fontSize="7" fill="#475569">Via ethyl HSO₄⁻ / steam 300°C</text>

    <rect x="26" y="220" width="150" height="48" rx="4" fill="#FEF2F2" stroke="#DC2626" />
    <text x="101" y="234" textAnchor="middle" fontSize="8" fontWeight="700" fill="#991B1B">4. Halogenation (+Br₂ / CCl₄)</text>
    <text x="101" y="247" textAnchor="middle" fontSize="7.8" fill="#0F172A">→ BrCH₂–CH₂Br (trans-dibromide)</text>
    <text x="101" y="259" textAnchor="middle" fontSize="7" fontWeight="700" fill="#B91C1C">Decolorizes Br₂ (Test for C=C!)</text>

    <rect x="324" y="64" width="150" height="44" rx="4" fill="#FFFBEB" stroke="#D97706" />
    <text x="399" y="78" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400E">5. Halohydration (+Br₂ + H₂O)</text>
    <text x="399" y="92" textAnchor="middle" fontSize="7.8" fill="#0F172A">→ BrCH₂–CH₂OH + HBr</text>
    <text x="399" y="103" textAnchor="middle" fontSize="7" fill="#475569">2-Bromoethanol (bromohydrin)</text>

    <rect x="324" y="116" width="150" height="44" rx="4" fill="#FFFBEB" stroke="#D97706" />
    <text x="399" y="130" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400E">6. Epoxidation (+CH₃CO₃H)</text>
    <text x="399" y="144" textAnchor="middle" fontSize="7.8" fill="#0F172A">→ Epoxyethane (oxirane ring)</text>
    <text x="399" y="155" textAnchor="middle" fontSize="7" fill="#475569">+ CH₃COOH byproduct</text>

    <rect x="324" y="168" width="150" height="44" rx="4" fill="#F5F3FF" stroke="#7C3AED" />
    <text x="399" y="182" textAnchor="middle" fontSize="8" fontWeight="700" fill="#5B21B6">7. Ozonolysis (O₃ −78°C; Zn/H₂O)</text>
    <text x="399" y="196" textAnchor="middle" fontSize="7.8" fill="#0F172A">→ 2 HCHO (+ ZnO)</text>
    <text x="399" y="207" textAnchor="middle" fontSize="7" fill="#6D28D9">Locates exact C=C position!</text>

    <rect x="324" y="220" width="150" height="48" rx="4" fill="#EFF6FF" stroke="#2563EB" />
    <text x="399" y="234" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1E3A8A">8. Polymerization (High P / Z-N)</text>
    <text x="399" y="247" textAnchor="middle" fontSize="7.8" fill="#0F172A">→ –(CH₂–CH₂)ₙ– Poly(ethene)</text>
    <text x="399" y="259" textAnchor="middle" fontSize="7" fill="#1D4ED8">Ziegler–Natta TiCl₄/Al(C₂H₅)₃ → HDPE</text>

    {/* Connecting lines */}
    <line x1="176" y1="86" x2="192" y2="144" stroke="#64748B" strokeWidth="1.2" />
    <line x1="176" y1="138" x2="192" y2="152" stroke="#64748B" strokeWidth="1.2" />
    <line x1="176" y1="190" x2="192" y2="162" stroke="#64748B" strokeWidth="1.2" />
    <line x1="176" y1="244" x2="192" y2="170" stroke="#64748B" strokeWidth="1.2" />
    <line x1="308" y1="144" x2="324" y2="86" stroke="#64748B" strokeWidth="1.2" />
    <line x1="308" y1="152" x2="324" y2="138" stroke="#64748B" strokeWidth="1.2" />
    <line x1="308" y1="162" x2="324" y2="190" stroke="#64748B" strokeWidth="1.2" />
    <line x1="308" y1="170" x2="324" y2="244" stroke="#64748B" strokeWidth="1.2" />

    <text x="250" y="281" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#0369A1">
      Plus Cold Dilute Acidified KMnO₄ → Ethane-1,2-diol (purple → colorless/brown · Baeyer test!)
    </text>

    {/* Right: Conjugated Alkene π-Bridge */}
    <rect x="496" y="36" width="248" height="254" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
    <text x="620" y="53" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#92400E">
      Conjugation in Alkenes (SLO C-11-E-26)
    </text>
    <text x="620" y="69" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#0F172A">
      Hexa-1,3,5-triene (Alternate C=C &amp; C–C)
    </text>

    {/* 6 sp2 Carbons with overlapping p-lobes */}
    {[522, 561, 600, 639, 678, 717].map((cx, idx) => (
      <g key={cx}>
        <ellipse cx={cx} cy="112" rx="8" ry="18" fill="#FDE68A" stroke="#D97706" strokeWidth="1.1" />
        <ellipse cx={cx} cy="154" rx="8" ry="18" fill="#FDE68A" stroke="#D97706" strokeWidth="1.1" />
        <circle cx={cx} cy="133" r="6" fill="#0F172A" />
        <text x={cx} y="136" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFFFFF">
          C{idx + 1}
        </text>
      </g>
    ))}
    {/* Continuous π bridge */}
    <path d="M522,94 Q620,80 717,94" fill="none" stroke="#B45309" strokeWidth="2.2" strokeDasharray="4,2.5" />
    <path d="M522,172 Q620,186 717,172" fill="none" stroke="#B45309" strokeWidth="2.2" strokeDasharray="4,2.5" />
    <text x="620" y="83" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#92400E">
      Continuous Delocalized π-Cloud Bridge
    </text>

    <rect x="508" y="192" width="224" height="86" rx="5" fill="#FFFFFF" stroke="#F59E0B" />
    <text x="518" y="207" fontSize="8" fontWeight="700" fill="#166534">
      ✓ Conjugated (Alternate = / – / =):
    </text>
    <text x="518" y="220" fontSize="7.6" fill="#1E293B">
      Penta-1,3-diene &amp; Hexa-1,3,5-triene: Unhybridized
    </text>
    <text x="518" y="232" fontSize="7.6" fill="#1E293B">
      2p orbitals overlap continuously → π-electrons
    </text>
    <text x="518" y="244" fontSize="7.6" fill="#1E293B">
      delocalize → LOWER energy &amp; HIGHER stability!
    </text>
    <text x="518" y="261" fontSize="8" fontWeight="700" fill="#DC2626">
      ✗ Cumulated / Isolated (NOT conjugated):
    </text>
    <text x="518" y="273" fontSize="7.5" fill="#475569">
      Buta-1,2-diene (=C=) or Penta-1,4-diene (=C–CH₂–C=)
    </text>
  </svg>
);

export const Unit16MarkovnikovBromoniumDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 285"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Mechanisms of bromine addition via cyclic bromonium ion and hydrobromination of propene showing secondary vs primary carbocation stability and Markovnikov's rule"
  >
    <rect x="4" y="4" width="752" height="277" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Electrophilic Addition Mechanisms: Cyclic Bromonium Ion &amp; Markovnikov Carbocations (C-11-E-28, E-29)
    </text>

    {/* Left: Bromine + Ethene */}
    <rect x="18" y="38" width="322" height="232" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.2" />
    <text x="179" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#991B1B">
      A. Ethene + Br₂ (in CCl₄) → trans-1,2-Dibromoethane
    </text>

    <rect x="28" y="64" width="302" height="60" rx="5" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="38" y="79" fontSize="8.3" fontWeight="700" fill="#991B1B">Step 1: Induced Dipole &amp; Cyclic Bromonium Formation</text>
    <text x="38" y="95" fontSize="8" fill="#1E293B">π-cloud repels Br–Br e⁻ → creates <tspan fontWeight="700">Br^δ+ – Br^δ−</tspan> dipole.</text>
    <text x="38" y="111" fontSize="8" fontWeight="700" fill="#0F172A">
      H₂C=CH₂ + Br^δ+–Br^δ−  →  [H₂C–CH₂(Br⁺)]  +  :Br⁻
    </text>

    <rect x="28" y="132" width="302" height="62" rx="5" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="38" y="147" fontSize="8.3" fontWeight="700" fill="#1E3A8A">Step 2: Backside Nucleophilic Ring-Opening by :Br⁻</text>
    <text x="38" y="163" fontSize="8" fill="#1E293B">:Br⁻ attacks 3-membered cyclic bromonium ion from</text>
    <text x="38" y="176" fontSize="8" fill="#1E293B">opposite face (anti-addition) → breaks C–Br⁺ bond:</text>
    <text x="38" y="189" fontSize="8" fontWeight="700" fill="#1D4ED8">→ trans-1,2-dibromoethane (BrCH₂–CH₂Br)</text>

    <rect x="28" y="202" width="302" height="58" rx="5" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="38" y="217" fontSize="8.2" fontWeight="700" fill="#166534">Why Bromine Water Also Tests C=C (SLO C-11-E-25):</text>
    <text x="38" y="232" fontSize="7.7" fill="#1E293B">In Br₂(aq), abundant H₂O competes as nucleophile in</text>
    <text x="38" y="245" fontSize="7.7" fill="#1E293B">Step 2 → gives 2-bromoethanol + HBr (brown → colorless).</text>

    {/* Right: Markovnikov & +I Inductive Effect */}
    <rect x="352" y="38" width="390" height="232" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.2" />
    <text x="547" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">
      B. Propene + HBr → Markovnikov Carbocation Stability (C-11-E-29)
    </text>

    {/* Major 2° Path */}
    <rect x="362" y="64" width="370" height="68" rx="5" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.3" />
    <text x="372" y="79" fontSize="8.5" fontWeight="700" fill="#166534">
      MAJOR PATH (~90%): H⁺ adds to =CH₂ (more H) → 2° Carbocation
    </text>
    <text x="372" y="96" fontSize="8.3" fontWeight="700" fill="#0F172A">
      CH₃–CH=CH₂ + HBr  →  CH₃–C⁺H–CH₃  (2° cation) + :Br⁻  →  CH₃CH(Br)CH₃
    </text>
    <text x="372" y="112" fontSize="7.8" fill="#15803D">
      2 alkyl groups (CH₃→C⁺←CH₃) donate e⁻ via +I inductive effect → spreads + charge!
    </text>
    <text x="372" y="124" fontSize="7.6" fontWeight="700" fill="#166534">
      Product: 2-bromopropane (NOT &quot;2-bromoethane&quot; as printed on textbook p. 10!)
    </text>

    {/* Minor 1° Path */}
    <rect x="362" y="140" width="370" height="58" rx="5" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="372" y="155" fontSize="8.5" fontWeight="700" fill="#991B1B">
      MINOR PATH: H⁺ adds to =CH– (fewer H) → Unstable 1° Carbocation
    </text>
    <text x="372" y="171" fontSize="8.2" fill="#0F172A">
      CH₃–CH=CH₂ + HBr  →  CH₃–CH₂–C⁺H₂ (1° cation) + :Br⁻  →  CH₃CH₂CH₂Br
    </text>
    <text x="372" y="186" fontSize="7.7" fill="#991B1B">
      Only 1 e⁻-donating alkyl tail → higher positive charge density → higher activation barrier.
    </text>

    {/* Stability Ladder */}
    <rect x="362" y="206" width="370" height="54" rx="5" fill="#EFF6FF" stroke="#3B82F6" />
    <text x="547" y="222" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1E3A8A">
      Carbocation Stability Order (Positive Inductive +I Effect):
    </text>
    <text x="547" y="239" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
      CH₃⁺ (methyl)  &lt;  1° (RCH₂⁺)  &lt;  2° (R₂CH⁺)  &lt;  3° (R₃C⁺, most stable)
    </text>
    <text x="547" y="253" textAnchor="middle" fontSize="7.6" fill="#334155">
      More alkyl donors → greater charge dispersal → faster formation → major Markovnikov product
    </text>
  </svg>
);
