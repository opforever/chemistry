import React from 'react';

export const Unit14WaterConservationDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Global accessible freshwater budget and the multi-pillar conservation and management strategy framework protecting water resources"
  >
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Freshwater Scarcity Context &amp; Integrated Water Conservation Management Matrix (SLO C-11-D-21)
    </text>

    {/* Left: Global Water Distribution Context */}
    <rect x="18" y="38" width="212" height="226" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
    <text x="124" y="55" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#1E3A8A">
      Why Preserve? Global Supply
    </text>

    <rect x="28" y="65" width="192" height="36" rx="4" fill="#DBEAFE" stroke="#60A5FA" />
    <text x="124" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1E3A8A">97% Saline Oceans / Seas</text>
    <text x="124" y="93" textAnchor="middle" fontSize="7.4" fill="#334155">Needs costly RO/distillation desalination</text>

    <rect x="28" y="108" width="192" height="58" rx="4" fill="#FFFFFF" stroke="#3B82F6" />
    <text x="124" y="122" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0369A1">~3% Total Freshwater</text>
    <text x="36" y="136" fontSize="7.6" fill="#1E293B">• ~70% Locked in Ice Caps &amp; Glaciers</text>
    <text x="36" y="148" fontSize="7.6" fill="#1E293B">• ~29% Deep Groundwater Aquifers</text>
    <text x="36" y="160" fontSize="7.6" fontWeight="700" fill="#DC2626">• ≤1% Accessible Surface Freshwater!</text>

    <rect x="28" y="174" width="192" height="80" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
    <text x="124" y="189" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#991B1B">
      Pressures on the &lt;1% Reserve
    </text>
    <text x="36" y="203" fontSize="7.5" fill="#334155">• ~70% freshwater goes to agriculture</text>
    <text x="36" y="216" fontSize="7.5" fill="#334155">• Tubewell over-pumping drops water tables</text>
    <text x="36" y="229" fontSize="7.5" fill="#334155">• Untreated effluent &amp; thermal discharge</text>
    <text x="42" y="241" fontSize="7.5" fill="#334155">spoil remaining rivers &amp; lakes</text>

    {/* Right: 4 Management Pillars (2x2 grid) */}
    {/* Top-Left Pillar */}
    <rect x="244" y="38" width="244" height="108" rx="6" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
    <text x="366" y="55" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#166534">
      1. Demand &amp; Efficiency (Smart Use)
    </text>
    <text x="254" y="73" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700">Drip / Sprinkler Irrigation:</tspan> Delivers drops
    </text>
    <text x="260" y="85" fontSize="8" fill="#1E293B">straight to roots (cuts evaporation 40–60%).</text>
    <text x="254" y="101" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700">Urban Fix &amp; Leaks:</tspan> Low-flow aerators, dual-flush
    </text>
    <text x="260" y="113" fontSize="8" fill="#1E293B">toilets &amp; pressure sensors repair pipe leaks.</text>
    <text x="254" y="129" fontSize="8" fill="#166534" fontWeight="700">
      • Public awareness stops everyday wastage.
    </text>

    {/* Top-Right Pillar */}
    <rect x="500" y="38" width="242" height="108" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.2" />
    <text x="621" y="55" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#0369A1">
      2. Circular Reuse &amp; Treatment
    </text>
    <text x="510" y="73" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700">Wastewater Treatment:</tspan> Purifies sewage &amp;
    </text>
    <text x="516" y="85" fontSize="8" fill="#1E293B">factory effluent before river release.</text>
    <text x="510" y="101" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700">Water Recycling:</tspan> Closed-loop cooling &amp; treated
    </text>
    <text x="516" y="113" fontSize="8" fill="#1E293B">greywater reuse for parks &amp; crops.</text>
    <text x="510" y="129" fontSize="8" fontWeight="700" fill="#0369A1">
      • Rainwater Harvesting: Rooftop catchment +
    </text>
    <text x="516" y="140" fontSize="7.7" fill="#334155">recharge wells replenish aquifers.</text>

    {/* Bottom-Left Pillar */}
    <rect x="244" y="156" width="244" height="108" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
    <text x="366" y="173" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#92400E">
      3. Supply Augmentation &amp; Watersheds
    </text>
    <text x="254" y="191" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700">Watershed Reforestation:</tspan> Roots anchor soil,
    </text>
    <text x="260" y="203" fontSize="8" fill="#1E293B">curb reservoir siltation &amp; slow flood runoff.</text>
    <text x="254" y="219" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700">Coastal Desalination:</tspan> Reverse Osmosis (RO)
    </text>
    <text x="260" y="231" fontSize="8" fill="#1E293B">membranes &amp; distillation supply coastal cities.</text>
    <text x="254" y="247" fontSize="8" fontWeight="700" fill="#92400E">
      • R&amp;D: Drought-tolerant crops &amp; smart sensors.
    </text>

    {/* Bottom-Right Pillar */}
    <rect x="500" y="156" width="242" height="108" rx="6" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
    <text x="621" y="173" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#0F172A">
      4. Governance &amp; Basin Diplomacy
    </text>
    <text x="510" y="191" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700">Legislation &amp; NEQS:</tspan> Enforce effluent quality
    </text>
    <text x="516" y="203" fontSize="8" fill="#1E293B">limits, discharge permits &amp; groundwater caps.</text>
    <text x="510" y="219" fontSize="8" fill="#1E293B">
      • <tspan fontWeight="700">Transboundary Cooperation:</tspan> Equitable treaties
    </text>
    <text x="516" y="231" fontSize="8" fill="#1E293B">(e.g., Indus Basin sharing) &amp; data exchange</text>
    <text x="516" y="243" fontSize="8" fill="#334155">prevent downstream shortages &amp; conflict.</text>
  </svg>
);
