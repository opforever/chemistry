import React from 'react';

export const Unit15FormulaHierarchyDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 310"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Organic molecular representation hierarchy from empirical and molecular formulae to condensed, displayed, skeletal, and 3D wedge-dash structures"
  >
    <rect x="4" y="4" width="752" height="302" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Seven Organic Formula Representations — Illustrated on Butane &amp; Ethanol / Lactic Acid
    </text>

    {/* Row 1: 3 quantitative / formula cards */}
    <rect x="18" y="38" width="232" height="74" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="134" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
      1. Empirical &amp; Molecular Formula
    </text>
    <text x="28" y="72" fontSize="8.2" fill="#1E293B">
      • <tspan fontWeight="700">Empirical:</tspan> Simplest whole-number atom ratio
    </text>
    <text x="36" y="84" fontSize="8.2" fontWeight="700" fill="#0369A1">
      CH₂O (glucose) · C₂H₅ (butane)
    </text>
    <text x="28" y="99" fontSize="8.2" fill="#1E293B">
      • <tspan fontWeight="700">Molecular = n × Empirical:</tspan> C₆H₁₂O₆ · C₄H₁₀
    </text>

    <rect x="264" y="38" width="232" height="74" rx="6" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
    <text x="380" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#166534">
      2. General &amp; Condensed Formula
    </text>
    <text x="274" y="72" fontSize="8.2" fill="#1E293B">
      • <tspan fontWeight="700">General (homologous class):</tspan> CₙH₂ₙ₊₂ (alkane)
    </text>
    <text x="274" y="86" fontSize="8.2" fill="#1E293B">
      • <tspan fontWeight="700">Condensed (atom-by-atom):</tspan>
    </text>
    <text x="284" y="100" fontSize="8.5" fontWeight="700" fill="#15803D">
      CH₃CH₂CH₂CH₃  or  CH₃(CH₂)₂CH₃
    </text>

    <rect x="510" y="38" width="232" height="74" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
    <text x="626" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
      3. Structural Formula (Connectivity)
    </text>
    <text x="520" y="72" fontSize="8.2" fill="#1E293B">
      • Shows <tspan fontWeight="700">exact bonding order</tspan> (distinguishes isomers!):
    </text>
    <text x="524" y="88" fontSize="8.2" fontWeight="700" fill="#B45309">
      Butane: CH₃–CH₂–CH₂–CH₃ (b.p. −0.5°C)
    </text>
    <text x="524" y="101" fontSize="8.2" fontWeight="700" fill="#B45309">
      2-Methylpropane: CH₃–CH(CH₃)–CH₃
    </text>

    {/* Row 2: Displayed vs Skeletal vs 3D */}
    {/* Displayed */}
    <rect x="18" y="124" width="232" height="170" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
    <text x="134" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      4. Displayed Formula (All Bonds)
    </text>
    <text x="134" y="154" textAnchor="middle" fontSize="7.6" fill="#475569">
      Every C–C, C–H, C–O &amp; O–H bond drawn explicitly
    </text>
    {/* Ethanol displayed */}
    <line x1="65" y1="205" x2="105" y2="205" stroke="#0F172A" strokeWidth="1.6" />
    <line x1="121" y1="205" x2="161" y2="205" stroke="#0F172A" strokeWidth="1.6" />
    <line x1="177" y1="205" x2="205" y2="205" stroke="#DC2626" strokeWidth="1.6" />
    {/* vertical H on C1 */}
    <line x1="57" y1="177" x2="57" y2="195" stroke="#0F172A" strokeWidth="1.4" />
    <line x1="57" y1="215" x2="57" y2="233" stroke="#0F172A" strokeWidth="1.4" />
    <line x1="33" y1="205" x2="49" y2="205" stroke="#0F172A" strokeWidth="1.4" />
    {/* vertical H on C2 */}
    <line x1="113" y1="177" x2="113" y2="195" stroke="#0F172A" strokeWidth="1.4" />
    <line x1="113" y1="215" x2="113" y2="233" stroke="#0F172A" strokeWidth="1.4" />
    {/* Atoms */}
    <text x="23" y="209" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">H</text>
    <text x="57" y="173" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">H</text>
    <text x="57" y="244" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">H</text>
    <text x="57" y="209" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">C</text>
    <text x="113" y="173" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">H</text>
    <text x="113" y="244" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">H</text>
    <text x="113" y="209" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">C</text>
    <text x="169" y="209" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DC2626">O</text>
    <text x="214" y="209" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DC2626">H</text>
    <text x="134" y="268" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#1E293B">
      Ethanol (C₂H₆O) — 8 σ bonds total
    </text>
    <text x="134" y="282" textAnchor="middle" fontSize="7.4" fill="#64748B">
      Rule: acyclic σ bonds = (total atoms − 1)
    </text>

    {/* Skeletal */}
    <rect x="264" y="124" width="232" height="170" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.2" />
    <text x="380" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">
      5. Skeletal Formula (Zig-Zag)
    </text>
    <text x="380" y="154" textAnchor="middle" fontSize="7.6" fill="#475569">
      Vertices &amp; ends = C; C–H omitted; heteroatoms H shown
    </text>
    {/* Butan-2-ol skeletal */}
    <polyline points="295,212 335,186 375,212 415,186" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinejoin="round" />
    <line x1="335" y1="186" x2="335" y2="164" stroke="#DC2626" strokeWidth="2" />
    <text x="335" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#DC2626">OH</text>
    <circle cx="295" cy="212" r="2.8" fill="#0284C7" />
    <circle cx="335" cy="186" r="2.8" fill="#0284C7" />
    <circle cx="375" cy="212" r="2.8" fill="#0284C7" />
    <circle cx="415" cy="186" r="2.8" fill="#0284C7" />
    <text x="295" y="226" textAnchor="middle" fontSize="7.5" fill="#0369A1">C₁ (CH₃)</text>
    <text x="335" y="200" textAnchor="middle" fontSize="7.5" fill="#0369A1">C₂ (CH)</text>
    <text x="375" y="226" textAnchor="middle" fontSize="7.5" fill="#0369A1">C₃ (CH₂)</text>
    <text x="415" y="200" textAnchor="middle" fontSize="7.5" fill="#0369A1">C₄ (CH₃)</text>
    <text x="380" y="255" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#0F172A">
      Butan-2-ol (C₄H₁₀O)
    </text>
    <text x="380" y="271" textAnchor="middle" fontSize="7.5" fill="#475569">
      Valency check: H on each C = 4 − (drawn bonds)
    </text>
    <text x="380" y="283" textAnchor="middle" fontSize="7.5" fill="#DC2626">
      Never omit H attached to O, N, or S!
    </text>

    {/* 3D Wedge-Dash */}
    <rect x="510" y="124" width="232" height="170" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
    <text x="626" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5B21B6">
      6. 3D Tetrahedral Wedge–Dash (109.5°)
    </text>
    <text x="626" y="154" textAnchor="middle" fontSize="7.6" fill="#475569">
      Captures spatial geometry around sp³ chiral C*
    </text>
    {/* Central C */}
    <text x="626" y="210" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">C</text>
    {/* In-plane top & left */}
    <line x1="626" y1="196" x2="626" y2="171" stroke="#0F172A" strokeWidth="2" />
    <text x="626" y="167" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">COOH</text>
    <line x1="617" y1="208" x2="578" y2="230" stroke="#0F172A" strokeWidth="2" />
    <text x="562" y="236" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">H₃C</text>
    {/* Solid wedge toward viewer */}
    <polygon points="632,212 678,225 671,236" fill="#7C3AED" />
    <text x="692" y="235" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5B21B6">OH</text>
    {/* Dashed wedge away from viewer */}
    <line x1="636" y1="200" x2="668" y2="184" stroke="#64748B" strokeWidth="2.5" strokeDasharray="3,2.5" />
    <text x="677" y="185" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">H</text>
    {/* Legend */}
    <text x="626" y="258" textAnchor="middle" fontSize="7.7" fill="#1E293B">
      Plain line = in page plane · Solid wedge = toward you
    </text>
    <text x="626" y="271" textAnchor="middle" fontSize="7.7" fill="#1E293B">
      Dashed wedge = receding behind page
    </text>
    <text x="626" y="284" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#5B21B6">
      Chiral C*: 4 different groups attached
    </text>
  </svg>
);

export const Unit15FunctionalGroupsIupacDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 285"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="IUPAC systematic nomenclature assembly engine showing secondary prefix, root, primary suffix, secondary suffix and functional group priority rules"
  >
    <rect x="4" y="4" width="752" height="277" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      The IUPAC Naming Engine &amp; Functional Group Priority Architecture (SLO C-11-E-04 &amp; E-05)
    </text>

    {/* Top 4-block Formula Name Assembly */}
    <rect x="18" y="38" width="166" height="82" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="101" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E3A8A">1. Secondary Prefix</text>
    <text x="101" y="68" textAnchor="middle" fontSize="8" fill="#334155">Side chains &amp; substituents</text>
    <text x="101" y="82" textAnchor="middle" fontSize="8" fill="#1D4ED8">methyl-, ethyl-, chloro-,</text>
    <text x="101" y="94" textAnchor="middle" fontSize="8" fill="#1D4ED8">alkoxy-, nitro-, hydroxy-</text>
    <text x="101" y="110" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F172A">Alphabetical order + locant</text>

    <polygon points="187,79 197,79" stroke="#475569" strokeWidth="2" />
    <text x="193" y="83" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">+</text>

    <rect x="202" y="38" width="174" height="82" rx="6" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
    <text x="289" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">2. Word Root (Parent)</text>
    <text x="289" y="68" textAnchor="middle" fontSize="8" fill="#334155">Longest continuous C-chain</text>
    <text x="289" y="82" textAnchor="middle" fontSize="8" fill="#15803D">containing principal group &amp;</text>
    <text x="289" y="94" textAnchor="middle" fontSize="8" fill="#15803D">multiple bonds:</text>
    <text x="289" y="110" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0F172A">meth, eth, prop, but, pent, hex...</text>

    <text x="383" y="83" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">+</text>

    <rect x="392" y="38" width="166" height="82" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
    <text x="475" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">3. Primary Suffix</text>
    <text x="475" y="68" textAnchor="middle" fontSize="8" fill="#334155">C–C Saturation state</text>
    <text x="475" y="82" textAnchor="middle" fontSize="8" fill="#B45309">• C–C single: -ane (or -an-)</text>
    <text x="475" y="94" textAnchor="middle" fontSize="8" fill="#B45309">• C=C double: -ene</text>
    <text x="475" y="106" textAnchor="middle" fontSize="8" fill="#B45309">• C≡C triple: -yne</text>

    <text x="565" y="83" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">+</text>

    <rect x="574" y="38" width="168" height="82" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
    <text x="658" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">4. Secondary Suffix</text>
    <text x="658" y="68" textAnchor="middle" fontSize="8" fill="#334155">Highest-priority principal group</text>
    <text x="658" y="82" textAnchor="middle" fontSize="8" fill="#B91C1C">-oic acid, -oate, -amide,</text>
    <text x="658" y="94" textAnchor="middle" fontSize="8" fill="#B91C1C">-nitrile, -al, -one, -ol, -amine</text>
    <text x="658" y="110" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#0F172A">Drop final &apos;e&apos; before vowel suffix!</text>

    {/* Worked Assembly Example strip */}
    <rect x="18" y="130" width="724" height="44" rx="5" fill="#F8FAFC" stroke="#64748B" strokeWidth="1" />
    <text x="380" y="147" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
      Example Assembly: CH₃–CH(CH₃)–CH=CH–CH₂OH  →  4-methylpent-2-en-1-ol
    </text>
    <text x="380" y="163" textAnchor="middle" fontSize="8.1" fill="#334155">
      Number from RIGHT so principal -OH gets C1 (not from left!) · Prefix: <tspan fill="#1D4ED8" fontWeight="700">4-methyl</tspan> + Root: <tspan fill="#166534" fontWeight="700">pent</tspan> + Primary: <tspan fill="#B45309" fontWeight="700">-2-en</tspan> + Secondary: <tspan fill="#B91C1C" fontWeight="700">-1-ol</tspan>
    </text>

    {/* Bottom: Functional Group Priority Ladder & Punctuation Rules */}
    <rect x="18" y="184" width="444" height="84" rx="6" fill="#FFFFFF" stroke="#334155" strokeWidth="1.2" />
    <text x="240" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
      Functional Group Priority Order (Suffix vs. Prefix)
    </text>
    <text x="28" y="218" fontSize="8.1" fill="#1E293B">
      <tspan fontWeight="700" fill="#DC2626">Highest → Lowest:</tspan> –COOH (-oic acid) &gt; –COOR (-oate) &gt; –COCl (-oyl chloride) &gt; –CONH₂ (-amide)
    </text>
    <text x="28" y="233" fontSize="8.1" fill="#1E293B">
      &gt; –C≡N (-nitrile) &gt; –CHO (-al) &gt; &gt;C=O (-one) &gt; –OH (-ol) &gt; –NH₂ (-amine) &gt; C=C &gt; C≡C
    </text>
    <text x="28" y="250" fontSize="7.9" fill="#475569">
      <tspan fontWeight="700" fill="#0369A1">Always Prefixes (never suffixes):</tspan> –X (halo-), –OR (alkoxy-), –NO₂ (nitro-), –R (alkyl-)
    </text>

    <rect x="474" y="184" width="268" height="84" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
    <text x="608" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">
      Punctuation &amp; Tie-Breaker Rules
    </text>
    <text x="484" y="217" fontSize="7.9" fill="#1E293B">• Hyphen (-) between number &amp; word (2-chloro)</text>
    <text x="484" y="231" fontSize="7.9" fill="#1E293B">• Comma (,) between two numbers (2,4-dimethyl)</text>
    <text x="484" y="245" fontSize="7.9" fill="#1E293B">• Ignore di-, tri-, sec-, tert- when alphabetizing</text>
    <text x="484" y="259" fontSize="7.9" fill="#DC2626" fontWeight="700">• Lowest locant at FIRST point of difference!</text>
  </svg>
);

export const Unit15MechanismsIsomerismDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 295"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Bond fission types (homolytic vs heterolytic), curved electron-pushing arrow convention in electrophilic addition and substitution, and five types of structural isomerism"
  >
    <rect x="4" y="4" width="752" height="287" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Bond Fission, Mechanistic Curved Arrows &amp; Five Structural Isomerism Classes
    </text>

    {/* Left panel: Bond Fission + True Curved Arrows */}
    <rect x="18" y="38" width="356" height="240" rx="6" fill="#FFFFFF" stroke="#334155" strokeWidth="1.2" />
    <text x="196" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      Bond Cleavage &amp; Mechanistic Reagents (SLO C-11-E-09, E-10)
    </text>

    {/* Homolytic */}
    <rect x="28" y="64" width="336" height="62" rx="5" fill="#FFFBEB" stroke="#D97706" />
    <text x="38" y="80" fontSize="8.8" fontWeight="700" fill="#92400E">
      1. Homolytic Fission (1 e⁻ to each atom → Free Radicals)
    </text>
    <text x="38" y="96" fontSize="8.5" fontWeight="700" fill="#0F172A">
      Cl–Cl  +  hν (UV)   →   Cl•  +  Cl•
    </text>
    <text x="38" y="112" fontSize="7.6" fill="#475569">
      Half-headed &quot;fishhook&quot; arrow (⇀) = 1 electron · Neutral, reactive unpaired e⁻
    </text>

    {/* Heterolytic */}
    <rect x="28" y="134" width="336" height="64" rx="5" fill="#EFF6FF" stroke="#2563EB" />
    <text x="38" y="150" fontSize="8.8" fontWeight="700" fill="#1E3A8A">
      2. Heterolytic Fission (2 e⁻ to electronegative atom → Ions)
    </text>
    <text x="38" y="166" fontSize="8.5" fontWeight="700" fill="#0F172A">
      (CH₃)₃C–Br   →   (CH₃)₃C⁺ (Electrophile)  +  :Br⁻ (Nucleophile)
    </text>
    <text x="38" y="182" fontSize="7.6" fill="#1E293B">
      Full-headed arrow (→) = electron pair · Nucleophile (:Nu⁻) donates; Electrophile (E⁺) accepts
    </text>

    {/* Curved Arrow Trap Fix */}
    <rect x="28" y="206" width="336" height="62" rx="5" fill="#FEF2F2" stroke="#DC2626" />
    <text x="38" y="221" fontSize="8.6" fontWeight="700" fill="#991B1B">
      Curved Arrow Rule (Fixes Textbook p. 29 Error!)
    </text>
    <text x="38" y="236" fontSize="8" fill="#1E293B">
      Arrows ALWAYS start at <tspan fontWeight="700" fill="#0369A1">e⁻ source (π bond or lone pair)</tspan> and point to
    </text>
    <text x="38" y="249" fontSize="8" fill="#1E293B">
      <tspan fontWeight="700" fill="#DC2626">e⁻-poor electrophile (H^δ+ or C^δ+)</tspan> — NEVER from H to π bond!
    </text>
    <text x="38" y="261" fontSize="7.8" fontWeight="700" fill="#166534">
      Ethene + HBr:  C=C π-bond ↷ H–Br  →  CH₃–CH₂⁺ + :Br⁻  →  CH₃CH₂Br
    </text>

    {/* Right panel: 5 Structural Isomerism Types */}
    <rect x="386" y="38" width="356" height="240" rx="6" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.2" />
    <text x="564" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#166534">
      Five Structural Isomerism Types (Same MF, Diff. Connectivity)
    </text>

    <rect x="396" y="64" width="336" height="36" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="406" y="79" fontSize="8.3" fontWeight="700" fill="#166534">1. Chain Isomerism (Carbon skeleton differs)</text>
    <text x="406" y="92" fontSize="7.7" fill="#1E293B">Butane (CH₃CH₂CH₂CH₃) vs. 2-methylpropane (C₄H₁₀)</text>

    <rect x="396" y="106" width="336" height="36" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="406" y="121" fontSize="8.3" fontWeight="700" fill="#1E3A8A">2. Positional Isomerism (Same chain &amp; group, locant differs)</text>
    <text x="406" y="134" fontSize="7.7" fill="#1E293B">Propan-1-ol vs. Propan-2-ol (C₃H₈O) · But-1-ene vs. But-2-ene</text>

    <rect x="396" y="148" width="336" height="36" rx="4" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="406" y="163" fontSize="8.3" fontWeight="700" fill="#92400E">3. Functional Group Isomerism (Functional group differs)</text>
    <text x="406" y="176" fontSize="7.7" fill="#1E293B">Ethanol (CH₃CH₂OH) vs. Methoxymethane (CH₃OCH₃) · Propanal vs. Propanone</text>

    <rect x="396" y="190" width="336" height="36" rx="4" fill="#F5F3FF" stroke="#C4B5FD" />
    <text x="406" y="205" fontSize="8.3" fontWeight="700" fill="#5B21B6">4. Metamerism (Unequal alkyl chains around polyvalent atom)</text>
    <text x="406" y="218" fontSize="7.7" fill="#1E293B">Ethoxyethane (C₂H₅OC₂H₅) vs. 1-Methoxypropane (CH₃OC₃H₇) [C₄H₁₀O]</text>

    <rect x="396" y="232" width="336" height="36" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="406" y="247" fontSize="8.3" fontWeight="700" fill="#991B1B">5. Tautomerism (Rapid dynamic H⁺ + π shift in equilibrium)</text>
    <text x="406" y="260" fontSize="7.7" fill="#1E293B">Keto form (CH₃–CO–CH₃) ⇌ Enol form (CH₃–C(OH)=CH₂)</text>
  </svg>
);
