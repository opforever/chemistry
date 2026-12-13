import React from 'react';

export const Unit07RateOrdersDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Concentration vs time curve and Rate vs Concentration curves for Zero, First, and Second Order reactions plus Tungsten vs Excess H2O cases"
  >
    <rect x="4" y="4" width="752" height="272" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Reaction Rate vs. Time &amp; Doubling [A] Diagnostics Across Orders (0, 1, 2)
    </text>

    {/* Panel 1: [A] & [B] vs Time */}
    <rect x="16" y="36" width="232" height="228" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="132" y="53" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="#1E3A8A">
      1. Rate Slows Down Over Time
    </text>
    <line x1="48" y1="186" x2="228" y2="186" stroke="#334155" strokeWidth="1.3" />
    <line x1="48" y1="68" x2="48" y2="186" stroke="#334155" strokeWidth="1.3" />
    <text x="138" y="200" textAnchor="middle" fontSize="8.8" fill="#334155">Time (t)</text>
    <text x="27" y="128" textAnchor="middle" fontSize="8.8" fill="#334155" transform="rotate(-90 27 128)">Conc. (mol dm⁻³)</text>

    {/* Reactant A decay curve */}
    <path d="M 50 76 Q 92 152, 222 178" fill="none" stroke="#991B1B" strokeWidth="2.3" />
    <text x="115" y="88" fontSize="8.8" fontWeight="700" fill="#991B1B">[Reactant A] = −d[A]/dt</text>

    {/* Product B growth curve */}
    <path d="M 50 184 Q 95 104, 222 80" fill="none" stroke="#166534" strokeWidth="2.3" />
    <text x="148" y="114" fontSize="8.8" fontWeight="700" fill="#166534">[Product B] = +d[B]/dt</text>

    <text x="132" y="219" textAnchor="middle" fontSize="8.5" fill="#1E293B">Steepest slope at t = 0 (Initial Rate);</text>
    <text x="132" y="233" textAnchor="middle" fontSize="8.5" fill="#1E293B">flattens as reactants are consumed.</text>
    <text x="132" y="250" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#991B1B">Rate units: mol dm⁻³ s⁻¹</text>

    {/* Panel 2: Orders Rate vs [A] */}
    <rect x="260" y="36" width="256" height="228" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="388" y="53" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="#166534">
      2. Doubling [A] → How Rate Responds
    </text>
    <line x1="298" y1="186" x2="496" y2="186" stroke="#334155" strokeWidth="1.3" />
    <line x1="298" y1="68" x2="298" y2="186" stroke="#334155" strokeWidth="1.3" />
    <text x="397" y="200" textAnchor="middle" fontSize="8.8" fill="#334155">Concentration [A]</text>
    <text x="278" y="128" textAnchor="middle" fontSize="8.8" fill="#334155" transform="rotate(-90 278 128)">Initial Rate</text>

    {/* Zero order flat */}
    <line x1="300" y1="150" x2="486" y2="150" stroke="#991B1B" strokeWidth="2.2" />
    <text x="484" y="143" textAnchor="end" fontSize="8.4" fontWeight="700" fill="#991B1B">n=0 (1× Rate)</text>

    {/* First order line */}
    <line x1="298" y1="186" x2="482" y2="96" stroke="#1D4ED8" strokeWidth="2.2" />
    <text x="454" y="92" fontSize="8.4" fontWeight="700" fill="#1D4ED8">n=1 (2× Rate)</text>

    {/* Second order parabola */}
    <path d="M 298 186 Q 368 178, 434 72" fill="none" stroke="#166534" strokeWidth="2.4" />
    <text x="424" y="68" textAnchor="end" fontSize="8.4" fontWeight="700" fill="#166534">n=2 (4× Rate)</text>

    <text x="388" y="218" textAnchor="middle" fontSize="8.4" fill="#1E293B">Units of k (depend on overall order n):</text>
    <text x="388" y="232" textAnchor="middle" fontSize="8.3" fill="#1D4ED8">n=0: mol dm⁻³ s⁻¹ | n=1: s⁻¹</text>
    <text x="388" y="246" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#166534">n=2: dm³ mol⁻¹ s⁻¹ (Textbook p. 9 fixed!)</text>

    {/* Panel 3: Zero vs Pseudo-First */}
    <rect x="528" y="36" width="216" height="228" rx="6" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.2" />
    <text x="636" y="53" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="#92400E">
      3. Two Classic Order Traps
    </text>

    {/* Zero order surface */}
    <rect x="542" y="66" width="188" height="86" rx="5" fill="#FFFBEB" stroke="#F59E0B" />
    <text x="636" y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#92400E">
      Zero Order: 2NH₃ → N₂ + 3H₂ (W)
    </text>
    <rect x="556" y="122" width="160" height="14" rx="2" fill="#475569" />
    <text x="636" y="132" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#FFFFFF">Hot Tungsten Catalyst (100% Full)</text>
    {[572, 598, 624, 650, 676, 702].map((cx, i) => (
      <circle key={`nh3-${i}`} cx={cx} cy={113} r="6.5" fill="#2563EB" />
    ))}
    <circle cx="605" cy="94" r="5.5" fill="#93C5FD" stroke="#2563EB" />
    <circle cx="668" cy="94" r="5.5" fill="#93C5FD" stroke="#2563EB" />
    <text x="636" y="147" textAnchor="middle" fontSize="7.8" fill="#78350F">Extra NH₃ can’t bind → Rate = k[NH₃]⁰</text>

    {/* Pseudo-first */}
    <rect x="542" y="162" width="188" height="90" rx="5" fill="#EFF6FF" stroke="#3B82F6" />
    <text x="636" y="177" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1E3A8A">
      Pseudo-First: R–Br + H₂O(Excess)
    </text>
    <text x="636" y="195" textAnchor="middle" fontSize="8.4" fill="#1E293B">Bimolecular step, yet H₂O is huge</text>
    <text x="636" y="209" textAnchor="middle" fontSize="8.4" fill="#1E293B">solvent excess ([H₂O] ≈ constant)</text>
    <text x="636" y="227" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1D4ED8">Rate = k’[(CH₃)₃C–Br] (Order = 1)</text>
    <text x="636" y="243" textAnchor="middle" fontSize="8" fontWeight="700" fill="#991B1B">k depends ONLY on Temperature (+Catalyst)!</text>
  </svg>
);

export const Unit07BoltzmannCatalystDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 275"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Maxwell-Boltzmann kinetic energy distribution showing T1 vs T2 and catalytic Ea lowering alongside Reaction Pathway Catalyst profile"
  >
    <rect x="4" y="4" width="752" height="267" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      How Temperature (Maxwell–Boltzmann) &amp; Catalysts Accelerate Reaction Rate
    </text>

    {/* Left: Maxwell Boltzmann */}
    <rect x="18" y="36" width="366" height="225" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="201" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#1E3A8A">
      Maxwell–Boltzmann Kinetic Energy Distribution
    </text>
    <line x1="56" y1="212" x2="366" y2="212" stroke="#334155" strokeWidth="1.4" />
    <line x1="56" y1="68" x2="56" y2="212" stroke="#334155" strokeWidth="1.4" />
    <text x="211" y="230" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#334155">Kinetic Energy of Molecules (E)</text>
    <text x="35" y="140" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#334155" transform="rotate(-90 35 140)">Fraction of Molecules</text>

    {/* Shaded T2 area >= Ea */}
    <path d="M 255 212 L 255 152 Q 290 185, 355 208 L 355 212 Z" fill="#FCA5A5" opacity="0.55" />
    {/* Shaded T1 area >= Ea */}
    <path d="M 255 212 L 255 186 Q 295 202, 355 210 L 355 212 Z" fill="#93C5FD" opacity="0.7" />

    {/* Curve T1 (colder: taller, narrower left) */}
    <path d="M 56 212 C 85 212, 102 82, 134 82 C 166 82, 195 190, 355 210" fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
    <text x="122" y="76" fontSize="9" fontWeight="700" fill="#1D4ED8">T₁ (Lower T)</text>

    {/* Curve T2 (hotter: shifted right, lower peak, fatter tail) */}
    <path d="M 56 212 C 95 212, 128 118, 175 118 C 218 118, 250 186, 358 207" fill="none" stroke="#DC2626" strokeWidth="2.4" />
    <text x="208" y="114" fontSize="9" fontWeight="700" fill="#DC2626">T₂ &gt; T₁ (Higher T)</text>

    {/* Ea lines */}
    <line x1="255" y1="84" x2="255" y2="212" stroke="#0F172A" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="258" y="95" fontSize="8.8" fontWeight="700" fill="#0F172A">Eₐ (Uncatalyzed)</text>

    <line x1="210" y1="128" x2="210" y2="212" stroke="#166534" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="212" y="142" fontSize="8.4" fontWeight="700" fill="#166534">Eₐ(cat) ↓</text>

    <text x="201" y="249" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#991B1B">
      Raising T by 10 K doubles/triples molecules with E ≥ Eₐ! (Total area stays constant)
    </text>

    {/* Right: Catalyst Reaction Pathway */}
    <rect x="396" y="36" width="346" height="225" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="569" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#166534">
      Effect of Catalyst on Reaction Pathway
    </text>
    <line x1="436" y1="212" x2="722" y2="212" stroke="#334155" strokeWidth="1.4" />
    <line x1="436" y1="68" x2="436" y2="212" stroke="#334155" strokeWidth="1.4" />
    <text x="579" y="230" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#334155">Reaction Progress</text>
    <text x="414" y="140" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#334155" transform="rotate(-90 414 140)">Potential Energy (H)</text>

    {/* Reactant & product levels */}
    <line x1="444" y1="142" x2="500" y2="142" stroke="#1E3A8A" strokeWidth="2.4" />
    <text x="472" y="135" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#1E3A8A">Reactants</text>

    <line x1="646" y1="192" x2="714" y2="192" stroke="#0F172A" strokeWidth="2.4" />
    <text x="680" y="185" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0F172A">Products</text>

    {/* Uncatalyzed single peak */}
    <path d="M 500 142 C 534 142, 542 74, 574 74 C 606 74, 616 192, 646 192" fill="none" stroke="#DC2626" strokeWidth="2.3" />
    <text x="574" y="68" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#991B1B">Without Catalyst (High Eₐ)</text>

    {/* Catalyzed lower alternative pathway (two small humps) */}
    <path d="M 500 142 C 522 142, 532 108, 550 108 C 562 108, 566 128, 576 128 C 586 128, 592 112, 604 112 C 620 112, 628 192, 646 192" fill="none" stroke="#166534" strokeWidth="2.5" strokeDasharray="6 3" />
    <text x="574" y="143" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#166534">With Catalyst (Alternate Route)</text>

    {/* Delta H unchanged */}
    <line x1="654" y1="142" x2="654" y2="188" stroke="#1D4ED8" strokeWidth="1.8" />
    <polygon points="651,185 654,192 657,185" fill="#1D4ED8" />
    <text x="660" y="168" fontSize="8.6" fontWeight="700" fill="#1D4ED8">ΔH UNCHANGED!</text>

    <text x="569" y="249" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#166534">
      Lowers Eₐ(fwd) &amp; Eₐ(rev) equally; does NOT alter ΔH or equilibrium yield!
    </text>
  </svg>
);

export const Unit07MechanismRdsDiagram: React.FC = () => (
  <svg
    viewBox="0 0 760 255"
    className="w-full max-w-[720px] mx-auto"
    role="img"
    aria-label="Multi-step reaction energy profile showing rate-determining step Step 1, reaction intermediate valley, and fast Step 2"
  >
    <rect x="4" y="4" width="752" height="247" rx="8" fill="#FAF9F5" stroke="#CBD5E1" strokeWidth="1.2" />
    <text x="380" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">
      Reaction Mechanism &amp; Potential Energy Profile: Identifying the Rate-Determining Step (RDS)
    </text>

    {/* Left: Energy Profile for 2NO2 + F2 -> 2NO2F */}
    <rect x="18" y="36" width="420" height="205" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
    <text x="228" y="54" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="#1E3A8A">
      Example 7.8: 2NO₂(g) + F₂(g) → 2NO₂F(g), Rate = k[NO₂][F₂]
    </text>
    <line x1="56" y1="204" x2="416" y2="204" stroke="#334155" strokeWidth="1.3" />
    <line x1="56" y1="68" x2="56" y2="204" stroke="#334155" strokeWidth="1.3" />
    <text x="236" y="224" textAnchor="middle" fontSize="9" fontWeight="600" fill="#334155">Reaction Coordinate (2 Peaks = 2 Elementary Steps)</text>
    <text x="34" y="138" textAnchor="middle" fontSize="9" fontWeight="600" fill="#334155" transform="rotate(-90 34 138)">Energy</text>

    {/* Curve: Reactants (140) -> Peak 1 (78) -> Valley Intermediate (134) -> Peak 2 (108) -> Products (186) */}
    <line x1="62" y1="140" x2="106" y2="140" stroke="#1E3A8A" strokeWidth="2.2" />
    <path d="M 106 140 C 130 140, 140 78, 166 78 C 192 78, 206 134, 232 134 C 254 134, 266 108, 286 108 C 310 108, 326 186, 354 186" fill="none" stroke="#0F172A" strokeWidth="2.5" />
    <line x1="354" y1="186" x2="410" y2="186" stroke="#166534" strokeWidth="2.2" />

    <circle cx="166" cy="78" r="3.8" fill="#DC2626" />
    <circle cx="232" cy="134" r="3.8" fill="#B45309" />
    <circle cx="286" cy="108" r="3.8" fill="#166534" />

    {/* Labels */}
    <text x="84" y="132" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#1E3A8A">2NO₂ + F₂</text>
    <text x="382" y="178" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#166534">2NO₂F</text>
    <text x="166" y="71" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#991B1B">TS-1 (Highest Eₐ₁ → SLOW RDS!)</text>
    <text x="232" y="152" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#92400E">Intermediate: NO₂F + NO₂ + F•</text>
    <text x="296" y="100" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#166534">TS-2 (Small Eₐ₂ → Fast)</text>

    {/* Ea1 vertical arrow */}
    <line x1="126" y1="140" x2="126" y2="82" stroke="#DC2626" strokeWidth="1.6" />
    <polygon points="123,85 126,78 129,85" fill="#DC2626" />
    <text x="121" y="112" textAnchor="end" fontSize="8.4" fontWeight="700" fill="#DC2626">Eₐ₁</text>

    {/* Right: Mechanism Validation Checklist */}
    <rect x="452" y="36" width="290" height="205" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1.2" />
    <text x="597" y="56" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#166534">
      3 Golden Rules to Validate Any Mechanism
    </text>
    <text x="464" y="78" fontSize="9.1" fontWeight="700" fill="#1E3A8A">Step 1 (Slow RDS): NO₂ + F₂ → NO₂F + F•</text>
    <text x="464" y="95" fontSize="9.1" fontWeight="700" fill="#166534">Step 2 (Fast):       NO₂ + F• → NO₂F</text>
    <line x1="464" y1="104" x2="726" y2="104" stroke="#94A3B8" strokeWidth="1" />
    <text x="464" y="119" fontSize="9.1" fontWeight="700" fill="#0F172A">Sum (F• cancels):  2NO₂ + F₂ → 2NO₂F  ✓</text>

    <text x="464" y="144" fontSize="8.8" fill="#1E293B">
      1. <tspan fontWeight="700">Stoichiometric Sum:</tspan> Elementary steps must add up
    </text>
    <text x="476" y="157" fontSize="8.6" fill="#334155">exactly to the balanced equation (intermediates cancel).</text>
    <text x="464" y="175" fontSize="8.8" fill="#1E293B">
      2. <tspan fontWeight="700">RDS = Rate Law:</tspan> Exponents in the rate law match the
    </text>
    <text x="476" y="188" fontSize="8.6" fill="#334155">reactant stoichiometry of the <tspan fontWeight="700">slowest step</tspan> (Step 1).</text>
    <text x="464" y="206" fontSize="8.8" fill="#1E293B">
      3. <tspan fontWeight="700">Intermediate vs. Catalyst:</tspan> Made then consumed =
    </text>
    <text x="476" y="219" fontSize="8.6" fill="#92400E" fontWeight="700">Intermediate (F•, OI⁻); Consumed then regenerated = Catalyst (I⁻)!</text>
  </svg>
);
