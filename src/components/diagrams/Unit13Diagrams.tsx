import React from 'react';

export const Unit13AirQualityFactorsDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Four interacting factors determining urban air quality: emission sources, atmospheric chemistry, meteorological thermal inversion and wind dispersion, and topography/vegetation"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Factors Affecting Air Quality: Emissions, Meteorology, Thermal Inversion &amp; AQI Metrics (SLO C-11-D-02)
    </text>

    {/* Left: Pollutant Sources */}
    <rect x="18" y="38" width="234" height="140" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
    <text x="135" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#991B1B">
      1. Emission Sources &amp; Fuel Chemistry
    </text>
    <text x="28" y="73" fontSize="8.1" fill="#1E293B">
      • <tspan fontWeight="700">Fossil Fuel Combustion:</tspan> Coal/diesel sulfur → SO₂;
    </text>
    <text x="34" y="85" fontSize="8.1" fill="#1E293B">high engine T → NOₓ; incomplete burn → CO, PM, PAHs.</text>
    <text x="28" y="101" fontSize="8.1" fill="#1E293B">
      • <tspan fontWeight="700">Industrial &amp; Solvents:</tspan> Ore smelting (SO₂, heavy
    </text>
    <text x="34" y="113" fontSize="8.1" fill="#1E293B">metals Pb/Hg/Cd), paints/refineries (VOCs), crop</text>
    <text x="34" y="125" fontSize="8.1" fill="#1E293B">burning &amp; livestock (PM₂.₅, NH₃, CH₄).</text>
    <text x="28" y="141" fontSize="8.1" fill="#1E293B">
      • <tspan fontWeight="700">Natural Sources:</tspan> Volcanoes (SO₂/ash), wildfires,
    </text>
    <text x="34" y="153" fontSize="8.1" fill="#1E293B">wind-blown desert dust (PM₁₀), lightning (NO).</text>
    <text x="28" y="170" fontSize="7.8" fontWeight="700" fill="#991B1B">
      Higher sulfur/ash fuel = sharply worse urban air!
    </text>

    {/* Center: Thermal Inversion vs Normal Dispersion */}
    <rect x="264" y="38" width="242" height="140" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
    <text x="385" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">
      2. Meteorology &amp; Thermal Inversion
    </text>
    <rect x="274" y="64" width="222" height="48" rx="4" fill="#FFFFFF" stroke="#93C5FD" />
    <text x="385" y="77" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#166534">
      Normal Air (Good Dispersion)
    </text>
    <text x="282" y="90" fontSize="7.7" fill="#334155">Warm ground air rises ↑ into cooler air aloft,</text>
    <text x="282" y="102" fontSize="7.7" fill="#334155">diluting pollutants vertically &amp; away via brisk winds.</text>

    <rect x="274" y="118" width="222" height="52" rx="4" fill="#FFFBEB" stroke="#F59E0B" />
    <text x="385" y="131" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#991B1B">
      Winter Temperature Inversion (Smog Trap!)
    </text>
    <text x="282" y="144" fontSize="7.7" fill="#1E293B">A warm air layer sits ABOVE cold ground air like a</text>
    <text x="282" y="156" fontSize="7.7" fill="#1E293B">glass lid — calm wind + fog trap PM₂.₅ &amp; SO₂/NOₓ!</text>

    {/* Right: Sunlight, Topography & Land Use */}
    <rect x="518" y="38" width="224" height="140" rx="6" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
    <text x="630" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#166534">
      3. Sunlight, Terrain &amp; Sinks
    </text>
    <text x="528" y="73" fontSize="8.1" fill="#1E293B">
      • <tspan fontWeight="700">UV Intensity &amp; Temp:</tspan> Drives NO₂ photolysis
    </text>
    <text x="534" y="85" fontSize="8.1" fill="#1E293B">to produce secondary O₃ &amp; PAN rapidly.</text>
    <text x="528" y="101" fontSize="8.1" fill="#1E293B">
      • <tspan fontWeight="700">Humidity / Rain:</tspan> High RH forms smog haze;
    </text>
    <text x="534" y="113" fontSize="8.1" fill="#1E293B">rainfall washes out PM &amp; soluble gases (wet dep.).</text>
    <text x="528" y="129" fontSize="8.1" fill="#1E293B">
      • <tspan fontWeight="700">Topography:</tspan> Mountain bowls/valleys block wind
    </text>
    <text x="534" y="141" fontSize="8.1" fill="#1E293B">ventilation, concentrating urban exhaust.</text>
    <text x="528" y="157" fontSize="8.1" fill="#1E293B">
      • <tspan fontWeight="700">Deforestation:</tspan> Cuts CO₂ uptake &amp; dry PM capture
    </text>
    <text x="534" y="169" fontSize="8.1" fill="#1E293B">by tree canopies while raising local dust.</text>

    {/* Bottom: 5 Core AQI Pollutants */}
    <rect x="18" y="186" width="724" height="78" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
    <text x="380" y="203" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      The Five Standard Criteria Pollutants Governing the Air Quality Index (AQI)
    </text>

    <rect x="28" y="212" width="134" height="42" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="95" y="226" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#991B1B">PM₂.₅ &amp; PM₁₀</text>
    <text x="95" y="238" textAnchor="middle" fontSize="7.4" fill="#334155">≤2.5 µm (alveoli deep)</text>
    <text x="95" y="249" textAnchor="middle" fontSize="7.4" fill="#334155">&amp; ≤10 µm inhalable</text>

    <rect x="170" y="212" width="134" height="42" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="237" y="226" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#B45309">Ground Ozone (O₃)</text>
    <text x="237" y="238" textAnchor="middle" fontSize="7.4" fill="#334155">Secondary oxidant from</text>
    <text x="237" y="249" textAnchor="middle" fontSize="7.4" fill="#334155">NOₓ + VOCs + UV</text>

    <rect x="312" y="212" width="134" height="42" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="379" y="226" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#1D4ED8">Carbon Monoxide</text>
    <text x="379" y="238" textAnchor="middle" fontSize="7.4" fill="#334155">CO binds hemoglobin</text>
    <text x="379" y="249" textAnchor="middle" fontSize="7.4" fill="#334155">→ cuts O₂ transport</text>

    <rect x="454" y="212" width="134" height="42" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="521" y="226" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#047857">Sulfur Dioxide (SO₂)</text>
    <text x="521" y="238" textAnchor="middle" fontSize="7.4" fill="#334155">Coal/oil burn → airway</text>
    <text x="521" y="249" textAnchor="middle" fontSize="7.4" fill="#334155">spasm &amp; H₂SO₄ rain</text>

    <rect x="596" y="212" width="136" height="42" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="664" y="226" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#7C2D12">Nitrogen Dioxide (NO₂)</text>
    <text x="664" y="238" textAnchor="middle" fontSize="7.4" fill="#334155">Brown smog gas → PAN,</text>
    <text x="664" y="249" textAnchor="middle" fontSize="7.4" fill="#334155">O₃ &amp; HNO₃ acid rain</text>
  </svg>
);

export const Unit13SmogAcidRainDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Atmospheric chemical pathways contrasting industrial vs photochemical smog and detailing normal rain pH 5.6 vs H2SO4/HNO3 acid rain formation and marble corrosion"
  >
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Atmospheric Chemistry: Industrial vs. Photochemical Smog &amp; Acid Rain Pathways (SLO C-11-D-06)
    </text>

    {/* Top Left: Two Types of Smog */}
    <rect x="18" y="38" width="338" height="134" rx="6" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.2" />
    <text x="187" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#92400E">
      1. Classical Industrial Smog vs. Photochemical Smog
    </text>

    <rect x="28" y="64" width="154" height="98" rx="4" fill="#F1F5F9" stroke="#64748B" />
    <text x="105" y="78" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F172A">
      Industrial (“Black”) Smog
    </text>
    <text x="34" y="92" fontSize="7.6" fill="#334155">• <tspan fontWeight="700">Agents:</tspan> Coal SO₂ + soot + fog</text>
    <text x="34" y="105" fontSize="7.6" fill="#334155">• <tspan fontWeight="700">Conditions:</tspan> Cool, damp winter</text>
    <text x="34" y="118" fontSize="7.6" fill="#334155">• <tspan fontWeight="700">Character:</tspan> Chemically</text>
    <text x="40" y="129" fontSize="7.6" fontWeight="700" fill="#1E293B">REDUCING (SO₂)</text>
    <text x="34" y="143" fontSize="7.5" fill="#475569">• Classic London 1952 fog</text>
    <text x="34" y="155" fontSize="7.5" fill="#475569">• H₂SO₃/H₂SO₄ aerosols</text>

    <rect x="190" y="64" width="156" height="98" rx="4" fill="#FFFBEB" stroke="#F59E0B" />
    <text x="268" y="78" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400E">
      Photochemical Smog
    </text>
    <text x="196" y="92" fontSize="7.6" fill="#334155">• <tspan fontWeight="700">Agents:</tspan> NOₓ + VOCs + UV</text>
    <text x="196" y="105" fontSize="7.6" fill="#334155">• <tspan fontWeight="700">Conditions:</tspan> Warm, bright sun</text>
    <text x="196" y="118" fontSize="7.6" fill="#334155">• <tspan fontWeight="700">Character:</tspan> Strongly</text>
    <text x="202" y="129" fontSize="7.6" fontWeight="700" fill="#DC2626">OXIDIZING (O₃, PAN)</text>
    <text x="196" y="143" fontSize="7.5" fill="#475569">• NO₂ + hν → NO + O•</text>
    <text x="196" y="155" fontSize="7.5" fill="#475569">• CH₃C(=O)OO• + NO₂ → PAN</text>

    {/* Top Right: Normal Rain vs Acid Rain Reactions */}
    <rect x="368" y="38" width="374" height="134" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="555" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">
      2. Normal Rain (pH ~5.6) vs. Acid Rain (pH &lt; 5.6) Chemistry
    </text>

    <rect x="378" y="64" width="354" height="27" rx="4" fill="#EFF6FF" stroke="#93C5FD" />
    <text x="386" y="76" fontSize="7.9" fontWeight="700" fill="#1D4ED8">
      Normal Unpolluted Rain (pH ≈ 5.6, NOT Acid Rain!):
    </text>
    <text x="386" y="87" fontSize="7.7" fill="#1E293B">
      CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺(aq) + HCO₃⁻(aq)  [Natural weak carbonic acid]
    </text>

    <rect x="378" y="95" width="354" height="35" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="386" y="107" fontSize="7.9" fontWeight="700" fill="#991B1B">
      Sulfuric Acid Pathway (~65–70% of Acid Rain Acidity):
    </text>
    <text x="386" y="119" fontSize="7.7" fill="#1E293B">
      2SO₂(g) + O₂(g) [cat. NO₂/PM] → 2SO₃(g) ;  SO₃(g) + H₂O(l) → H₂SO₄(aq)
    </text>
    <text x="386" y="128" fontSize="7.2" fill="#475569">
      (Also aqueous oxidation: SO₂·H₂O + H₂O₂/O₃ → H₂SO₄ → 2H⁺ + SO₄²⁻)
    </text>

    <rect x="378" y="134" width="354" height="32" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="386" y="146" fontSize="7.9" fontWeight="700" fill="#991B1B">
      Nitric Acid Pathway (~25–30% of Acid Rain Acidity):
    </text>
    <text x="386" y="159" fontSize="7.7" fontWeight="700" fill="#7F1D1D">
      4NO₂(g) + 2H₂O(l) + O₂(g) → 4HNO₃(aq)   (or 2NO₂ + H₂O → HNO₃ + HNO₂)
    </text>

    {/* Bottom: Environmental & Infrastructure Corrosion Impacts */}
    <rect x="18" y="180" width="724" height="84" rx="6" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
    <text x="380" y="197" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
      3. Key Destructive Reactions of Acid Rain on Monuments, Soils &amp; Aquatic Life
    </text>

    <rect x="28" y="206" width="234" height="48" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="145" y="220" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#991B1B">
      Marble / Limestone Corrosion
    </text>
    <text x="145" y="233" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0F172A">
      CaCO₃(s) + H₂SO₄ → CaSO₄ + H₂O + CO₂↑
    </text>
    <text x="145" y="246" textAnchor="middle" fontSize="7.3" fill="#475569">
      (Note: CO₂ gas MUST be included!)
    </text>

    <rect x="270" y="206" width="228" height="48" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="384" y="220" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#92400E">
      Soil Leaching &amp; Fish Toxicity
    </text>
    <text x="384" y="233" textAnchor="middle" fontSize="7.7" fill="#1E293B">
      Washes away Ca²⁺/Mg²⁺; mobilizes toxic Al³⁺
    </text>
    <text x="384" y="246" textAnchor="middle" fontSize="7.4" fill="#475569">
      into lakes → Al(OH)₃ gel clogs fish gills.
    </text>

    <rect x="506" y="206" width="226" height="48" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="619" y="220" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#166534">
      Flue-Gas Mitigation (Scrubbers)
    </text>
    <text x="619" y="233" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="#0F172A">
      CaO/CaCO₃ + SO₂ → CaSO₃ → CaSO₄
    </text>
    <text x="619" y="246" textAnchor="middle" fontSize="7.3" fill="#475569">
      Desulfurization traps SO₂ before stack release.
    </text>
  </svg>
);
