import { BookUnit } from '../../types/book';

export const unit10: BookUnit = {
  unitNumber: 10,
  domain: 'Domain C · Periodic Table & Inorganic Periodicity',
  title: 'Periodic Table & Periodicity of Elements',
  subtitle: 'Modern Periodic Law, s/p/d/f Blocks, Position–Configuration Deduction, Atomic/Ionic Radii, IE/EA/EN Trends, Na & Mg Reactions, Period 3 Oxides & Chlorides, and Unknown Element Deduction',
  overview:
    'The Periodic Table is not a decorative wall chart—it is a predictive quantum-mechanical engine. Starting from Henry Moseley’s **Modern Periodic Law** (atomic number $Z$), this chapter translates electronic sub-shell architecture (**$s, p, d, f$ blocks**, principal shell $n$, and valence electron counts) directly into macroscopic chemistry across **all 18 Summative SLOs (`C-11-C-01` through `C-11-C-18`)**. Students master atomic/ionic radii, ionization energy, electron affinity (including the famous **$\\text{Cl} > \\text{F}$** and **$\\text{Be}/\\text{N}$** exceptions), electronegativity-driven bonding shifts, the reactions of $\\text{Na}$ and $\\text{Mg}$, the full **Period 3 oxide and chloride continuity** (including amphoteric $\\text{Al}_2\\text{O}_3 / \\text{Al(OH)}_3$), and forensic identification of unknown elements—while correcting multiple unbalanced equations and formula typos (`2MaAl(OH)4`, `Mg + 2H2O -> MgO + H2`, `2Na + O2 -> Na2O`) in the source textbook.',
  slos: [
    { code: 'C-11-C-01', statement: 'Explain the arrangement of elements in the periodic table.', cognitive: 'U' },
    { code: 'C-11-C-02', statement: 'Explain that the periodic table is arranged into four blocks associated with the four sub-levels—$s, p, d$, and $f$.', cognitive: 'U' },
    { code: 'C-11-C-03', statement: 'Recognize that period number ($n$) is the outer energy level that is occupied by electrons.', cognitive: 'K' },
    { code: 'C-11-C-04', statement: 'State that the number of the principal energy level and the number of valence electrons in an atom can be deduced from its position on the periodic table.', cognitive: 'U' },
    { code: 'C-11-C-05', statement: 'Identify the position of metals, non-metals, and metalloids in the periodic table.', cognitive: 'K' },
    { code: 'C-11-C-06', statement: 'Explain that vertical and horizontal trends in the periodic table exist for atomic radius, ionic radius, ionization energy, electron affinity, and electronegativity.', cognitive: 'U' },
    { code: 'C-11-C-07', statement: 'Recognize that trends in metallic and non-metallic behavior are due to trends in valence electrons.', cognitive: 'K' },
    { code: 'C-11-C-08', statement: 'Deduce the electron configuration of an atom from the element’s position in the periodic table, and vice versa (based on $s, p, d$, and $f$ sub-shells).', cognitive: 'A' },
    { code: 'C-11-C-09', statement: 'Write equations for the reactions of $\\text{Na}$ and $\\text{Mg}$ with oxygen, chlorine, and water.', cognitive: 'A' },
    { code: 'C-11-C-10', statement: 'Explain the variation in the oxidation number of the oxides and chlorides ($\\text{NaCl}, \\text{MgCl}_2$, etc.) in terms of their outer shell (valence shell) electrons.', cognitive: 'U' },
    { code: 'C-11-C-11', statement: 'Describe (including writing equations for) the reactions, if any, of the oxides (acidic and basic) with water (including the likely pHs of the solutions obtained).', cognitive: 'A' },
    { code: 'C-11-C-12', statement: 'Explain with the help of equations for, the acid/base behavior of the oxides and hydroxides $\\text{NaOH}, \\text{Mg(OH)}_2$ including amphoteric behavior where relevant, in reactions with acids and bases ($\\text{NaOH}$ only).', cognitive: 'A' },
    { code: 'C-11-C-13', statement: 'Explain with equations for, the reactions of the chlorides with water including the likely pHs of the solution obtained.', cognitive: 'A' },
    { code: 'C-11-C-14', statement: 'Explain the variations and trends in terms of bonding and electronegativity.', cognitive: 'U' },
    { code: 'C-11-C-15', statement: 'Suggest the type of chemical bonding present in the chlorides and oxides from observation of their physical and chemical properties.', cognitive: 'A' },
    { code: 'C-11-C-16', statement: 'Predict their characteristic properties of an element in a given group by using knowledge of chemical periodicity.', cognitive: 'A' },
    { code: 'C-11-C-17', statement: 'Deduce the nature, possible position in the periodic table and identity of unknown elements from given information about physical and chemical properties.', cognitive: 'A' },
    { code: 'C-11-C-18', statement: 'Explain the trends in the ionization energy and electron affinity of the Group 1 and Group 17 elements.', cognitive: 'U' },
  ],
  excludedFormativeOrPba: [
    'None — all 18 curriculum SLOs in Chapter 10 (C-11-C-01 through C-11-C-18) are Summative Theory SLOs and are fully covered.',
  ],
  sections: [
    {
      id: '10.1',
      sectionCode: 'Section 10.1',
      title: 'Modern Periodic Architecture, $s/p/d/f$ Blocks, Metals–Metalloids–Non-Metals & Position–Configuration Deduction',
      sloRefs: ['C-11-C-01', 'C-11-C-02', 'C-11-C-03', 'C-11-C-04', 'C-11-C-05', 'C-11-C-08'],
      blocks: [
        {
          type: 'lecture',
          title: 'Why Atomic Number $Z$ Governs Everything—and How to Read Any Element’s Address Like GPS Coordinates',
          paragraphs: [
            'Mendeleev sorted elements by atomic mass, leaving painful inversions (Ar vs. K, Te vs. I). In 1913, Henry Moseley’s X-ray spectra proved that **nuclear charge—atomic number $Z$ (number of protons)**—is the true fundamental identity of an element. The **Modern Periodic Law** states: *when elements are arranged in order of increasing atomic number, their physical and chemical properties repeat periodically* (`C-11-C-01`). Why? Because as $Z$ climbs, outer valence electron configurations repeat identically at the start of every new principal quantum shell $n$!',
            'Treat every element’s periodic position as **quantum GPS coordinates** (`C-11-C-02, C-03, C-04, C-08`): **(1) Seven horizontal rows = Periods ($1\\text{–}7$)** containing $2, 8, 8, 18, 18, 32, 32$ elements. The **period number ALWAYS equals the highest occupied principal quantum number $n$** (valence shell). **(2) Eighteen vertical columns = Groups ($1\\text{–}18$ IUPAC 1988, or traditional IA–VIIIA main/representative elements and IB–VIIIB transition elements)**. Elements in the same group share identical valence-shell electron counts ($1\\text{–}8$) and therefore display closely matched chemical behavior! Key named families: Group 1 (**alkali metals**, excluding H), Group 2 (**alkaline earth metals**), Group 13 (**boron family**), Group 16 (**chalcogens / oxygen family**), Group 17 (**halogens**), and Group 18 (**noble gases**).',
            'Four **blocks ($s, p, d, f$)** sort elements by whichever sub-shell receives the final differentiating electron (`C-11-C-02`): **s-block** (Groups $1\\text{–}2$, plus $\\text{He}\\,[1s^2]$; valence $ns^{1\\text{–}2}$), **p-block** (Groups $13\\text{–}18$; valence $ns^2\\,np^{1\\text{–}6}$), **d-block** (Groups $3\\text{–}12$, transition metals; filling $(n-1)d^{1\\text{–}10}\\,ns^{1\\text{–}2}$), and **f-block** (bottom lanthanides $4f$ and actinides $5f$, inner transition metals; filling $(n-2)f^{1\\text{–}14}$). Watch the textbook’s crisp conversion rule for **p-block IUPAC group numbers**: **$\\text{IUPAC Group} = \\text{valence } (s + p)\\text{ electrons} + 10$**! Thus Phosphorus ($3s^2\\,3p^3$, $5$ valence $e^-$) lies in **Period $3$, Group VA ($5 + 10 = \\text{Group } 15$), $p$-block**; Bromine ($Z=35$: $[\\text{Ar}]\\,4s^2\\,3d^{10}\\,4p^5$, highest $n=4$, $7$ valence $e^-$) lies in **Period $4$, Group VIIA ($17$), $p$-block**!',
            'Finally, trace the **diagonal blue/stepped staircase line** through the $p$-block (`C-11-C-05`): **Metals** (~75% of elements—malleable, ductile, conductive) fill the entire **left and center** ($s, d, f$ blocks plus lower $p$-block metals like $\\text{Al, Ga, Sn, Pb, Bi}$); **Non-metals** (brittle/gaseous insulators) sit on the **upper right** (plus **Hydrogen**, a non-metal sitting above Group 1 solely for its $1s^1$ configuration!); and **Metalloids / Semi-metals** (**$\\text{B, Si, Ge, As, Sb, Te}$**, and sometimes $\\text{Po/At}$) hug the dividing staircase with intermediate semiconductor behavior!',
          ],
          keyTakeaways: [
            '**Period $n$:** Equals the largest principal quantum number ($n$) occupied in the ground-state electron configuration.',
            '**Valence Electrons & Group:** For $s$-block ($\\text{Gr }1\\text{–}2$), valence $e^- = \\text{Group}$; for $p$-block ($\\text{Gr }13\\text{–}18$), valence $e^- = \\text{Group} - 10$ (traditional IA–VIIIA equals valence $e^-$ directly!).',
            '**Metalloids Staircase:** $\\text{B, Si, Ge, As, Sb, Te}$ divide metals (left) from non-metals (upper right + $\\text{H}$).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 10.1',
          diagramId: 'u10-blocks-staircase',
          title: '$s, p, d, f$ Sub-Shell Blocks, Metalloid Staircase & Configuration $\\leftrightarrow$ Position Decoder',
          caption: 'Valence sub-shell dictates block ($s, p, d, f$); highest $n$ gives period; valence electron sum gives Group (adding $+10$ in $p$-block for IUPAC Groups $13\\text{–}18$).',
        },
        {
          type: 'notebook',
          title: 'Sub-Shell Blocks & Position–Configuration Rules',
          items: [
            {
              kind: 'definition',
              term: 'Modern Periodic Law',
              text: 'When elements are arranged in order of increasing **atomic number ($Z$)**, their chemical and physical properties repeat periodically due to recurring valence-shell electronic configurations.',
            },
            {
              kind: 'bullets',
              heading: 'Quick Deduction Rules (SLO C-11-C-04, C-11-C-08)',
              points: [
                '**Configuration $\\rightarrow$ Position:** Identify highest $n$ (Period); identify last sub-shell filled (Block); count outer $ns$ (or $ns+np$) electrons for valence $e^-$ (and add $10$ for $p$-block IUPAC Group $13\\text{–}18$; for $d$-block count $(n-1)d + ns$).',
                '**Position $\\rightarrow$ Configuration:** Period $n$ fixes valence shell ($n s$ / $n p$); Group gives valence electron count (e.g., $\\text{Mg}$ in Period 3, Group 2 $\\Rightarrow 3s^2$; $\\text{Cl}$ in Period 3, Group 17 $\\Rightarrow 3s^2\\,3p^5$).',
              ],
            },
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 10.1 · Position $\\leftrightarrow$ Electron Configuration (Concept Assessment 10.1)',
          problem:
            '(a) Deduce the valence-shell electronic configuration of **Magnesium ($\\text{Mg}$, Group 2, Period 3)** and **Chlorine ($\\text{Cl}$, Group 17, Period 3)** from their positions.\n(b) Locate the period, block, and group of **Sulfur ($Z = 16$)** and **Potassium ($Z = 19$)** from their configurations.',
          steps: [
            '**Part (a) $\\text{Mg}$ & $\\text{Cl}$:** $\\text{Mg}$ is in Period $3$ ($n=3$), Group $2$ ($s$-block, $2$ valence $e^-$) $\\Rightarrow$ valence configuration **$3s^2$** (full: $1s^2\\,2s^2\\,2p^6\\,3s^2$). $\\text{Cl}$ is in Period $3$ ($n=3$), Group $17$ ($p$-block, $17-10 = 7$ valence $e^-$) $\\Rightarrow$ valence configuration **$3s^2\\,3p^5$**.',
            '**Part (b) Sulfur ($Z=16$):** $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^4$. Highest $n = 3$ (**Period 3**); differentiating $e^-$ enters $3p$ (**$p$-block**); valence $e^- = 2+4 = 6 \\implies$ **Group VIA / IUPAC Group 16** ($6+10$).',
            '**Part (b) Potassium ($Z=19$):** $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,4s^1$. Highest $n = 4$ (**Period 4**); differentiating $e^-$ in $4s$ (**$s$-block**); $1$ valence $e^- \\implies$ **Group IA / IUPAC Group 1**.',
          ],
          answer: '$\\text{Mg}: 3s^2$; $\\text{Cl}: 3s^2\\,3p^5$; $\\text{S}$: Period 3, Gr 16 ($p$-block); $\\text{K}$: Period 4, Gr 1 ($s$-block).',
        },
      ],
    },
    {
      id: '10.2',
      sectionCode: 'Section 10.2',
      title: 'Periodic & Group Trends: Radii, IE, Electron Affinity ($\\text{Cl} > \\text{F}$ Anomaly), EN & Metallic Character',
      sloRefs: ['C-11-C-06', 'C-11-C-07', 'C-11-C-14', 'C-11-C-18'],
      blocks: [
        {
          type: 'lecture',
          title: 'Two Forces Rule Every Trend: Effective Nuclear Pull vs. Inner-Shell Shielding',
          paragraphs: [
            'Every physical trend across the periodic table springs from a single microscopic tug-of-war: **nuclear attraction (proton count $Z$)** pulling valence electrons inward versus **inner-shell shielding & shell distance ($n$)** pushing them outward (`C-11-C-06`). **Across a period (left $\\rightarrow$ right):** protons are added to the nucleus while new electrons enter the *same* principal shell $n$ (so inner shielding stays nearly constant!). Effective nuclear charge ($Z_{\\text{eff}}$) climbs steadily—squeezing **atomic radius smaller**, raising **ionization energy (IE)**, making **electron affinity (EA) more exothermic**, and increasing **electronegativity (EN)**! **Down any group (top $\\rightarrow$ bottom):** every row adds a brand-new outer shell ($n$) AND another layer of core electrons that **shield** the nucleus—inflating **atomic radius**, lowering **IE**, lowering **EN**, and generally weakening **EA**.',
            'Watch **Ionic Radius** (`C-11-C-06`) carefully: **(1) A cation is ALWAYS much smaller than its neutral parent atom** ($r_{\\text{Na}^+} < r_{\\text{Na}}$) because losing the outer valence shell strips an entire energy level while the remaining protons pull tighter on fewer electrons! **(2) An anion is ALWAYS larger than its neutral parent atom** ($r_{\\text{Cl}^-} > r_{\\text{Cl}}$) because the added electron increases electron–electron repulsion in the same shell without adding any protons! Among **isoelectronic ions** ($\\text{N}^{3-}, \\text{O}^{2-}, \\text{F}^-, \\text{Na}^+, \\text{Mg}^{2+}, \\text{Al}^{3+}$, all $10\\text{ e}^-$), more protons shrinks radius monotonically: $\\text{Al}^{3+} < \\text{Mg}^{2+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-} < \\text{N}^{3-}$.',
            'Exam favorites in **Group 1 & Group 17 IE and EA (`C-11-C-18`)**: **(i) Down Group 1 ($\\text{Li} \\rightarrow \\text{Cs}$)**, IE drops sharply ($\\text{Li } 520 > \\text{Na } 496 > \\text{K } 419 > \\text{Rb } 403 > \\text{Cs } 376\\text{ kJ mol}^{-1}$) because increased radius and inner shielding weaken the hold on the lone $ns^1$ electron—explaining why **alkali metal reactivity increases down Group 1**! **(ii) Down Group 17 ($\\text{F} \\rightarrow \\text{I}$)**, watch the **world-famous Chlorine vs. Fluorine Electron Affinity Anomaly**: **$\\text{Cl } (-349\\text{ kJ mol}^{-1})$ releases MORE energy than $\\text{F } (-328\\text{ kJ mol}^{-1})$**! Even though $\\text{F}$ has higher EN ($3.98$) and is smaller, Fluorine’s ultra-compact $2p$ sub-shell crowds $7$ valence electrons into a tiny space, creating **intense inter-electronic repulsion** against the incoming electron! Below $\\text{Cl}$, radius and shielding dominate cleanly: **$\\text{Cl } (-349) > \\text{F } (-328) > \\text{Br } (-325) > \\text{I } (-295\\text{ kJ mol}^{-1})$**. (Also spot horizontal EA zeros/positives: Group 2 $\\text{Be/Mg} = 0$, Noble gases $= 0$, and Nitrogen $= +7\\text{ kJ mol}^{-1}$ due to stable filled $ns^2$ and half-filled $2p^3$ sub-shells!)',
            'Connect **valence electrons directly to metallic vs. non-metallic character** (`C-11-C-07`): atoms with **$1\\text{–}3$ valence electrons** have low IE and low EN, so they readily **lose electrons** to form cations (**metals**). Elements with **$5\\text{–}7$ valence electrons** have high IE and high EN, so they **gain or share electrons** to complete an octet (**non-metals**). Thus metallic character **decreases left $\\rightarrow$ right** and **increases top $\\rightarrow$ bottom** (best seen in Group 14: $\\text{C}$ non-metal $\\rightarrow \\text{Si, Ge}$ metalloids $\\rightarrow \\text{Sn, Pb}$ metals!), while non-metallic character runs opposite (weakening down Group 17 as oxidising power drops). Finally, **electronegativity difference ($\\Delta\\text{EN}$)** (`C-11-C-14`) predicts bond polarity: **$\\Delta\\text{EN} > 1.8$ $\\rightarrow$ ionic** (e.g., $\\text{NaCl } 2.23$, $\\text{MgO } 2.13$), **$0.4 \\le \\Delta\\text{EN} \\le 1.8$ $\\rightarrow$ polar covalent** (e.g., $\\text{H–F } 1.78$), **$< 0.4$ $\\rightarrow$ non-polar covalent** (e.g., $\\text{C–H } 0.35$).',
          ],
          keyTakeaways: [
            '**Horizontal ($\\rightarrow$):** $Z_{\\text{eff}}$ rises at constant shielding $\\Rightarrow$ Radius $\\downarrow$; IE, EN, non-metallic character $\\uparrow$.',
            '**Vertical ($\\downarrow$):** Extra shell + inner shielding $\\Rightarrow$ Radius, metallic character $\\uparrow$; IE, EN $\\downarrow$.',
            '**Group 17 EA Ranking:** $\\text{Cl } (-349) > \\text{F } (-328) > \\text{Br } (-325) > \\text{I } (-295\\text{ kJ mol}^{-1})$ (compact $2p$ repulsion makes $\\text{F}$ less exothermic than $\\text{Cl}$!).',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 10.2',
          diagramId: 'u10-periodic-trends',
          title: 'Periodic & Group Trends Matrix: Radii, IE, EN, $\\Delta\\text{EN}$ & Group 17 EA Anomaly',
          caption: 'Cations shrink below parent atoms while anions expand; Fluorine’s crowded $2p$ shell makes its electron affinity slightly less exothermic than Chlorine’s ($-328$ vs. $-349\\text{ kJ mol}^{-1}$).',
        },
        {
          type: 'notebook',
          title: 'Quantitative Definitions & Bonding Cutoffs',
          items: [
            {
              kind: 'definition',
              term: 'First Electron Affinity ($\\text{EA}_1$)',
              text: 'The enthalpy change (typically energy released) when $1\\text{ mol}$ of gaseous atoms each gain $1$ electron to form $1\\text{ mol}$ of uni-negative gaseous anions: $\\text{X}(g) + e^- \\rightarrow \\text{X}^-(g)$.',
            },
            {
              kind: 'bullets',
              heading: 'Electronegativity & Ionic/Atomic Radius Rules (SLOs C-06, C-14, C-18)',
              points: [
                '**Group 1 IE ($\\text{kJ mol}^{-1}$):** $\\text{Li } (520) > \\text{Na } (496) > \\text{K } (419) > \\text{Rb } (403) > \\text{Cs } (376)$ — falls down group due to larger $r$ and shielding.',
                '**Group 17 EA ($\\text{kJ mol}^{-1}$):** $\\text{Cl } (-349) > \\text{F } (-328) > \\text{Br } (-325) > \\text{I } (-295)$ — $\\text{Cl}$ is most exothermic; $\\text{I}$ has lowest EA.',
                '**Bond Type via $\\Delta\\text{EN}$:** $> 1.8$ Ionic ($\\text{NaCl}: 3.16 - 0.93 = 2.23$); $0.4\\text{–}1.8$ Polar covalent ($\\text{HF}: 3.98 - 2.20 = 1.78$); $< 0.4$ Non-polar covalent ($\\text{C–H}: 2.55 - 2.20 = 0.35$).',
              ],
            },
          ],
        },
      ],
    },
    {
      id: '10.3',
      sectionCode: 'Section 10.3',
      title: 'Reactions of $\\text{Na}$ & $\\text{Mg}$ and Period 3 Oxides & Chlorides Continuity',
      sloRefs: ['C-11-C-09', 'C-11-C-10', 'C-11-C-11', 'C-11-C-12', 'C-11-C-13', 'C-11-C-15'],
      blocks: [
        {
          type: 'lecture',
          title: 'From Explosive Sodium to Fuming $\\text{PCl}_5$: Watching Bonding Transform Across Period 3',
          paragraphs: [
            'Compare **Sodium (Group 1, $3s^1$)** and **Magnesium (Group 2, $3s^2$)** reacting with $\\text{O}_2, \\text{Cl}_2,$ and $\\text{H}_2\\text{O}$ (`C-11-C-09`): **Sodium is far more reactive** than Magnesium because removing one $3s^1$ electron across lower nuclear charge requires less ionization energy ($496$ vs. $738 + 1451\\text{ kJ mol}^{-1}$)! **(a) With $\\text{O}_2$:** Limited air gives white oxide **$4\\text{Na} + \\text{O}_2 \\rightarrow 2\\text{Na}_2\\text{O}$**, whereas excess $\\text{O}_2$ forms pale-yellow **sodium peroxide, $2\\text{Na} + \\text{O}_2 \\rightarrow \\text{Na}_2\\text{O}_2$**; $\\text{Mg}$ burns with a blinding white flame to **$2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}$**. **(b) With $\\text{Cl}_2$:** $2\\text{Na} + \\text{Cl}_2 \\rightarrow 2\\text{NaCl}$ (bright yellow flame) and $\\text{Mg} + \\text{Cl}_2 \\rightarrow \\text{MgCl}_2$ (intense white flame). **(c) With $\\text{H}_2\\text{O}$:** Sodium darts violently on **cold water**, releasing explosive $\\text{H}_2$ and strongly alkaline $\\text{NaOH}$ ($2\\text{Na} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{H}_2$). Magnesium reacts very slowly with **cold water** ($\\text{Mg} + 2\\text{H}_2\\text{O}(l) \\rightarrow \\text{Mg(OH)}_2 + \\text{H}_2$, stifled by an insoluble hydroxide film), but burns vigorously in **steam** to form magnesium oxide: **$\\text{Mg}(s) + \\text{H}_2\\text{O}(g) \\rightarrow \\text{MgO}(s) + \\text{H}_2(g)$**!',
            'Now march left $\\rightarrow$ right across **Period 3 oxides and chlorides** (`C-11-C-10, C-15`): **(1) Maximum oxidation number climbs smoothly from $+1$ to $+7$** ($\\text{Na}_2\\text{O}\\,[+1],\\; \\text{MgO}\\,[+2],\\; \\text{Al}_2\\text{O}_3\\,[+3],\\; \\text{SiO}_2\\,[+4],\\; \\text{P}_4\\text{O}_{10}\\,[+5],\\; \\text{SO}_3\\,[+6],\\; \\text{Cl}_2\\text{O}_7\\,[+7]$), matching the exact count of valence-shell electrons used to bond with far more electronegative O or Cl! ($\\text{P}$ and $\\text{S}$ also show lower states like $+3/+4$ via $3d$ octet expansion, e.g., $\\text{PCl}_3, \\text{SO}_2$). **(2) Bonding shifts from Ionic $\\rightarrow$ Giant Network $\\rightarrow$ Molecular Covalent** (`C-11-C-15`): high $\\Delta\\text{EN}$ gives **giant ionic lattices** for $\\text{Na}_2\\text{O}, \\text{MgO}, \\text{NaCl}, \\text{MgCl}_2$ (high melting points, conduct electricity when molten/aqueous); moderate $\\Delta\\text{EN}$ gives intermediate ionic/covalent $\\text{Al}_2\\text{O}_3$ and **polymeric covalent $\\text{AlCl}_3$ ($\\text{Al}_2\\text{Cl}_6$ dimer in vapor)**; and small $\\Delta\\text{EN}$ creates **giant covalent network $\\text{SiO}_2$** (insoluble quartz, very high m.p., non-conductor) plus **simple molecular covalent liquids/gases/low-m.p. solids** for $\\text{P}_4\\text{O}_{10}, \\text{SO}_2/\\text{SO}_3, \\text{Cl}_2\\text{O}_7, \\text{SiCl}_4, \\text{PCl}_5$ (insulators even when liquid)!',
            '**Acid–Base Behavior of Oxides, Hydroxides & Water Reactions (`C-11-C-11, C-12`):** Metal oxides on the left are **basic**: $\\text{Na}_2\\text{O}$ reacts vigorously with water to yield strongly alkaline $\\text{NaOH}$ (**$\\text{pH} \\approx 13\\text{–}14$**); $\\text{MgO}$ dissolves slightly to weakly alkaline $\\text{Mg(OH)}_2$ (**$\\text{pH} \\approx 9$**). Both $\\text{Na}_2\\text{O}/\\text{NaOH}$ and $\\text{MgO}/\\text{Mg(OH)}_2$ neutralize acids to salt + water. Right at Group 13 sits **amphoteric $\\text{Al}_2\\text{O}_3$ and $\\text{Al(OH)}_3$** (insoluble in water, so zero pH change, yet dissolves in BOTH strong acids AND strong $\\text{NaOH}$!): **$\\text{Al}_2\\text{O}_3 + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\text{O}$** (Textbook forgets/misbalances: remember $2\\text{AlCl}_3$, NOT $3\\text{AlCl}_3$!) and **$\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} + 3\\text{H}_2\\text{O} \\rightarrow 2\\text{Na}[\\text{Al(OH)}_4]$** (sodium aluminate), while $\\text{Al(OH)}_3 + \\text{NaOH} \\rightarrow \\text{Na}[\\text{Al(OH)}_4]$! Further right, non-metal covalent oxides $\\text{P}_4\\text{O}_{10}, \\text{SO}_2/\\text{SO}_3, \\text{Cl}_2\\text{O}_7$ are **acidic**, dissolving in water to form $\\text{H}_3\\text{PO}_4, \\text{H}_2\\text{SO}_3/\\text{H}_2\\text{SO}_4, \\text{HClO}_4$ (**$\\text{pH} \\approx 0\\text{–}2$**), while network $\\text{SiO}_2$ is **weakly acidic** (insoluble in water, neutralized only by hot conc. $\\text{NaOH}$ to $\\text{Na}_2\\text{SiO}_3$).',
            '**Reactions of Period 3 Chlorides with Water (`C-11-C-13`):** Ionic **$\\text{NaCl}$** merely dissolves by hydration ($\\text{Na}^+, \\text{Cl}^-$, no hydrolysis, **$\\text{pH} = 7$**). **$\\text{MgCl}_2$** dissolves well with tiny $[\\text{Mg(H}_2\\text{O})_6]^{2+}$ polarization (**$\\text{pH} \\approx 6.5$**, nearly neutral). Jumping to covalent/polarizing **$\\text{AlCl}_3$**, water reacts vigorously to yield acidic solution (**$\\text{pH} \\approx 3$**: $[\\text{Al(H}_2\\text{O})_6]^{3+} + \\text{H}_2\\text{O} \\rightleftharpoons [\\text{Al(H}_2\\text{O})_5\\text{OH}]^{2+} + \\text{H}_3\\text{O}^+$, often simplified as $\\text{AlCl}_3 + 3\\text{H}_2\\text{O} \\rightarrow \\text{Al(OH)}_3 + 3\\text{HCl}$). Finally, simple covalent **$\\text{SiCl}_4(l)$** and **$\\text{PCl}_5(s)$** hydrolyze violently, liberating misty white $\\text{HCl}$ fumes and ultra-acidic solutions (**$\\text{pH} \\approx 0\\text{–}2$**)!',
          ],
          keyTakeaways: [
            '**$\\text{Na}$ vs. $\\text{Mg}$:** $\\text{Na}$ reacts vigorously with cold $\\text{H}_2\\text{O}$ ($\\rightarrow \\text{NaOH} + \\text{H}_2$); $\\text{Mg}$ requires steam for brisk reaction ($\\rightarrow \\text{MgO} + \\text{H}_2$).',
            '**Amphoteric Bridge ($\\text{Al}_2\\text{O}_3 / \\text{Al(OH)}_3$):** Reacts with BOTH $\\text{HCl}$ (gives $\\text{AlCl}_3$) AND $\\text{NaOH}$ (gives $\\text{Na}[\\text{Al(OH)}_4]$).',
            '**Period 3 Chlorides $\\text{pH}$ Drop:** $\\text{NaCl } (7) \\rightarrow \\text{MgCl}_2\\,(6.5) \\rightarrow \\text{AlCl}_3\\,(3) \\rightarrow \\text{SiCl}_4 / \\text{PCl}_5\\,(0\\text{–}2)$ as bonding shifts ionic $\\rightarrow$ covalent!',
          ],
        },
        {
          type: 'diagram',
          figureNo: 'Figure 10.3',
          diagramId: 'u10-period3-oxides-chlorides',
          title: 'Period 3 Oxides ($+1 \\to +7$) & Chlorides: Bonding Transition, Acid–Base Shift & Hydrolysis pH',
          caption: 'Period 3 shows a textbook diagonal transition from giant ionic basic compounds ($\\text{Na}_2\\text{O}, \\text{NaCl}$) through amphoteric $\\text{Al}_2\\text{O}_3$ to simple covalent acidic compounds ($\\text{SO}_3, \\text{Cl}_2\\text{O}_7, \\text{SiCl}_4, \\text{PCl}_5$).',
        },
        {
          type: 'trap',
          title: 'Textbook Errata Alert: 5 Unbalanced / Misprinted Equations in Section 10.6 (pp. 11–12)',
          alerts: [
            {
              label: 'Sodium + Oxygen & Sodium Oxide + Water Stoichiometry (pp. 11–12)',
              issue: 'Textbook prints **`2Na + O2 -> Na2O`** (2 O on left, 1 on right!) and **`Na2O + H2O -> NaOH`** (missing coefficient `2`!).',
              correction: 'Write **$4\\text{Na}(s) + \\text{O}_2(g) \\rightarrow 2\\text{Na}_2\\text{O}(s)$** (limited $\\text{O}_2$; $2\\text{Na} + \\text{O}_2 \\rightarrow \\text{Na}_2\\text{O}_2$ in excess $\\text{O}_2$) and **$\\text{Na}_2\\text{O}(s) + \\text{H}_2\\text{O}(l) \\rightarrow 2\\text{NaOH}(aq)$**.',
            },
            {
              label: 'Magnesium + Steam Stoichiometry (p. 11)',
              issue: 'Textbook prints **`Mg + 2H2O -> MgO + H2`** (balanced for $\\text{Mg(OH)}_2$, NOT $\\text{MgO}$—oxygen atoms do not balance!).',
              correction: 'With steam: **$\\text{Mg}(s) + \\text{H}_2\\text{O}(g) \\rightarrow \\text{MgO}(s) + \\text{H}_2(g)$**. With cold liquid water: $\\text{Mg}(s) + 2\\text{H}_2\\text{O}(l) \\rightarrow \\text{Mg(OH)}_2(s) + \\text{H}_2(g)$.',
            },
            {
              label: 'Amphoteric $\\text{Al}_2\\text{O}_3$ Formula & Coefficient Typos (p. 12)',
              issue: 'Textbook prints **`2MaAl(OH)4`** (element `Ma` does not exist!) and **`Al2O3 + 6HCl -> 3AlCl3 + 3H2O`** (3 Al on right vs. 2 on left!).',
              correction: 'With base: **$\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} + 3\\text{H}_2\\text{O} \\rightarrow 2\\text{Na}[\\text{Al(OH)}_4]$** (sodium aluminate). With acid: **$\\text{Al}_2\\text{O}_3 + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\text{O}$**!',
            },
          ],
        },
        {
          type: 'notebook',
          title: 'Balanced Period 3 Oxide, Hydroxide & Chloride Equations (All Errata Corrected)',
          items: [
            {
              kind: 'chem-eq',
              left: '4\\text{Na}(s) + \\text{O}_2(g)',
              condition: 'Limited $\\text{O}_2$',
              right: '2\\text{Na}_2\\text{O}(s)',
              highlight: 'Excess $\\text{O}_2$: $2\\text{Na} + \\text{O}_2 \\rightarrow \\text{Na}_2\\text{O}_2$ (peroxide)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{Mg}(s) + \\text{H}_2\\text{O}(g)',
              condition: 'Steam (heat)',
              right: '\\text{MgO}(s) + \\text{H}_2(g)',
              highlight: 'Cold $\\text{H}_2\\text{O}(l)$ gives slow $\\text{Mg(OH)}_2 + \\text{H}_2$',
            },
            {
              kind: 'chem-eq',
              left: '\\text{Al}_2\\text{O}_3(s) + 2\\text{NaOH}(aq) + 3\\text{H}_2\\text{O}(l)',
              condition: 'Amphoteric (with base)',
              right: '2\\text{Na}[\\text{Al(OH)}_4](aq)',
              highlight: 'With acid: $\\text{Al}_2\\text{O}_3 + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\text{O}$',
            },
            {
              kind: 'chem-eq',
              left: '\\text{SO}_3(g) + \\text{H}_2\\text{O}(l)',
              condition: 'Oxide $+6$',
              right: '\\text{H}_2\\text{SO}_4(aq)',
              highlight: 'Also $\\text{P}_4\\text{O}_{10}+6\\text{H}_2\\text{O} \\rightarrow 4\\text{H}_3\\text{PO}_4$; $\\text{Cl}_2\\text{O}_7+\\text{H}_2\\text{O} \\rightarrow 2\\text{HClO}_4$ ($\\text{pH} \\approx 0\\text{–}1$)',
            },
            {
              kind: 'chem-eq',
              left: '\\text{SiCl}_4(l) + 4\\text{H}_2\\text{O}(l)',
              condition: 'Rapid hydrolysis',
              right: '\\text{Si(OH)}_4(s) + 4\\text{HCl}(aq)',
              highlight: '$\\text{pH} \\approx 0\\text{–}2$; $\\text{PCl}_5 + 4\\text{H}_2\\text{O} \\rightarrow \\text{H}_3\\text{PO}_4 + 5\\text{HCl}$ ($\\text{pH} \\approx 0\\text{–}1$)',
            },
          ],
        },
        {
          type: 'table',
          tableNo: 'Table 10.1',
          title: 'Complete Period 3 Oxides & Chlorides Comparison (Bonding, Structure, Water Reaction & pH)',
          headers: ['Element', 'Oxide (Max Ox. No.)', 'Oxide Bonding & Acid–Base Nature', 'Chloride & Bonding', 'Chloride $+\\,\\text{H}_2\\text{O}$ & Likely pH'],
          rows: [
            ['$\\text{Na}$', '$\\text{Na}_2\\text{O}\\,(+1)$', 'Giant ionic · Strongly basic ($\\text{NaOH}, \\text{pH } 13\\text{–}14$)', '$\\text{NaCl}$ (giant ionic)', 'Dissolves only ($\\text{Na}^+, \\text{Cl}^-$) · **pH 7**'],
            ['$\\text{Mg}$', '$\\text{MgO}\\,(+2)$', 'Giant ionic · Basic ($\\text{Mg(OH)}_2, \\text{pH } \\approx 9$)', '$\\text{MgCl}_2$ (giant ionic)', 'Slight cation hydration · **pH $\\approx 6.5$**'],
            ['$\\text{Al}$', '$\\text{Al}_2\\text{O}_3\\,(+3)$', 'Ionic w/ covalent character · **Amphoteric** (insoluble)', '$\\text{AlCl}_3 / \\text{Al}_2\\text{Cl}_6$ (covalent)', 'Hydrolyzes to $[\\text{Al(H}_2\\text{O})_5\\text{OH}]^{2+} + \\text{H}_3\\text{O}^+$ · **pH $\\approx 3$**'],
            ['$\\text{Si}$', '$\\text{SiO}_2\\,(+4)$', 'Giant covalent network · Weakly acidic (hot $\\text{NaOH}$)', '$\\text{SiCl}_4$ (simple covalent)', '$\\rightarrow \\text{Si(OH)}_4 + 4\\text{HCl}$ · **pH $0\\text{–}2$**'],
            ['$\\text{P}$', '$\\text{P}_4\\text{O}_{10}\\,(+5)$', 'Molecular covalent · Acidic ($\\text{H}_3\\text{PO}_4, \\text{pH } 1\\text{–}2$)', '$\\text{PCl}_5$ (molecular cov.)', '$\\rightarrow \\text{H}_3\\text{PO}_4 + 5\\text{HCl}$ · **pH $0\\text{–}1$**'],
            ['$\\text{S}$', '$\\text{SO}_3\\,(+6),\\;\\text{SO}_2\\,(+4)$', 'Molecular covalent · Strongly acidic ($\\text{H}_2\\text{SO}_4, \\text{pH } 1$)', '$\\text{SCl}_2 / \\text{S}_2\\text{Cl}_2$ (cov.)', 'Vigorous acidic hydrolysis · **pH $0\\text{–}2$**'],
            ['$\\text{Cl}$', '$\\text{Cl}_2\\text{O}_7\\,(+7)$', 'Molecular covalent · Very strongly acidic ($\\text{HClO}_4, \\text{pH } 0\\text{–}1$)', '$\\text{Cl}_2$ (non-polar cov.)', 'Disproportionates ($\\text{HCl} + \\text{HOCl}$) · **pH $1\\text{–}2$**'],
          ],
        },
      ],
    },
    {
      id: '10.4',
      sectionCode: 'Section 10.4',
      title: 'Forensic Periodicity: Predicting Group Properties & Identifying Unknown Elements',
      sloRefs: ['C-11-C-16', 'C-11-C-17'],
      blocks: [
        {
          type: 'lecture',
          title: 'Playing Chemical Detective with Clues: Group Trends & Forensic Identification',
          paragraphs: [
            'FBISE Section B/C questions love handing you an **unknown element $X, Y,$ or $Z$** described only by its melting point, oxide acidity, chloride pH, or atomic number—and asking you to deduce its **group, block, bonding type, and identity** (`C-11-C-16, C-11-C-17`)! Master the forensic checklist:',
            '• **Clue 1: Chloride dissolves cleanly in water at $\\text{pH} = 7$ vs. fumes violently at $\\text{pH} \\approx 1$:** High-m.p. white solid chloride forming a neutral solution conducting electricity when molten points straight to **Group 1 or 2 ionic metal** ($\\text{NaCl}, \\text{KCl}, \\text{MgCl}_2$); volatile low-b.p. liquid/solid chloride that smokes with $\\text{HCl}$ in damp air points to **covalent non-metal or small polarizing $\\text{Al}^{3+}$** ($\\text{SiCl}_4, \\text{PCl}_5, \\text{AlCl}_3$)!',
            '• **Clue 2: Solid high-m.p. oxide insoluble in water that dissolves in BOTH $\\text{HCl}$ and $\\text{NaOH}$:** Unmistakable fingerprint of **amphoteric $\\text{Al}_2\\text{O}_3$** (Period 3, Group 13, $Z=13$)! A giant solid oxide with huge m.p. ($>1700\\,^\\circ\\text{C}$) that ignores water and acids yet reacts with *hot conc. $\\text{NaOH}$* only is **network $\\text{SiO}_2$** (Period 3, Group 14, $Z=14$)!',
            '• **Clue 3: Predicting an unknown group member from neighbors (`C-11-C-16`):** Given Group 1 or Group 17 neighbors, interpolate/extrapolate systematically: e.g., **Astatine ($\\text{At}$, below I in Group 17)** must be a dark solid (density & m.p. higher than $\\text{I}_2$), less reactive and less electronegative than $\\text{I}_2$, forming acidic $\\text{HAt}$ and ionic $\\text{NaAt}$; **Rubidium ($\\text{Rb}$, below K in Group 1)** must be softer, have lower IE and lower m.p. than K, and react even more explosively with cold water to give strongly alkaline $\\text{RbOH}$!',
          ],
          keyTakeaways: [
            '**High m.p. chloride + molten conductor + neutral solution:** Giant ionic metal chloride (Group 1/2).',
            '**Low m.p. chloride + vigorous $\\text{HCl}$ fumes + low pH:** Covalent chloride (Group 13/14/15 non-metal or $\\text{AlCl}_3$).',
            '**Amphoteric oxide signature:** Dissolves in BOTH acids ($\\text{HCl}$) and strong alkali ($\\text{NaOH}$) $\\Rightarrow \\text{Al}_2\\text{O}_3$ (Period 3, Group 13).',
          ],
        },
        {
          type: 'worked-example',
          title: 'Worked Example 10.2 · Deducing Unknown Elements from Physical & Chemical Clues (SLO C-17)',
          problem:
            'Unknown Period 3 elements **X, Y, Z** have these properties:\n• **X**: Shiny soft metal; chloride $\\text{XCl}$ melts at $801\\,^\\circ\\text{C}$, conducts when molten, and dissolves in water to give $\\text{pH} = 7$.\n• **Y**: Oxide $\\text{Y}_2\\text{O}_3$ has m.p. $2072\\,^\\circ\\text{C}$, is insoluble in water, yet reacts with both $\\text{HCl}(aq)$ and $\\text{NaOH}(aq)$.\n• **Z**: Chloride $\\text{ZCl}_4$ is a volatile colorless liquid (b.p. $57.7\\,^\\circ\\text{C}$) that non-conducts electricity and fumes vigorously in water giving a white gel precipitate and $\\text{pH} \\approx 1$.\nIdentify X, Y, Z, their groups, and chemical bonding in each chloride/oxide.',
          steps: [
            '**Element X:** $1:1$ chloride stoichiometry ($+1$ oxidation state), high m.p., molten electrical conduction, and neutral aqueous solution prove **giant ionic bonding** from a Group 1 metal $\\Rightarrow$ **Sodium ($\\text{Na}$, Group 1, $3s^1$)**.',
            '**Element Y:** $+3$ oxide $\\text{Y}_2\\text{O}_3$ showing **amphoteric** dual reaction with both acid and base is the unique Period 3 signature of **Aluminum ($\\text{Al}$, Group 13, $3s^2\\,3p^1$)**; $\\text{Al}_2\\text{O}_3$ is ionic with strong covalent character.',
            '**Element Z:** $+4$ volatile liquid chloride (low b.p., non-conductor) proves **simple molecular covalent bonding**, and vigorous hydrolysis producing white $\\text{Si(OH)}_4(s)$ + $\\text{HCl}$ identifies **Silicon ($\\text{Si}$, Group 14, $3s^2\\,3p^2$, chloride $\\text{SiCl}_4$)**.',
          ],
          answer: '**X** = $\\text{Na}$ (Group 1, ionic $\\text{NaCl}$); **Y** = $\\text{Al}$ (Group 13, amphoteric $\\text{Al}_2\\text{O}_3$); **Z** = $\\text{Si}$ (Group 14, simple covalent $\\text{SiCl}_4$).',
        },
      ],
    },
  ],
  masterSummary: {
    title: 'Unit 10 Master Synthesis · Periodic Table & Period 3 Periodicity Reference',
    headers: ['Concept / Trend', 'Direction / Formula', 'Key Exception or Forensic Signature'],
    rows: [
      ['Position $\\leftrightarrow$ Config (`C-03,04,08`)', 'Period $= n_{\\max}$; $p$-block IUPAC Gr $= n_{\\text{val}} + 10$', 'Blocks: $s$ (Gr 1–2 + He), $p$ (13–18), $d$ (3–12), $f$ ($4f/5f$)'],
      ['Radii & Ionic Size (`C-06`)', 'Atom $r$: $\\downarrow$ across period, $\\uparrow$ down group', 'Cation $<$ Parent ($\\text{Na}^+<\\text{Na}$); Anion $>$ Parent ($\\text{Cl}^->\\text{Cl}$); Isoelectronic $\\uparrow Z \\Rightarrow r\\downarrow$'],
      ['IE & EA Trends (`C-06, 18`)', 'Group 1 IE drops down group ($\\text{Li}>\\dots>\\text{Cs}$)', 'Group 17 EA anomaly: **$\\text{Cl } (-349) > \\text{F } (-328) > \\text{Br} > \\text{I}$**; $\\text{Be}=0, \\text{N}=+7$'],
      ['$\\text{Na}$ & $\\text{Mg}$ Reactions (`C-09`)', '$\\text{Na}$ vigorous in cold $\\text{H}_2\\text{O}$; $\\text{Mg}$ brisk in steam', '$4\\text{Na}+\\text{O}_2 \\rightarrow 2\\text{Na}_2\\text{O}$; $\\text{Mg}(s)+\\text{H}_2\\text{O}(g)\\rightarrow \\text{MgO}(s)+\\text{H}_2(g)$'],
      ['Period 3 Oxides (`C-10..12, 15`)', '$+1\\text{ (ionic basic)} \\rightarrow +3\\text{ (amphoteric)} \\rightarrow +7\\text{ (cov. acidic)}$', '$\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} + 3\\text{H}_2\\text{O} \\rightarrow 2\\text{Na}[\\text{Al(OH)}_4]$'],
      ['Period 3 Chlorides (`C-13, 15`)', '$\\text{NaCl } (7) \\rightarrow \\text{MgCl}_2\\,(6.5) \\rightarrow \\text{AlCl}_3\\,(3) \\rightarrow \\text{SiCl}_4/\\text{PCl}_5\\,(0\\text{–}2)$', 'High m.p. + molten conductor = ionic; volatile + $\\text{HCl}$ hydrolysis = covalent'],
    ],
  },
  quiz: [
    {
      id: 'u10-q1',
      question: '(SLO C-11-C-08) An element has ground-state electron configuration $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^2$. Which periodic block, period, and IUPAC group does it occupy?',
      options: [
        '$s$-block, Period 2, Group 14',
        '$p$-block, Period 3, Group 14',
        '$p$-block, Period 3, Group 4',
        '$d$-block, Period 3, Group 13',
      ],
      correctIndex: 1,
      explanation:
        'Highest principal quantum number $n = 3$ (Period 3); last electron enters $3p$ ($p$-block); valence electrons $= 2+2 = 4$, so IUPAC Group $= 4 + 10 = 14$ (Silicon).',
    },
    {
      id: 'u10-q2',
      question: '(SLO C-11-C-06) Arrange the isoelectronic species $\\text{O}^{2-},\\; \\text{F}^-,\\; \\text{Na}^+,\\; \\text{Mg}^{2+}$ in order of INCREASING ionic radius (smallest to largest).',
      options: [
        '$\\text{O}^{2-} < \\text{F}^- < \\text{Na}^+ < \\text{Mg}^{2+}$',
        '$\\text{Mg}^{2+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-}$',
        '$\\text{Na}^+ < \\text{Mg}^{2+} < \\text{O}^{2-} < \\text{F}^-$',
        '$\\text{F}^- < \\text{O}^{2-} < \\text{Mg}^{2+} < \\text{Na}^+$',
      ],
      correctIndex: 1,
      explanation:
        'All four ions carry $10$ electrons ($1s^2\\,2s^2\\,2p^6$). As nuclear charge $Z$ rises ($\\text{O}=8, \\text{F}=9, \\text{Na}=11, \\text{Mg}=12$), the $10$-electron cloud is pulled progressively tighter: $\\text{Mg}^{2+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-}$.',
    },
    {
      id: 'u10-q3',
      question: '(SLO C-11-C-18) Which Group 17 halogen releases the MOST energy upon gaining an electron (highest magnitude first electron affinity), and why?',
      options: [
        'Fluorine ($\\text{F}$), because it has the highest electronegativity and smallest radius.',
        'Chlorine ($\\text{Cl}$), because Fluorine’s ultra-compact $2p$ sub-shell causes strong inter-electronic repulsion against an incoming electron.',
        'Bromine ($\\text{Br}$), because $4p$ orbitals hold extra electrons most loosely.',
        'Iodine ($\\text{I}$), because inner-shell shielding maximizes attraction.',
      ],
      correctIndex: 1,
      explanation:
        'Halogen electron affinity follows **$\\text{Cl } (-349) > \\text{F } (-328) > \\text{Br } (-325) > \\text{I } (-295\\text{ kJ mol}^{-1})$**. Fluorine’s tiny $2p$ orbital packs $7$ valence electrons so tightly that incoming-electron repulsion offsets nuclear attraction.',
    },
    {
      id: 'u10-q4',
      question: '(SLO C-11-C-09) What are the correct products and balanced equation when magnesium metal reacts vigorously with STEAM?',
      options: [
        '$\\text{Mg}(s) + 2\\text{H}_2\\text{O}(g) \\rightarrow \\text{MgO}(s) + \\text{H}_2(g)$',
        '$\\text{Mg}(s) + \\text{H}_2\\text{O}(g) \\rightarrow \\text{MgO}(s) + \\text{H}_2(g)$',
        '$\\text{Mg}(s) + \\text{H}_2\\text{O}(g) \\rightarrow \\text{Mg(OH)}_2(s) + \\text{H}_2(g)$',
        '$2\\text{Mg}(s) + \\text{H}_2\\text{O}(g) \\rightarrow \\text{Mg}_2\\text{O}(s) + \\text{H}_2(g)$',
      ],
      correctIndex: 1,
      explanation:
        'At steam temperatures, magnesium forms solid magnesium oxide plus hydrogen gas in a $1:1$ reaction: $\\text{Mg}(s) + \\text{H}_2\\text{O}(g) \\rightarrow \\text{MgO}(s) + \\text{H}_2(g)$. (The textbook’s `Mg + 2H2O -> MgO + H2` has an oxygen-balance error!)',
    },
    {
      id: 'u10-q5',
      question: '(SLO C-11-C-12) Which balanced equation accurately demonstrates the amphoteric reaction of aluminum oxide with aqueous sodium hydroxide?',
      options: [
        '$\\text{Al}_2\\text{O}_3 + \\text{NaOH} \\rightarrow \\text{Na}_2\\text{AlO}_2 + \\text{H}_2\\text{O}$',
        '$\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} + 3\\text{H}_2\\text{O} \\rightarrow 2\\text{Na}[\\text{Al(OH)}_4]$',
        '$\\text{Al}_2\\text{O}_3 + 6\\text{NaOH} \\rightarrow 2\\text{Al(OH)}_3 + 3\\text{Na}_2\\text{O}$',
        'No reaction occurs because metal oxides cannot react with bases.',
      ],
      correctIndex: 1,
      explanation:
        'Amphoteric $\\text{Al}_2\\text{O}_3$ dissolves in hot aqueous $\\text{NaOH}$ to form soluble sodium aluminate, $\\text{Na}[\\text{Al(OH)}_4]$: $\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} + 3\\text{H}_2\\text{O} \\rightarrow 2\\text{Na}[\\text{Al(OH)}_4]$.',
    },
    {
      id: 'u10-q6',
      question: '(SLO C-11-C-11) Which Period 3 oxide dissolves in water to produce the most strongly acidic solution (lowest $\\text{pH} \\approx 0\\text{–}1$)?',
      options: ['$\\text{Na}_2\\text{O}$', '$\\text{Al}_2\\text{O}_3$', '$\\text{SiO}_2$', '$\\text{Cl}_2\\text{O}_7$'],
      correctIndex: 3,
      explanation:
        'Dichlorine heptoxide ($\\text{Cl}_2\\text{O}_7$, oxidation state $+7$) reacts with water to give perchloric acid ($\\text{Cl}_2\\text{O}_7 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HClO}_4$), one of the strongest known mineral acids ($\\text{pH} \\approx 0\\text{–}1$).',
    },
    {
      id: 'u10-q7',
      question: '(SLO C-11-C-13) When equal amounts of Period 3 chlorides are added to separate beakers of water, which chloride leaves the solution closest to neutral ($\\text{pH} = 7$), and which gives strongly acidic $\\text{pH} \\approx 0\\text{–}2$?',
      options: [
        'Neutral: $\\text{SiCl}_4$; Acidic: $\\text{NaCl}$',
        'Neutral: $\\text{NaCl}$; Acidic: $\\text{PCl}_5$',
        'Neutral: $\\text{AlCl}_3$; Acidic: $\\text{MgCl}_2$',
        'Both $\\text{NaCl}$ and $\\text{SiCl}_4$ give $\\text{pH} = 7$.',
      ],
      correctIndex: 1,
      explanation:
        'Ionic $\\text{NaCl}$ dissolves without hydrolyzing water ($\\text{pH} = 7$), whereas simple molecular covalent $\\text{PCl}_5$ hydrolyzes violently ($\\text{PCl}_5 + 4\\text{H}_2\\text{O} \\rightarrow \\text{H}_3\\text{PO}_4 + 5\\text{HCl}$) yielding $\\text{pH} \\approx 0\\text{–}1$.',
    },
    {
      id: 'u10-q8',
      question: '(SLO C-11-C-14) Given Pauling electronegativities $\\text{Mg} = 1.31,\\; \\text{O} = 3.44,\\; \\text{C} = 2.55,\\; \\text{H} = 2.20$, classify the bonding in $\\text{MgO}$ and the $\\text{C–H}$ bond.',
      options: [
        '$\\text{MgO}$ is polar covalent ($\\Delta\\text{EN}=2.13$); $\\text{C–H}$ is ionic ($\\Delta\\text{EN}=0.35$).',
        '$\\text{MgO}$ is ionic ($\\Delta\\text{EN}=2.13 > 1.8$); $\\text{C–H}$ is non-polar covalent ($\\Delta\\text{EN}=0.35 < 0.4$).',
        'Both $\\text{MgO}$ and $\\text{C–H}$ are polar covalent.',
        '$\\text{MgO}$ is non-polar covalent; $\\text{C–H}$ is polar covalent.',
      ],
      correctIndex: 1,
      explanation:
        '$\\Delta\\text{EN}(\\text{MgO}) = 3.44 - 1.31 = 2.13 > 1.8$ (predominantly ionic), whereas $\\Delta\\text{EN}(\\text{C–H}) = 2.55 - 2.20 = 0.35 < 0.4$ (non-polar covalent).',
    },
    {
      id: 'u10-q9',
      question: '(SLO C-11-C-17) An unknown Period 3 chloride is a low-melting solid/liquid that fails to conduct electricity when molten and reacts vigorously with water to release misty white acidic fumes ($\\text{HCl}$) leaving $\\text{pH} \\approx 1$. Which bonding type and element could it belong to?',
      options: [
        'Giant ionic bonding; Sodium ($\\text{Na}$)',
        'Giant ionic bonding; Magnesium ($\\text{Mg}$)',
        'Simple molecular covalent bonding; Silicon ($\\text{Si}$) or Phosphorus ($\\text{P}$)',
        'Metallic bonding; Aluminum ($\\text{Al}$)',
      ],
      correctIndex: 2,
      explanation:
        'Low melting point, non-conduction in liquid state, and rapid hydrolysis yielding $\\text{HCl}$ fumes ($\\text{pH} \\approx 0\\text{–}2$) are diagnostic of simple molecular covalent Period 3 chlorides like $\\text{SiCl}_4$ or $\\text{PCl}_5$.',
    },
    {
      id: 'u10-q10',
      question: '(SLO C-11-C-06 · Exercise MCQ x) Which atom among $\\text{B, Al, C, N}$ has the SMALLEST first ionization energy?',
      options: ['$\\text{B}$', '$\\text{Al}$', '$\\text{C}$', '$\\text{N}$'],
      correctIndex: 1,
      explanation:
        'B, C, and N sit in Period 2 (IE rises across the period: $\\text{B} < \\text{C} < \\text{N}$). **Aluminum ($\\text{Al}$)** sits directly below Boron in Period 3 with an extra shell and greater inner-electron shielding, giving it the lowest ionization energy of the four.',
    },
  ],
  examQuestions: [
    {
      type: 'SRQ',
      marks: 3,
      question:
        '(SLO C-11-C-06, C-11-C-18) Why is a cation smaller than its parent atom, AND why is the first electron affinity of chlorine ($-349\\text{ kJ mol}^{-1}$) more exothermic than that of fluorine ($-328\\text{ kJ mol}^{-1}$)?',
      modelAnswer: [
        '**1. Cation < Parent Atom:** Removing valence electron(s) eliminates the outermost occupied principal shell (or shrinks the remaining cloud) while the unchanged positive nuclear charge pulls more strongly per remaining electron, contracting the ionic radius.',
        '**2. $\\text{Cl} > \\text{F}$ Electron Affinity Anomaly:** Fluorine’s valence electrons reside in the ultra-small $n = 2$ ($2p$) sub-shell, creating very high electron density.',
        '**3. Inter-Electronic Repulsion:** Consequently, an incoming electron entering $\\text{F}(2p^5)$ experiences stronger electron–electron repulsion than one entering $\\text{Cl}$’s larger $3p^5$ orbital, releasing slightly less net energy ($-328$ vs. $-349\\text{ kJ mol}^{-1}$).',
      ],
    },
    {
      type: 'SRQ',
      marks: 3,
      question:
        '(SLO C-11-C-10, C-11-C-12) Explain the trend in maximum oxidation number of Period 3 oxides from $\\text{Na}_2\\text{O}$ to $\\text{Cl}_2\\text{O}_7$, and write balanced equations showing the amphoteric behavior of $\\text{Al}_2\\text{O}_3$.',
      modelAnswer: [
        '**1. Oxidation Number Trend:** Maximum positive oxidation state increases steadily from $+1$ ($\\text{Na}_2\\text{O}$) $\\rightarrow +2$ ($\\text{MgO}$) $\\rightarrow +3$ ($\\text{Al}_2\\text{O}_3$) $\\rightarrow +4$ ($\\text{SiO}_2$) $\\rightarrow +5$ ($\\text{P}_4\\text{O}_{10}$) $\\rightarrow +6$ ($\\text{SO}_3$) $\\rightarrow +7$ ($\\text{Cl}_2\\text{O}_7$), equal to the total number of outer-shell valence electrons ($ns + np$) shared or lost to more electronegative oxygen.',
        '**2. $\\text{Al}_2\\text{O}_3$ as Basic Oxide (with Acid):** $\\text{Al}_2\\text{O}_3(s) + 6\\text{HCl}(aq) \\rightarrow 2\\text{AlCl}_3(aq) + 3\\text{H}_2\\text{O}(l)$.',
        '**3. $\\text{Al}_2\\text{O}_3$ as Acidic Oxide (with $\\text{NaOH}$):** $\\text{Al}_2\\text{O}_3(s) + 2\\text{NaOH}(aq) + 3\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{Na}[\\text{Al(OH)}_4](aq)$ (sodium aluminate).',
      ],
    },
    {
      type: 'SRQ',
      marks: 3,
      question:
        '(SLO C-11-C-16, C-11-C-17) Element $Q$ has atomic number $Z = 35$. Without consulting a periodic table, deduce its electron configuration, block, period, IUPAC group, physical state prediction relative to chlorine, and the acid–base nature of its oxide.',
      modelAnswer: [
        '**1. Configuration & Position:** $Z = 35$ fills $1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,4s^2\\,3d^{10}\\,4p^5$. Highest $n = 4 \\Rightarrow$ **Period 4**; last electron in $4p \\Rightarrow$ **$p$-block**; $7$ valence electrons ($4s^2\\,4p^5$) $\\Rightarrow$ **Group VIIA / IUPAC Group 17** (Halogen: Bromine, $\\text{Br}$).',
        '**2. Physical Prediction vs. $\\text{Cl}_2$:** Larger electron cloud ($35\\text{ e}^-$ vs. $17\\text{ e}^-$) creates stronger London dispersion forces, so $\\text{Br}_2$ has higher boiling point/density than gaseous $\\text{Cl}_2$ (reddish-brown liquid at room $T$) and lower reactivity/electronegativity.',
        '**3. Oxide Nature:** Non-metal in Group 17 forms molecular covalent **acidic** oxides reacting with water to form oxyacids.',
      ],
    },
    {
      type: 'ERQ',
      marks: 6,
      question:
        '(SLO C-11-C-11, C-11-C-13, C-11-C-15) Compare the Period 3 chlorides $\\text{NaCl},\\; \\text{MgCl}_2,\\; \\text{AlCl}_3,\\; \\text{SiCl}_4,$ and $\\text{PCl}_5$ in terms of: (a) chemical bonding and melting point/conductivity properties, and (b) balanced reactions with water and resulting pH values.',
      modelAnswer: [
        '**Part (a) Bonding & Physical Properties:**\n• **$\\text{NaCl}$ & $\\text{MgCl}_2$:** Large $\\Delta\\text{EN}$ produces **giant ionic crystal lattices** with high melting points ($801\\,^\\circ\\text{C}, 714\\,^\\circ\\text{C}$) that conduct electricity when molten or aqueous via mobile ions.\n• **$\\text{AlCl}_3$:** High charge density of $\\text{Al}^{3+}$ polarizes $\\text{Cl}^-$, creating **covalent character / dimeric $\\text{Al}_2\\text{Cl}_6$** that sublimes near $180\\,^\\circ\\text{C}$ and barely conducts when molten.\n• **$\\text{SiCl}_4$ & $\\text{PCl}_5$:** Small $\\Delta\\text{EN}$ yields **simple molecular covalent** compounds (volatile liquid / low-melting solid held by weak van der Waals forces) that are non-conductors.',
        '**Part (b) Balanced Water Reactions & pH:**\n• **$\\text{NaCl}(s) \\xrightarrow{\\text{H}_2\\text{O}} \\text{Na}^+(aq) + \\text{Cl}^-(aq)$** — simple hydration, zero hydrolysis (**$\\text{pH} = 7.0$**).\n• **$\\text{MgCl}_2(s)$** dissolves to $[\\text{Mg(H}_2\\text{O})_6]^{2+} + 2\\text{Cl}^-$, undergoing very slight hydrolysis (**$\\text{pH} \\approx 6.5$**).\n• **$\\text{AlCl}_3 + 3\\text{H}_2\\text{O} \\rightarrow \\text{Al(OH)}_3 + 3\\text{HCl}$** (or $[\\text{Al(H}_2\\text{O})_6]^{3+} + \\text{H}_2\\text{O} \\rightleftharpoons [\\text{Al(H}_2\\text{O})_5\\text{OH}]^{2+} + \\text{H}_3\\text{O}^+$) — exothermic acidic hydrolysis (**$\\text{pH} \\approx 3$**).\n• **$\\text{SiCl}_4(l) + 4\\text{H}_2\\text{O}(l) \\rightarrow \\text{Si(OH)}_4(s) + 4\\text{HCl}(aq)$** and **$\\text{PCl}_5(s) + 4\\text{H}_2\\text{O}(l) \\rightarrow \\text{H}_3\\text{PO}_4(aq) + 5\\text{HCl}(aq)$** — violent covalent hydrolysis liberating $\\text{HCl}$ fumes (**$\\text{pH} \\approx 0\\text{–}2$**).',
      ],
    },
  ],
  indexTerms: [
    { term: 'Amphoteric oxides', subterm: 'Al2O3 with HCl and NaOH', sectionId: '10.3' },
    { term: 'Atomic and ionic radii', subterm: 'Cation/anion size & isoelectronic series', sectionId: '10.2' },
    { term: 'Blocks of periodic table (s, p, d, f)', sectionId: '10.1' },
    { term: 'Chlorides of Period 3', subterm: 'Bonding shift & water hydrolysis pH', sectionId: '10.3' },
    { term: 'Electron affinity', subterm: 'Cl > F anomaly & Be/N exceptions', sectionId: '10.2' },
    { term: 'Electronegativity & bond type (ΔEN)', sectionId: '10.2' },
    { term: 'Ionization energy trends', subterm: 'Group 1 & Period 3 variations', sectionId: '10.2' },
    { term: 'Magnesium reactions (O2, Cl2, cold H2O, steam)', sectionId: '10.3' },
    { term: 'Metals, non-metals & metalloids', subterm: 'Valence electrons & staircase boundary', sectionId: '10.1' },
    { term: 'Modern Periodic Law (Moseley, Z)', sectionId: '10.1' },
    { term: 'Oxidation number of Period 3 oxides (+1 to +7)', sectionId: '10.3' },
    { term: 'Sodium reactions (O2 limited/excess, Cl2, H2O)', sectionId: '10.3' },
    { term: 'Unknown element identification', sectionId: '10.4' },
  ],
};
