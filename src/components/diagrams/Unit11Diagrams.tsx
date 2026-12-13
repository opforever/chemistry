import React from 'react';

export const Unit11PhotochemicalSmogPanDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Photochemical smog cascade showing NO2 photodissociation, ozone formation, hydrocarbon oxidation to peroxyacetyl radicals, and reversible PAN synthesis"
  >
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Photochemical Smog &amp; Peroxyacetyl Nitrate (PAN) Mechanism (SLO C-11-C-35)
    </text>

    {/* Step 1: Primary Exhaust + Sunlight */}
    <rect x="18" y="38" width="224" height="148" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
    <text x="130" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
      1. Morning Emissions &amp; UV Photolysis
    </text>
    <text x="28" y="73" fontSize="8.3" fill="#1E293B">• Engine heat forms primary NO:</text>
    <text x="38" y="87" fontSize="8.5" fontWeight="700" fill="#1D4ED8">N₂(g) + O₂(g) → 2NO(g)</text>
    <text x="28" y="103" fontSize="8.3" fill="#1E293B">• Oxidizes to brown NO₂ (+VOCs):</text>
    <text x="38" y="117" fontSize="8.5" fontWeight="700" fill="#92400E">2NO(g) + O₂(g) → 2NO₂(g)</text>
    <text x="28" y="135" fontSize="8.3" fill="#1E293B">• UV sunlight (hν) splits NO₂:</text>
    <text x="38" y="150" fontSize="8.6" fontWeight="700" fill="#DC2626">NO₂ + hν ⟶ NO + O• (rad.)</text>
    <text x="38" y="166" fontSize="8.2" fill="#334155">O• + O₂ + M ⟶ O₃ + M (tropospheric)</text>
    <text x="38" y="179" fontSize="7.5" fill="#475569">Warm, sunny summer air traps brown haze.</text>

    {/* Arrow 1 -> 2 */}
    <path d="M 244 112 L 266 112" stroke="#475569" strokeWidth="2" />
    <polygon points="266,107 276,112 266,117" fill="#475569" />

    {/* Step 2: VOC -> Peroxyacetyl Radical */}
    <rect x="278" y="38" width="232" height="148" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
    <text x="394" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
      2. VOCs → Peroxyacetyl Radicals
    </text>
    <text x="288" y="74" fontSize="8.3" fill="#1E293B">• Unburned hydrocarbons (VOCs) are</text>
    <text x="294" y="87" fontSize="8.3" fill="#1E293B">attacked by •OH / O• / O₃ radicals:</text>
    <text x="294" y="103" fontSize="8.3" fontWeight="700" fill="#B45309">RH + •OH/O• → R• → CH₃C(=O)•</text>
    <text x="288" y="121" fontSize="8.3" fill="#1E293B">• Acyl radical adds O₂ rapidly:</text>
    <rect x="290" y="129" width="208" height="24" rx="4" fill="#FFFFFF" stroke="#F59E0B" />
    <text x="394" y="144" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E">
      CH₃C(=O)• + O₂ → CH₃C(=O)OO•
    </text>
    <text x="288" y="168" fontSize="7.9" fill="#334155">Peroxyacetyl radical also oxidizes NO → NO₂</text>
    <text x="288" y="180" fontSize="7.9" fill="#334155">without consuming O₃, spiking peak ozone!</text>

    {/* Arrow 2 -> 3 */}
    <path d="M 512 112 L 534 112" stroke="#475569" strokeWidth="2" />
    <polygon points="534,107 544,112 534,117" fill="#475569" />

    {/* Step 3: PAN Formation & Effects */}
    <rect x="546" y="38" width="196" height="148" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
    <text x="644" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">
      3. PAN Formation &amp; Reservoir
    </text>
    <text x="556" y="74" fontSize="8.3" fill="#1E293B">• Radical combines reversibly with <tspan fontWeight="700">NO₂</tspan>:</text>
    <rect x="556" y="82" width="176" height="34" rx="4" fill="#FFFFFF" stroke="#FCA5A5" />
    <text x="644" y="96" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#991B1B">
      CH₃C(=O)OO• + NO₂ ⇌
    </text>
    <text x="644" y="109" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#DC2626">
      CH₃C(=O)OONO₂ (PAN)
    </text>
    <text x="556" y="131" fontSize="8" fill="#1E293B">• <tspan fontWeight="700">Secondary pollutant:</tspan> not directly emitted.</text>
    <text x="556" y="146" fontSize="8" fill="#1E293B">• Powerful eye &amp; respiratory irritant.</text>
    <text x="556" y="161" fontSize="8" fill="#1E293B">• Cold upper air carries PAN hundreds</text>
    <text x="562" y="174" fontSize="8" fill="#334155">of km; warmth decomposes it → NO₂!</text>

    {/* Diurnal Timeline Bar (Bottom) */}
    <rect x="18" y="196" width="724" height="68" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.1" />
    <text x="380" y="213" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0F172A">
      Typical Urban Diurnal Sequence in Sunny Cities (Morning Rush → Afternoon Peak)
    </text>

    <rect x="30" y="222" width="160" height="32" rx="4" fill="#E0F2FE" stroke="#0284C7" />
    <text x="110" y="236" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#0369A1">6–8 AM (Rush Hour)</text>
    <text x="110" y="248" textAnchor="middle" fontSize="7.7" fill="#1E293B">NO &amp; VOCs spike first</text>

    <path d="M 192 238 L 208 238" stroke="#64748B" strokeWidth="1.6" />
    <polygon points="208,234 215,238 208,242" fill="#64748B" />

    <rect x="217" y="222" width="165" height="32" rx="4" fill="#FEF3C7" stroke="#D97706" />
    <text x="299" y="236" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#92400E">9–11 AM (Oxidation)</text>
    <text x="299" y="248" textAnchor="middle" fontSize="7.7" fill="#1E293B">NO₂ peaks as brown haze grows</text>

    <path d="M 384 238 L 400 238" stroke="#64748B" strokeWidth="1.6" />
    <polygon points="400,234 407,238 400,242" fill="#64748B" />

    <rect x="409" y="222" width="165" height="32" rx="4" fill="#FEE2E2" stroke="#DC2626" />
    <text x="491" y="236" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#991B1B">12–3 PM (Max UV)</text>
    <text x="491" y="248" textAnchor="middle" fontSize="7.7" fill="#1E293B">O₃ &amp; PAN peak (eye irritation)</text>

    <path d="M 576 238 L 592 238" stroke="#64748B" strokeWidth="1.6" />
    <polygon points="592,234 599,238 592,242" fill="#64748B" />

    <rect x="601" y="222" width="129" height="32" rx="4" fill="#F1F5F9" stroke="#64748B" />
    <text x="665" y="236" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#334155">Evening / Transport</text>
    <text x="665" y="248" textAnchor="middle" fontSize="7.7" fill="#475569">PAN acts as NOₓ reservoir</text>
  </svg>
);

export const Unit11SulfurUsesDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Industrial, agricultural, food preservation, and synthetic organic chemistry uses of sulfur compounds"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Sulfur Compounds Across Industry, Everyday Life &amp; Synthetic Organic Chemistry (SLO C-11-C-41)
    </text>

    {/* Card 1: Fertilizers */}
    <rect x="18" y="38" width="232" height="104" rx="6" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
    <text x="134" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="#166534">
      1. Agricultural Fertilizers
    </text>
    <text x="28" y="73" fontSize="8.2" fill="#1E293B">• <tspan fontWeight="700">(NH₄)₂SO₄</tspan> &amp; superphosphates supply</text>
    <text x="34" y="86" fontSize="8.2" fill="#1E293B">bioavailable sulfate (SO₄²⁻) to crops.</text>
    <text x="28" y="102" fontSize="8.2" fill="#1E293B">• Plants use sulfur to build cysteine,</text>
    <text x="34" y="115" fontSize="8.2" fill="#1E293B">methionine (amino acids) &amp; vitamins</text>
    <text x="34" y="128" fontSize="8" fill="#166534">(biotin, thiamine) for protein synthesis.</text>

    {/* Card 2: Rubber Vulcanization */}
    <rect x="264" y="38" width="232" height="104" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
    <text x="380" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
      2. Rubber Vulcanization (Tires)
    </text>
    <text x="274" y="73" fontSize="8.2" fill="#1E293B">• Raw polyisoprene is soft, sticky &amp; weak.</text>
    <text x="274" y="88" fontSize="8.2" fill="#1E293B">• Heating with S (1–5%) builds covalent</text>
    <text x="280" y="101" fontSize="8.4" fontWeight="700" fill="#1D4ED8">—S—S— disulfide cross-links</text>
    <text x="274" y="116" fontSize="8.2" fill="#1E293B">between polymer chains → high tensile</text>
    <text x="274" y="129" fontSize="8" fill="#334155">strength, elasticity &amp; heat durability.</text>

    {/* Card 3: Gunpowder */}
    <rect x="510" y="38" width="232" height="104" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
    <text x="626" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">
      3. Black Gunpowder Formulation
    </text>
    <text x="520" y="73" fontSize="8.2" fill="#1E293B">• Classic composite: <tspan fontWeight="700">KNO₃ (~75%)</tspan> oxidizer</text>
    <text x="526" y="86" fontSize="8.2" fill="#1E293B">+ <tspan fontWeight="700">Charcoal C (~15%)</tspan> + <tspan fontWeight="700">Sulfur S (~10%)</tspan>.</text>
    <text x="520" y="102" fontSize="8.2" fill="#1E293B">• Sulfur lowers the ignition temperature</text>
    <text x="526" y="115" fontSize="8.2" fill="#1E293B">&amp; reacts exothermically to generate rapid</text>
    <text x="526" y="128" fontSize="8" fill="#991B1B">expanding gases (N₂, CO₂) + K₂S / K₂SO₄.</text>

    {/* Card 4: Synthetic Organic Chemistry (Wide Left Bottom) */}
    <rect x="18" y="152" width="478" height="108" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
    <text x="257" y="170" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#92400E">
      4. Synthetic Organic Chemistry: Drugs, Dyes &amp; Fragrances
    </text>
    <text x="30" y="188" fontSize="8.3" fill="#1E293B">
      • <tspan fontWeight="700" fill="#92400E">Thiols (R–SH):</tspan> Strong nucleophiles &amp; metal chelators used to synthesize pharmaceuticals, agrochemicals,
    </text>
    <text x="38" y="201" fontSize="8.1" fill="#334155">
      and volatile sulfur aromas (garlic, onion, coffee, and grapefruit flavor/fragrance esters).
    </text>
    <text x="30" y="218" fontSize="8.3" fill="#1E293B">
      • <tspan fontWeight="700" fill="#1D4ED8">Sulfonyl Chlorides (R–SO₂Cl):</tspan> React with amines (R′NH₂) to build <tspan fontWeight="700">Sulfonamides (R–SO₂NHR′)</tspan> —
    </text>
    <text x="38" y="231" fontSize="8.1" fill="#334155">
      the pioneering class of sulfa antibiotics inhibiting bacterial folic acid synthesis.
    </text>
    <text x="30" y="248" fontSize="8.3" fill="#1E293B">
      • <tspan fontWeight="700" fill="#991B1B">Sulfonic Acids (–SO₃H) &amp; Sulfur Dyes:</tspan> Confer water-solubility to azo food/textile dyes &amp; pigments.
    </text>

    {/* Card 5: Food Preservatives & Paper Bleaching */}
    <rect x="510" y="152" width="232" height="108" rx="6" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
    <text x="626" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      5. Preservatives &amp; Bleaching
    </text>
    <text x="520" y="188" fontSize="8.2" fill="#1E293B">• <tspan fontWeight="700">SO₂(g)</tspan> and <tspan fontWeight="700">Na₂SO₃</tspan> preserve dried</text>
    <text x="526" y="201" fontSize="8.2" fill="#1E293B">fruits, juices &amp; jam because they act as</text>
    <text x="526" y="214" fontSize="8.3" fontWeight="700" fill="#1D4ED8">REDUCING AGENTS (antioxidants)</text>
    <text x="526" y="227" fontSize="8" fill="#334155">preventing O₂ browning &amp; microbial spoil.</text>
    <text x="520" y="246" fontSize="8" fill="#475569">• SO₂ also gently bleaches wood pulp.</text>
  </svg>
);
