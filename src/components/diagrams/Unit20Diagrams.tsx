import React from 'react';

export const Unit20AmineStructureBasicityDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 295"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Trigonal pyramidal sp3 amine geometry, primary versus secondary amine comparison, and basicity hierarchy from secondary amine down to resonance-weakened phenylamine"
  >
    <rect x="4" y="4" width="752" height="287" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
      Amines: sp³ Geometry, 1° vs. 2° Classification &amp; Aqueous Basicity Scale (SLOs C-11-E-54, E-55)
    </text>

    {/* Left: sp3 Pyramidal Lone Pair + 1°/2°/3° */}
    <rect x="16" y="36" width="358" height="122" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.2" />
    <text x="195" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
      1. Structure &amp; Classification (sp³ Nitrogen, ~107° Pyramidal)
    </text>

    {/* Pyramid drawing */}
    <ellipse cx="75" cy="78" rx="9" ry="13" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
    <text x="75" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="#854D0E">:</text>
    <circle cx="75" cy="98" r="10" fill="#2563EB" />
    <text x="75" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">N</text>
    <line x1="67" y1="105" x2="43" y2="128" stroke="#1E293B" strokeWidth="1.5" />
    <line x1="75" y1="108" x2="75" y2="132" stroke="#1E293B" strokeWidth="1.5" />
    <line x1="83" y1="105" x2="107" y2="128" stroke="#1E293B" strokeWidth="1.5" />
    <text x="35" y="138" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A">R</text>
    <text x="75" y="143" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A">H</text>
    <text x="114" y="138" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A">H/R′</text>
    <text x="75" y="153" textAnchor="middle" fontSize="6.9" fill="#475569">Lone pair = Base &amp; Nu:</text>

    <rect x="132" y="64" width="232" height="86" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="142" y="79" fontSize="7.9" fontWeight="700" fill="#1E3A8A">• Primary (1°): R–NH₂</text>
    <text x="150" y="91" fontSize="7.2" fill="#334155">1 C bonded to N (CH₃CH₂NH₂ ethylamine). 2 N–H bonds.</text>
    <text x="142" y="106" fontSize="7.9" fontWeight="700" fill="#15803D">• Secondary (2°): R–NH–R′</text>
    <text x="150" y="118" fontSize="7.2" fill="#334155">2 C bonded to N ((C₂H₅)₂NH diethylamine!). 1 N–H bond.</text>
    <text x="142" y="133" fontSize="7.9" fontWeight="700" fill="#7C3AED">• Tertiary (3°): R₃N</text>
    <text x="150" y="145" fontSize="7.2" fill="#334155">3 C bonded to N; zero N–H bonds (no self H-bonding).</text>

    {/* Right: Basicity Order */}
    <rect x="386" y="36" width="358" height="122" rx="6" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.2" />
    <text x="565" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">
      2. Aqueous Base Strength (pK_b &amp; Inductive vs. Resonance)
    </text>

    <rect x="396" y="62" width="104" height="58" rx="4" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.2" />
    <text x="448" y="76" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14532D">2° Amine</text>
    <text x="448" y="90" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#0F172A">(CH₃)₂NH</text>
    <text x="448" y="103" textAnchor="middle" fontSize="7.1" fill="#15803D">Two +I donors</text>
    <text x="448" y="114" textAnchor="middle" fontSize="7" fontWeight="700" fill="#166534">Strongest (pK_b ~3.3)</text>

    <text x="506" y="94" fontSize="11" fontWeight="700" fill="#0F172A">&gt;</text>

    <rect x="514" y="62" width="96" height="58" rx="4" fill="#EFF6FF" stroke="#3B82F6" />
    <text x="562" y="76" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1E3A8A">1° Amine</text>
    <text x="562" y="90" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#0F172A">CH₃NH₂</text>
    <text x="562" y="103" textAnchor="middle" fontSize="7.1" fill="#1D4ED8">One +I donor</text>
    <text x="562" y="114" textAnchor="middle" fontSize="7" fill="#1E3A8A">pK_b = 3.38</text>

    <text x="615" y="94" fontSize="11" fontWeight="700" fill="#0F172A">&gt;</text>

    <rect x="622" y="62" width="54" height="58" rx="4" fill="#F8FAFC" stroke="#94A3B8" />
    <text x="649" y="78" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#334155">NH₃</text>
    <text x="649" y="92" textAnchor="middle" fontSize="7" fill="#475569">0 alkyl</text>
    <text x="649" y="108" textAnchor="middle" fontSize="6.9" fill="#334155">4.76</text>

    <text x="681" y="94" fontSize="9.5" fontWeight="700" fill="#DC2626">≫</text>

    <rect x="688" y="62" width="48" height="58" rx="4" fill="#FEF2F2" stroke="#EF4444" />
    <text x="712" y="77" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#991B1B">PhNH₂</text>
    <text x="712" y="91" textAnchor="middle" fontSize="6.8" fill="#B91C1C">π deloc.</text>
    <text x="712" y="108" textAnchor="middle" fontSize="6.9" fontWeight="700" fill="#991B1B">9.38</text>

    <text x="565" y="137" textAnchor="middle" fontSize="7.3" fill="#334155">
      • In alkylamines, +I alkyl groups push e⁻ density onto N (stabilizing R₂NH₂⁺ &amp; raising lone-pair availability).
    </text>
    <text x="565" y="150" textAnchor="middle" fontSize="7.3" fill="#991B1B">
      • In phenylamine (C₆H₅NH₂), N lone pair delocalizes into benzene π-ring → much weaker base!
    </text>

    {/* Bottom: Boiling Point & Chemical Differences 1° vs 2° */}
    <rect x="16" y="168" width="728" height="114" rx="6" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
    <text x="380" y="185" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0F172A">
      3. Physical Properties &amp; Chemical Distinctions Between 1° and 2° Amines (SLO C-11-E-55)
    </text>

    <rect x="26" y="194" width="224" height="78" rx="5" fill="#FFFFFF" stroke="#0284C7" />
    <text x="138" y="209" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#0369A1">Intermolecular H-Bonding</text>
    <text x="34" y="224" fontSize="7.3" fill="#0F172A">• 1° Amines (2 N–H) &gt; 2° (1 N–H) &gt; Alkanes</text>
    <text x="34" y="237" fontSize="7.3" fill="#334155">• Yet b.p. &lt; alcohols (N less EN than O).</text>
    <text x="34" y="250" fontSize="7.3" fill="#334155">• Small amines soluble in water (H-bonds).</text>
    <text x="34" y="263" fontSize="7.1" fill="#0369A1">• CH₃CH₂NH₂ b.p. 17°C vs EtOH 78°C</text>

    <rect x="260" y="194" width="234" height="78" rx="5" fill="#FFFFFF" stroke="#EA580C" />
    <text x="377" y="209" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#C2410C">With Ethanoyl Chloride (Acylation)</text>
    <text x="268" y="224" fontSize="7.2" fill="#0F172A">• 1° Amine → N-substituted (2°) amide:</text>
    <text x="272" y="236" fontSize="7.1" fill="#334155">CH₃COCl + RNH₂ → CH₃CONHR + HCl</text>
    <text x="268" y="250" fontSize="7.2" fill="#0F172A">• 2° Amine → N,N-disubstituted (3°) amide:</text>
    <text x="272" y="262" fontSize="7.1" fill="#334155">CH₃COCl + R₂NH → CH₃CONR₂ + HCl</text>

    <rect x="504" y="194" width="230" height="78" rx="5" fill="#FFFFFF" stroke="#7C3AED" />
    <text x="619" y="209" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#5B21B6">With Nitrous Acid (NaNO₂ + HCl)</text>
    <text x="512" y="224" fontSize="7.2" fill="#0F172A">• 1° Aliphatic → N₂(g)↑ + Alcohol (vigorous)</text>
    <text x="512" y="237" fontSize="7.2" fill="#0F172A">• 1° Aromatic (&lt;10°C) → Stable Diazonium ion</text>
    <text x="512" y="250" fontSize="7.2" fill="#6D28D9" fontWeight="700">• 2° Amine → Yellow oily N-nitrosoamine</text>
    <text x="516" y="262" fontSize="7" fill="#334155">(R₂N–N=O) insoluble in water!</text>
  </svg>
);

export const Unit20AminePrepAzoDyesDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 285"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Preparations of amines via RX plus NH3 and reductions of nitriles, nitro compounds, and amides, plus phenylamine diazotization below 10 degrees Celsius and azo dye coupling with phenol"
  >
    <rect x="4" y="4" width="752" height="277" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
      Syntheses of Ethylamine &amp; Phenylamine Diazonium Azo-Dye Coupling (SLOs C-11-E-56, E-57)
    </text>

    {/* Left: Five routes to Ethylamine (Model Paper Sec B Q4 OR!) */}
    <rect x="16" y="36" width="370" height="234" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.2" />
    <text x="201" y="53" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#0369A1">
      1. Five Routes to Primary Amines (e.g., Ethylamine, C₂H₅NH₂)
    </text>

    <rect x="26" y="62" width="350" height="36" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="34" y="76" fontSize="7.8" fontWeight="700" fill="#1E3A8A">Route A · Halogenoalkane + Excess Ethanolic NH₃ (Sealed Tube, Δ, P)</text>
    <text x="34" y="90" fontSize="7.3" fill="#0F172A">C₂H₅Br + 2 NH₃(alc) → C₂H₅NH₂ + NH₄Br (excess NH₃ avoids 2°/3°/4° salts)</text>

    <rect x="26" y="104" width="350" height="36" rx="4" fill="#F0FDF4" stroke="#86EFAC" />
    <text x="34" y="118" fontSize="7.8" fontWeight="700" fill="#166534">Route B · Reduction of Nitrile (CH₃CN → C₂H₅NH₂, Keeps N + C)</text>
    <text x="34" y="132" fontSize="7.3" fill="#0F172A">CH₃C≡N + 4[H] (LiAlH₄/ether OR H₂/Ni 300°C / Rh-Al₂O₃) → CH₃CH₂NH₂</text>

    <rect x="26" y="146" width="350" height="36" rx="4" fill="#FFFBEB" stroke="#FCD34D" />
    <text x="34" y="160" fontSize="7.8" fontWeight="700" fill="#92400E">Route C · Reduction of Nitro Compound (e.g., C₂H₅NO₂ or C₆H₅NO₂)</text>
    <text x="34" y="174" fontSize="7.3" fill="#0F172A">C₂H₅NO₂ + 6[H] (Sn or Fe + conc. HCl, then NaOH) → C₂H₅NH₂ + 2 H₂O</text>

    <rect x="26" y="188" width="350" height="36" rx="4" fill="#FAF5FF" stroke="#D8B4FE" />
    <text x="34" y="202" fontSize="7.8" fontWeight="700" fill="#6B21A8">Route D · Reduction of Amide (LiAlH₄ in Dry Ether, Same C Count)</text>
    <text x="34" y="216" fontSize="7.3" fill="#0F172A">CH₃CONH₂ + 4[H] (LiAlH₄ / ether) → CH₃CH₂NH₂ + H₂O</text>

    <rect x="26" y="230" width="350" height="32" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="34" y="243" fontSize="7.8" fontWeight="700" fill="#991B1B">Route E · Hofmann Bromamide Degradation (Step-Down −1 C!)</text>
    <text x="34" y="256" fontSize="7.2" fill="#0F172A">CH₃CH₂CONH₂ + Br₂ + 4 KOH → CH₃CH₂NH₂ + K₂CO₃ + 2 KBr + 2 H₂O</text>

    {/* Right: Phenylamine Diazotization & Azo Coupling */}
    <rect x="396" y="36" width="348" height="234" rx="6" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.2" />
    <text x="570" y="53" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#C2410C">
      2. Phenylamine: Diazotization (&lt;10°C) &amp; Azo Dye Synthesis
    </text>

    {/* Step 1: Nitrobenzene -> Aniline */}
    <rect x="408" y="64" width="324" height="44" rx="5" fill="#F8FAFC" stroke="#94A3B8" />
    <text x="570" y="79" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A">
      Preparation: C₆H₅NO₂ + 6[H]  (Sn / conc. HCl, heat; then NaOH) → C₆H₅NH₂
    </text>
    <text x="570" y="96" textAnchor="middle" fontSize="7.3" fill="#475569">
      Note: Aniline is weaker base than NH₃ (pK_b 9.38) &amp; forms white solid 2,4,6-tribromoaniline w/ Br₂(aq).
    </text>

    {/* Step 2: Diazotization */}
    <rect x="408" y="116" width="324" height="58" rx="5" fill="#EFF6FF" stroke="#2563EB" />
    <text x="570" y="131" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#1E3A8A">
      Diazotization at 0–5°C (MUST stay &lt; 10°C!)
    </text>
    <text x="570" y="147" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#0F172A">
      C₆H₅NH₂ + NaNO₂ + 2 HCl → [C₆H₅–N⁺≡N]Cl⁻ + NaCl + 2 H₂O
    </text>
    <text x="570" y="162" textAnchor="middle" fontSize="7.1" fill="#1D4ED8">
      Stabilized by benzene π-ring below 10°C; &gt;10°C decomposes to phenol + N₂↑!
    </text>

    {/* Step 3: Coupling */}
    <rect x="408" y="182" width="324" height="78" rx="5" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.2" />
    <text x="570" y="198" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#9A3412">
      Electrophilic Coupling → Orange-Red Phenylazo Dye
    </text>
    <text x="570" y="214" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F172A">
      [C₆H₅–N₂⁺]Cl⁻ + C₆H₅OH + NaOH(aq) → C₆H₅–N=N–C₆H₄–OH + NaCl + H₂O
    </text>
    <text x="570" y="229" textAnchor="middle" fontSize="7.3" fill="#7C2D12">
      4-Hydroxyazobenzene: Extended conjugated –N=N– chromophore absorbs visible light!
    </text>
    <text x="570" y="246" textAnchor="middle" fontSize="7.1" fill="#9A3412" fontWeight="700">
      Uses: Textile dyes, pigments, pH indicators (methyl orange), antibacterial/antifungal agents.
    </text>
  </svg>
);
