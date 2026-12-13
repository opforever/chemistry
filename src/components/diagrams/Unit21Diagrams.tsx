import React from 'react';

export const Unit21FunctionalGroupWebDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 330"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Clean organic functional group interconversion web connecting alkanes, alkenes, halogenoalkanes, alcohols, aldehydes, ketones, carboxylic acids, esters, nitriles, and amines"
  >
    <defs>
      <marker id="u21-arr" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
        <path d="M0,0.5 L6,3.25 L0,6 Z" fill="#1E293B" />
      </marker>
      <marker id="u21-arr-blue" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
        <path d="M0,0.5 L6,3.25 L0,6 Z" fill="#1D4ED8" />
      </marker>
      <marker id="u21-arr-green" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
        <path d="M0,0.5 L6,3.25 L0,6 Z" fill="#15803D" />
      </marker>
    </defs>

    <rect x="4" y="4" width="752" height="322" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="23" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
      Master Organic Interconversion Progression Web (SLOs C-11-E-58, E-61, E-62)
    </text>

    {/* Alkane */}
    <rect x="24" y="40" width="128" height="36" rx="6" fill="#F1F5F9" stroke="#475569" strokeWidth="1.3" />
    <text x="88" y="56" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0F172A">Alkane (R–H)</text>
    <text x="88" y="69" textAnchor="middle" fontSize="7.2" fill="#475569">CₙH₂ₙ₊₂</text>

    {/* Alkene */}
    <rect x="24" y="128" width="128" height="38" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.3" />
    <text x="88" y="145" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1E3A8A">Alkene (C=C)</text>
    <text x="88" y="158" textAnchor="middle" fontSize="7.2" fill="#1D4ED8">Dehydration / β-Elim.</text>

    {/* Alkane <-> Alkene / Alkane -> RX */}
    <line x1="152" y1="58" x2="216" y2="58" stroke="#1E293B" strokeWidth="1.4" markerEnd="url(#u21-arr)" />
    <text x="184" y="51" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="#334155">Cl₂ / UV</text>
    <line x1="88" y1="128" x2="88" y2="80" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#u21-arr-blue)" />
    <text x="54" y="106" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="#1D4ED8">H₂/Ni, 180°C</text>

    {/* Halogenoalkane */}
    <rect x="220" y="38" width="144" height="40" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.4" />
    <text x="292" y="55" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#991B1B">Halogenoalkane (R–X)</text>
    <text x="292" y="69" textAnchor="middle" fontSize="7.2" fill="#B91C1C">Central Sₙ &amp; E Hub</text>

    {/* Alkene <-> RX */}
    <path d="M 152,135 Q 202,115 235,82" fill="none" stroke="#1E293B" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="184" y="96" textAnchor="middle" fontSize="6.8" fill="#0F172A">HX (r.t.)</text>
    <path d="M 252,78 Q 214,125 156,144" fill="none" stroke="#DC2626" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="234" y="128" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#DC2626">NaOH(alc), Δ</text>

    {/* Amine (top right) */}
    <rect x="444" y="38" width="128" height="38" rx="6" fill="#FAF5FF" stroke="#7C3AED" strokeWidth="1.3" />
    <text x="508" y="55" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#5B21B6">1° Amine (R–NH₂)</text>
    <text x="508" y="68" textAnchor="middle" fontSize="7.1" fill="#6D28D9">Excess NH₃ / RCN red.</text>
    <line x1="364" y1="53" x2="440" y2="53" stroke="#1E293B" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="402" y="46" textAnchor="middle" fontSize="6.8" fill="#5B21B6">NH₃(alc), Δ, P</text>

    {/* Nitrile (Chain +1 C!) */}
    <rect x="444" y="106" width="128" height="38" rx="6" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="1.4" />
    <text x="508" y="123" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#854D0E">Nitrile (R–C≡N)</text>
    <text x="508" y="136" textAnchor="middle" fontSize="7.1" fontWeight="700" fill="#A16207">+1 Carbon Extension!</text>
    <path d="M 358,78 L 440,118" fill="none" stroke="#B45309" strokeWidth="1.4" markerEnd="url(#u21-arr)" />
    <text x="415" y="91" textAnchor="middle" fontSize="7" fontWeight="700" fill="#B45309">KCN(alc), Δ</text>
    <line x1="508" y1="106" x2="508" y2="80" stroke="#1E293B" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="556" y="96" fontSize="6.7" fill="#334155">LiAlH₄ or H₂/Ni</text>

    {/* Alcohol (Center) */}
    <rect x="220" y="148" width="144" height="42" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
    <text x="292" y="166" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#14532D">Alcohol (R–OH)</text>
    <text x="292" y="180" textAnchor="middle" fontSize="7.2" fill="#15803D">1°, 2°, 3° or Diol</text>

    {/* RX <-> Alcohol */}
    <line x1="274" y1="78" x2="274" y2="144" stroke="#15803D" strokeWidth="1.3" markerEnd="url(#u21-arr-green)" />
    <text x="247" y="109" fontSize="6.8" fontWeight="700" fill="#15803D">NaOH(aq), Δ</text>
    <line x1="312" y1="148" x2="312" y2="82" stroke="#1E293B" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="352" y="114" textAnchor="middle" fontSize="6.7" fill="#334155">SOCl₂ / PCl₅ / HX</text>

    {/* Alkene <-> Alcohol */}
    <line x1="152" y1="158" x2="216" y2="165" stroke="#15803D" strokeWidth="1.3" markerEnd="url(#u21-arr-green)" />
    <text x="184" y="153" textAnchor="middle" fontSize="6.7" fill="#15803D">H₂O(g), H₃PO₄</text>
    <line x1="220" y1="178" x2="150" y2="168" stroke="#1E293B" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="176" y="191" textAnchor="middle" fontSize="6.7" fill="#334155">Al₂O₃ or H₂SO₄ 180°C</text>

    {/* Diol + Ether */}
    <rect x="24" y="216" width="128" height="36" rx="6" fill="#ECFEFF" stroke="#0891B2" strokeWidth="1.2" />
    <text x="88" y="232" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#155E75">Vicinal Diol</text>
    <text x="88" y="245" textAnchor="middle" fontSize="7" fill="#0E7490">Cold dil. KMnO₄/H⁺</text>
    <line x1="88" y1="166" x2="88" y2="212" stroke="#0891B2" strokeWidth="1.3" markerEnd="url(#u21-arr)" />

    {/* Aldehyde / Ketone */}
    <rect x="220" y="246" width="144" height="44" rx="6" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.3" />
    <text x="292" y="263" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9A3412">Aldehyde / Ketone</text>
    <text x="292" y="277" textAnchor="middle" fontSize="7" fill="#C2410C">HCN / KCN → Cyanohydrin</text>

    {/* Alcohol <-> Aldehyde/Ketone */}
    <line x1="276" y1="190" x2="276" y2="242" stroke="#EA580C" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="234" y="214" textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#C2410C">K₂Cr₂O₇/H⁺</text>
    <text x="234" y="224" textAnchor="middle" fontSize="6.7" fill="#C2410C">(Distill 1°/2°)</text>
    <line x1="312" y1="246" x2="312" y2="194" stroke="#15803D" strokeWidth="1.3" markerEnd="url(#u21-arr-green)" />
    <text x="352" y="218" textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#15803D">NaBH₄ / LiAlH₄</text>

    {/* Cyanohydrin */}
    <rect x="444" y="248" width="128" height="40" rx="6" fill="#FEF2F2" stroke="#EA580C" strokeWidth="1.2" />
    <text x="508" y="265" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#9A3412">Cyanohydrin</text>
    <text x="508" y="278" textAnchor="middle" fontSize="7" fill="#334155">RCH(OH)CN → α-OH Acid</text>
    <line x1="364" y1="268" x2="440" y2="268" stroke="#1E293B" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="402" y="261" textAnchor="middle" fontSize="6.8" fill="#9A3412">HCN / KCN</text>

    {/* Carboxylic Acid */}
    <rect x="606" y="148" width="132" height="44" rx="6" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.5" />
    <text x="672" y="166" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#7F1D1D">Carboxylic Acid</text>
    <text x="672" y="180" textAnchor="middle" fontSize="7.3" fill="#991B1B">R–COOH</text>

    {/* Nitrile -> RCOOH */}
    <path d="M 572,126 L 636,148" fill="none" stroke="#1E293B" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="622" y="129" textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#0F172A">Dil. H⁺ (or OH⁻ then H⁺)</text>

    {/* Alcohol <-> RCOOH */}
    <line x1="364" y1="162" x2="602" y2="162" stroke="#DC2626" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="484" y="156" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#B91C1C">K₂Cr₂O₇/H⁺, Reflux (1° alcohol)</text>
    <line x1="606" y1="178" x2="368" y2="178" stroke="#15803D" strokeWidth="1.3" markerEnd="url(#u21-arr-green)" />
    <text x="484" y="191" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#15803D">LiAlH₄ in dry ether ONLY</text>

    {/* Aldehyde -> RCOOH */}
    <path d="M 364,250 Q 528,236 626,194" fill="none" stroke="#EA580C" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="518" y="227" textAnchor="middle" fontSize="6.8" fill="#C2410C">K₂Cr₂O₇/H⁺, Reflux</text>

    {/* Ester */}
    <rect x="606" y="248" width="132" height="40" rx="6" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.3" />
    <text x="672" y="265" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#831843">Ester (RCOOR′)</text>
    <text x="672" y="278" textAnchor="middle" fontSize="7.1" fill="#9D174D">Sweet-smelling liquid</text>
    <line x1="654" y1="192" x2="654" y2="244" stroke="#DB2777" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="615" y="220" fontSize="6.7" fontWeight="700" fill="#9D174D">R′OH, H₂SO₄</text>
    <line x1="688" y1="248" x2="688" y2="196" stroke="#1E293B" strokeWidth="1.3" markerEnd="url(#u21-arr)" />
    <text x="723" y="220" textAnchor="middle" fontSize="6.6" fill="#334155">H⁺ or OH⁻</text>

    {/* Footer note */}
    <text x="380" y="314" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#475569">
      Chain Extension Rule: R–Br → R–CN adds +1 carbon! Note: Retrosynthesis (SLO C-11-E-63) is Formative and excluded per FBISE AF.
    </text>
  </svg>
);

export const Unit21MultistepAnalysisDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Multi-step synthesis patterns, unfamiliar multi-functional molecule prediction, and eight-test qualitative identification matrix"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="23" textAnchor="middle" fontSize="12.8" fontWeight="700" fill="#0F172A">
      Predicting Multi-Functional Molecules &amp; Devising Multi-Step Routes (SLOs C-11-E-59 to E-62)
    </text>

    {/* Left: Multi-step routes */}
    <rect x="16" y="36" width="368" height="224" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="200" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
      1. High-Yield Multi-Step Chain Extensions (Model Examples)
    </text>

    <rect x="26" y="63" width="348" height="44" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="34" y="77" fontSize="7.8" fontWeight="700" fill="#1E3A8A">Route 1 · Methane (1 C) → Ethanoic Acid (2 C) (+1 C via Nitrile)</text>
    <text x="34" y="92" fontSize="7.3" fill="#0F172A">CH₄  (Cl₂, hν) →  CH₃Cl  (KCN/EtOH, Δ) →  CH₃CN  (HCl/2H₂O, Δ) →  CH₃COOH</text>
    <text x="34" y="102" fontSize="6.9" fill="#475569">Reaction types: Free-radical sub. → Nucleophilic sub. → Acid hydrolysis</text>

    <rect x="26" y="113" width="348" height="44" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="34" y="127" fontSize="7.8" fontWeight="700" fill="#166534">Route 2 · Ethanol (2 C) → Propanoic Acid (3 C) (Exercise Q5)</text>
    <text x="34" y="142" fontSize="7.3" fill="#0F172A">C₂H₅OH  (PCl₅ or KBr/H₂SO₄) →  C₂H₅Br  (KCN/alc) →  C₂H₅CN  (H₃O⁺) →  C₂H₅COOH</text>
    <text x="34" y="152" fontSize="6.9" fill="#475569">Must convert –OH into –Br/–Cl first because OH⁻ will not leave for CN⁻!</text>

    <rect x="26" y="163" width="348" height="44" rx="4" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="34" y="177" fontSize="7.8" fontWeight="700" fill="#92400E">Route 3 · Propene → Lactic Acid (2-Hydroxypropanoic Acid)</text>
    <text x="34" y="192" fontSize="7.2" fill="#0F172A">Or from Ethanal: CH₃CHO  (HCN, KCN) →  CH₃CH(OH)CN  (dil. HCl, Δ) →  CH₃CH(OH)COOH</text>
    <text x="34" y="202" fontSize="6.9" fill="#475569">Also matches Model Paper MCQ 46 &amp; Exercise Q1(i) propanone + HCN!</text>

    <rect x="26" y="213" width="348" height="39" rx="4" fill="#FAF5FF" stroke="#D8B4FE" />
    <text x="34" y="227" fontSize="7.8" fontWeight="700" fill="#6B21A8">Route 4 · 1-Bromobutane Split (Exercise Q8)</text>
    <text x="34" y="241" fontSize="7.2" fill="#0F172A">NaOH(aq) → Butan-1-ol → Butanoic acid  |  NaOH(alc) → But-1-ene (polymerizes!)</text>

    {/* Right: Predicting unfamiliar multifunctional molecules */}
    <rect x="394" y="36" width="350" height="224" rx="6" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.2" />
    <text x="569" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9A3412">
      2. Decoding Unfamiliar Multi-Functional Molecules (C-11-E-60)
    </text>

    <rect x="404" y="63" width="330" height="54" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="412" y="77" fontSize="7.9" fontWeight="700" fill="#991B1B">Case A · Burnt Sugar: CH₃–C(=O)–CHO  (Exercise Q1-iv)</text>
    <text x="412" y="91" fontSize="7.3" fill="#0F172A">• With 2,4-DNPH: BOTH ketone (Q) and aldehyde (R) react → orange ppt!</text>
    <text x="412" y="104" fontSize="7.3" fill="#15803D" fontWeight="700">• With Fehling&apos;s / Tollens&apos;: ONLY –CHO (R) reduces → brick-red Cu₂O / Ag↓</text>

    <rect x="404" y="123" width="330" height="56" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="412" y="137" fontSize="7.9" fontWeight="700" fill="#166534">Case B · Two Selective Weedkillers Y &amp; Z (Exercise Q1-ix)</text>
    <text x="412" y="151" fontSize="7.3" fill="#0F172A">Y has –OCH₂CO₂H (carboxylic acid); Z has –OCH₂CH₂OH (1° alcohol).</text>
    <text x="412" y="164" fontSize="7.2" fill="#15803D" fontWeight="700">• Na₂CO₃(aq): Y fizzes CO₂↑; Z gives no gas! (Note: BOTH react with Na!)</text>

    <rect x="404" y="185" width="330" height="67" rx="4" fill="#F8FAFC" stroke="#94A3B8" />
    <text x="412" y="199" fontSize="7.9" fontWeight="700" fill="#0F172A">Eight-Reagent Golden Filter (Section 21.1.3)</text>
    <text x="412" y="213" fontSize="7.1" fill="#334155">1. Br₂(aq): Decolorizes → C=C  |  2. AgNO₃(alc): Cl⁻ white / Br⁻ cream / I⁻ yellow</text>
    <text x="412" y="226" fontSize="7.1" fill="#334155">3. I₂/NaOH: Yellow CHI₃ → CH₃CH(OH)– or CH₃CO–  |  4. 2,4-DNPH: C=O</text>
    <text x="412" y="239" fontSize="7.1" fill="#334155">5. Fehling/Tollens: –CHO  |  6. K₂Cr₂O₇: 1°/2° alc/–CHO  |  7. Na₂CO₃: –COOH</text>
  </svg>
);
