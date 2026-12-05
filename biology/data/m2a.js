/* Module 2 (part 1): 2.1.1 Cell structure, 2.1.2 Biological molecules, 2.1.3 Nucleotides and nucleic acids */
(function(){
const S=window.SPEC;
const N2='Notes/OCR-A/2-Foundations-in-Biology/';

S.addTopic({id:'2.1.1',mod:2,as:true,title:'Cell structure',short:'Microscopes, magnification and resolution, organelles and their functions, protein secretion, the cytoskeleton, prokaryotes vs eukaryotes.',
spec:['(a) using microscopy to observe cells: light microscope, transmission electron microscope (TEM) and scanning electron microscope (SEM)','(b) preparing and examining slides; using an eyepiece graticule and stage micrometer','(c) staining in light microscopy, including differential staining','(d) drawing and annotating cells seen under the light microscope','(e) using and rearranging the magnification formula','(f) the difference between magnification and resolution for light, TEM and SEM','(g) ultrastructure of eukaryotic cells: nucleus, nucleolus, nuclear envelope, rough and smooth ER, Golgi apparatus, ribosomes, mitochondria, lysosomes, chloroplasts, plasma membrane, centrioles, cell wall, flagella and cilia','(h) interpreting photomicrographs and TEM and SEM images','(i) how organelles work together to produce and secrete proteins','(j) the cytoskeleton: mechanical strength, transport within cells, cell movement','(k) similarities and differences between prokaryotic and eukaryotic cells'],
pags:['pag1-1'],
pmt:[['PMT summary notes 2.1','2.1. Cell Structure.pdf'],['PMT mind map 2.1.1','2.1.1 Cell Structure.pdf']].map(([l,f],i)=>[l,N2+(i?'Mind-Maps/':'Summary/')+f]),
keys:['light microscope','transmission electron microscope|TEM','scanning electron microscope|SEM','magnification','resolution','graticule','stage micrometer','stain|staining','nucleus','nucleolus','nuclear envelope','rough endoplasmic reticulum|rough ER','smooth endoplasmic reticulum|smooth ER','Golgi','ribosome','mitochondria|mitochondrion','lysosome','chloroplast','plasma membrane|cell surface membrane','centriole','cell wall','cellulose','cilia','flagellum|flagella','vesicle','exocytosis','cytoskeleton','microtubule','microfilament','prokaryote|prokaryotic','eukaryote|eukaryotic','70S','80S','plasmid','peptidoglycan|murein'],
notes:String.raw`
## Why we need microscopes
Most cells are 10–100 µm across, far too small to see with the naked eye (which resolves about 0.1 mm = 100 µm). Organelles are smaller still: a ribosome is about 20 nm. Microscopes let us see them by **magnifying** the image and, more importantly, by **resolving** detail.

Units you must convert fluently: **1 mm = 1000 µm** and **1 µm = 1000 nm**.

## Magnification and resolution
- **Magnification** is how many times larger the image is than the real object.
- **Resolution** is the ability to distinguish two points that are close together as separate. It is the smallest distance between two points that can still be seen as two.

Magnifying a blurry image just gives a bigger blurry image, so resolution is what limits the detail you can see. Resolution is limited by the **wavelength** of the radiation used: you cannot resolve objects smaller than about half the wavelength. Light has a wavelength of 400–700 nm, so a light microscope cannot resolve anything closer than about 200 nm. Electrons have a much shorter wavelength, so electron microscopes resolve down to about 0.1–1 nm.

### The magnification formula
$$\text{magnification}=\dfrac{\text{size of image}}{\text{actual size}}$$
Rearrange as needed (I = A × M; A = I ÷ M). Always convert both sizes into the **same unit** first, usually µm.

> Worked example: actual size
> A mitochondrion is 30 mm long in an electron micrograph with a magnification of ×15 000. How long is it really?
> Image size = 30 mm = 30 000 µm.
> Actual size = 30 000 ÷ 15 000 = 2 µm.

> Worked example: magnification from a scale bar
> A scale bar labelled 10 µm is 25 mm long on the page.
> 25 mm = 25 000 µm. Magnification = 25 000 ÷ 10 = ×2500. Use the same value to work out the actual size of anything else in the image.

## Three kinds of microscope
| | Light microscope | Transmission electron microscope (TEM) | Scanning electron microscope (SEM) |
| How it works | Light passes through a thin specimen; glass lenses focus it | Electrons pass through a very thin section; electromagnets focus them | Electrons bounce off the surface of the specimen |
| Image | 2D, can be in colour | 2D, black and white (false-coloured later) | 3D surface view, black and white |
| Max useful magnification | about ×1500–2000 | about ×1 000 000 or more | about ×500 000 |
| Resolution | about 200 nm | about 0.1 nm (best) | about 1–20 nm |
| Living specimens? | Yes | No: specimen in a vacuum | No: specimen in a vacuum |
| Preparation | Simple: thin slice, stain | Complex: thin sections, stained with heavy metals | Complex: coated in a thin layer of metal |

Electron microscopes have a **better resolution** and higher magnification, so they show **ultrastructure** (the fine detail of organelles), but they are expensive, large, need a vacuum (so specimens are dead) and preparation can create **artefacts** (structures that are not really there).

## Preparing slides for the light microscope
- **Dry mount**: thin specimen (hair, pollen) placed on the slide, coverslip on top.
- **Wet mount**: specimen in a drop of water or stain; coverslip lowered at an angle with a mounted needle to avoid air bubbles. Used for living organisms and onion epidermis.
- **Squash**: soft tissue (root tip) pressed under the coverslip to spread cells into one layer.
- **Smear**: liquid sample (blood) spread across a slide with the edge of another slide.

### Staining
Most cell structures are colourless, so stains add **contrast**. Stains bind to particular chemicals:
- **Methylene blue** stains DNA, so nuclei show up (cheek cells).
- **Iodine** stains starch blue-black and gives contrast to plant cells.
- **Eosin** stains cytoplasm pink; **crystal violet** is used in the Gram stain for bacteria.
- **Differential staining** uses two or more stains so that different organelles or cell types take up different colours. The **Gram stain** separates bacteria into Gram-positive (purple, thick peptidoglycan wall) and Gram-negative (red, thin wall with an outer membrane).

### Measuring with a graticule
An **eyepiece graticule** is a scale with no units in the eyepiece. Calibrate it against a **stage micrometer** (a slide with divisions of known size, usually 10 µm) at each objective lens. Then measure cells in eyepiece units and convert. See PAG 1.1 in Practicals for the full method.

> Worked example: calibration
> At ×400, 40 eyepiece units line up with 10 micrometer divisions (10 × 10 µm = 100 µm).
> 1 eyepiece unit = 100 ÷ 40 = 2.5 µm. A cell 18 eyepiece units long is 18 × 2.5 = 45 µm.

### Biological drawings
Sharp pencil, clear continuous lines, no shading or colouring, draw what you see (not a textbook diagram), keep proportions correct, label lines ruled and not crossing, a title and the magnification.

## Eukaryotic cell ultrastructure
Eukaryotic cells (animals, plants, fungi, protoctists) have a **nucleus** and **membrane-bound organelles**. Learn each structure with its function.

@@ animal-cell

| Organelle | Structure | Function |
| Nucleus | Surrounded by a double membrane, the **nuclear envelope**, with **nuclear pores**. Contains **chromatin** (DNA wound round histone proteins). | Holds the genetic material; controls the cell’s activities by controlling which proteins are made. mRNA leaves through the pores. |
| Nucleolus | Dense region inside the nucleus | Makes ribosomal RNA (rRNA) and assembles ribosomes |
| Rough endoplasmic reticulum (RER) | System of flattened membrane sacs (cisternae) studded with ribosomes, continuous with the nuclear envelope | Proteins made on its ribosomes are folded and transported inside it |
| Smooth endoplasmic reticulum (SER) | Membrane sacs with no ribosomes | Makes and stores lipids (including steroids) and carbohydrates |
| Golgi apparatus | Stack of flattened, curved membrane sacs with vesicles | Modifies proteins (e.g. adds carbohydrates to make glycoproteins), packages them into vesicles, makes lysosomes |
| Ribosomes | Two subunits of rRNA and protein, no membrane. 80S in eukaryotic cytoplasm. Free or on RER. | Site of protein synthesis (translation) |
| Mitochondria | Double membrane; inner membrane folded into **cristae**; fluid **matrix** with its own circular DNA and 70S ribosomes | Site of aerobic respiration, producing ATP |
| Lysosomes | Vesicles containing hydrolytic enzymes (lysozymes) | Break down worn-out organelles and pathogens taken in by phagocytosis |
| Centrioles | Two hollow cylinders of microtubules at right angles (not in most plant cells) | Organise the spindle fibres in cell division; form the base of cilia and flagella |
| Plasma (cell surface) membrane | Phospholipid bilayer with proteins | Controls what enters and leaves; cell signalling |
| Cilia and flagella | Extensions of the membrane containing microtubules in a 9 + 2 arrangement | Cilia beat to move substances along a surface (mucus in airways); a flagellum moves the whole cell (sperm) |

Plant cells also have:

@@ plant-cell

- a **cellulose cell wall**, which is freely permeable and gives strength and support, stopping the cell bursting when it takes in water
- **chloroplasts**: double membrane, stacks of thylakoids called **grana**, fluid **stroma**, their own DNA and 70S ribosomes; the site of photosynthesis
- a large permanent **vacuole** surrounded by a membrane called the **tonoplast**, containing cell sap; keeps the cell turgid
- **plasmodesmata**: channels through the cell walls linking the cytoplasm of neighbouring cells.

Fungi have cell walls made of **chitin**, not cellulose, and no chloroplasts.

! In exam answers about the nucleus, say it “contains the genetic material (DNA) which codes for proteins” rather than “controls the cell”. For mitochondria, say “site of aerobic respiration, producing ATP”: “makes energy” scores nothing, because energy cannot be made.

## How organelles work together to make and secrete a protein
Cells that secrete enzymes or hormones (e.g. pancreatic cells making insulin) have lots of RER, Golgi and mitochondria. The pathway is:
1. The gene is transcribed into **mRNA** in the nucleus; mRNA leaves through a **nuclear pore**.
2. **Ribosomes on the rough ER** translate the mRNA into a polypeptide.
3. The polypeptide moves into the **RER cisternae**, where it is folded and may be modified.
4. It is carried to the **Golgi apparatus** in a **transport vesicle**, which fuses with the Golgi.
5. The Golgi **modifies** the protein (e.g. adds carbohydrate) and **packages** it into **secretory vesicles**.
6. The vesicles move to the plasma membrane along the cytoskeleton, fuse with it and release the protein by **exocytosis**.
7. **Mitochondria** provide the ATP needed for protein synthesis, vesicle transport and exocytosis.

## The cytoskeleton
A network of protein fibres running through the cytoplasm:
- **Microfilaments** (actin, about 7 nm) allow cell movement and cytokinesis.
- **Microtubules** (tubulin, about 25 nm, hollow) form the spindle in cell division, cilia and flagella, and act as tracks for moving vesicles and organelles. Motor proteins (such as kinesin and dynein) “walk” along them using ATP.
- **Intermediate filaments** give mechanical strength and hold organelles in place.

So the cytoskeleton gives **mechanical strength**, **transports** materials within the cell and enables **cell movement**.

## Prokaryotic cells
@@ prokaryote

Prokaryotes (bacteria and archaea) are much smaller (1–5 µm) and simpler.
| Feature | Prokaryotic cell | Eukaryotic cell |
| Nucleus | None: one circular DNA molecule free in the cytoplasm (nucleoid) | DNA in a nucleus with a nuclear envelope |
| DNA | Circular, not associated with histones; may have small loops called **plasmids** | Linear chromosomes wound round histones |
| Membrane-bound organelles | None | Mitochondria, ER, Golgi, lysosomes, chloroplasts (plants) |
| Ribosomes | Smaller, **70S** | Larger, **80S** (70S in mitochondria and chloroplasts) |
| Cell wall | Made of **peptidoglycan** (murein) | Cellulose (plants), chitin (fungi), none (animals) |
| Size | 0.5–5 µm | 10–100 µm |
| Cell division | Binary fission | Mitosis or meiosis |
| Other | May have a capsule, pili, flagella with a different structure | Cilia and flagella with 9 + 2 microtubules |

Both have a plasma membrane, cytoplasm, ribosomes and DNA, and both make proteins in the same way. Mitochondria and chloroplasts look like prokaryotes (70S ribosomes, circular DNA, double membrane), which is evidence that they evolved from bacteria taken in by early eukaryotic cells (endosymbiosis).

## Interpreting micrographs
- TEM images: flat, very detailed sections. Identify organelles by shape: double membrane with folds (mitochondrion), stacks inside a double membrane (chloroplast), dotted membranes (RER), dark circle in a large round structure (nucleolus).
- SEM images: 3D surfaces, e.g. the shape of red blood cells or pollen grains, but no internal detail.
- If a question asks you to identify a cell as prokaryotic or eukaryotic, look for a nucleus and membrane-bound organelles.

? Why can an electron microscope see ribosomes but a light microscope cannot? :: Ribosomes (about 20 nm) are smaller than the resolution of a light microscope (about 200 nm), which is limited by the wavelength of light. Electrons have a much shorter wavelength, giving a much higher resolution.
? A cell is 40 µm across. A drawing of it is 80 mm across. What is the magnification? :: 80 mm = 80 000 µm; 80 000 ÷ 40 = ×2000.
? Name three organelles a pancreatic cell would have lots of, and why. :: Rough ER (to make and fold the enzymes), Golgi apparatus (to modify and package them into vesicles) and mitochondria (to provide ATP for synthesis and exocytosis).
? Give two structures found in both prokaryotic cells and mitochondria. :: 70S ribosomes and circular DNA.
`,
mnem:[['Protein secretion: “Never Run Round Going Very Slowly; Exit!”','<b>N</b>ucleus (mRNA) → <b>R</b>ibosomes → <b>R</b>ough ER → <b>G</b>olgi → <b>V</b>esicle → <b>S</b>urface membrane → <b>E</b>xocytosis.'],['Magnification triangle “I AM”','<b>I</b>mage on top, <b>A</b>ctual × <b>M</b>agnification below. Cover the one you want: I = A × M, A = I ÷ M, M = I ÷ A.'],['Prokaryotes: “No Nucleus, No Nonsense”','No nucleus and no membrane-bound organelles; small 70S ribosomes; circular DNA and plasmids; peptidoglycan wall.'],['Microscope ranking: “Tiny Tim Sees Little”','Resolution best to worst: <b>T</b>EM (0.1 nm) → <b>S</b>EM (a few nm) → <b>L</b>ight (200 nm).']]
});

S.addTopic({id:'2.1.2',mod:2,as:true,title:'Biological molecules',short:'Water, carbohydrates, lipids, proteins, inorganic ions, the food tests, colorimetry and chromatography.',
spec:['(a) hydrogen bonding in water and how water’s properties make it a solvent, transport medium, coolant and habitat','(b) monomers and polymers; condensation and hydrolysis','(c) the elements in carbohydrates, lipids, proteins and nucleic acids','(d) the ring structures of α- and β-glucose (hexose) and ribose (pentose)','(e) making and breaking glycosidic bonds: sucrose, lactose, maltose and polysaccharides','(f) the structure of starch (amylose and amylopectin), glycogen and cellulose','(g) how the structures of glucose, starch, glycogen and cellulose relate to their functions','(h) triglycerides and phospholipids; saturated and unsaturated fatty acids','(i) making and breaking ester bonds','(j) how triglycerides, phospholipids and cholesterol suit their functions','(k) the general structure of an amino acid','(l) making and breaking peptide bonds','(m) primary, secondary, tertiary and quaternary structure, and the bonds involved','(n) globular proteins: haemoglobin (a conjugated protein), insulin and a named enzyme','(o) fibrous proteins: collagen, keratin and elastin','(p) key inorganic ions and their roles','(q) the biuret, Benedict’s, iodine and emulsion tests','(r) quantitative methods, including colorimetry','(s) paper and thin layer chromatography and Rf values'],
pags:['pag9-1','pag5-1','pag6-1'],
pmt:[['PMT summary notes 2.2','Summary/2.2. Biological Molecules.pdf'],['PMT mind map 2.1.2','Mind-Maps/2.1.2 Biological Molecules.pdf']].map(([l,f])=>[l,N2+f]),
keys:['hydrogen bond','polar|dipole','solvent','specific heat capacity','latent heat of vaporisation','cohesion','monomer','polymer','condensation','hydrolysis','glycosidic bond','alpha glucose|α-glucose','beta glucose|β-glucose','ribose','hexose','pentose','maltose','sucrose','lactose','amylose','amylopectin','glycogen','cellulose','microfibril','triglyceride','ester bond','glycerol','fatty acid','saturated','unsaturated','phospholipid','hydrophilic','hydrophobic','cholesterol','amino acid','peptide bond','R group','primary structure','secondary structure|alpha helix|α-helix','tertiary structure','quaternary structure','disulfide bond|disulphide bond','ionic bond','globular','fibrous','haemoglobin','prosthetic group','collagen','keratin','elastin','Benedict','biuret','iodine','emulsion','colorimeter|colorimetry','chromatography','Rf'],
notes:String.raw`
## Water
### Why water forms hydrogen bonds
A water molecule (H₂O) has two hydrogen atoms covalently bonded to an oxygen atom. Oxygen attracts the shared electrons more strongly, so the oxygen end is slightly negative (δ−) and the hydrogen ends are slightly positive (δ+). The molecule is **polar** (a dipole). The δ+ hydrogen of one molecule is attracted to the δ− oxygen of another: this weak attraction is a **hydrogen bond**. Each bond is weak, but there are huge numbers of them, so together they give water its special properties.

### Properties of water and why they matter
| Property | Caused by | Why it matters to living things |
| Good **solvent** | Polar molecules surround ions and other polar molecules and separate them | Reactions happen in solution in the cytoplasm; substances dissolve to be transported |
| **Transport medium** | Solvent, and cohesion lets it flow | Blood plasma carries glucose, ions and urea; xylem carries water and minerals |
| High **specific heat capacity** | Lots of energy is needed to break hydrogen bonds before the temperature rises | Temperature of cells, bodies and water habitats stays stable; good for enzymes |
| High **latent heat of vaporisation** | Lots of energy needed to separate molecules into vapour | Evaporation of sweat or transpiration has a big **cooling** effect |
| **Cohesion** (molecules stick together) and **adhesion** (stick to other surfaces) | Hydrogen bonding | Columns of water are pulled up the xylem; capillary action |
| High **surface tension** | Cohesion at the surface | Small invertebrates (pond skaters) can live on the surface |
| **Ice is less dense than water** | Hydrogen bonds hold molecules in an open lattice | Ice floats and insulates the water below, so organisms survive winter: a stable **habitat** |
| Reactant | | Hydrolysis reactions; photosynthesis |

The spec asks you to use examples from **prokaryotes and eukaryotes**: for example, bacteria live in water films in soil and take in dissolved nutrients across their membrane; water is the medium for all metabolic reactions in both.

## Monomers, polymers, condensation and hydrolysis
A **monomer** is a small unit that joins with others to form a **polymer**: monosaccharides → polysaccharides; amino acids → polypeptides; nucleotides → polynucleotides.
- **Condensation**: two molecules join, forming a covalent bond and **releasing a molecule of water**.
- **Hydrolysis**: a covalent bond is broken by **adding a molecule of water**.

| Molecule | Elements |
| Carbohydrates | C, H, O |
| Lipids | C, H, O (phospholipids also P) |
| Proteins | C, H, O, N, S |
| Nucleic acids | C, H, O, N, P |

## Carbohydrates
### Monosaccharides
Single sugar units, general formula (CH₂O)n. **Hexoses** have six carbons (glucose, fructose, galactose); **pentoses** have five (ribose in RNA, deoxyribose in DNA).

**Glucose** (C₆H₁₂O₆) exists as a ring with two forms that differ only at carbon 1:
- **α-glucose**: the OH on carbon 1 is **below** the ring.
- **β-glucose**: the OH on carbon 1 is **above** the ring.

This tiny difference changes the shape of the polymers they make. Glucose is small and soluble, so it is easily transported, and it is the main respiratory substrate.

**Ribose** is a pentose with a five-membered ring (four carbons and one oxygen in the ring, carbon 5 sticking out).

### Disaccharides and the glycosidic bond
Two monosaccharides join by condensation, forming a **glycosidic bond**.
| Disaccharide | Made from | Found in |
| Maltose | α-glucose + α-glucose | Germinating seeds; product of starch digestion |
| Sucrose | α-glucose + fructose | Transported in phloem; table sugar |
| Lactose | β-galactose + α-glucose (or galactose + glucose) | Milk |

Between carbon 1 of one glucose and carbon 4 of another is a **1,4 glycosidic bond**. Hydrolysis breaks it again (by boiling with acid, or by enzymes such as maltase).

### Polysaccharides
| | Starch: amylose | Starch: amylopectin | Glycogen | Cellulose |
| Monomer | α-glucose | α-glucose | α-glucose | β-glucose |
| Bonds | 1,4 only | 1,4 and 1,6 | 1,4 and many more 1,6 | 1,4, alternate monomers flipped 180° |
| Shape | Unbranched chain that coils into a **helix** held by hydrogen bonds | **Branched** | **Very highly branched**, compact | **Straight** unbranched chains |
| Found in | Plants (energy store) | Plants (energy store) | Animals and fungi (energy store), liver and muscle | Plant cell walls |

How structure fits function:
- **Starch and glycogen are insoluble**, so they do not affect the water potential of the cell (no water moves in by osmosis) and do not diffuse out.
- **Amylose** coils into a compact helix, so lots of glucose is stored in a small space.
- **Branching** (amylopectin, and even more in glycogen) gives many free ends where enzymes can add or remove glucose quickly. Animals are more active than plants, so glycogen’s extra branching allows rapid release of glucose for respiration.
- **Cellulose**: because each β-glucose is flipped, the chain is straight. Many chains lie side by side, joined by **hydrogen bonds** between them, forming **microfibrils**; microfibrils bundle into **macrofibrils**, which are very strong. This gives the cell wall high **tensile strength**, so plant cells do not burst when turgid. Most animals cannot digest cellulose because they lack the enzyme cellulase.

## Lipids
Lipids are non-polar (insoluble in water) molecules containing C, H and O.

### Triglycerides
A triglyceride is one **glycerol** joined to **three fatty acids** by three condensation reactions, forming three **ester bonds** and releasing three water molecules. Hydrolysis (by lipase, or boiling with acid or alkali) breaks the ester bonds.

A **fatty acid** is a hydrocarbon chain with a carboxyl group (–COOH) at one end.
- **Saturated** fatty acids have no C=C double bonds: the chain is straight, so molecules pack closely and are solid at room temperature (animal fats).
- **Unsaturated** fatty acids have one (mono-) or more (poly-) C=C double bonds, which put **kinks** in the chain, so they cannot pack closely and are liquid at room temperature (oils).

Triglycerides suit their functions because:
- they contain lots of C–H bonds, so they release **more than twice as much energy per gram** as carbohydrates: an efficient **energy store**
- they are **insoluble**, so they do not affect water potential
- they have a low density and are stored under the skin as a **thermal insulator** and around organs for **protection**
- they release metabolic water when respired (useful for desert animals).

### Phospholipids
In a phospholipid, one fatty acid is replaced by a **phosphate group**. The phosphate “head” is charged, so it is **hydrophilic** (attracted to water); the two fatty acid “tails” are **hydrophobic** (repel water). In water, phospholipids form a **bilayer** with the heads facing the watery cytoplasm and tissue fluid and the tails facing inwards. This is the basis of all **cell membranes**, which are a barrier to water-soluble substances.

### Cholesterol
A lipid made of four carbon rings with a hydrocarbon tail and a small polar –OH group. It sits between phospholipids in membranes, binding to their tails, which **regulates membrane fluidity** and makes the membrane more stable. It is also used to make steroid hormones (testosterone, oestrogen) and vitamin D.

## Proteins
### Amino acids
Every amino acid has the same basic structure: a central carbon attached to an **amine group (–NH₂)**, a **carboxyl group (–COOH)**, a hydrogen atom and an **R group** (variable side chain). There are 20 different R groups, which give the 20 amino acids their different properties (some polar, some non-polar, some charged, and cysteine contains sulfur).

### Peptide bonds
Two amino acids join by condensation between the –COOH of one and the –NH₂ of the other, forming a **peptide bond** (–CO–NH–) and a **dipeptide**. Many amino acids joined form a **polypeptide**. Proteases hydrolyse peptide bonds.

### Four levels of structure
1. **Primary structure**: the sequence of amino acids in the polypeptide chain, held by peptide bonds. It is set by the gene and determines all the other levels.
2. **Secondary structure**: the chain coils into an **α-helix** or folds into a **β-pleated sheet**, held by **hydrogen bonds** between the –NH of one amino acid and the –C=O of another (in the backbone).
3. **Tertiary structure**: the helix or sheet folds further into a precise 3D shape, held by bonds between **R groups**:
   - **hydrogen bonds** (numerous, weak)
   - **ionic bonds** between oppositely charged R groups (broken by changes in pH)
   - **disulfide bonds** between the sulfur atoms of two cysteines (strong, covalent)
   - **hydrophobic and hydrophilic interactions**: non-polar R groups cluster in the middle away from water, polar ones face outwards.
4. **Quaternary structure**: more than one polypeptide chain joined together, sometimes with a non-protein **prosthetic group**. Example: haemoglobin.

Heat and extremes of pH break the bonds holding the tertiary structure, so the protein loses its shape and function: it is **denatured**.

### Globular proteins
Compact, roughly spherical, **soluble** in water because hydrophilic R groups are on the outside. They have metabolic roles:
- **Haemoglobin**: a **conjugated protein** (a protein with a **prosthetic group**). Four polypeptides (two α, two β), each with a **haem group** containing an **iron(II) ion (Fe²⁺)**, which binds oxygen. One molecule carries four O₂. Found in red blood cells; transports oxygen.
- **Insulin**: a hormone made of two polypeptide chains joined by disulfide bonds. Soluble, so it is transported in the blood; its precise shape fits the insulin receptors on target cells.
- **An enzyme**, e.g. **amylase** (hydrolyses starch to maltose) or **pepsin**: a specific tertiary structure gives an active site complementary to the substrate.

### Fibrous proteins
Long, strong, **insoluble** chains with a repetitive amino acid sequence; they have structural roles.
- **Collagen**: three polypeptide chains wound into a triple helix (a rope), with cross-links between molecules. Very high tensile strength: tendons, ligaments, skin, bone, artery walls.
- **Keratin**: many disulfide bonds make it strong and rigid: hair, nails, hooves, horns, the outer layer of skin.
- **Elastin**: cross-linked chains that can stretch and recoil: walls of arteries, alveoli and the bladder.

## Inorganic ions
| Ion | Symbol | Role |
| Calcium | Ca²⁺ | Nerve impulse transmission at synapses; muscle contraction; blood clotting; bones and teeth |
| Sodium | Na⁺ | Nerve impulses; co-transport of glucose in the gut and kidney; water reabsorption |
| Potassium | K⁺ | Nerve impulses (resting potential); stomatal opening |
| Hydrogen | H⁺ | Determines pH; chemiosmosis in respiration and photosynthesis |
| Ammonium | NH₄⁺ | Part of the nitrogen cycle; converted to nitrate by bacteria |
| Nitrate | NO₃⁻ | Taken up by plants to make amino acids and nucleotides |
| Hydrogencarbonate | HCO₃⁻ | Carries CO₂ in blood plasma; acts as a buffer |
| Chloride | Cl⁻ | Chloride shift in red blood cells; cofactor for amylase |
| Phosphate | PO₄³⁻ | Part of DNA, RNA, ATP and phospholipids |
| Hydroxide | OH⁻ | Affects pH |

## The food tests
| Test for | Method | Positive result |
| Reducing sugars (all monosaccharides, maltose, lactose) | Add equal volume of **Benedict’s reagent** and heat in a water bath at about 95 °C | Blue → green → yellow → orange → **brick-red precipitate** |
| Non-reducing sugars (sucrose) | If Benedict’s stays blue: boil a new sample with **dilute HCl** (hydrolyses glycosidic bonds), **neutralise** with sodium hydrogencarbonate, then do the Benedict’s test | Brick-red precipitate after hydrolysis |
| Starch | Add **iodine in potassium iodide** solution | Orange-brown → **blue-black** |
| Protein | Add **biuret reagent** (sodium hydroxide then copper(II) sulfate) | Blue → **purple/lilac** (detects peptide bonds) |
| Lipid | Shake with **ethanol**, then pour into water | **White cloudy emulsion** |

Benedict’s reagent contains blue copper(II) ions. Reducing sugars reduce them to copper(I) oxide, a red precipitate. The more sugar, the more precipitate, so the test is **semi-quantitative**. **Reagent test strips** (e.g. for glucose in urine) give a colour you compare to a chart.

## Quantitative tests: colorimetry
To measure the concentration of a reducing sugar:
1. Make a set of glucose solutions of known concentration (serial dilution).
2. Do the Benedict’s test on each in the same way (same volumes, time, temperature).
3. Filter off the precipitate, or let it settle, and measure the **absorbance** (or transmission) of the remaining blue solution in a **colorimeter** with a red filter.
4. Plot a **calibration curve** of absorbance against concentration.
5. Test the unknown in the same way and read its concentration from the curve.

More sugar → more Cu²⁺ used up → less blue left → lower absorbance. You could also measure the mass of precipitate.

## Chromatography
Chromatography separates the components of a mixture. There is a **stationary phase** (paper, or a thin layer of silica gel on a TLC plate) and a **mobile phase** (the solvent). Each substance has a different **solubility** in the solvent and a different **affinity** for the stationary phase, so they move up at different speeds.
1. Draw an origin line in **pencil**.
2. Spot a small, concentrated sample on it (build up with repeated small spots, drying between).
3. Stand in solvent below the origin, in a covered container.
4. Remove when the solvent front nears the top; mark the front immediately.
5. Calculate $R_f=\dfrac{\text{distance moved by solute}}{\text{distance moved by solvent}}$ and compare with known values. Colourless spots (amino acids) can be revealed with a locating agent such as ninhydrin.

TLC is faster and gives better separation than paper. Chromatography can separate amino acids, sugars, vitamins, pigments and nucleic acids.

> Worked example: Rf value
> The solvent front moved 9.2 cm from the origin. An amino acid spot moved 4.6 cm. Rf = 4.6 ÷ 9.2 = 0.50. Compare with a table of Rf values for that solvent to identify it.

! Exam favourite: explain how the structure of cellulose relates to its function. Say: β-glucose; alternate molecules inverted; straight unbranched chains; **hydrogen bonds between parallel chains**; form microfibrils; high tensile strength; prevents the cell bursting.

? Why is glycogen more branched than amylopectin? :: Animals have a higher metabolic rate, so they need glucose released quickly. More branches give more ends for enzymes to hydrolyse at the same time.
? What type of bond is broken when a disulfide bond in hair is broken by a perm lotion? :: A covalent bond between the sulfur atoms of two cysteine R groups.
? Why are triglycerides a better energy store than glycogen per gram? :: They have more C–H bonds, so release more energy when respired (about 38 kJ g⁻¹ vs 17 kJ g⁻¹), and are insoluble.
? A sample gives a negative Benedict’s test but a positive result after boiling with acid and neutralising. What does it contain? :: A non-reducing sugar such as sucrose.
`,
mnem:[['Food test colours: “Blue to Brick, Brown to Black, Blue to Purple, Cloudy is Fat”','Benedict’s blue → brick-red; iodine brown → blue-black; biuret blue → purple; emulsion test → white cloudy.'],['Protein bonds in the tertiary structure: “HIDH”','<b>H</b>ydrogen, <b>I</b>onic, <b>D</b>isulfide bonds, and <b>H</b>ydrophobic/hydrophilic interactions.'],['α vs β glucose: “ABBA”','<b>A</b>lpha: OH <b>B</b>elow carbon 1. <b>B</b>eta: OH <b>A</b>bove.'],['Disaccharides: “Malt Glue Glue, Sucky Glue Fruit, Lacky Glue Gal”','Maltose = glucose + glucose; sucrose = glucose + fructose; lactose = glucose + galactose.'],['Water’s properties: “SHC CATS”','<b>S</b>olvent, high <b>H</b>eat capacity, <b>C</b>ooling (latent heat), <b>C</b>ohesion, <b>A</b>dhesion, <b>T</b>ransport, <b>S</b>urface tension (and ice floats).'],['Fibrous protein trio: “C-K-E: Cables, Keratin hard, Elastic”','<b>C</b>ollagen = strong cables (tendons); <b>K</b>eratin = hard (hair, nails); <b>E</b>lastin = stretch and recoil (arteries).']]
});

S.addTopic({id:'2.1.3',mod:2,as:true,title:'Nucleotides and nucleic acids',short:'Nucleotides, ATP, the double helix, semi-conservative replication, the genetic code, transcription and translation.',
spec:['(a) the structure of a nucleotide; DNA vs RNA nucleotides; purines and pyrimidines; the pentose sugar','(b) making and breaking polynucleotides by forming and breaking phosphodiester bonds','(c) the structure of ADP and ATP as phosphorylated nucleotides','(d) the structure of DNA: complementary base pairing, antiparallel strands, the double helix; purifying DNA by precipitation','(e) semi-conservative replication, the roles of helicase and DNA polymerase, and random mutations','(f) the genetic code: triplet, non-overlapping, degenerate, universal','(g) transcription and translation: RNA polymerase, mRNA, tRNA and rRNA'],
pags:[],
pmt:[['PMT summary notes 2.3','Summary/2.3. Nucleotides and Nucleic Acids.pdf'],['PMT mind map 2.1.3','Mind-Maps/2.1.3 Nucleotides and Nucleic Acids.pdf']].map(([l,f])=>[l,N2+f]),
keys:['nucleotide','phosphate','deoxyribose','ribose','base|nitrogenous base','adenine','thymine','guanine','cytosine','uracil','purine','pyrimidine','phosphodiester bond','condensation','polynucleotide','complementary','hydrogen bond','antiparallel','double helix','ATP','ADP','semi-conservative','helicase','DNA polymerase','template','mutation','triplet|codon','non-overlapping','degenerate','universal','gene','transcription','RNA polymerase','mRNA|messenger RNA','tRNA|transfer RNA','anticodon','rRNA|ribosomal RNA','ribosome','translation','peptide bond','start codon','stop codon'],
notes:String.raw`
## Nucleotides: the monomers of nucleic acids
DNA (deoxyribonucleic acid) and RNA (ribonucleic acid) are polymers called **polynucleotides**. Each monomer, a **nucleotide**, has three parts:
1. a **phosphate group**
2. a **pentose sugar** (5 carbons): **deoxyribose** in DNA, **ribose** in RNA (deoxyribose has one fewer oxygen, an H instead of an OH on carbon 2)
3. a **nitrogenous (organic) base**.

### The bases
- **Purines** are larger, with **two rings**: **adenine (A)** and **guanine (G)**.
- **Pyrimidines** are smaller, with **one ring**: **cytosine (C)**, **thymine (T)** (DNA only) and **uracil (U)** (RNA only).

A purine always pairs with a pyrimidine, so the DNA double helix has a constant width.

| | DNA | RNA |
| Sugar | Deoxyribose | Ribose |
| Bases | A, T, G, C | A, U, G, C |
| Strands | Two (double helix) | One |
| Length | Very long | Much shorter |
| Types | One | mRNA, tRNA, rRNA |

## Phosphodiester bonds
Nucleotides join by **condensation** between the **phosphate group of one nucleotide** and the **sugar (carbon 3) of the next**, forming a **phosphodiester bond** and releasing water. This builds a **sugar-phosphate backbone** with the bases sticking out. Hydrolysis breaks the bonds.

The two ends of a strand are different: the **5′ end** has a free phosphate on carbon 5 of the sugar; the **3′ end** has a free OH on carbon 3.

## ATP and ADP
**Adenosine triphosphate (ATP)** is a phosphorylated nucleotide: **adenine + ribose + three phosphate groups**. **ADP** (adenosine diphosphate) has two phosphates.

ATP is the cell’s **immediate source of energy**. Hydrolysis of ATP to ADP + Pi (inorganic phosphate), catalysed by **ATP hydrolase**, releases energy in a small, manageable amount that can be used directly by reactions. ATP is re-made from ADP + Pi by **ATP synthase** in respiration and photosynthesis (a condensation reaction).

ATP is a good energy currency because it releases energy in small amounts, in a single step, is soluble and easily transported, and can be quickly re-made. It cannot be stored in large amounts, which is why cells constantly regenerate it. Pi can also be added to other molecules (phosphorylation) to make them more reactive.

## The structure of DNA
@@ dna

- Two polynucleotide strands are held together by **hydrogen bonds** between **complementary base pairs**: **A with T** (two hydrogen bonds) and **G with C** (three hydrogen bonds).
- The strands are **antiparallel**: they run in opposite directions, one 5′→3′, the other 3′→5′.
- The two strands twist round each other to form a **double helix**.
- The sugar-phosphate backbones are on the outside, protecting the bases inside.

How the structure suits its function of storing genetic information:
- The **sequence of bases** carries the genetic code, and a very long molecule stores a huge amount of information.
- **Complementary base pairing** means each strand can act as a template for an exact copy.
- **Hydrogen bonds** are weak, so the strands separate easily for replication and transcription; but there are millions of them, so DNA is stable overall.
- The bases are protected inside the helix; the **phosphodiester backbone** is strong.

Because A pairs with T and G with C, in any DNA molecule %A = %T and %G = %C.

> Worked example: base percentages
> A DNA sample is 22% adenine. What percentage is cytosine?
> T = A = 22%, so A + T = 44%. G + C = 56%, so C = 28%.

### Purifying DNA by precipitation (practical)
1. Grind the tissue (e.g. onion, kiwi) with a solution of **detergent** (breaks down membranes, releasing DNA) and **salt** (helps DNA clump by neutralising charges, and breaks hydrogen bonds between DNA and water).
2. Filter, then add a **protease** to break down histone proteins bound to DNA.
3. Carefully pour **ice-cold ethanol** down the side so it forms a layer on top. DNA is insoluble in cold ethanol and **precipitates** as white strands at the boundary, which can be spooled on a glass rod.

## Semi-conservative DNA replication
DNA must be copied exactly before a cell divides, so each daughter cell gets a full set of genetic information.
1. The enzyme **DNA helicase** breaks the **hydrogen bonds** between the bases, unwinding the double helix and separating the two strands.
2. Each strand acts as a **template**.
3. Free **DNA nucleotides** in the nucleus are attracted to their **complementary bases** on each template strand (A to T, G to C) and hydrogen bonds form.
4. **DNA polymerase** joins the new nucleotides together by forming **phosphodiester bonds** (condensation reactions). It works in the 5′→3′ direction, so one strand is made continuously and the other in short fragments that are joined by **DNA ligase**.
5. Each new DNA molecule contains **one original strand and one new strand**: this is why it is called **semi-conservative**.

This conserves genetic information with great accuracy. DNA polymerase also proofreads the new strand. Occasionally an incorrect base is inserted, or a base is lost or added: a **mutation**. Mutations happen **randomly and spontaneously**; the rate is increased by mutagens such as UV light and some chemicals.

### Evidence: Meselson and Stahl
Bacteria were grown on heavy nitrogen (¹⁵N) so all their DNA was heavy, then moved to light nitrogen (¹⁴N). DNA was spun in a centrifuge to separate it by density.
- After **one** generation: all DNA was **intermediate** (one heavy, one light strand). This ruled out conservative replication.
- After **two** generations: half intermediate, half light. This ruled out dispersive replication and supported semi-conservative replication.

## The genetic code
A **gene** is a sequence of DNA bases that codes for the sequence of amino acids in a polypeptide (its primary structure). The code has four features:
- **Triplet**: three bases (a **codon** on mRNA) code for one amino acid. Four bases taken three at a time give 4³ = 64 combinations, enough for 20 amino acids.
- **Non-overlapping**: each base is read once, as part of only one triplet.
- **Degenerate**: most amino acids have more than one codon (64 codons, 20 amino acids). So some mutations make no difference to the protein.
- **Universal**: the same codon codes for the same amino acid in nearly all organisms. This is why genetic engineering works (a human gene works in a bacterium).

There is also a **start codon** (AUG, coding for methionine) and three **stop codons** that do not code for an amino acid and end translation.

## Protein synthesis
### Three types of RNA
- **Messenger RNA (mRNA)**: a single strand that is a complementary copy of a gene; carries the code from the nucleus to the ribosome.
- **Transfer RNA (tRNA)**: a single strand folded into a clover-leaf shape held by hydrogen bonds. It has an **anticodon** (three bases) at one end and an **amino acid binding site** at the other. Each tRNA carries one specific amino acid.
- **Ribosomal RNA (rRNA)**: forms the ribosome with proteins; catalyses peptide bond formation.

### Transcription (in the nucleus)
1. **RNA polymerase** binds to the DNA at the start of the gene. The hydrogen bonds between the two strands are broken and the DNA unwinds.
2. One strand, the **template strand** (antisense strand), is used.
3. Free **RNA nucleotides** pair with the complementary bases on the template (A–U, T–A, G–C, C–G).
4. RNA polymerase joins them with phosphodiester bonds, making a strand of **mRNA**.
5. At the end of the gene, RNA polymerase detaches; the DNA rewinds.
6. In eukaryotes, the mRNA is then edited (introns removed) and leaves the nucleus through a **nuclear pore**.

### Translation (at a ribosome in the cytoplasm)
1. The mRNA attaches to a **ribosome**, which reads it starting from the start codon.
2. A **tRNA** with the **complementary anticodon** brings its specific amino acid to the first codon. A second tRNA brings the next amino acid to the next codon.
3. A **peptide bond** forms between the two amino acids (condensation, catalysed by rRNA in the ribosome, using ATP).
4. The ribosome **moves along** the mRNA one codon; the first tRNA leaves and is reused (it picks up another amino acid).
5. This repeats until a **stop codon** is reached; the **polypeptide** is released.
6. The polypeptide then folds into its secondary and tertiary structures (in the RER and Golgi for secreted proteins).

> Worked example: from DNA to amino acids
> DNA template strand: TAC GGA TTT
> mRNA codons: AUG CCU AAA (complementary, U instead of T)
> tRNA anticodons: UAC GGA UUU (complementary to the codons)
> Using a codon table: Met – Pro – Lys.

! Exam wording: in transcription, RNA nucleotides join with **phosphodiester** bonds made by RNA polymerase; in translation, amino acids join with **peptide** bonds. Don’t mix them up. And “complementary base pairing between codon and anticodon” earns a mark in almost every translation question.

? Why is DNA replication described as semi-conservative? :: Each new DNA molecule is made of one strand from the original molecule and one newly synthesised strand.
? Give two differences between DNA and mRNA. :: DNA is double-stranded, mRNA single-stranded; DNA has deoxyribose, mRNA ribose; DNA has thymine, mRNA uracil; DNA is much longer.
? How many bases on mRNA are needed to code for a polypeptide of 150 amino acids? :: 450 (3 per amino acid), plus 3 for the stop codon = 453.
? Why can a base substitution have no effect on the protein? :: The code is degenerate: the new codon may code for the same amino acid.
`,
mnem:[['Purines: “Pure As Gold”','<b>Pur</b>ines are <b>A</b>denine and <b>G</b>uanine (two rings). So pyrimidines are C, T and U: “<b>CUT</b> the py”.'],['Base pairs: “Apple in the Tree, Car in the Garage”','A pairs with T (U in RNA), C pairs with G. G–C has 3 hydrogen bonds, A–T has 2.'],['Genetic code features: “The Nice Dog Understands”','<b>T</b>riplet, <b>N</b>on-overlapping, <b>D</b>egenerate, <b>U</b>niversal.'],['Replication enzymes: “Help, Please!”','<b>H</b>elicase unzips (breaks hydrogen bonds); DNA <b>P</b>olymerase builds phosphodiester bonds.'],['ATP = “A Rib Pi Pi Pi”','<b>A</b>denine + <b>Rib</b>ose + three phosphates. Drop one Pi → ADP + energy.']]
});

S.addCards({
'2.1.1':{t:[['Magnification','How many times larger the image is than the actual object.'],['Resolution','The ability to distinguish between two points that are close together as separate; the minimum distance at which two objects can be seen as separate.'],['Ultrastructure','The detailed structure of a cell as seen with an electron microscope.'],['Eyepiece graticule','A scale in the eyepiece, in arbitrary units, calibrated with a stage micrometer.'],['Differential staining','Using more than one stain so that different organelles or cell types are coloured differently.'],['Nucleus','Organelle surrounded by a nuclear envelope containing chromatin (DNA); holds the genetic material that codes for proteins.'],['Nucleolus','Region in the nucleus that makes rRNA and assembles ribosomes.'],['Rough endoplasmic reticulum','Membrane system with ribosomes on its surface; folds and transports proteins.'],['Smooth endoplasmic reticulum','Membrane system without ribosomes; synthesises and stores lipids and carbohydrates.'],['Golgi apparatus','Stack of membrane sacs that modifies proteins and packages them into vesicles; forms lysosomes.'],['Ribosome','Organelle made of rRNA and protein (80S in eukaryotes, 70S in prokaryotes); the site of protein synthesis.'],['Mitochondrion','Double-membraned organelle with cristae and a matrix; site of aerobic respiration producing ATP.'],['Lysosome','Vesicle containing hydrolytic enzymes that break down pathogens and old organelles.'],['Centriole','Hollow cylinder of microtubules involved in forming the spindle during cell division.'],['Cytoskeleton','Network of protein fibres (microfilaments, microtubules, intermediate filaments) giving strength, transport and movement.'],['Plasmid','Small circular loop of DNA in prokaryotes, separate from the main chromosome.'],['Prokaryotic cell','A cell with no nucleus and no membrane-bound organelles, with 70S ribosomes and circular DNA.'],['Eukaryotic cell','A cell with a nucleus and membrane-bound organelles, with 80S ribosomes.']],
 q:[['State the magnification formula.','Magnification = size of image ÷ actual size.'],['How many µm in 1 mm, and nm in 1 µm?','1000 µm in 1 mm; 1000 nm in 1 µm.'],['Why do electron microscopes have a higher resolution than light microscopes?','Electrons have a much shorter wavelength than light.'],['Give two disadvantages of electron microscopes.','Specimens must be dead (vacuum); complex preparation can cause artefacts; expensive and large; black and white images.'],['What type of image does an SEM produce?','A 3D image of the surface of the specimen.'],['What is the cell wall of a bacterium made of?','Peptidoglycan (murein).'],['What is the cell wall of a fungus made of?','Chitin.'],['What size are ribosomes in prokaryotes and in eukaryotic cytoplasm?','70S in prokaryotes; 80S in eukaryotic cytoplasm.'],['List the organelles involved in making and secreting a protein, in order.','Nucleus (mRNA), ribosomes on RER, RER, transport vesicle, Golgi apparatus, secretory vesicle, plasma membrane (exocytosis); mitochondria supply ATP.'],['Give three functions of the cytoskeleton.','Mechanical strength; transport of vesicles and organelles within the cell; cell movement (and cell division).'],['What is the arrangement of microtubules in a cilium?','9 + 2: nine pairs round the outside and two in the centre.'],['Why is a stain used in light microscopy?','To increase contrast so that colourless structures can be seen.']],
 m:[{q:'An image of a cell is 45 mm long. The magnification is ×1500. What is the actual length of the cell?',o:['0.03 µm','3 µm','30 µm','67.5 µm'],a:2,e:'45 mm = 45 000 µm; 45 000 ÷ 1500 = 30 µm.'},
  {q:'Which structure is found in a prokaryotic cell?',o:['Golgi apparatus','80S ribosomes','Plasmid','Nuclear envelope'],a:2,e:'Prokaryotes have plasmids and 70S ribosomes but no membrane-bound organelles.'},
  {q:'Which organelle modifies proteins and packages them into vesicles?',o:['Smooth ER','Golgi apparatus','Lysosome','Nucleolus'],a:1,e:'The Golgi apparatus modifies, packages and forms lysosomes.'},
  {q:'Which microscope could be used to observe living cells dividing?',o:['Light microscope','Transmission electron microscope','Scanning electron microscope','Any of them'],a:0,e:'Only the light microscope can view living specimens; electron microscopes need a vacuum.'},
  {q:'What limits the resolution of a light microscope?',o:['The number of lenses','The wavelength of light','The thickness of the slide','The power of the eyepiece'],a:1,e:'Resolution is limited by wavelength: about 200 nm for light.'},
  {q:'Which organelle would be most abundant in a cell that makes large amounts of steroid hormone?',o:['Rough ER','Smooth ER','Lysosomes','Centrioles'],a:1,e:'Smooth ER makes lipids, including steroids.'},
  {q:'A scale bar of 5 µm is 20 mm long. What is the magnification?',o:['×250','×400','×4000','×40 000'],a:2,e:'20 mm = 20 000 µm; 20 000 ÷ 5 = ×4000.'},
  {q:'Which feature is shared by mitochondria, chloroplasts and bacteria?',o:['80S ribosomes','Circular DNA','A cellulose wall','A nucleus'],a:1,e:'All have circular DNA and 70S ribosomes: evidence for endosymbiosis.'},
  {q:'Which part of the cytoskeleton forms the spindle in cell division?',o:['Microfilaments','Intermediate filaments','Microtubules','Cilia'],a:2,e:'Spindle fibres are microtubules organised by the centrioles.'},
  {q:'What is the function of the nucleolus?',o:['Making rRNA and ribosomes','Respiration','Storing lipids','Breaking down pathogens'],a:0,e:'The nucleolus makes ribosomal RNA and assembles ribosomes.'}]},
'2.1.2':{t:[['Hydrogen bond','A weak attraction between a slightly positive hydrogen atom and a slightly negative atom (usually oxygen or nitrogen) of another molecule or another part of the same molecule.'],['Monomer','A small molecule that can join with others to form a polymer.'],['Polymer','A large molecule made of many monomers joined together.'],['Condensation reaction','A reaction that joins two molecules with a covalent bond and releases a molecule of water.'],['Hydrolysis reaction','A reaction that breaks a covalent bond by adding a molecule of water.'],['Glycosidic bond','The covalent bond formed between two monosaccharides by condensation.'],['Hexose','A monosaccharide with six carbon atoms, e.g. glucose.'],['Pentose','A monosaccharide with five carbon atoms, e.g. ribose.'],['Reducing sugar','A sugar that can donate electrons to (reduce) another molecule, e.g. copper(II) in Benedict’s reagent; all monosaccharides and some disaccharides.'],['Ester bond','The bond formed between glycerol and a fatty acid by condensation.'],['Saturated fatty acid','A fatty acid with no carbon–carbon double bonds.'],['Unsaturated fatty acid','A fatty acid with one or more carbon–carbon double bonds, which put kinks in the chain.'],['Phospholipid','A lipid with a hydrophilic phosphate head and two hydrophobic fatty acid tails.'],['Peptide bond','The covalent bond formed between two amino acids by condensation.'],['Primary structure','The sequence of amino acids in a polypeptide chain.'],['Secondary structure','The coiling (α-helix) or folding (β-pleated sheet) of the chain, held by hydrogen bonds between backbone atoms.'],['Tertiary structure','The overall 3D folding of a polypeptide, held by hydrogen, ionic and disulfide bonds and hydrophobic interactions between R groups.'],['Quaternary structure','The arrangement of two or more polypeptide chains (and any prosthetic groups) in a protein.'],['Conjugated protein','A protein joined to a non-protein prosthetic group, e.g. haemoglobin with haem.'],['Prosthetic group','A non-protein group permanently attached to a protein and needed for its function.'],['Globular protein','A compact, roughly spherical, soluble protein with metabolic roles, e.g. enzymes, haemoglobin, insulin.'],['Fibrous protein','A long, insoluble, strong protein with a structural role, e.g. collagen, keratin, elastin.'],['Denaturation','Loss of a protein’s tertiary structure (and function) when the bonds holding it are broken by heat or extreme pH.'],['Rf value','Distance moved by a substance ÷ distance moved by the solvent front in chromatography.']],
 q:[['Why is water a good solvent?','It is polar, so its molecules surround and separate charged and polar solutes.'],['Why does water have a high specific heat capacity?','Lots of energy is needed to break hydrogen bonds between molecules before the temperature rises.'],['Why is ice floating important for aquatic life?','Ice insulates the water below so it does not freeze, keeping a habitat for organisms.'],['Which elements are found in proteins?','C, H, O, N and S.'],['Which two monomers make sucrose?','α-glucose and fructose.'],['Which bonds are found in amylopectin?','1,4 and 1,6 glycosidic bonds.'],['How are cellulose molecules held together in a microfibril?','By hydrogen bonds between parallel chains.'],['Why is starch suitable as a storage molecule?','Insoluble (no effect on water potential), compact (amylose helix), branched amylopectin gives ends for rapid hydrolysis.'],['Describe the structure of a triglyceride.','One glycerol joined to three fatty acids by ester bonds.'],['How does cholesterol affect membranes?','It regulates fluidity and makes the membrane more stable.'],['Describe the general structure of an amino acid.','A central carbon bonded to an amine group, a carboxyl group, a hydrogen atom and a variable R group.'],['What is the prosthetic group of haemoglobin?','Haem, containing an iron(II) ion (Fe²⁺).'],['How do you test for a non-reducing sugar?','Boil with dilute HCl, neutralise with sodium hydrogencarbonate, then heat with Benedict’s: brick-red precipitate.'],['What is the positive result of the biuret test?','Blue changes to purple (lilac).'],['How does a colorimeter measure reducing sugar concentration?','Measure absorbance of the solution left after the Benedict’s test and read concentration from a calibration curve.'],['Name the role of each ion: Ca²⁺, PO₄³⁻, HCO₃⁻.','Ca²⁺: nerve transmission, muscle contraction, clotting; PO₄³⁻: DNA, ATP, phospholipids; HCO₃⁻: CO₂ transport and buffering.']],
 m:[{q:'Which bond holds the secondary structure of a protein?',o:['Peptide bonds','Hydrogen bonds','Disulfide bonds','Ionic bonds between R groups'],a:1,e:'Hydrogen bonds between –NH and –C=O groups of the backbone hold the α-helix and β-sheet.'},
  {q:'What is released when three fatty acids join to glycerol?',o:['One water molecule','Two water molecules','Three water molecules','Three phosphate groups'],a:2,e:'Three condensation reactions form three ester bonds and release three water molecules.'},
  {q:'Which polysaccharide is made of β-glucose?',o:['Amylose','Amylopectin','Glycogen','Cellulose'],a:3,e:'Cellulose is β-glucose with alternate monomers inverted, giving straight chains.'},
  {q:'Which property of water explains why sweating cools the body?',o:['High specific heat capacity','High latent heat of vaporisation','Cohesion','It is a solvent'],a:1,e:'A lot of energy is taken from the skin to evaporate water.'},
  {q:'A protein loses its function when heated because:',o:['peptide bonds are hydrolysed','hydrogen and ionic bonds in the tertiary structure break','the primary structure changes','disulfide bonds form'],a:1,e:'Denaturation breaks the bonds holding the tertiary structure; the primary structure is unchanged.'},
  {q:'Which test would identify lipids?',o:['Biuret','Iodine','Ethanol emulsion','Benedict’s'],a:2,e:'Shake with ethanol and pour into water: a white emulsion forms.'},
  {q:'Which is a conjugated protein?',o:['Collagen','Keratin','Haemoglobin','Insulin'],a:2,e:'Haemoglobin has haem prosthetic groups.'},
  {q:'Which statement about glycogen is correct?',o:['It is found in plants','It has fewer branches than amylopectin','It is made of β-glucose','It is highly branched, allowing rapid hydrolysis'],a:3,e:'Glycogen is very highly branched α-glucose, the animal energy store.'},
  {q:'Which ion is a cofactor for amylase?',o:['Na⁺','Cl⁻','Ca²⁺','K⁺'],a:1,e:'Chloride ions are needed for amylase to work at its full rate.'},
  {q:'Spot X moved 2.4 cm and the solvent front moved 6.0 cm. What is the Rf?',o:['0.25','0.40','2.5','3.6'],a:1,e:'2.4 ÷ 6.0 = 0.40.'},
  {q:'Which property makes unsaturated fats liquid at room temperature?',o:['Ester bonds','Kinks caused by C=C double bonds','More hydrogen atoms','A phosphate head'],a:1,e:'Kinks stop the molecules packing closely.'},
  {q:'Which elements are found in nucleic acids but not in carbohydrates?',o:['N and P','S and N','P and S','Only N'],a:0,e:'Nucleic acids contain C, H, O, N and P.'}]},
'2.1.3':{t:[['Nucleotide','The monomer of nucleic acids, made of a phosphate group, a pentose sugar and a nitrogenous base.'],['Purine','A base with two rings: adenine and guanine.'],['Pyrimidine','A base with one ring: cytosine, thymine and uracil.'],['Phosphodiester bond','The bond between the phosphate of one nucleotide and the sugar of the next, formed by condensation.'],['Complementary base pairing','The specific pairing of bases by hydrogen bonds: A with T (or U in RNA) and G with C.'],['Antiparallel','Describes the two strands of DNA running in opposite directions (5′→3′ and 3′→5′).'],['ATP','Adenosine triphosphate: a nucleotide of adenine, ribose and three phosphates; the immediate source of energy in cells.'],['Semi-conservative replication','DNA replication in which each new molecule has one original strand and one new strand.'],['DNA helicase','The enzyme that breaks hydrogen bonds between bases, unwinding and separating DNA strands.'],['DNA polymerase','The enzyme that joins DNA nucleotides with phosphodiester bonds during replication.'],['Mutation','A change in the base sequence of DNA.'],['Gene','A sequence of DNA bases that codes for the amino acid sequence of a polypeptide (or a functional RNA).'],['Codon','A sequence of three bases on mRNA that codes for one amino acid.'],['Anticodon','A sequence of three bases on tRNA complementary to a codon on mRNA.'],['Degenerate code','Most amino acids are coded for by more than one codon.'],['Universal code','The same codons code for the same amino acids in almost all organisms.'],['Non-overlapping','Each base is part of only one triplet.'],['Transcription','Making an mRNA copy of a gene using the DNA template strand and RNA polymerase.'],['Translation','Making a polypeptide at a ribosome using the base sequence of mRNA.'],['RNA polymerase','The enzyme that joins RNA nucleotides to make mRNA during transcription.']],
 q:[['Name the three parts of a nucleotide.','Phosphate group, pentose sugar, nitrogenous base.'],['Which sugar is in RNA?','Ribose.'],['Which base is in RNA but not DNA?','Uracil.'],['How many hydrogen bonds join G and C?','Three (A–T has two).'],['Why does the DNA helix have a constant width?','A purine (two rings) always pairs with a pyrimidine (one ring).'],['What happens during DNA replication, step by step?','Helicase breaks hydrogen bonds and separates strands; each strand is a template; free nucleotides pair with complementary bases; DNA polymerase forms phosphodiester bonds.'],['What did Meselson and Stahl find after one generation in ¹⁴N?','All DNA was intermediate density, ruling out conservative replication.'],['How is DNA precipitated in the lab?','Break cells with detergent and salt, add protease, then add ice-cold ethanol so DNA precipitates.'],['Why is ATP a good immediate energy source?','Releases energy in small amounts in one step; soluble; quickly re-made.'],['What are the three types of RNA and their roles?','mRNA carries the code to the ribosome; tRNA brings specific amino acids; rRNA forms ribosomes and catalyses peptide bonds.'],['Where does transcription happen in a eukaryote?','In the nucleus.'],['What stops translation?','A stop codon on the mRNA, which does not code for an amino acid.']],
 m:[{q:'A DNA molecule contains 18% thymine. What percentage is guanine?',o:['18%','32%','36%','64%'],a:1,e:'A = T = 18% → 36%. G + C = 64%, so G = 32%.'},
  {q:'Which enzyme forms phosphodiester bonds during DNA replication?',o:['DNA helicase','DNA polymerase','RNA polymerase','ATP synthase'],a:1,e:'DNA polymerase joins adjacent nucleotides.'},
  {q:'The DNA template sequence is TAC. What is the tRNA anticodon?',o:['ATG','AUG','UAC','TAC'],a:2,e:'mRNA codon is AUG; the anticodon is complementary: UAC.'},
  {q:'Which feature of the genetic code means a mutation may not change the amino acid?',o:['Universal','Non-overlapping','Degenerate','Triplet'],a:2,e:'More than one codon codes for most amino acids.'},
  {q:'After two generations in ¹⁴N, Meselson and Stahl found:',o:['all heavy DNA','all intermediate DNA','half intermediate, half light','half heavy, half light'],a:2,e:'Each original strand ends up in an intermediate molecule; the rest are fully light.'},
  {q:'Which molecule contains ribose, adenine and two phosphate groups?',o:['ATP','ADP','A DNA nucleotide','AMP'],a:1,e:'ADP: adenosine diphosphate.'},
  {q:'Which bond is broken by DNA helicase?',o:['Phosphodiester','Peptide','Hydrogen','Glycosidic'],a:2,e:'Helicase breaks the hydrogen bonds between complementary bases.'},
  {q:'Where are peptide bonds formed in protein synthesis?',o:['In the nucleus','At the ribosome','In the Golgi','On the DNA'],a:1,e:'Translation happens at ribosomes.'},
  {q:'Which pair are both pyrimidines?',o:['Adenine and guanine','Cytosine and thymine','Adenine and thymine','Guanine and cytosine'],a:1,e:'Pyrimidines have one ring: C, T and U.'},
  {q:'How many different codons are possible?',o:['20','21','61','64'],a:3,e:'4 bases in groups of 3: 4³ = 64.'}]}
});

S.addMemo({
 cloze:[{id:'cz-secretion',t:'2.1.1',title:'Making and secreting a protein',text:'The gene is transcribed into [[mRNA]], which leaves the nucleus through a nuclear [[pore]]. [[Ribosomes]] on the rough endoplasmic reticulum translate it into a polypeptide, which is folded inside the [[rough ER|RER|rough endoplasmic reticulum]]. A transport [[vesicle]] carries the protein to the [[Golgi apparatus|Golgi]], where it is modified (for example, carbohydrate is added to make a [[glycoprotein]]) and packaged into secretory vesicles. These move along the [[cytoskeleton|microtubules]] to the plasma membrane, fuse with it and release the protein by [[exocytosis]]. [[Mitochondria]] supply the ATP for the process.'},
  {id:'cz-microscope',t:'2.1.1',title:'Magnification and resolution',text:'[[Magnification]] is how many times larger the image is than the real object. [[Resolution]] is the ability to distinguish two points close together as separate. The resolution of a light microscope is limited by the [[wavelength]] of light to about [[200]] nm. Electron microscopes have a better resolution because electrons have a much [[shorter]] wavelength. A [[transmission]] electron microscope gives a detailed 2D image of a thin section, while a [[scanning]] electron microscope gives a 3D image of the surface. Electron microscope specimens must be in a [[vacuum]], so they cannot be alive.'},
  {id:'cz-cellulose',t:'2.1.2',title:'Cellulose: structure and function',text:'Cellulose is a polymer of [[β-glucose|beta glucose|b-glucose]] joined by 1,4 [[glycosidic]] bonds. Alternate monomers are rotated [[180]]°, so the chains are [[straight|unbranched]]. Many chains lie parallel to each other, linked by [[hydrogen]] bonds, forming [[microfibrils]]. These give the cell wall high [[tensile]] strength, so the cell does not [[burst]] when it takes in water by osmosis.'},
  {id:'cz-protein',t:'2.1.2',title:'Levels of protein structure',text:'The [[primary]] structure is the sequence of amino acids, joined by [[peptide]] bonds. The secondary structure is an α-[[helix]] or β-pleated sheet held by [[hydrogen]] bonds. The [[tertiary]] structure is the 3D folding held by hydrogen bonds, [[ionic]] bonds, [[disulfide|disulphide]] bonds and hydrophobic interactions between [[R groups|R group]]. Proteins with more than one polypeptide chain, such as [[haemoglobin]], have a [[quaternary]] structure.'},
  {id:'cz-replication',t:'2.1.3',title:'Semi-conservative replication',text:'DNA [[helicase]] breaks the [[hydrogen]] bonds between complementary bases, so the double helix unwinds and the strands separate. Each strand acts as a [[template]]. Free DNA [[nucleotides]] are attracted to their complementary bases: adenine with [[thymine]] and guanine with [[cytosine]]. DNA [[polymerase]] joins adjacent nucleotides by forming [[phosphodiester]] bonds in [[condensation]] reactions. Each new molecule contains one original and one new strand, so replication is [[semi-conservative]].'},
  {id:'cz-transcription',t:'2.1.3',title:'Transcription and translation',text:'In transcription, [[RNA polymerase]] binds to DNA and the strands separate. RNA nucleotides pair with the complementary bases on the [[template]] strand, with [[uracil]] pairing with adenine. The mRNA leaves the nucleus and attaches to a [[ribosome]]. In translation, a tRNA molecule with a complementary [[anticodon]] brings a specific [[amino acid]] to each [[codon]]. A [[peptide]] bond forms between adjacent amino acids. The ribosome moves along the mRNA until it reaches a [[stop]] codon, and the polypeptide is released.'}],
 order:[{id:'ord-secretion',t:'2.1.1',title:'Protein secretion pathway',steps:['mRNA is made in the nucleus and leaves through a nuclear pore','mRNA is translated by ribosomes on the rough ER','The polypeptide is folded inside the rough ER','A transport vesicle carries it to the Golgi apparatus','The Golgi modifies and packages it into secretory vesicles','Vesicles move to the plasma membrane along microtubules','The vesicle fuses with the membrane and the protein is released by exocytosis']},
  {id:'ord-colorimetry',t:'2.1.2',title:'Finding sugar concentration by colorimetry',steps:['Make glucose solutions of known concentration by serial dilution','Add the same volume of Benedict’s reagent to each and heat for the same time','Remove the precipitate by filtering or centrifuging','Zero the colorimeter using distilled water with a red filter','Measure the absorbance of each solution','Plot a calibration curve of absorbance against concentration','Test the unknown the same way and read its concentration from the curve']},
  {id:'ord-replication',t:'2.1.3',title:'DNA replication',steps:['DNA helicase breaks the hydrogen bonds between bases','The double helix unwinds and the two strands separate','Each strand acts as a template','Free DNA nucleotides pair with complementary bases','DNA polymerase forms phosphodiester bonds between nucleotides','Two identical DNA molecules form, each with one old and one new strand']},
  {id:'ord-translation',t:'2.1.3',title:'Protein synthesis from gene to polypeptide',steps:['RNA polymerase binds to the gene and the DNA strands separate','RNA nucleotides pair with the template strand and are joined to form mRNA','mRNA leaves the nucleus through a nuclear pore','mRNA attaches to a ribosome at the start codon','tRNA with a complementary anticodon brings an amino acid','A peptide bond forms between adjacent amino acids','The ribosome moves along the mRNA codon by codon','A stop codon is reached and the polypeptide is released']}],
 sort:[{id:'srt-prokeuk',t:'2.1.1',title:'Prokaryote, eukaryote or both?',bins:['Prokaryotic only','Eukaryotic only','Both'],items:[['Peptidoglycan cell wall',0],['Plasmids',0],['70S ribosomes in the cytoplasm',0],['Nuclear envelope',1],['Mitochondria',1],['80S ribosomes',1],['Plasma membrane',2],['Ribosomes',2],['DNA',2],['Golgi apparatus',1],['Circular DNA free in cytoplasm',0],['Cytoplasm',2]]},
  {id:'srt-carbs',t:'2.1.2',title:'Starch, glycogen or cellulose?',bins:['Starch','Glycogen','Cellulose'],items:[['Made of β-glucose',2],['Amylose helix and branched amylopectin',0],['Very highly branched',1],['Forms microfibrils',2],['Energy store in plants',0],['Energy store in animals and fungi',1],['Hydrogen bonds between parallel chains',2],['Stored in liver and muscle',1],['Gives tensile strength to cell walls',2],['Stains blue-black with iodine',0]]},
  {id:'srt-proteins',t:'2.1.2',title:'Globular or fibrous protein?',bins:['Globular','Fibrous'],items:[['Haemoglobin',0],['Collagen',1],['Insulin',0],['Keratin',1],['Amylase',0],['Elastin',1],['Soluble in water',0],['Structural role',1],['Hydrophilic R groups on the outside',0],['Repetitive amino acid sequence',1]]},
  {id:'srt-dnarna',t:'2.1.3',title:'DNA, RNA or both?',bins:['DNA only','RNA only','Both'],items:[['Deoxyribose',0],['Ribose',1],['Thymine',0],['Uracil',1],['Adenine',2],['Double-stranded',0],['Phosphodiester bonds',2],['Three types: m, t and r',1],['Guanine and cytosine',2],['Usually single-stranded',1]]}]
});
})();
