/* Module 2 (part 2): 2.1.4 Enzymes, 2.1.5 Biological membranes, 2.1.6 Cell division, cell diversity and cellular organisation */
(function(){
const S=window.SPEC;
const N2='Notes/OCR-A/2-Foundations-in-Biology/';

S.addTopic({id:'2.1.4',mod:2,as:true,title:'Enzymes',short:'How enzymes work, the factors that affect their rate, Q₁₀, cofactors and coenzymes, and inhibitors.',
spec:['(a) the role of enzymes in catalysing reactions that affect metabolism at cell and whole-organism level','(b) intracellular (catalase) and extracellular (amylase, trypsin) enzymes','(c) the mechanism of enzyme action: tertiary structure, specificity, active site, lock and key, induced fit, enzyme–substrate and enzyme–product complexes, lowering activation energy','(d) the effects of pH, temperature, enzyme concentration and substrate concentration, including Q₁₀; practical investigations','(e) cofactors and coenzymes: Cl⁻ for amylase; vitamins as a source of coenzymes','(f) competitive and non-competitive, reversible and non-reversible inhibitors; end-product inhibition'],
pags:['pag4-1','pag4-2'],
pmt:[['PMT summary notes 2.4','Summary/2.4. Enzymes.pdf'],['PMT mind map 2.1.4','Mind-Maps/2.1.4 Enzymes.pdf']].map(([l,f])=>[l,N2+f]),
keys:['catalyst','metabolism','activation energy','active site','tertiary structure','specific|specificity','complementary','enzyme-substrate complex','enzyme-product complex','lock and key','induced fit','intracellular','extracellular','catalase','amylase','trypsin','kinetic energy','collisions','optimum','denature|denatured','hydrogen bonds','ionic bonds','pH','buffer','Q10|temperature coefficient','substrate concentration','enzyme concentration','limiting factor','Vmax|maximum rate','cofactor','coenzyme','prosthetic group','vitamin','competitive inhibitor','non-competitive inhibitor','allosteric site','reversible','non-reversible|irreversible','end-product inhibition','metabolic poison'],
notes:String.raw`
## What enzymes do
**Enzymes** are biological **catalysts**: globular proteins that speed up chemical reactions without being used up. Almost every reaction in a cell, the sum of which is its **metabolism**, is controlled by an enzyme. Enzymes act at the level of:
- the **cell**: e.g. DNA polymerase in replication, the enzymes of respiration
- the **whole organism**: e.g. digestive enzymes that break down food so it can be absorbed; enzymes that build structures (cellulose synthase making plant cell walls).

Enzymes catalyse both **anabolic** reactions (building molecules) and **catabolic** reactions (breaking them down).

### Intracellular and extracellular enzymes
- **Intracellular** enzymes work inside cells. Example: **catalase**, found in peroxisomes in liver and plant cells, breaks down toxic **hydrogen peroxide** (a by-product of metabolism) into water and oxygen: 2H₂O₂ → 2H₂O + O₂.
- **Extracellular** enzymes are secreted by cells and work outside them. Examples: **amylase**, made in the salivary glands and pancreas, hydrolyses starch to maltose in the mouth and small intestine; **trypsin**, made in the pancreas, hydrolyses proteins to peptides in the small intestine. Fungi and bacteria secrete extracellular enzymes to digest their food outside their cells.

## How enzymes work
### Activation energy
Every reaction needs a minimum amount of energy to start: the **activation energy**. Enzymes **lower the activation energy**, so reactions happen quickly at body temperature, which is too low for them to happen fast enough otherwise.

### The active site and specificity
An enzyme’s **tertiary structure** creates a small region with a precise shape, the **active site**, made of a few amino acids. Only a substrate with a **complementary** shape can bind, so each enzyme is **specific** to one substrate (or a group of similar ones). The tertiary structure, and so the active site, is set by the primary structure, which is set by the gene.

### Lock and key, and induced fit
- **Lock and key** (older model): the substrate fits exactly into a rigid active site, like a key in a lock.
- **Induced fit** (current model): the active site is not exactly complementary at first. As the substrate binds, the active site **changes shape slightly** to mould tightly round it. This puts strain on the bonds in the substrate (or brings reacting groups close together), lowering the activation energy.

The steps:
1. Substrate collides with the active site and binds, forming an **enzyme–substrate complex**.
2. The active site changes shape slightly (induced fit); the reaction happens.
3. An **enzyme–product complex** forms.
4. The products are released; the enzyme is unchanged and can be used again.

## Factors affecting the rate of enzyme activity
### Temperature
- As temperature rises, enzyme and substrate molecules have more **kinetic energy**, move faster and **collide more often**, so more enzyme–substrate complexes form and the rate increases.
- Above the **optimum** temperature, the enzyme molecule vibrates so much that **hydrogen and ionic bonds** in its tertiary structure break. The active site changes shape so the substrate no longer fits: the enzyme is **denatured**, and the rate falls rapidly. Denaturation is usually permanent.
- Human enzymes have an optimum around 37–40 °C; enzymes from thermophilic bacteria in hot springs can have optima above 70 °C.

### The temperature coefficient, Q₁₀
$$Q_{10}=\dfrac{\text{rate at }(T+10)\,°\text{C}}{\text{rate at }T\,°\text{C}}=\dfrac{R_2}{R_1}$$
For most enzyme reactions below the optimum, Q₁₀ is about **2**: the rate doubles for every 10 °C rise.

> Worked example: Q₁₀
> Rate at 20 °C = 0.15 units s⁻¹; rate at 30 °C = 0.33 units s⁻¹.
> Q₁₀ = 0.33 ÷ 0.15 = 2.2.

### pH
The **H⁺ and OH⁻ ions** in a solution interact with the charged R groups in the active site. A change from the optimum pH alters the charges, breaking **ionic and hydrogen bonds**, so the active site changes shape: less substrate can bind, and at extreme pH the enzyme is denatured. Each enzyme has an optimum pH: pepsin in the stomach about 2, amylase and trypsin about 7–8, catalase about 7. **Buffers** keep pH constant in experiments.

### Substrate concentration
At low substrate concentration, increasing it increases the rate because there are more substrate molecules to collide with active sites. Eventually all the active sites are occupied at any one moment: the enzyme is **saturated**, the rate reaches a **maximum (Vmax)** and the graph levels off. At this point **enzyme concentration** is the limiting factor.

### Enzyme concentration
More enzyme means more active sites, so more enzyme–substrate complexes form per second. The rate increases in proportion, as long as there is excess substrate. If substrate becomes limiting, adding more enzyme has no further effect.

! Explaining a graph: say what happens (rate increases), then why (more collisions, more enzyme–substrate complexes), then at the plateau name the **limiting factor** (e.g. “all active sites occupied, so enzyme concentration is limiting”).

### Rate over time
In a single experiment, the rate is fastest at the start (most substrate) and falls as substrate is used up, until the reaction stops. That is why we measure the **initial rate** (tangent at t = 0) when comparing conditions.

## Cofactors and coenzymes
Some enzymes need a non-protein **cofactor** to work.
- **Inorganic cofactors** are ions that help the enzyme and substrate bind, or make the active site the right shape. Example: **chloride ions (Cl⁻) for amylase**.
- **Coenzymes** are organic cofactors. They are often made from **vitamins** and are changed during the reaction, carrying atoms or groups from one enzyme to another. Examples: **NAD** (from vitamin B₃, niacin) carries hydrogen in respiration; **coenzyme A** (from vitamin B₅) carries acetyl groups; **FAD** (from vitamin B₂).
- A **prosthetic group** is a cofactor permanently bound to the enzyme. Example: **zinc ions (Zn²⁺)** in carbonic anhydrase.

## Inhibitors
Inhibitors are molecules that reduce the rate of an enzyme-controlled reaction.

### Competitive inhibitors
- Have a **similar shape** to the substrate and bind to the **active site**, so the substrate cannot bind.
- Inhibitor and substrate **compete**; increasing substrate concentration reduces the inhibition, and the maximum rate can still be reached at very high substrate concentrations.
- Example: **statins** inhibit an enzyme that makes cholesterol; **aspirin** inhibits the cyclooxygenase (COX) enzymes, reducing prostaglandin production.

### Non-competitive inhibitors
- Bind to the enzyme at a site **other than the active site**, the **allosteric site**.
- This changes the **tertiary structure** and so the **shape of the active site**, so the substrate can no longer bind.
- Adding more substrate **does not** reduce the inhibition; Vmax is lowered.
- Example: **organophosphates** (some pesticides) inhibit acetylcholinesterase; **cyanide** inhibits cytochrome c oxidase in respiration.

### Reversible and non-reversible
- **Reversible** inhibitors bind with weak bonds (hydrogen or ionic) and can leave the enzyme.
- **Non-reversible** inhibitors bind permanently (covalent bonds), so the enzyme is inactivated. Many are poisons: **metabolic poisons** such as cyanide and some nerve agents.

### End-product inhibition
The **product** of a metabolic pathway acts as a (usually non-competitive, reversible) inhibitor of an enzyme **earlier** in the pathway. When product levels are high, the pathway slows; as product is used up, the inhibition stops and the pathway speeds up. This is **negative feedback** that keeps the amount of product steady and saves resources. Example: **ATP** inhibits **phosphofructokinase**, an enzyme early in glycolysis, so when the cell has plenty of ATP, respiration slows.

### Inactive precursors
Some enzymes are made as inactive **precursor** forms (e.g. pepsinogen, trypsinogen) to stop them damaging the cell that makes them. They are activated where they are needed (pepsinogen by stomach acid).

? Why does increasing substrate concentration reduce the effect of a competitive inhibitor but not a non-competitive one? :: With a competitive inhibitor, more substrate molecules out-compete the inhibitor for the active site. A non-competitive inhibitor changes the shape of the active site by binding elsewhere, so the substrate cannot bind however much there is.
? Explain why the rate falls above the optimum temperature. :: Increased vibration breaks hydrogen and ionic bonds holding the tertiary structure, so the active site changes shape and is no longer complementary to the substrate; fewer enzyme–substrate complexes form; the enzyme is denatured.
? A reaction rate is 4.0 at 25 °C and 7.6 at 35 °C. Calculate Q₁₀. :: 7.6 ÷ 4.0 = 1.9.
? What is the difference between a cofactor and a coenzyme? :: A cofactor is any non-protein substance needed for activity; a coenzyme is an organic cofactor (often from a vitamin), such as NAD.
`,
mnem:[['Induced fit: “Glove, not a lock”','The active site moulds around the substrate like a glove round a hand, straining its bonds.'],['Competitive vs non-competitive: “Compete at the door, or jam the hinge”','A competitive inhibitor blocks the active site (the door). A non-competitive one binds to the allosteric site and warps the active site (jams the hinge).'],['Denaturation causes: “HIP”','Heat and extreme pH break <b>H</b>ydrogen and <b>I</b>onic bonds: active site loses its <b>P</b>recise shape.'],['Q₁₀ ≈ 2: “Ten degrees, twice as fast”','Below the optimum, each 10 °C rise roughly doubles the rate.']]
});

S.addTopic({id:'2.1.5',mod:2,as:true,title:'Biological membranes',short:'The fluid mosaic model, membrane permeability, diffusion, facilitated diffusion, active transport, bulk transport and osmosis.',
spec:['(a) the roles of membranes at the surface of cells and within cells: barriers, sites of reactions, cell signalling','(b) the fluid mosaic model: phospholipids, cholesterol, glycolipids, proteins and glycoproteins; membrane-bound receptors for hormones and drugs','(c) factors affecting membrane structure and permeability: temperature and solvents; practical investigations','(d) diffusion and facilitated diffusion (passive); active transport, endocytosis and exocytosis (need ATP); practical investigations into diffusion in model cells','(e) osmosis in terms of water potential; the effects of solutions of different water potential on plant and animal cells'],
pags:['pag8-1','pag8-2'],
pmt:[['PMT summary notes 2.5','Summary/2.5. Biological Membranes.pdf'],['PMT mind map 2.1.5','Mind-Maps/2.1.5 Biological Membranes.pdf']].map(([l,f])=>[l,N2+f]),
keys:['partially permeable','phospholipid bilayer','fluid mosaic','cholesterol','glycoprotein','glycolipid','channel protein','carrier protein','receptor','cell signalling','intrinsic protein','extrinsic protein','permeability','temperature','solvent|ethanol','diffusion','concentration gradient','facilitated diffusion','active transport','ATP','endocytosis','exocytosis','phagocytosis','vesicle','osmosis','water potential','kPa','solute potential','hypotonic','hypertonic','isotonic','turgid','plasmolysis|plasmolysed','lysis|burst','crenated','surface area to volume'],
notes:String.raw`
## What membranes do
Every cell is surrounded by a **plasma membrane** (cell surface membrane), and eukaryotic cells also have membranes around and within organelles. Membranes are:
- **Partially permeable barriers**: between the cell and its environment, between organelles and the cytoplasm (e.g. the nuclear envelope, the tonoplast), and **within organelles** (e.g. thylakoids in chloroplasts, the inner membrane of mitochondria).
- **Sites of chemical reactions**: enzymes are attached to them, e.g. ATP synthase on the inner mitochondrial membrane and thylakoid membranes; the folding (cristae) increases the area for these reactions.
- **Sites of cell communication (cell signalling)**: receptors on the surface membrane bind hormones and other signals.
- **Compartments**: they separate reactions (e.g. lysosome enzymes kept away from the cytoplasm) and allow concentration gradients to build up.

## The fluid mosaic model
@@ membrane

- **Phospholipid bilayer**: the hydrophilic phosphate heads face the watery cytoplasm and tissue fluid; the hydrophobic fatty acid tails face inwards. The hydrophobic core stops water-soluble substances (ions, polar molecules) passing through. Small non-polar molecules (O₂, CO₂) and lipid-soluble molecules (steroid hormones) diffuse straight through.
- **Fluid**: the phospholipids and many proteins can move sideways within their layer, so the membrane is flexible and can change shape.
- **Mosaic**: proteins are scattered through the bilayer like tiles in a mosaic.
- **Intrinsic (integral) proteins** span the bilayer:
  - **Channel proteins**: water-filled pores that let specific ions and polar molecules through by facilitated diffusion. Some are **gated** (they open and close).
  - **Carrier proteins**: bind a specific molecule and change shape to move it across (facilitated diffusion or active transport).
- **Extrinsic (peripheral) proteins** sit on one surface: they can be enzymes, act as receptors, or anchor the cytoskeleton.
- **Glycoproteins**: proteins with carbohydrate chains on the outer surface. They act as **receptors** for hormones and neurotransmitters, as **antigens** for cell recognition (the immune system recognises “self”), and help cells stick together (adhesion).
- **Glycolipids**: lipids with carbohydrate chains; act as markers (antigens) for **cell recognition** and help stabilise the membrane.
- **Cholesterol**: fits between phospholipid tails. It **regulates fluidity**: it reduces fluidity at higher temperatures (stopping the membrane becoming too runny) and stops the tails packing too closely at low temperatures. It also makes the membrane less permeable to water and ions and gives mechanical stability.

### Cell signalling and membrane-bound receptors
A **receptor** is usually a glycoprotein with a specific shape complementary to one signalling molecule. When the hormone (e.g. insulin, glucagon) binds, the receptor changes shape and triggers a response inside the cell. Only cells with the right receptor (**target cells**) respond. Many **drugs** work by binding to receptors: some mimic the natural signal (e.g. salbutamol for asthma), others block it (e.g. beta-blockers block adrenaline receptors). Some pathogens and toxins also enter cells by binding to receptors.

## Factors affecting membrane permeability
### Temperature
- **Below 0 °C**: phospholipids have little energy and pack tightly, so the membrane is rigid. Ice crystals can form and pierce the membrane, making it very permeable when thawed.
- **0–40 °C**: as temperature rises, phospholipids gain kinetic energy and move more, so the membrane becomes more fluid and slightly more permeable.
- **Above about 40 °C**: the bilayer becomes very fluid and starts to break apart, and **membrane proteins denature**, leaving gaps. Permeability rises sharply.

### Solvents
Organic solvents such as **ethanol** dissolve lipids, disrupting the bilayer and increasing permeability. The higher the concentration, the greater the effect. This is why alcohol damages cells.

### Investigating permeability with beetroot
Beetroot cells contain a red pigment (betalain) in their vacuoles. If membranes (the tonoplast and plasma membrane) are damaged, pigment leaks out. Put equal-sized beetroot discs into water at different temperatures (or different ethanol concentrations) for the same time, then measure the colour of the solution with a **colorimeter**: higher absorbance = more pigment = more permeable membranes. Full method in PAG 8.1.

## Transport across membranes
### Passive processes (no ATP needed)
**Diffusion** is the **net movement of molecules or ions from a region of higher concentration to a region of lower concentration**, down a concentration gradient, until equilibrium is reached. It is passive: it uses the kinetic energy of the particles. Small non-polar molecules (O₂, CO₂) diffuse straight across the bilayer.

The rate of diffusion increases with:
- a **steeper concentration gradient**
- a **larger surface area**
- a **shorter diffusion distance** (thinner membrane)
- a **higher temperature** (more kinetic energy)
- **smaller** and **non-polar** molecules.

**Facilitated diffusion** is diffusion through **channel or carrier proteins**. It is still passive (down the gradient, no ATP) but allows ions and polar molecules (glucose, amino acids) to cross the hydrophobic core. Its rate is also limited by the **number of channel or carrier proteins**: when they are all in use, the rate stops rising.

### Investigating diffusion in model cells
Cubes of **agar** containing an indicator (e.g. phenolphthalein, pink in alkali) are placed in acid. The acid diffuses in and the colour disappears. Timing how long cubes of different sizes take to go colourless shows that **smaller cubes, with a larger surface area to volume ratio, are completely penetrated faster**. Changing temperature or acid concentration shows their effects too. Dialysis (Visking) tubing can also model a partially permeable membrane.

> Worked example: surface area to volume ratio
> A 1 cm cube: SA = 6 × 1 = 6 cm², V = 1 cm³, SA:V = 6:1.
> A 3 cm cube: SA = 6 × 9 = 54 cm², V = 27 cm³, SA:V = 2:1.
> As size increases, SA:V decreases, so diffusion alone becomes too slow to supply the middle of large organisms.

### Active processes (need ATP)
**Active transport** is the movement of molecules or ions **against a concentration gradient** (from low to high concentration) using **carrier proteins** and energy from the hydrolysis of **ATP**.
1. The molecule binds to a specific **carrier protein** on one side of the membrane.
2. ATP binds to the carrier and is hydrolysed to ADP + Pi, releasing energy.
3. The carrier protein **changes shape**, moving the molecule to the other side.
4. The molecule is released; the phosphate is released and the carrier returns to its original shape.

Examples: the **sodium–potassium pump** (3 Na⁺ out, 2 K⁺ in) in neurones; mineral ion uptake by root hair cells; glucose reabsorption in the kidney. Cells doing lots of active transport have **many mitochondria** and many carrier proteins. Respiratory inhibitors (like cyanide) stop active transport.

**Bulk transport** moves large molecules or particles in vesicles, using ATP:
- **Endocytosis**: the membrane folds inwards round the material and pinches off to form a vesicle inside the cell. **Phagocytosis** takes in solids (a neutrophil engulfing bacteria); **pinocytosis** takes in liquids.
- **Exocytosis**: vesicles (e.g. from the Golgi) move to the plasma membrane and fuse with it, releasing their contents outside (e.g. digestive enzymes, hormones, neurotransmitters).
ATP is needed to move vesicles along the cytoskeleton and to change the shape of the membrane.

## Osmosis and water potential
**Water potential (ψ)** is a measure of the tendency of water molecules to move. It is measured in **kilopascals (kPa)**.
- **Pure water has the highest water potential: 0 kPa.**
- Adding solute lowers the water potential, because solute molecules attract water molecules and reduce how many are free to move. So all solutions have a **negative** water potential; a more concentrated solution has a **more negative** (lower) water potential.

**Osmosis** is the **net movement of water molecules from a region of higher water potential to a region of lower water potential, across a partially permeable membrane**. It is a special type of diffusion and is passive.

### Effects on animal cells (no cell wall)
| Solution outside compared with the cell | Water movement | Result |
| Higher water potential (more dilute; **hypotonic**) | Water enters by osmosis | Cell swells and may burst (**lysis**, called haemolysis for red blood cells) |
| Same water potential (**isotonic**) | No net movement | Cell stays the same |
| Lower water potential (more concentrated; **hypertonic**) | Water leaves | Cell shrinks and the membrane wrinkles (**crenated**) |

This is why blood plasma and tissue fluid must be kept at a constant water potential (osmoregulation by the kidneys).

### Effects on plant cells (cellulose cell wall)
| Solution outside | Result |
| Higher water potential (dilute) | Water enters, the vacuole swells and the cytoplasm pushes against the cell wall: the cell becomes **turgid**. The wall stops it bursting. Turgid cells support non-woody plants. |
| Same water potential | No net movement; the cell may be slightly flaccid |
| Lower water potential (concentrated) | Water leaves the vacuole; the cell becomes **flaccid**. If more water leaves, the cytoplasm and membrane pull away from the wall: the cell is **plasmolysed**. The gap fills with the external solution, because the wall is freely permeable. |

**Incipient plasmolysis** is the point where the membrane just begins to pull away from the wall; at this point the water potential of the cell equals that of the solution.

### Finding the water potential of potato tissue
Put identical potato cylinders in a range of sucrose solutions, measure % change in mass after a set time, and plot it against concentration. Where the line crosses zero, there is no net osmosis: the water potential of the tissue equals that of that sucrose solution. See PAG 8.2.

! Avoid “water moves from a high concentration to a low concentration” in osmosis answers. Always use water potential: “from a higher (less negative) water potential to a lower (more negative) water potential, across a partially permeable membrane”.

? Why can oxygen diffuse across the bilayer but glucose cannot? :: Oxygen is small and non-polar, so it passes through the hydrophobic core. Glucose is large and polar, so it needs carrier proteins (facilitated diffusion).
? Explain why heating beetroot above 50 °C makes the water turn red. :: Membrane proteins denature and the phospholipid bilayer becomes very fluid, leaving gaps, so the membranes become more permeable and betalain pigment leaks out.
? Cell A has ψ = −300 kPa, cell B has ψ = −500 kPa. Which way does water move? :: From A to B, from the higher (less negative) to the lower (more negative) water potential.
? Why do cells carrying out active transport have many mitochondria? :: Active transport needs ATP, which is produced by aerobic respiration in mitochondria.
`,
mnem:[['Membrane components: “Please Can Grandma Grow Proteins”','<b>P</b>hospholipids, <b>C</b>holesterol, <b>G</b>lycolipids, <b>G</b>lycoproteins, <b>P</b>roteins (channel and carrier).'],['Rate of diffusion: “Small Steep Short Hot Huge”','<b>Small</b> non-polar molecules, a <b>steep</b> gradient, a <b>short</b> distance, a <b>hot</b> (higher) temperature and a <b>huge</b> surface area all speed up diffusion.'],['Water potential: “Pure water is top of the hill at zero”','Water always rolls downhill, from 0 kPa (pure water) towards more negative values (more solute).'],['Animal vs plant cells in dilute solution: “Animals Burst, Plants Bulge”','With no wall, an animal cell lyses; a plant cell becomes turgid because the wall stops it bursting.']]
});

S.addTopic({id:'2.1.6',mod:2,as:true,title:'Cell division, cell diversity and cellular organisation',short:'The cell cycle and its checkpoints, mitosis, meiosis, specialised cells, tissues and organs, and stem cells.',
spec:['(a) the cell cycle: interphase (G1, S, G2), mitosis and cytokinesis','(b) how the cell cycle is regulated by checkpoints','(c) the main stages of mitosis: changes to the nuclear envelope, chromosomes, chromatids, centromere, centrioles, spindle fibres and cell membrane','(d) sections of plant tissue showing the cell cycle and mitosis (stained squashes)','(e) the significance of mitosis: growth, tissue repair and asexual reproduction','(f) the significance of meiosis: haploid cells and genetic variation by independent assortment and crossing over','(g) the main stages of meiosis I and II; homologous chromosomes','(h) specialised cells: erythrocytes, neutrophils, squamous and ciliated epithelial cells, sperm, palisade cells, root hair cells, guard cells','(i) tissues, organs and organ systems: squamous and ciliated epithelia, cartilage, muscle, xylem, phloem','(j) the features and differentiation of stem cells','(k) erythrocytes and neutrophils from stem cells in bone marrow','(l) xylem vessels and phloem sieve tubes from meristems','(m) potential uses of stem cells in research and medicine'],
pags:['pag1-2'],
pmt:[['PMT summary notes 2.6','Summary/2.6. Cell Division, Cell Diversity and Cellular Organisation.pdf'],['PMT mind map 2.1.6','Mind-Maps/2.1.6 Cell Division.pdf']].map(([l,f])=>[l,N2+f]),
keys:['cell cycle','interphase','G1','S phase','G2','mitosis','cytokinesis','checkpoint','prophase','metaphase','anaphase','telophase','chromatid','centromere','spindle','centriole','nuclear envelope','genetically identical','growth','repair','asexual reproduction','meiosis','haploid','diploid','homologous chromosomes','crossing over|chiasma','independent assortment','genetic variation','gamete','differentiation','specialised','erythrocyte','neutrophil','squamous epithelium','ciliated epithelium','sperm','palisade','root hair','guard cell','tissue','organ','organ system','stem cell','totipotent','pluripotent','multipotent','unipotent','meristem','bone marrow','xylem','phloem','mitotic index'],
notes:String.raw`
## The cell cycle
The **cell cycle** is the sequence of events from one cell division to the next. It has two main parts:
1. **Interphase** (most of the cycle; the cell is not dividing but is very active):
   - **G1 (first growth phase)**: the cell grows, makes new organelles and proteins, and carries out its normal functions.
   - **S (synthesis) phase**: **DNA is replicated**, so each chromosome becomes two identical **sister chromatids** joined at a **centromere**.
   - **G2 (second growth phase)**: the cell keeps growing, makes the proteins needed for division (e.g. tubulin for the spindle), and checks the replicated DNA. Energy stores are built up.
2. **Mitotic phase**: **mitosis** (nuclear division) then **cytokinesis** (division of the cytoplasm), producing two genetically identical daughter cells.

Cells that stop dividing (e.g. most neurones) leave the cycle and enter **G0**, a resting phase. Cells can also enter G0 if DNA is damaged; some later re-enter the cycle.

### Regulation: checkpoints
The cycle is controlled by **checkpoints**, where proteins check the cell is ready before it moves on. This stops damaged or incomplete DNA being passed on.
- **G1 checkpoint** (end of G1): is the cell big enough, are there enough nutrients and growth factors, is the DNA undamaged? If yes, the cell enters S phase; if not, it may enter G0.
- **G2 checkpoint** (end of G2): has all the DNA been replicated correctly without damage? Is the cell big enough? If yes, mitosis can start.
- **Spindle assembly (metaphase) checkpoint**: are all chromosomes attached to spindle fibres and lined up correctly? If yes, anaphase starts.

When checkpoints fail, cells can divide uncontrollably, forming a **tumour**: this is cancer.

## Mitosis
Mitosis produces **two genetically identical diploid nuclei**. It is a continuous process divided into four stages.

1. **Prophase**
   - Chromosomes **condense** (supercoil), becoming shorter and thicker and visible as two sister chromatids joined at the centromere.
   - The **nucleolus disappears** and the **nuclear envelope breaks down**.
   - In animal cells, the two **centrioles** move to opposite poles and start to form the **spindle** (made of microtubules). Plant cells form a spindle without centrioles.
2. **Metaphase**
   - Spindle fibres attach to the **centromere** of each chromosome.
   - Chromosomes **line up on the equator** (metaphase plate) of the spindle.
3. **Anaphase**
   - The **centromeres divide**, separating each pair of sister chromatids.
   - The spindle fibres **shorten**, pulling the chromatids (now called chromosomes) to **opposite poles**, centromere first, so they look V-shaped. This uses ATP.
4. **Telophase**
   - Chromatids reach the poles and **uncoil** (decondense).
   - A **nuclear envelope reforms** round each set; nucleoli reappear; the spindle breaks down.

**Cytokinesis** usually begins during telophase:
- **Animal cells**: a **cleavage furrow** forms; the membrane is pulled inwards by the cytoskeleton until the cell splits in two.
- **Plant cells**: vesicles from the Golgi line up across the middle and fuse to form a **cell plate**, which becomes the new cell wall.

### Observing mitosis
Root tip squashes (garlic or onion) show cells at every stage because the **meristem** at the tip is dividing rapidly. The tissue is warmed in hydrochloric acid to separate the cells, stained (toluidine blue or acetic orcein) and squashed into a single layer (see PAG 1.2).
$$\text{mitotic index}=\dfrac{\text{number of cells in mitosis}}{\text{total number of cells}}$$
The proportion of cells in a stage reflects how long that stage lasts: most cells are seen in interphase.

> Worked example: mitotic index and stage length
> In a field of view: 160 cells in interphase, 20 in prophase, 8 in metaphase, 4 in anaphase, 8 in telophase. Total = 200.
> Mitotic index = 40 ÷ 200 = 0.20.
> If the cycle lasts 20 hours, metaphase lasts (8 ÷ 200) × 20 h = 0.8 h = 48 minutes.

### Why mitosis matters
- **Growth** of multicellular organisms (from a zygote to an adult).
- **Repair and replacement** of damaged or worn-out tissue (skin, gut lining, red blood cells).
- **Asexual reproduction**: offspring genetically identical to the parent (clones), e.g. budding in yeast (fungi), runners in strawberries, binary fission is the prokaryote equivalent.

## Meiosis
**Meiosis** is a reduction division: it produces **four genetically different haploid cells** (with one set of chromosomes) from one diploid cell. It is used to make **gametes** (sperm, eggs, pollen, ovules).

### Key terms
- **Diploid (2n)**: two sets of chromosomes, one from each parent. Human body cells have 46 (23 pairs).
- **Haploid (n)**: one set of chromosomes. Human gametes have 23.
- **Homologous chromosomes**: a pair of chromosomes, one maternal and one paternal, with the **same genes at the same loci** (but possibly different alleles), the same size and centromere position.

### Why it matters
- Fertilisation of two haploid gametes restores the diploid number, so the chromosome number stays constant from generation to generation.
- It creates **genetic variation**, which is the raw material for natural selection.

### The stages
After interphase (DNA replicated), there are two divisions.

**Meiosis I** (separates homologous chromosomes; the reduction division)
- **Prophase I**: chromosomes condense; nuclear envelope breaks down; spindle forms. **Homologous chromosomes pair up** to form **bivalents**. Non-sister chromatids cross at points called **chiasmata** and exchange sections of DNA: **crossing over**.
- **Metaphase I**: **homologous pairs** line up on the equator, randomly oriented: **independent assortment**.
- **Anaphase I**: homologous chromosomes are pulled to opposite poles (the centromeres do **not** divide; whole chromosomes, each still two chromatids, move).
- **Telophase I**: nuclear envelopes may reform; cytokinesis makes two haploid cells.

**Meiosis II** (separates sister chromatids, like mitosis)
- **Prophase II**: chromosomes condense again, new spindles form (at right angles to the first).
- **Metaphase II**: chromosomes line up individually on the equator, again with random orientation of the (now different) chromatids.
- **Anaphase II**: **centromeres divide**; sister chromatids are pulled to opposite poles.
- **Telophase II**: nuclear envelopes reform; cytokinesis produces **four haploid cells**.

### How meiosis creates variation
1. **Crossing over** (prophase I): exchange of DNA between non-sister chromatids of homologous chromosomes creates **new combinations of alleles** on each chromatid.
2. **Independent assortment** (metaphase I and II): each pair lines up randomly, so any combination of maternal and paternal chromosomes can go into a gamete. With 23 pairs there are 2²³ (over 8 million) combinations.
3. Then **random fertilisation**: any sperm can fertilise any egg.

| | Mitosis | Meiosis |
| Divisions | One | Two |
| Daughter cells | Two | Four |
| Chromosome number | Diploid (same as parent) | Haploid (half) |
| Genetically | Identical to parent and each other | Different from parent and each other |
| Homologous pairs | Do not pair | Pair up; crossing over |
| Used for | Growth, repair, asexual reproduction | Making gametes for sexual reproduction |

! In meiosis I, it is the **homologous chromosomes** that separate; in meiosis II (and mitosis), it is the **sister chromatids**. Examiners check you know the difference.

## Specialised cells
In multicellular organisms, cells **differentiate** (become specialised) by switching on different genes, so they have structures suited to particular functions.
| Cell | Adaptations |
| **Erythrocyte** (red blood cell) | Biconcave disc: large surface area to volume ratio for O₂ diffusion; no nucleus or most organelles, so more room for haemoglobin; flexible to squeeze through capillaries |
| **Neutrophil** | Multi-lobed nucleus lets it squeeze through capillary walls to reach infection; many lysosomes containing enzymes to digest engulfed pathogens; flexible membrane for phagocytosis |
| **Squamous epithelial cell** | Very thin and flat, giving a short diffusion distance (alveoli, capillaries) |
| **Ciliated epithelial cell** | Cilia on the surface beat in rhythm to move mucus (trachea) or eggs (oviduct); many mitochondria for ATP; often with goblet cells nearby that make mucus |
| **Sperm cell** | Flagellum for swimming; many mitochondria for ATP; acrosome containing digestive enzymes to penetrate the egg; haploid nucleus |
| **Palisade cell** | Many chloroplasts, long and thin (column-shaped) to pack together and absorb lots of light; large vacuole pushes chloroplasts to the edge; thin cell wall |
| **Root hair cell** | Long hair-like extension: large surface area for absorbing water and mineral ions; many mitochondria for active transport of ions; thin wall |
| **Guard cell** | Pairs surround a stoma; thicker inner wall, so when they become turgid they bend apart and open the stoma; contain chloroplasts |

## Tissues, organs and organ systems
- A **tissue** is a group of similar cells (and sometimes extracellular material) working together to perform a specific function.
- An **organ** is a group of different tissues working together to perform a function (e.g. lungs, heart, leaf).
- An **organ system** is a group of organs working together (e.g. the respiratory system, digestive system, xylem and phloem forming the vascular system).

Tissues you must know:
- **Squamous epithelium**: a single layer of flat cells on a basement membrane; lines alveoli and blood vessels; short diffusion distance.
- **Ciliated epithelium**: column-shaped cells with cilia; lines the trachea and bronchi; moves mucus.
- **Cartilage**: a connective tissue of chondrocytes in a firm matrix of collagen and elastin; supports the trachea and covers the ends of bones.
- **Muscle**: cells (fibres) that contract. Skeletal muscle moves the skeleton; cardiac muscle in the heart; smooth muscle in blood vessels and the gut.
- **Xylem**: transports water and mineral ions; dead, hollow, lignified vessels.
- **Phloem**: transports sugars (assimilates); living sieve tube elements with companion cells.

## Stem cells
A **stem cell** is an **undifferentiated** cell that can **divide repeatedly by mitosis** (self-renew) and **differentiate** into specialised cell types. They are a renewing source of new cells.

Types by **potency** (how many cell types they can become):
- **Totipotent**: can become any cell type, including the placenta (the zygote and cells of the very early embryo, up to about the 16-cell stage).
- **Pluripotent**: can become any cell type in the body but not the placenta (embryonic stem cells from the blastocyst).
- **Multipotent**: can become a range of related cell types (adult stem cells in bone marrow can become any type of blood cell).
- **Unipotent**: can become only one type (e.g. cells in the skin that make keratinocytes).

### Examples
- **Bone marrow**: multipotent stem cells divide and differentiate into **erythrocytes** (losing the nucleus and organelles and filling with haemoglobin) and **neutrophils** (developing a lobed nucleus and many lysosomes), as well as other blood cells. Erythrocytes live about 120 days and neutrophils about 6 hours, so they must be constantly replaced.
- **Plant meristems** (in root and shoot tips and the cambium) contain stem cells that are **pluripotent** throughout the plant’s life. The cambium produces:
  - **xylem vessels**: cells elongate, lay down **lignin** in their walls, die, and their end walls break down to form continuous hollow tubes
  - **phloem sieve tube elements**: cells lose their nucleus and most organelles, and their end walls become perforated **sieve plates**; each is supported by a **companion cell** that keeps its nucleus and many mitochondria.

### Uses of stem cells
- **Repairing damaged tissues**: bone marrow transplants for leukaemia and sickle cell anaemia; growing new skin for burns; potentially repairing heart muscle after a heart attack.
- **Treating neurological conditions**: replacing damaged nerve cells (research into conditions such as Parkinson’s and Alzheimer’s, and spinal injury).
- **Developmental biology research**: understanding how cells differentiate and how organisms develop, and why things go wrong (birth defects, cancer).
- **Testing drugs** on tissues grown from stem cells.

Issues: embryonic stem cells involve destroying embryos, which many people object to on ethical or religious grounds; there is a risk of rejection by the immune system and of stem cells forming tumours. **Induced pluripotent stem cells (iPS cells)**, made by reprogramming adult cells, avoid some of these problems.

? A cell has 16 chromosomes. How many chromosomes and chromatids are there in each cell at the end of meiosis I? :: 8 chromosomes, each still made of two chromatids, so 16 chromatids per cell.
? Name the stage of mitosis: chromosomes line up on the equator. :: Metaphase.
? Explain why a neutrophil has a lobed nucleus. :: It makes the cell flexible so it can squeeze between endothelial cells of the capillary wall to reach the site of infection.
? What is the difference between pluripotent and multipotent stem cells? :: Pluripotent stem cells can become any type of body cell; multipotent ones can only become a limited range of related cell types.
`,
mnem:[['Mitosis stages: “I Pass Me A Tea Cup”','<b>I</b>nterphase, <b>P</b>rophase, <b>M</b>etaphase, <b>A</b>naphase, <b>T</b>elophase, <b>C</b>ytokinesis.'],['What happens: “Prophase Packs, Metaphase Middle, Anaphase Apart, Telophase Two”','Chromosomes condense; line up in the middle; chromatids pulled apart; two new nuclei form.'],['Variation in meiosis: “CIR”','<b>C</b>rossing over (prophase I), <b>I</b>ndependent assortment (metaphase I and II), <b>R</b>andom fertilisation.'],['Stem cell potency: “Tots Play Many Units”','<b>T</b>otipotent (anything, including placenta) > <b>P</b>luripotent (any body cell) > <b>M</b>ultipotent (a family of cells) > <b>U</b>nipotent (one type).'],['Interphase: “Grow, Synthesise, Grow”','G1 growth, S DNA replication, G2 growth and checks.']]
});

S.addCards({
'2.1.4':{t:[['Enzyme','A biological catalyst: a globular protein that speeds up a reaction by lowering its activation energy, without being used up.'],['Activation energy','The minimum energy needed for a reaction to start.'],['Active site','The region of an enzyme, with a specific shape, to which the substrate binds.'],['Enzyme specificity','Each enzyme catalyses only one reaction because only one substrate has a shape complementary to its active site.'],['Induced fit','The model in which the active site changes shape slightly as the substrate binds, moulding round it and straining its bonds.'],['Lock and key hypothesis','The model in which the substrate fits exactly into a rigid active site of complementary shape.'],['Enzyme–substrate complex','The temporary structure formed when a substrate binds to the active site.'],['Intracellular enzyme','An enzyme that works inside the cell that made it, e.g. catalase.'],['Extracellular enzyme','An enzyme secreted to work outside the cell that made it, e.g. amylase, trypsin.'],['Denaturation','Permanent change in the shape of the active site when the bonds of the tertiary structure are broken, so the enzyme no longer works.'],['Optimum','The temperature or pH at which an enzyme works fastest.'],['Temperature coefficient (Q₁₀)','The factor by which the rate increases for a 10 °C rise in temperature: rate at (T+10) ÷ rate at T.'],['Cofactor','A non-protein substance needed for an enzyme to work, e.g. Cl⁻ for amylase.'],['Coenzyme','An organic cofactor, often made from a vitamin, e.g. NAD.'],['Prosthetic group','A cofactor permanently bound to an enzyme, e.g. Zn²⁺ in carbonic anhydrase.'],['Competitive inhibitor','A molecule with a similar shape to the substrate that binds to the active site, blocking substrate binding.'],['Non-competitive inhibitor','A molecule that binds to an allosteric site, changing the shape of the active site so the substrate cannot bind.'],['End-product inhibition','The final product of a metabolic pathway inhibits an enzyme earlier in the pathway: negative feedback.']],
 q:[['What does catalase break down, and where?','Hydrogen peroxide into water and oxygen, inside cells (intracellular).'],['Where does trypsin work?','In the small intestine (extracellular), hydrolysing proteins.'],['Why does rate increase with temperature below the optimum?','More kinetic energy, more frequent collisions between enzyme and substrate, more enzyme–substrate complexes form.'],['Why does rate level off at high substrate concentrations?','All active sites are occupied; enzyme concentration becomes limiting.'],['How does pH affect enzymes?','H⁺ and OH⁻ ions affect charges on R groups, breaking ionic and hydrogen bonds, changing the active site shape.'],['Give an example of a cofactor and a coenzyme.','Cofactor: Cl⁻ for amylase. Coenzyme: NAD (from vitamin B₃).'],['Give an example of end-product inhibition.','ATP inhibits phosphofructokinase in glycolysis.'],['Why is initial rate measured?','At the start, substrate concentration is known and not yet reduced, so conditions are fair to compare.'],['What is a metabolic poison? Give an example.','A substance that inhibits enzymes in metabolism, e.g. cyanide inhibits cytochrome c oxidase.'],['Why are some enzymes produced as inactive precursors?','To prevent them damaging the cells that make them; activated where needed (e.g. pepsinogen to pepsin).']],
 m:[{q:'The rate of a reaction is 12 units at 25 °C and 26 units at 35 °C. What is Q₁₀?',o:['0.46','2.17','14','38'],a:1,e:'26 ÷ 12 = 2.17.'},
  {q:'Which statement describes a non-competitive inhibitor?',o:['It has the same shape as the substrate','Its effect is overcome by adding more substrate','It binds to an allosteric site and changes the shape of the active site','It is always irreversible'],a:2,e:'Non-competitive inhibitors bind away from the active site.'},
  {q:'Which enzyme is intracellular?',o:['Amylase','Trypsin','Catalase','Pepsin'],a:2,e:'Catalase breaks down hydrogen peroxide inside cells.'},
  {q:'Which bonds are broken when an enzyme is denatured by pH?',o:['Peptide bonds','Ionic and hydrogen bonds','Glycosidic bonds','Ester bonds'],a:1,e:'Changes in charge break ionic and hydrogen bonds in the tertiary structure.'},
  {q:'On a graph of rate against substrate concentration, what limits the rate at the plateau?',o:['Substrate concentration','Temperature','Enzyme concentration (all active sites full)','Product concentration'],a:2,e:'Adding substrate no longer increases the rate.'},
  {q:'Chloride ions increase the activity of amylase. They are:',o:['a coenzyme','a cofactor','a competitive inhibitor','a substrate'],a:1,e:'Inorganic ions that help enzymes are cofactors.'},
  {q:'Which model says the active site changes shape when the substrate binds?',o:['Lock and key','Induced fit','Fluid mosaic','Semi-conservative'],a:1,e:'Induced fit.'},
  {q:'Increasing substrate concentration reduces the effect of an inhibitor. The inhibitor is most likely:',o:['competitive','non-competitive','non-reversible','an end product'],a:0,e:'Substrate out-competes a competitive inhibitor for the active site.'},
  {q:'Which vitamin is used to make NAD?',o:['Vitamin C','Vitamin D','Vitamin B₃ (niacin)','Vitamin A'],a:2,e:'NAD is made from niacin.'},
  {q:'Why do enzymes speed up reactions?',o:['They raise the temperature','They lower the activation energy','They increase the substrate concentration','They provide energy'],a:1,e:'Enzymes lower activation energy.'}]},
'2.1.5':{t:[['Partially permeable','Allows some molecules through but not others.'],['Fluid mosaic model','The model of membrane structure: a phospholipid bilayer in which molecules move (fluid) with proteins scattered through it (mosaic).'],['Glycoprotein','A protein with a carbohydrate chain attached; acts as a receptor or antigen in membranes.'],['Glycolipid','A lipid with a carbohydrate chain attached; acts as a cell recognition marker.'],['Channel protein','An intrinsic protein forming a water-filled pore that lets specific ions or polar molecules diffuse through.'],['Carrier protein','An intrinsic protein that binds a specific molecule and changes shape to move it across the membrane.'],['Cell signalling','Communication between cells, often by a signal molecule binding to a complementary receptor.'],['Diffusion','The net movement of particles from a region of higher concentration to a region of lower concentration; passive.'],['Facilitated diffusion','Diffusion through channel or carrier proteins in a membrane; passive.'],['Active transport','Movement of molecules or ions against a concentration gradient using carrier proteins and energy from ATP.'],['Endocytosis','Bulk transport into a cell by the membrane folding round material to form a vesicle; needs ATP.'],['Exocytosis','Bulk transport out of a cell by vesicles fusing with the plasma membrane; needs ATP.'],['Water potential','A measure of the tendency of water molecules to move, in kPa; pure water is 0 kPa and solutions are negative.'],['Osmosis','The net movement of water molecules from a region of higher water potential to a region of lower water potential across a partially permeable membrane.'],['Turgid','A plant cell swollen with water, its cytoplasm pushing against the cell wall.'],['Plasmolysis','When a plant cell loses so much water that its membrane pulls away from the cell wall.'],['Lysis','The bursting of a cell, e.g. an animal cell in a solution of higher water potential.'],['Crenation','Shrinking and wrinkling of an animal cell that has lost water by osmosis.']],
 q:[['Give three roles of membranes.','Partially permeable barrier; site of chemical reactions; cell signalling (also compartmentalisation).'],['What is the role of cholesterol in membranes?','Regulates fluidity and stability; reduces permeability to water and ions.'],['Why can’t ions cross the phospholipid bilayer directly?','They are charged, so they cannot pass through the hydrophobic core.'],['How do drugs use membrane receptors?','They bind to receptors, either mimicking the natural signal or blocking it.'],['How does ethanol affect membranes?','It dissolves lipids, disrupting the bilayer and increasing permeability.'],['How does temperature above 40 °C affect membranes?','Proteins denature and the bilayer becomes very fluid, so permeability increases sharply.'],['What limits the rate of facilitated diffusion?','The concentration gradient and the number of channel or carrier proteins.'],['Describe how active transport works.','Molecule binds to carrier; ATP hydrolysed; carrier changes shape; molecule released on the other side.'],['What is phagocytosis?','Endocytosis of solid particles, e.g. a neutrophil engulfing a bacterium.'],['What is the water potential of pure water?','0 kPa.'],['What happens to a red blood cell in pure water?','Water enters by osmosis, it swells and bursts (haemolysis).'],['Why doesn’t a plant cell burst in pure water?','The cellulose cell wall resists expansion.']],
 m:[{q:'Which molecule can diffuse directly through the phospholipid bilayer?',o:['Glucose','Sodium ions','Oxygen','Amino acids'],a:2,e:'Small, non-polar molecules pass through the hydrophobic core.'},
  {q:'Cell X has ψ = −250 kPa and cell Y has ψ = −400 kPa. Which is correct?',o:['Water moves from Y to X','Water moves from X to Y','No water moves','Solutes move from Y to X by osmosis'],a:1,e:'Water moves from higher (less negative) to lower (more negative) water potential.'},
  {q:'Which process needs ATP?',o:['Osmosis','Facilitated diffusion','Exocytosis','Diffusion'],a:2,e:'Bulk transport and active transport need ATP.'},
  {q:'A plant cell is placed in a concentrated sugar solution. The cell becomes:',o:['turgid','lysed','plasmolysed','crenated'],a:2,e:'Water leaves the vacuole and the membrane pulls away from the wall.'},
  {q:'What is the function of glycoproteins in the plasma membrane?',o:['Regulate fluidity','Act as receptors and antigens for cell recognition','Form the hydrophobic core','Transport water'],a:1,e:'Glycoproteins act as receptors and markers.'},
  {q:'A 2 cm agar cube has a SA:V ratio of:',o:['1:1','2:1','3:1','6:1'],a:2,e:'SA = 24 cm², V = 8 cm³, so 3:1.'},
  {q:'What is the role of cholesterol in a membrane at high temperature?',o:['Increase fluidity','Reduce fluidity and stabilise the membrane','Act as a channel','Bind hormones'],a:1,e:'Cholesterol restricts the movement of phospholipids.'},
  {q:'Which of these is a passive process?',o:['Phagocytosis','Active transport','Facilitated diffusion','Exocytosis'],a:2,e:'Facilitated diffusion uses proteins but no ATP.'},
  {q:'Which best describes osmosis?',o:['Movement of solutes from high to low concentration','Movement of water from lower to higher water potential','Net movement of water from higher to lower water potential across a partially permeable membrane','Active uptake of water'],a:2,e:'Learn the full definition.'},
  {q:'Root hair cells contain many mitochondria because:',o:['they photosynthesise','they take up mineral ions by active transport','water enters by active transport','they store starch'],a:1,e:'Active transport needs ATP from respiration.'}]},
'2.1.6':{t:[['Cell cycle','The regulated sequence of events between one cell division and the next: interphase, mitosis and cytokinesis.'],['Interphase','The phase of the cell cycle when the cell grows and replicates its DNA (G1, S, G2).'],['Checkpoint','A control point in the cell cycle where conditions are checked before the cell proceeds.'],['Mitosis','Nuclear division producing two genetically identical nuclei with the same chromosome number as the parent.'],['Cytokinesis','Division of the cytoplasm to form two cells.'],['Chromatid','One of the two identical copies of a chromosome after DNA replication, joined at the centromere.'],['Centromere','The region where two sister chromatids are joined and where spindle fibres attach.'],['Meiosis','A reduction division producing four genetically different haploid cells.'],['Haploid','Having one set of chromosomes (n).'],['Diploid','Having two sets of chromosomes (2n), one from each parent.'],['Homologous chromosomes','A pair of chromosomes with the same genes at the same loci, one maternal and one paternal.'],['Crossing over','Exchange of DNA between non-sister chromatids of homologous chromosomes at chiasmata in prophase I.'],['Independent assortment','The random orientation of homologous pairs on the equator in metaphase I, giving different combinations of chromosomes in gametes.'],['Differentiation','The process by which a cell becomes specialised for a particular function.'],['Tissue','A group of similar cells working together to perform a specific function.'],['Organ','A group of different tissues working together to perform a particular function.'],['Organ system','A group of organs working together to perform a function.'],['Stem cell','An undifferentiated cell that can divide repeatedly and differentiate into specialised cells.'],['Totipotent','A stem cell that can differentiate into any cell type, including placental cells.'],['Pluripotent','A stem cell that can differentiate into any body cell type but not placental cells.'],['Multipotent','A stem cell that can differentiate into a limited range of related cell types.'],['Meristem','A region of dividing, undifferentiated cells in a plant, e.g. at root and shoot tips and the cambium.']],
 q:[['What happens in the S phase?','DNA is replicated.'],['What is checked at the G2 checkpoint?','That DNA has replicated correctly without damage and the cell is big enough to divide.'],['Describe prophase.','Chromosomes condense into two chromatids; nucleolus disappears; nuclear envelope breaks down; centrioles move to poles; spindle forms.'],['Describe anaphase of mitosis.','Centromeres divide; spindle fibres shorten, pulling sister chromatids to opposite poles.'],['How does cytokinesis differ in plant cells?','A cell plate forms from Golgi vesicles across the middle, becoming the new cell wall.'],['Give three uses of mitosis.','Growth, tissue repair, asexual reproduction.'],['What separates in anaphase I?','Homologous chromosomes.'],['What separates in anaphase II?','Sister chromatids.'],['How is an erythrocyte adapted?','Biconcave (large SA:V), no nucleus (more room for haemoglobin), flexible.'],['How is a sperm cell adapted?','Flagellum to swim, many mitochondria, acrosome with enzymes, haploid nucleus.'],['Give two features of ciliated epithelium.','Cilia that beat to move mucus; many mitochondria (and goblet cells nearby).'],['How are xylem vessels formed from meristem cells?','Cells elongate, lignin is deposited, cells die, end walls break down to form continuous hollow tubes.'],['Give two medical uses of stem cells.','Bone marrow transplants; repairing damaged tissue such as skin or heart muscle; treating neurological conditions.'],['How do you calculate the mitotic index?','Cells in mitosis ÷ total number of cells.']],
 m:[{q:'During which stage do chromosomes line up on the equator?',o:['Prophase','Metaphase','Anaphase','Telophase'],a:1,e:'Metaphase: chromosomes attached to spindle at the equator.'},
  {q:'A diploid cell has 20 chromosomes. How many chromosomes are in each cell after meiosis?',o:['5','10','20','40'],a:1,e:'Meiosis halves the number: 10.'},
  {q:'When does crossing over occur?',o:['Prophase I','Metaphase I','Anaphase II','Interphase'],a:0,e:'Homologous chromosomes pair and exchange DNA at chiasmata in prophase I.'},
  {q:'Which cell type has a multi-lobed nucleus?',o:['Erythrocyte','Neutrophil','Palisade cell','Guard cell'],a:1,e:'The lobed nucleus helps the neutrophil squeeze through capillary walls.'},
  {q:'In a root tip squash, 18 of 300 cells are in mitosis. What is the mitotic index?',o:['0.06','0.17','6','18'],a:0,e:'18 ÷ 300 = 0.06.'},
  {q:'Which stem cells are found in bone marrow?',o:['Totipotent','Pluripotent','Multipotent','None'],a:2,e:'Adult bone marrow stem cells are multipotent: they make blood cells.'},
  {q:'What is a tissue?',o:['A group of organs','A group of similar cells working together','A single specialised cell','A group of different tissues'],a:1,e:'Learn the definitions of tissue, organ and organ system.'},
  {q:'Which happens in anaphase of mitosis?',o:['Homologous chromosomes separate','Nuclear envelope reforms','Sister chromatids move to opposite poles','DNA replicates'],a:2,e:'Centromeres divide and chromatids are pulled apart.'},
  {q:'What is the main purpose of the G1 checkpoint?',o:['Check chromosomes are attached to spindles','Check the cell is big enough and DNA undamaged before replication','Check cytokinesis is complete','Check DNA has replicated'],a:1,e:'The G1 checkpoint decides whether the cell enters S phase.'},
  {q:'Which tissue is found in the walls of alveoli?',o:['Ciliated epithelium','Squamous epithelium','Cartilage','Smooth muscle'],a:1,e:'Thin squamous epithelium gives a short diffusion distance.'}]}
});

S.addMemo({
 cloze:[{id:'cz-enzyme',t:'2.1.4',title:'How an enzyme works',text:'Enzymes are [[globular]] proteins that act as biological catalysts by lowering the [[activation energy]] of a reaction. The [[tertiary]] structure creates an active site with a specific shape. A substrate with a [[complementary]] shape binds to form an [[enzyme-substrate|enzyme–substrate]] complex. In the [[induced fit]] model, the active site changes shape slightly as the substrate binds, putting strain on its bonds. Above the optimum temperature, [[hydrogen]] and ionic bonds break, the active site changes shape and the enzyme is [[denatured]].'},
  {id:'cz-inhib',t:'2.1.4',title:'Inhibitors',text:'A [[competitive]] inhibitor has a similar shape to the substrate and binds to the [[active site]]. Its effect can be reduced by increasing the [[substrate]] concentration. A [[non-competitive]] inhibitor binds to the [[allosteric]] site, which changes the shape of the active site so the substrate can no longer bind. In [[end-product]] inhibition, the product of a pathway inhibits an enzyme earlier in the pathway, which is an example of [[negative]] feedback.'},
  {id:'cz-osmosis',t:'2.1.5',title:'Osmosis and water potential',text:'Water potential is measured in [[kPa|kilopascals]]. Pure water has a water potential of [[0|zero]] kPa, and adding solutes makes it more [[negative]]. Osmosis is the net movement of water from a region of [[higher]] water potential to a region of [[lower]] water potential across a [[partially permeable]] membrane. An animal cell in pure water gains water and may burst (this is called [[lysis|haemolysis]]). A plant cell in a concentrated solution loses water and becomes [[plasmolysed]], with its membrane pulling away from the cell [[wall]].'},
  {id:'cz-active',t:'2.1.5',title:'Active transport',text:'Active transport moves molecules or ions [[against]] a concentration gradient. It uses [[carrier]] proteins and energy from the hydrolysis of [[ATP]]. The molecule binds to the carrier, ATP is hydrolysed to ADP and [[phosphate|Pi]], and the carrier changes [[shape]], releasing the molecule on the other side. Cells that do a lot of active transport have many [[mitochondria]].'},
  {id:'cz-meiosis',t:'2.1.6',title:'Meiosis and variation',text:'Meiosis produces [[four]] genetically different [[haploid]] cells. In prophase I, [[homologous]] chromosomes pair up and non-sister chromatids exchange sections of DNA at [[chiasmata]]: this is [[crossing over]]. In metaphase I, homologous pairs line up randomly on the equator: this is [[independent assortment]]. In anaphase I, [[homologous chromosomes]] separate; in anaphase II, sister [[chromatids]] separate.'}],
 order:[{id:'ord-mitosis',t:'2.1.6',title:'Mitosis and the cell cycle',steps:['G1: the cell grows and makes organelles and proteins','S phase: DNA replicates','G2: the cell grows and checks replicated DNA','Prophase: chromosomes condense and the nuclear envelope breaks down','Metaphase: chromosomes line up on the equator, attached to spindle fibres','Anaphase: centromeres divide and chromatids are pulled to opposite poles','Telophase: nuclear envelopes reform round each set of chromosomes','Cytokinesis: the cytoplasm divides into two cells']},
  {id:'ord-meiosis',t:'2.1.6',title:'Meiosis',steps:['DNA replicates in interphase','Prophase I: homologous chromosomes pair up and cross over','Metaphase I: homologous pairs line up randomly on the equator','Anaphase I: homologous chromosomes are pulled to opposite poles','Telophase I: two haploid cells form','Metaphase II: chromosomes line up individually on the equator','Anaphase II: centromeres divide and sister chromatids separate','Telophase II: four genetically different haploid cells form']},
  {id:'ord-enzyme',t:'2.1.4',title:'Enzyme action (induced fit)',steps:['Substrate collides with the active site','Substrate binds and an enzyme–substrate complex forms','The active site changes shape slightly round the substrate','Bonds in the substrate are strained and the activation energy is lowered','An enzyme–product complex forms','Products are released and the enzyme is free to be used again']},
  {id:'ord-squash',t:'2.1.6',title:'Root tip squash',steps:['Cut the tip of a growing root','Warm it in hydrochloric acid to separate the cells','Rinse and cut off the meristem at the very tip','Add stain such as toluidine blue','Add a coverslip and squash firmly','View at low power then high power','Count cells in each stage and calculate the mitotic index']}],
 sort:[{id:'srt-transport',t:'2.1.5',title:'Passive or active?',bins:['Passive (no ATP)','Active (needs ATP)'],items:[['Diffusion of oxygen into alveoli',0],['Osmosis into root hair cells',0],['Mineral ion uptake against a gradient',1],['Glucose through a carrier down its gradient',0],['Phagocytosis of bacteria',1],['Release of insulin by exocytosis',1],['Sodium–potassium pump',1],['Ions through channel proteins',0]]},
  {id:'srt-inhib',t:'2.1.4',title:'Competitive or non-competitive inhibitor?',bins:['Competitive','Non-competitive'],items:[['Binds to the active site',0],['Binds to the allosteric site',1],['Similar shape to the substrate',0],['Changes the shape of the active site',1],['Effect reduced by adding more substrate',0],['Effect not reduced by adding substrate',1],['Statins',0],['Organophosphate pesticides',1]]},
  {id:'srt-mitmei',t:'2.1.6',title:'Mitosis, meiosis or both?',bins:['Mitosis only','Meiosis only','Both'],items:[['Two divisions',1],['Daughter cells genetically identical',0],['Crossing over',1],['Spindle fibres form',2],['Four haploid cells',1],['Growth and repair',0],['Homologous chromosomes pair up',1],['Sister chromatids separate at some stage',2],['DNA replicates first',2],['Used in asexual reproduction',0]]},
  {id:'srt-cells',t:'2.1.6',title:'Match the adaptation to the cell',bins:['Erythrocyte','Root hair cell','Sperm cell','Palisade cell'],items:[['Biconcave disc shape',0],['No nucleus',0],['Long extension for a large surface area',1],['Many mitochondria for active uptake of ions',1],['Acrosome with digestive enzymes',2],['Flagellum',2],['Many chloroplasts',3],['Column-shaped to pack tightly near the leaf surface',3]]}]
});
})();
