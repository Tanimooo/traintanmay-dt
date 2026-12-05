/* Module 5 part B: 5.1.4 Hormonal communication, 5.1.5 Plant and animal responses, 5.2.1 Photosynthesis, 5.2.2 Respiration */
(function(){
const S=window.SPEC;
const N5='Notes/OCR-A/5-Communication-Homeostasis-and-Energy/';

S.addTopic({id:'5.1.4',mod:5,as:false,title:'Hormonal communication',short:'Endocrine glands and hormones, the adrenal glands, the pancreas, control of blood glucose, insulin secretion, and diabetes.',
spec:['(a) endocrine communication by hormones: secretion directly into the blood, target cells and tissues','(b) the structure and functions of the adrenal glands: hormones of the cortex and medulla','(c) (i) the histology of the pancreas; (ii) examining and drawing stained sections of the pancreas showing the endocrine tissue','(d) how blood glucose concentration is regulated: insulin and glucagon as negative feedback, the role of the liver, control of insulin secretion via potassium and calcium channels in β cells','(e) the differences between Type 1 and Type 2 diabetes mellitus','(f) the potential treatments for diabetes mellitus: insulin from genetically modified bacteria, stem cells'],
pags:[],
pmt:[['PMT summary notes 5.1','Summary/5.1. Communication and Homeostasis.pdf'],['PMT mind map 5.1.4','Mind-Maps/5.1.4 Hormonal Communication.pdf']].map(([l,f])=>[l,N5+f]),
keys:['endocrine gland','exocrine gland','hormone','target cell','receptor','steroid hormone','non-steroid hormone','first messenger','second messenger','adenylyl cyclase','cyclic AMP|cAMP','adrenal gland','adrenal cortex','adrenal medulla','glucocorticoids','cortisol','mineralocorticoids','aldosterone','androgens','adrenaline','noradrenaline','pancreas','acinar cells','pancreatic duct','islets of Langerhans','α cells|alpha cells','β cells|beta cells','insulin','glucagon','blood glucose','glycogenesis','glycogenolysis','gluconeogenesis','GLUT4','liver','negative feedback','ATP-sensitive potassium channels','depolarisation','voltage-gated calcium channels','exocytosis','diabetes mellitus','Type 1 diabetes','Type 2 diabetes','autoimmune','insulin resistance','hyperglycaemia','hypoglycaemia','genetically modified bacteria','stem cells','obesity','diet and exercise'],
notes:String.raw`
## Endocrine communication
The **endocrine system** uses **hormones** to communicate. A **hormone** is a chemical messenger secreted by an **endocrine gland** **directly into the blood**, which carries it around the body to **target cells** or tissues that have **complementary receptors** for it.

- **Endocrine glands** are **ductless**: they secrete hormones straight into the blood capillaries running through them (e.g. pituitary, thyroid, adrenal glands, islets of Langerhans in the pancreas, ovaries, testes).
- **Exocrine glands** secrete substances into **ducts**, which carry them to where they are needed (e.g. salivary glands, sweat glands, the enzyme-secreting part of the pancreas).

Hormonal responses are **slower** than nervous ones but are **long-lasting** and **widespread**.

### How hormones act on target cells
**Steroid hormones** (e.g. oestrogen, testosterone, cortisol) are **lipid-soluble**. They **pass through the cell membrane** and bind to receptors in the **cytoplasm or nucleus**, forming a hormone–receptor complex that acts as a **transcription factor**, switching genes on or off.

**Non-steroid (peptide or protein) hormones** (e.g. adrenaline, insulin, glucagon) are **not lipid-soluble**, so they cannot cross the membrane. They bind to **receptors on the cell surface membrane** and trigger a cascade inside the cell using a **second messenger**.

The action of **adrenaline** as an example of cell signalling:
1. **Adrenaline** (the **first messenger**) binds to a **specific receptor** on the cell surface membrane of a target cell (e.g. a liver cell).
2. This activates an enzyme in the membrane, **adenylyl cyclase**.
3. Adenylyl cyclase converts **ATP** into **cyclic AMP (cAMP)**, the **second messenger**.
4. cAMP activates enzymes (protein kinases) inside the cell, which cause a cascade of reactions, e.g. converting **glycogen to glucose** in liver cells.

One hormone molecule leads to many cAMP molecules, which activate many enzymes, so the signal is **amplified**.

## The adrenal glands
There are two **adrenal glands**, one on top of each kidney. Each has two parts with different functions.

### The adrenal cortex (outer layer)
Produces **steroid hormones** from cholesterol, which have long-term effects. It is controlled by hormones from the pituitary (ACTH). The cortex has three layers, producing:
- **Mineralocorticoids** (e.g. **aldosterone**): control the concentration of **sodium and potassium ions** in the blood, and so blood pressure. Aldosterone acts on the DCT and collecting duct, increasing Na⁺ reabsorption and K⁺ excretion.
- **Glucocorticoids** (e.g. **cortisol**): help control **carbohydrate metabolism** in the liver, raising blood glucose (e.g. by gluconeogenesis), especially in response to **stress**; also suppress the immune response.
- **Androgens** (small amounts of sex hormones): released in both males and females.

### The adrenal medulla (inner part)
Produces **non-steroid hormones**, released when the **sympathetic nervous system** is stimulated, e.g. in stress (the **fight or flight** response):
- **Adrenaline**: increases heart rate and stroke volume, increases breathing rate, dilates pupils, raises blood glucose (glycogen → glucose), dilates bronchioles, diverts blood to muscles and away from the gut (vasoconstriction and vasodilation), makes hairs stand up.
- **Noradrenaline**: works with adrenaline; increases heart rate, dilates pupils, widens airways, narrows blood vessels in non-essential organs (raising blood pressure).

## The pancreas
The pancreas lies below the stomach. It has two functions:
- **Exocrine**: most of the pancreas is made of **acinar cells**, arranged in small groups (**acini**) around tiny ducts. They secrete **digestive enzymes** (amylase, trypsinogen, lipase) into the **pancreatic duct**, which carries them to the small intestine (duodenum).
- **Endocrine**: scattered among the acini are the **islets of Langerhans**, small groups of cells that secrete hormones into the blood:
  - **α (alpha) cells** secrete **glucagon**
  - **β (beta) cells** secrete **insulin**.

### Histology
In a stained section, the **islets of Langerhans** appear as **lighter-stained, rounded clusters** of cells with many blood capillaries, surrounded by **darker-stained acinar tissue** arranged in groups around ducts. With special stains, α and β cells can be distinguished. When drawing, show the islet as a pale patch among the acini, with no shading, and label acini, islet and blood capillaries.

## Regulating blood glucose
The normal blood glucose concentration is about **90 mg per 100 cm³** of blood (4–6 mmol dm⁻³). It must be kept stable because:
- cells need a constant supply of glucose for **respiration** (especially brain cells, which can only use glucose)
- too much glucose lowers the **water potential** of the blood, drawing water out of cells by osmosis
- too little means cells cannot respire.

Blood glucose rises after eating carbohydrate. It falls after exercise or fasting. Glucose can also come from glycogenolysis and gluconeogenesis.

### Key processes in the liver
- **Glycogenesis**: making **glycogen from glucose** (lowers blood glucose).
- **Glycogenolysis**: breaking down **glycogen into glucose** (raises blood glucose).
- **Gluconeogenesis**: making **glucose from non-carbohydrates**, such as glycerol and amino acids (raises blood glucose).

### When blood glucose rises
1. The **β cells** in the islets of Langerhans detect the rise.
2. They secrete **insulin** into the blood.
3. Insulin binds to **specific receptors** on target cells: mostly **liver** and **muscle** cells, and fat (adipose) cells.
4. Effects:
   - Changes the tertiary structure of **glucose transporter proteins** (GLUT4) and causes more of them to be inserted into the cell membrane from vesicles, so **more glucose enters cells** (facilitated diffusion).
   - Activates enzymes that convert glucose to **glycogen** (**glycogenesis**) in liver and muscle cells.
   - Increases the **rate of respiration** of glucose.
   - Increases conversion of glucose to **fat** in adipose tissue.
   - Inhibits glucagon release.
5. Blood glucose **falls** back to normal. Insulin is broken down by the liver, so its effect is short-lived.

### When blood glucose falls
1. The **α cells** detect the fall.
2. They secrete **glucagon** into the blood.
3. Glucagon binds to **receptors** on **liver cells** only (muscle cells lack glucagon receptors). Like adrenaline, it works via **cAMP** as a second messenger.
4. Effects:
   - Activates enzymes that break down glycogen into glucose (**glycogenolysis**).
   - Increases **gluconeogenesis** from amino acids and glycerol.
   - Reduces the amount of glucose taken up and respired by liver cells (uses fatty acids instead).
5. Glucose is released into the blood, so blood glucose **rises** back to normal.

This is **negative feedback**: a change triggers responses that reverse it. Insulin and glucagon are **antagonistic** (they have opposite effects), giving finer control. **Adrenaline** also raises blood glucose (stimulating glycogenolysis and glucagon secretion) during stress or exercise.

### How insulin secretion is controlled in β cells
1. At normal blood glucose, **ATP-sensitive potassium ion channels** in the β cell membrane are **open**: K⁺ diffuses out, so the inside is negative (about −70 mV) and the cell is at rest.
2. When blood glucose rises, glucose enters the β cell through glucose transporters.
3. Glucose is **respired** (metabolised by glucokinase and glycolysis), so the concentration of **ATP rises** inside the cell.
4. ATP binds to the potassium channels and **closes** them.
5. K⁺ can no longer diffuse out, so it builds up inside: the inside becomes less negative (about −30 mV): the membrane **depolarises**.
6. Depolarisation opens **voltage-gated calcium ion channels**, and **Ca²⁺ ions diffuse into** the cell.
7. Ca²⁺ ions cause **vesicles containing insulin** to move to and fuse with the cell membrane, releasing insulin by **exocytosis**.

## Diabetes mellitus
**Diabetes mellitus** is a condition in which the body cannot control its blood glucose concentration. Blood glucose can rise very high after a meal (**hyperglycaemia**) and fall too low later (**hypoglycaemia**). Symptoms include glucose in the urine, high thirst, frequent urination, tiredness and weight loss.

| | Type 1 diabetes | Type 2 diabetes |
| Cause | The body **cannot produce insulin**: an **autoimmune** response destroys the **β cells** | The body produces insulin, but **cells no longer respond** to it properly (**insulin resistance**: receptors or glucose transporters don’t work), and β cells may make less insulin |
| Onset | Usually in **childhood** or young adults; sudden | Usually in **adults** over 40 (increasingly younger); gradual |
| Risk factors | Genetic predisposition; possibly a viral trigger | **Obesity**, **lack of exercise**, **diet** high in sugars and refined carbohydrates, age, family history, ethnicity (e.g. South Asian, African-Caribbean) |
| Treatment | **Insulin injections** (or an insulin pump) matched to diet and exercise; monitoring blood glucose; possibly pancreas or islet transplants | **Diet** (low sugar, low fat) and **exercise**, **weight loss**; then **drugs** (e.g. metformin) that increase insulin sensitivity or reduce glucose absorption; insulin injections if needed |

### Sources of insulin
- In the past, insulin was extracted from the pancreases of **pigs or cows**. Problems: not identical to human insulin (could cause allergic or immune reactions), supply depended on animals being slaughtered, ethical and religious objections.
- Today, insulin is made by **genetically modified bacteria**: the human insulin gene is inserted into bacteria (e.g. E. coli) using plasmid vectors; the bacteria are grown in fermenters and the insulin is purified. Advantages:
  - it is **identical to human insulin**, so it works faster and causes fewer reactions
  - it can be made **cheaply in large quantities**
  - it removes ethical and religious objections to using animals.

### Potential treatment: stem cells
**Stem cells** (e.g. embryonic stem cells, or induced pluripotent stem cells from the patient) could be grown and stimulated to **differentiate into β cells**, which could be implanted into the pancreas of a person with Type 1 diabetes to make insulin.
- Advantages: could be a **cure** (no injections); donor availability would not be a problem; cells made from the patient’s own cells would not be **rejected**.
- Concerns: still being researched; cells might divide uncontrollably and form **tumours**; the autoimmune response might destroy the new β cells too; ethical issues with embryonic stem cells.

! Glucagon and glycogen are easy to mix up. Glucag**on** is the hormone (it makes the liver turn glycogen “gone” into glucose). Glyco**gen** is the storage polysaccharide. Insulin acts on liver and muscle; glucagon acts only on liver.

? Why can’t insulin enter its target cells? :: It is a protein, so it is not lipid-soluble; it binds to receptors on the cell surface membrane.
? Why is adrenaline called the first messenger? :: It carries the signal to the cell and binds to a surface receptor, triggering production of cAMP (the second messenger) inside the cell.
? Explain how a rise in blood glucose causes insulin secretion. :: Glucose enters β cells and is respired, raising ATP; ATP closes K⁺ channels; the membrane depolarises; voltage-gated Ca²⁺ channels open; Ca²⁺ enters and triggers exocytosis of insulin vesicles.
? Give two advantages of insulin from GM bacteria. :: Identical to human insulin so fewer immune reactions; cheap and in large quantities; no ethical objections over animals.
`,
mnem:[['Glands: “Endo = Enters blood directly, Exo = Exits by a duct”','Endocrine glands are ductless; exocrine glands use ducts.'],['Adrenal cortex: “Salt, Sugar, Sex”','Mineralocorticoids (aldosterone: Na⁺/K⁺), glucocorticoids (cortisol: glucose), androgens (sex hormones).'],['Adrenal medulla: “Medulla = Mad panic”','Adrenaline and noradrenaline: fight or flight.'],['Islet cells: “β lowers, α raises: Beta Brings it down, Alpha Adds glucose”','β cells → insulin (lowers). α cells → glucagon (raises).'],['Liver words: “-genesis makes, -lysis breaks, neo- is new”','Glycogenesis: glucose → glycogen. Glycogenolysis: glycogen → glucose. Gluconeogenesis: glucose from new (non-carbohydrate) sources.'],['Insulin secretion: “Glucose In, ATP Up, K Closed, Depolarised, Calcium In, Exocytosis”','“Good Insulin Always Keeps Diabetes Clearly Excluded.”'],['Diabetes: “Type 1 = 1 problem: no insulin. Type 2 = 2 problems: resistant cells and lifestyle”','Type 1: autoimmune, injections. Type 2: insulin resistance, diet and exercise first.']]
});

S.addTopic({id:'5.1.5',mod:5,as:false,title:'Plant and animal responses',short:'Plant responses and hormones (auxin, gibberellin, abscisic acid, ethene), the nervous system and brain, reflexes, fight or flight, heart rate control, and muscle contraction.',
spec:['(a) (i) the types of plant responses: to abiotic stress and herbivory (chemical defences: alkaloids and pheromones; folding in response to touch), tropisms; (ii) practical investigations into phototropism and geotropism','(b) the roles of plant hormones: leaf loss in deciduous plants, seed germination, stomatal closure','(c) the experimental evidence for the role of auxins in apical dominance','(d) the experimental evidence for the role of gibberellin in stem elongation and seed germination','(e) practical investigations into the effect of plant hormones on growth','(f) the commercial use of plant hormones: ripening, rooting powders, hormonal weedkillers','(g) the organisation of the mammalian nervous system: central and peripheral; somatic and autonomic','(h) the structure of the human brain and the functions of its parts: cerebrum, cerebellum, medulla oblongata, hypothalamus, pituitary gland','(i) reflex actions: the knee jerk reflex and blinking; survival value','(j) the coordination of responses by the nervous and endocrine systems: fight or flight; adrenaline, adenylyl cyclase and cyclic AMP','(k) the effects of hormones and nervous mechanisms on heart rate','(l) (i) the structure of mammalian muscle and the mechanism of muscular contraction: skeletal, involuntary and cardiac muscle; neuromuscular junctions; sliding filament model; ATP and creatine phosphate; (ii) examining stained sections or photomicrographs of skeletal muscle'],
pags:['pag11-1','pag11-2'],
pmt:[['PMT summary notes 5.1','Summary/5.1. Communication and Homeostasis.pdf'],['PMT mind map 5.1.5','Mind-Maps/5.1.5 Plant and Animal Responses.pdf']].map(([l,f])=>[l,N5+f]),
keys:['tropism','phototropism','geotropism|gravitropism','chemotropism','thigmotropism','hydrotropism','nastic','thigmonasty','abiotic stress','herbivory','alkaloids','tannins','pheromones','auxin|IAA','gibberellin','abscisic acid|ABA','ethene','cytokinins','apical dominance','abscission layer','stem elongation','seed germination','amylase','aleurone layer','stomatal closure','rooting powder','weedkiller','ripening','central nervous system','peripheral nervous system','somatic','autonomic','sympathetic','parasympathetic','noradrenaline','acetylcholine','cerebrum','cerebral cortex','cerebellum','medulla oblongata','hypothalamus','pituitary gland','reflex arc','knee jerk reflex','blinking reflex','fight or flight','adrenaline','cyclic AMP','heart rate','cardiovascular centre','chemoreceptors','baroreceptors|pressure receptors','vagus nerve','accelerator nerve','skeletal muscle','involuntary muscle|smooth muscle','cardiac muscle','muscle fibre','sarcolemma','sarcoplasm','sarcoplasmic reticulum','T-tubules','myofibrils','sarcomere','actin','myosin','tropomyosin','troponin','Z line','A band','I band','H zone','M line','sliding filament model','cross-bridge','power stroke','ATP hydrolysis','calcium ions','neuromuscular junction','motor end plate','creatine phosphate'],
notes:String.raw`
## Plant responses
Plants cannot move away from danger or towards resources, so they respond to their environment by **growing** in particular directions and by **chemical** changes. These responses help them survive: obtain light, water and nutrients, avoid being eaten, and survive stress.

### Responses to abiotic stress
Abiotic stresses are non-living factors such as drought, cold, heat, high salt or wind. Examples of responses:
- **Leaf loss** (abscission) in deciduous plants in winter, when light is low and water may be frozen, to reduce water loss and energy use.
- **Stomatal closure** in drought (controlled by abscisic acid).
- **Antifreeze** chemicals in cells of some plants lower the freezing point of the cytoplasm, e.g. in carrots.
- **Day length sensitivity** (photoperiodism) to control flowering and dormancy, using the pigment phytochrome.

### Responses to herbivory
Herbivory is being eaten by animals. Plants respond by:
- **Chemical defences**:
  - **Alkaloids**: bitter-tasting, nitrogen-containing compounds that deter herbivores or are toxic, e.g. **caffeine** (toxic to fungi and insects), **nicotine** (toxic to insects), morphine. Some are produced in response to damage.
  - **Tannins**: bitter phenols that bind to proteins in the herbivore’s gut, making the plant hard to digest.
  - **Pheromones**: chemicals released to affect other organisms. E.g. when attacked, some plants release volatile chemicals that **attract predators** of the herbivore (e.g. corn releases chemicals that attract parasitic wasps that attack caterpillars), or signal nearby plants (and other leaves) to start making defensive chemicals.
- **Folding in response to touch** (**thigmonasty**): **Mimosa pudica** (the sensitive plant) quickly folds its leaves when touched, by changes in turgor in cells at the base of the leaflets. This may scare off insects or dislodge them, and makes the plant look less appetising.
- Physical defences: thorns, spines, hairs.

### Tropisms
A **tropism** is a **directional growth response** to a **directional stimulus**. It is **positive** if the plant grows **towards** the stimulus and **negative** if it grows **away**.
| Tropism | Stimulus | Shoots | Roots |
| **Phototropism** | Light | Positive (grow towards light, for photosynthesis) | Negative (or neutral) |
| **Geotropism** (gravitropism) | Gravity | Negative (grow upwards) | Positive (grow downwards, into soil for anchorage and water) |
| **Hydrotropism** | Water | | Positive |
| **Chemotropism** | Chemicals | Pollen tubes grow towards chemicals from the ovule | |
| **Thigmotropism** | Touch | Climbing plants (e.g. tendrils of peas) wrap around supports | |

### How phototropism works: auxin
1. **Auxin (IAA, indoleacetic acid)** is made in the **shoot tip** and diffuses down the shoot.
2. Auxin promotes **cell elongation** in the shoot. It binds to receptors on cell membranes and causes **H⁺ ions to be pumped** into the cell wall. The low pH activates proteins called **expansins**, which loosen the bonds between cellulose microfibrils, so the walls become **more flexible** and the cell can take in water and **elongate**.
3. When light comes from one side, auxin **moves to the shaded side** of the shoot.
4. Cells on the **shaded side elongate more**, so the shoot **bends towards the light**.

In roots, auxin has the **opposite effect**: a high concentration **inhibits** elongation. In geotropism, auxin collects on the **lower side** of a horizontal root and shoot. The shoot’s lower side grows faster, so it bends **up**; the root’s lower side grows more slowly, so it bends **down**.

### Investigating phototropism and geotropism
- **Phototropism**: grow cereal seedlings (e.g. oats, cress) in a box with light from one side. Treatments: remove the shoot tip; cover the tip with a foil cap; cover the lower part only; insert mica (impermeable) or agar (permeable) between tip and shoot. Measure the angle of curvature. Variables to control: type of seedling, age, light intensity, temperature, water.
- **Geotropism**: place seedlings on their side (e.g. on damp cotton wool in a Petri dish), or use a **clinostat** (a slowly rotating drum that cancels the effect of gravity) as a control.

## Plant hormones
Plant hormones (growth regulators) are chemicals that coordinate responses. They are made in many tissues, move by diffusion, active transport or in the phloem/xylem, and often work together (**synergism**) or against each other (**antagonism**).

| Hormone | Main roles |
| **Auxins** (IAA) | Cell elongation in shoots; **apical dominance** (inhibit side shoots); tropisms; root growth at low concentrations; inhibit leaf abscission |
| **Gibberellins** (GA) | **Stem elongation** (lengthening internodes); **seed germination**; fruit growth; flowering |
| **Abscisic acid (ABA)** | **Stomatal closure**; seed dormancy (inhibits germination); leaf abscission (partly) |
| **Ethene** | **Fruit ripening**; **leaf abscission** (promotes) |
| **Cytokinins** | Cell division; delay leaf senescence; promote side shoot growth (oppose apical dominance) |

### Leaf loss in deciduous plants
In autumn, as **day length** falls and light intensity drops:
1. Leaves produce **less auxin** and **cytokinin** levels fall.
2. Cells in the **abscission zone** at the base of the leaf stalk (petiole) become more sensitive to **ethene**. Ethene production increases.
3. Ethene stimulates production of enzymes such as **cellulase**, which digest the cell walls in the **abscission layer**, so the leaf separates and falls.
4. A protective layer of **suberin** forms over the exposed stem, protecting it from pathogens and water loss.

### Seed germination
1. The seed **absorbs water** (imbibition), activating the embryo.
2. The embryo produces **gibberellins**.
3. Gibberellins diffuse to the **aleurone layer** (outer layer of the endosperm) and switch on genes for **amylase** (and protease).
4. Amylase **hydrolyses starch** in the endosperm into **maltose and glucose**, which the embryo uses for **respiration** (energy) and growth.
**Abscisic acid** inhibits germination (keeps the seed dormant), so the balance of GA and ABA decides when germination happens.

### Stomatal closure
In **drought**, roots and leaves produce **abscisic acid (ABA)**:
1. ABA binds to receptors on **guard cell** membranes.
2. This inhibits proton pumps and causes **Ca²⁺** to enter the cytoplasm, which opens channels so ions (K⁺) **leave** the guard cells.
3. The **water potential** of the guard cells **rises**, so water **leaves by osmosis**.
4. Guard cells become **flaccid**, closing the stomata and **reducing water loss** by transpiration.

### Evidence for auxin and apical dominance
**Apical dominance**: the growing **apical bud** (shoot tip) produces **auxin**, which **inhibits the growth of side (lateral) buds** further down the stem. So the plant grows tall towards light rather than bushy.
Experimental evidence:
- If the **apical bud is removed**, the side buds start to grow.
- If the apical bud is removed and **auxin is applied** (e.g. in a lanolin paste or agar block) to the cut tip, the side buds **stay inhibited**.
- If an **auxin transport inhibitor** is applied below the apex, side buds grow.
- Further from the apex (lower down) auxin concentration is lower, so lower side buds grow more.
Later work showed it is more complex: auxin keeps **ABA** levels high in side buds and keeps **cytokinin** levels low (cytokinins promote bud growth). Removing the tip increases cytokinin in side buds. Be ready to interpret unfamiliar experiments.

### Evidence for gibberellin in stem elongation and germination
- Gibberellins were discovered from rice plants infected with a fungus that made them grow very tall (“foolish seedling disease”); the fungus produced gibberellin.
- **Dwarf varieties** of plants (e.g. dwarf peas or maize) have **low gibberellin** levels. When gibberellin is applied, they grow **as tall as normal varieties**.
- Plants with a mutation that stops them making gibberellin stay short; those that make more grow taller. Gibberellin causes elongation of the **internodes** (between leaves).
- Seeds of mutants unable to make gibberellin **do not germinate** unless gibberellin is applied. Applying **gibberellin inhibitors** stops germination.

### Investigating plant hormones (an opportunity for serial dilution)
E.g. the effect of gibberellin concentration on stem length, or of auxin concentration on root growth:
1. Make a **serial dilution** of the hormone solution (e.g. 10⁻¹ to 10⁻⁶ mol dm⁻³), plus a control with no hormone.
2. Apply the same volume to plants (or seeds or cuttings) of the same species and age.
3. Keep other variables constant (light, temperature, water).
4. Measure the change in stem length (or the number of roots) after a set time.
5. Calculate means and use statistics (e.g. t-test) to compare.

### Commercial uses of plant hormones
- **Ethene in fruit ripening**: fruit (e.g. bananas) is picked unripe and transported in cool conditions with low oxygen and ethene removed (so it does not ripen and bruise). On arrival it is **exposed to ethene** to ripen it quickly. Ethene can also be used to make fruit drop for harvesting.
- **Gibberellins**: make **seedless grapes** larger and with longer stalks, delay ripening of citrus, increase sugar yield from sugar cane, and speed up **malting** in brewing (germination of barley).
- **Auxins in rooting powders**: dipping cuttings in auxin powder makes them grow **roots** quickly, for propagating plants cheaply.
- **Auxins as weedkillers**: **synthetic auxins** (e.g. 2,4-D) are selective herbicides. Broad-leaved weeds (dicots) absorb more, grow too fast and **die** (stem grows faster than it can be supported), while narrow-leaved cereals and grasses (monocots) are less affected.
- Auxins produce **seedless fruit** (parthenocarpy) and prevent fruit dropping.
- Cytokinins prevent yellowing of lettuce leaves and are used in micropropagation.

## The mammalian nervous system
### Structural organisation
- **Central nervous system (CNS)**: the **brain** and **spinal cord**.
- **Peripheral nervous system (PNS)**: all the neurones that connect the CNS to the rest of the body: sensory neurones (from receptors) and motor neurones (to effectors).

### Functional organisation
The motor part of the PNS is divided into:
- **Somatic nervous system**: **voluntary**, conscious control of **skeletal muscles**. Usually one myelinated motor neurone goes from the CNS to the effector.
- **Autonomic nervous system**: **involuntary**, subconscious control of **smooth muscle**, **cardiac muscle** and **glands** (e.g. heart rate, digestion, breathing). It has two divisions with mostly **antagonistic** effects:

| | Sympathetic | Parasympathetic |
| Overall effect | Prepares for activity: **fight or flight** | Relaxing: **rest and digest** |
| Neurotransmitter at effector | Mainly **noradrenaline** | **Acetylcholine** |
| Examples | Increases heart rate, dilates pupils, dilates bronchioles, inhibits digestion, raises blood glucose | Decreases heart rate, constricts pupils, constricts bronchioles, stimulates digestion |

## The human brain
@@ brain

| Part | Structure | Functions |
| **Cerebrum** | The largest part; two **cerebral hemispheres** joined by the corpus callosum; highly folded outer layer, the **cerebral cortex** | **Conscious** thought and actions: vision, hearing, speech, thinking, memory, learning, emotions, personality; initiating voluntary movement. Different areas are specialised (sensory, motor and association areas). |
| **Cerebellum** | Below the back of the cerebrum; folded | **Coordinates movement** and **balance**, posture and muscle tone; fine-tunes movements; learning motor skills (e.g. riding a bike). Receives information from the eyes, ears (balance) and stretch receptors in muscles. |
| **Medulla oblongata** | At the base of the brain, where it joins the spinal cord | Controls **automatic, involuntary** processes: the **cardiac centre** (heart rate), the **ventilation centre** (breathing rate), and vasomotor centre (blood pressure). Also reflex activities like swallowing and coughing. |
| **Hypothalamus** | Below the cerebrum, above the pituitary | **Homeostasis**: controls **temperature** (thermoregulatory centre), **water balance** (osmoreceptors, ADH); controls the **pituitary gland**; links the nervous and endocrine systems; controls the autonomic nervous system, sleep, hunger and thirst. |
| **Pituitary gland** | Small gland below the hypothalamus; two lobes | The “master gland”: the **anterior pituitary** secretes hormones such as FSH, LH, growth hormone, ACTH, TSH; the **posterior pituitary** stores and releases hormones made in the hypothalamus, e.g. **ADH** and **oxytocin**. |

## Reflex actions
A **reflex** is a **rapid, involuntary, automatic** response to a stimulus. The pathway is a **reflex arc**:
**receptor → sensory neurone → relay neurone (in the CNS) → motor neurone → effector**
Because the pathway goes through the **spinal cord** or a lower part of the brain (not the conscious cerebrum), the response is very quick. The brain is informed afterwards and can sometimes override it.

### The knee jerk reflex
- Tapping the tendon just below the kneecap **stretches** the quadriceps muscle.
- **Stretch receptors** (muscle spindles) detect this and send impulses along a sensory neurone to the spinal cord.
- The sensory neurone synapses **directly** with a **motor neurone** (no relay neurone: a **monosynaptic** or spinal reflex).
- The motor neurone carries impulses to the **quadriceps**, which **contracts**, so the lower leg kicks forward.
- At the same time, relay neurones inhibit the motor neurone to the antagonistic hamstring muscle, so it relaxes.
- It helps **maintain posture and balance** with little conscious effort, e.g. when standing. Doctors test it: absence or exaggeration may indicate nerve damage or disease.

### The blinking reflex
- A stimulus (an object touching the cornea, a sudden bright light or a loud sound) is detected by receptors.
- Impulses pass along a sensory neurone to a relay neurone in the **lower brain stem** (pons), then motor neurones to the muscles of the eyelids.
- Both eyelids close rapidly. It is a **cranial reflex** (in the brain, not spinal cord).
- It **protects the eye** from damage. The corneal reflex is used to test whether the brain stem is functioning (e.g. in assessing brain death).

### Survival value of reflexes
- **Fast**: the response is quick because there are few synapses and no conscious decision; reduces damage (e.g. pulling a hand from a hot object).
- **Involuntary**: the conscious brain is free to deal with more complex tasks.
- **Innate**: present from birth; no learning required.
- Help avoid injury, maintain posture and balance, and help escape from predators.

## Coordination of responses: fight or flight
When an animal detects a **threat**, the **nervous and endocrine systems** work together to prepare the body for action:
1. Receptors detect the threat; the **cerebrum** perceives it and sends impulses to the **hypothalamus**.
2. The hypothalamus activates the **sympathetic nervous system**: impulses go to effectors directly, and to the **adrenal medulla**, which releases **adrenaline** into the blood.
3. The hypothalamus also releases **CRH**, which makes the **anterior pituitary** release **ACTH**, which stimulates the **adrenal cortex** to release **cortisol** and other steroid hormones.

Effects of fight or flight:
- **Heart rate and stroke volume increase**: more blood (oxygen and glucose) to muscles.
- **Breathing rate and depth increase**; **bronchioles dilate**: more oxygen in.
- **Blood glucose rises**: glycogen → glucose in the liver (adrenaline via cAMP).
- Blood is **diverted** from the skin and gut to the muscles, heart and brain.
- **Pupils dilate**: more light enters.
- **Hairs stand up**; sweating increases.
- Mental awareness increases.

Adrenaline works by the **second messenger** model: adrenaline binds to receptors → **adenylyl cyclase** activated → **ATP → cAMP** → cAMP activates enzymes such as protein kinase A → cascade, e.g. glycogen breakdown.

## Control of heart rate
The heart is **myogenic** (see 3.1.2): the **SAN** sets the basic rate. But the rate is **changed** by the **cardiovascular centre** in the **medulla oblongata**, via the **autonomic nervous system**:
- **Sympathetic** neurones (the **accelerator nerve**) release **noradrenaline** at the SAN, **increasing** the heart rate.
- **Parasympathetic** neurones (the **vagus nerve**) release **acetylcholine** at the SAN, **decreasing** the heart rate.

The cardiovascular centre receives information from receptors:
| Receptor | Location | Detects | Response |
| **Chemoreceptors** | Carotid arteries, aorta, and medulla | **Rise in CO₂** (fall in blood **pH**), e.g. during exercise | More impulses along the **sympathetic** (accelerator) nerve → heart rate **increases**; extra CO₂ is removed in the lungs |
| | | Fall in CO₂ (rise in pH) | More impulses along the vagus nerve → heart rate decreases |
| **Baroreceptors** (pressure receptors) | Aorta, carotid arteries, vena cava | **Rise in blood pressure** | More impulses along the **vagus** nerve → heart rate **decreases** |
| | | **Fall in blood pressure** | More impulses along the sympathetic nerve → heart rate **increases** |
| Stretch receptors | Muscles | Movement during exercise | Heart rate increases |

**Hormones**: **adrenaline** and noradrenaline from the adrenal medulla bind to receptors on the SAN and increase heart rate and the force of contraction.

### Investigating the effect of exercise on heart rate (PAG 11)
Measure the resting pulse (or use a heart rate monitor or ECG), then measure immediately after a set exercise and every minute until it returns to resting. Repeat with different people or intensities; control age, fitness, time since eating. Fitter people have a lower resting rate and recover faster.

## Muscle
### Three types of muscle
| | Skeletal (striated, voluntary) | Smooth (involuntary) | Cardiac |
| Location | Attached to bones by tendons | Walls of hollow organs: gut, blood vessels, airways, uterus | Heart only |
| Fibre structure | Long, **multinucleate** muscle fibres; **striated** (stripes) | Individual **spindle-shaped** cells, one nucleus each; **not striated** | Cells branch and are joined by **intercalated discs**; one or two nuclei; faintly striated |
| Control | **Voluntary** (somatic nervous system) | **Involuntary** (autonomic) | **Myogenic**; rate controlled by autonomic system |
| Contraction | **Rapid, powerful, short-lived**; fatigues | Slow, can be sustained; does not fatigue | Rhythmic; does not fatigue |

### Structure of skeletal muscle
- A muscle is made of bundles of **muscle fibres**. Each fibre is a single long cell formed by fusion of many cells, so it is **multinucleate**.
- The cell membrane of a fibre is the **sarcolemma**. It folds inwards to form **transverse (T) tubules**, which spread the action potential deep into the fibre.
- The cytoplasm is the **sarcoplasm**. It contains many **mitochondria** (ATP) and an extensive **sarcoplasmic reticulum** (a specialised ER) that **stores calcium ions**.
- Each fibre contains many **myofibrils**, long cylinders made of two types of protein filament:
  - **thick filaments** of **myosin**
  - **thin filaments** of **actin**, with **tropomyosin** and **troponin**.
- Myofibrils are divided into repeating units called **sarcomeres**.

### The sarcomere
@@ sarcomere

- **Z lines** mark the ends of each sarcomere; actin filaments are attached to them.
- **I band** (light band): contains **only actin** (thin filaments). It is cut in half by a Z line.
- **A band** (dark band): the full length of the **myosin** filaments, including where actin overlaps.
- **H zone**: the lighter region in the middle of the A band, where there is **only myosin**.
- **M line**: the middle of the sarcomere, where myosin filaments are held together.

Under a light microscope (or in photomicrographs), skeletal muscle shows alternating light and dark bands: **striations**.

### The sliding filament model
When a muscle contracts, the **actin filaments slide over the myosin filaments**, towards the centre of the sarcomere. Neither filament changes length. So during contraction:
- the **sarcomere shortens** (Z lines move closer together)
- the **I band** gets **shorter**
- the **H zone** gets **shorter** (may disappear)
- the **A band stays the same length** (it is the length of myosin).

### The neuromuscular junction
A **neuromuscular junction** is a synapse between a **motor neurone** and a **muscle fibre**. It works like a cholinergic synapse:
1. An action potential arrives at the end of the motor neurone; **Ca²⁺ channels** open and Ca²⁺ diffuses in.
2. Vesicles release **acetylcholine** by exocytosis.
3. ACh diffuses across the gap and binds to receptors on the **motor end plate** (a folded region of the sarcolemma, which gives a large surface area for receptors).
4. **Na⁺ channels** open, the sarcolemma **depolarises**, and the action potential spreads along it and down the **T-tubules**.
5. **Acetylcholinesterase** in the clefts of the motor end plate breaks down ACh, so the muscle is not constantly stimulated.
Differences from a synapse between neurones: always excitatory; one motor neurone stimulates many fibres (a motor unit); the postsynaptic cell is a muscle fibre.

### The mechanism of contraction
At rest, the **myosin-binding sites on actin** are **blocked by tropomyosin**, held in place by **troponin**.
1. The action potential travels down the **T-tubules** into the fibre and causes the **sarcoplasmic reticulum** to release **Ca²⁺ ions** into the sarcoplasm.
2. **Ca²⁺ binds to troponin**, which changes shape and pulls **tropomyosin away** from the binding sites on actin, **exposing the binding sites**.
3. The **myosin heads**, which are already “cocked” with ADP and Pᵢ attached, **bind to the binding sites on actin**, forming **cross-bridges** (actin–myosin cross-bridge).
4. The myosin heads **change angle (tilt)**, pulling the actin filament towards the centre of the sarcomere: the **power stroke**. ADP and Pᵢ are released.
5. A new **ATP** molecule binds to each myosin head, causing it to **detach** from actin (breaking the cross-bridge).
6. Ca²⁺ activates **ATPase** activity in the myosin head, which **hydrolyses ATP** to ADP + Pᵢ. The energy released returns the myosin head to its original (cocked) position.
7. The head binds to a **new binding site further along** the actin, and the cycle repeats while Ca²⁺ and ATP are present.

When stimulation stops:
- Ca²⁺ ions are **actively transported back** into the sarcoplasmic reticulum (using ATP).
- Troponin returns to its original shape; **tropomyosin blocks the binding sites** again.
- The muscle relaxes; the filaments slide back as an antagonistic muscle contracts.

ATP is needed for: **detaching** the myosin head from actin, **re-cocking** the head, and **pumping Ca²⁺ back** into the sarcoplasmic reticulum.

### Supplying ATP to muscles
Muscles use ATP very fast. They regenerate it by:
- **Aerobic respiration** in the many mitochondria (needs oxygen; slow to start; long-term supply).
- **Anaerobic respiration** (glycolysis, producing lactate): fast but produces little ATP and causes fatigue.
- **Creatine phosphate**: a store of phosphate in the sarcoplasm. It **donates a phosphate group to ADP** to make ATP **very quickly**:
  creatine phosphate + ADP → creatine + ATP
  This supplies ATP for the first few seconds of intense exercise (e.g. a sprint). Creatine phosphate is replenished from ATP during rest.

! In the sliding filament model, nothing “shrinks” except the sarcomere, I band and H zone. The A band stays the same. When explaining contraction, always mention: Ca²⁺ released from the sarcoplasmic reticulum → binds troponin → tropomyosin moves → binding sites exposed → cross-bridges → power stroke → ATP detaches the head.

? Why does a shoot bend towards light? :: Auxin moves to the shaded side, where it causes more cell elongation, so the shaded side grows faster.
? Give evidence for auxin causing apical dominance. :: Removing the apical bud lets side buds grow; replacing it with auxin keeps them inhibited.
? How does gibberellin cause seed germination? :: It switches on genes for amylase in the aleurone layer; amylase breaks down starch into maltose and glucose for respiration in the embryo.
? Why is a reflex arc fast? :: Few synapses (sensory to relay to motor, or direct) and it does not involve the conscious brain.
? How does a rise in CO₂ change the heart rate? :: Chemoreceptors detect the fall in pH; more impulses go from the medulla along the sympathetic nerve to the SAN; heart rate increases.
? What happens to the A band and I band in contraction? :: The A band stays the same length; the I band shortens.
`,
mnem:[['Plant hormones: “Auxin Aims, Gibberellin Grows, Abscisic Acid Abstains, Ethene Eats (ripens)”','Auxin: elongation, tropisms, apical dominance. Gibberellin: stem elongation and germination. ABA: stomatal closure and dormancy. Ethene: ripening and leaf fall.'],['Tropisms: “Shoots Seek the Sun, Roots Run to the ground”','Shoots: positive phototropism, negative geotropism. Roots: positive geotropism.'],['Brain parts: “Clever Cats Make Happy Pets”','<b>C</b>erebrum (conscious thought), <b>C</b>erebellum (coordination, balance), <b>M</b>edulla (heart and breathing), <b>H</b>ypothalamus (homeostasis), <b>P</b>ituitary (master gland).'],['Autonomic: “Sympathetic = Stress, Parasympathetic = Peace”','Sympathetic: noradrenaline, fight or flight. Parasympathetic: acetylcholine, rest and digest.'],['Heart rate nerves: “Vagus Very slow, Accelerator Accelerates”','Vagus (parasympathetic) slows; accelerator (sympathetic) speeds up.'],['Sarcomere bands: “HI shrink, A stays”','In contraction, the <b>H</b> zone and <b>I</b> band shorten; the <b>A</b> band stays the same.'],['Contraction: “Calcium Turns Tropomyosin; Bind, Bend, Break, Re-cock”','Ca²⁺ → troponin → tropomyosin moves → cross-bridge (bind) → power stroke (bend) → ATP detaches (break) → ATP hydrolysis re-cocks.'],['Muscle types: “Skeletal = Stripes + Several nuclei; Smooth = Spindle + Single”','Cardiac = branched, intercalated discs, myogenic.']]
});

S.addTopic({id:'5.2.1',mod:5,as:false,title:'Photosynthesis',short:'Photosynthesis and respiration, the chloroplast, pigments and chromatography, the light-dependent and light-independent stages, uses of TP, and limiting factors.',
spec:['(a) the interrelationship between photosynthesis and respiration: raw materials and products','(b) the structure of a chloroplast and the sites of the two main stages: outer membrane, lamellae, grana, thylakoid, stroma, DNA','(c) (i) the importance of photosynthetic pigments: light harvesting systems and photosystems; (ii) thin layer chromatography of photosynthetic pigments','(d) the light-dependent stage: electron carriers, cyclic and non-cyclic photophosphorylation, the role of water','(e) the fixation of carbon dioxide and the light-independent stage (Calvin cycle): RuBP, RuBisCO, GP, TP','(f) the uses of triose phosphate: synthesis of carbohydrates, lipids and amino acids; regenerating RuBP','(g) (i) factors affecting photosynthesis: limiting factors (CO₂, light intensity, temperature), water stress, effects on levels of GP, RuBP and TP; (ii) practical investigations into factors affecting the rate of photosynthesis'],
pags:['pag6-1','pag10-2'],
pmt:[['PMT summary notes 5.2','Summary/5.2. Energy for Biological Processes.pdf'],['PMT mind map 5.2.1','Mind-Maps/5.2.1 Photosynthesis.pdf']].map(([l,f])=>[l,N5+f]),
keys:['autotroph','heterotroph','photosynthesis','respiration','chloroplast','envelope','thylakoid','grana|granum','intergranal lamellae','stroma','starch grains','chloroplast DNA','ribosomes','photosynthetic pigments','chlorophyll a','chlorophyll b','carotenoids','xanthophylls','accessory pigments','light harvesting system|antenna complex','reaction centre','photosystem I|PSI','photosystem II|PSII','primary pigment','thin layer chromatography','Rf value','solvent front','light-dependent stage','photolysis','oxygen','electron transport chain','electron carriers','proton gradient','chemiosmosis','ATP synthase','photophosphorylation','non-cyclic photophosphorylation','cyclic photophosphorylation','NADP','reduced NADP','light-independent stage','Calvin cycle','carbon fixation','RuBP|ribulose bisphosphate','RuBisCO','GP|glycerate 3-phosphate','TP|triose phosphate','hexose','limiting factor','light intensity','carbon dioxide concentration','temperature','water stress','stomatal closure','compensation point','photosynthometer','Elodea|pondweed'],
notes:String.raw`
## Photosynthesis and respiration
**Photosynthesis** is the process by which **autotrophs** (plants, algae and some bacteria) use **light energy** to make **organic compounds** (glucose) from **carbon dioxide** and **water**. Light energy is converted into **chemical energy**.
$$6CO_2+6H_2O\xrightarrow{\text{light, chlorophyll}}C_6H_{12}O_6+6O_2$$

**Respiration** is the process by which all living things break down organic compounds to release energy, which is used to make **ATP**:
$$C_6H_{12}O_6+6O_2\rightarrow6CO_2+6H_2O\;(+\text{ATP})$$

The two processes are linked:
- The **products** of photosynthesis (glucose and oxygen) are the **raw materials** of aerobic respiration.
- The **products** of respiration (carbon dioxide and water) are the **raw materials** of photosynthesis.
- **Heterotrophs** (animals, fungi) depend on autotrophs for organic food and oxygen.
- Both processes make ATP, using **electron transport chains** and **chemiosmosis**.

Plants photosynthesise only in the light, but respire all the time. The **compensation point** is the light intensity at which the rate of photosynthesis exactly **equals** the rate of respiration, so there is no net exchange of CO₂ or O₂. Plants must spend part of the day above the compensation point to grow.

## The chloroplast
@@ chloroplast

Chloroplasts are found mainly in the **palisade mesophyll** cells of leaves. They are disc-shaped, about 2–10 µm long.
- **Envelope**: a **double membrane** (inner and outer membranes). The outer membrane is permeable to many small ions; the inner membrane has transport proteins that control what enters and leaves.
- **Thylakoids**: flattened membrane sacs, stacked into **grana** (singular granum). The thylakoid membranes contain the **photosystems** (pigments), **electron carriers** and **ATP synthase**. They provide a **large surface area** for light absorption and the light-dependent reactions. This is the site of the **light-dependent stage**.
- **Intergranal lamellae** (stroma lamellae): thylakoid membranes that join grana together.
- **Stroma**: the fluid-filled matrix around the thylakoids. It contains the **enzymes** of the Calvin cycle (including **RuBisCO**), **starch grains**, **lipid droplets**, sugars, and **chloroplast DNA** (circular) and **70S ribosomes**, so the chloroplast can make some of its own proteins. This is the site of the **light-independent stage**.

## Photosynthetic pigments
**Pigments** are molecules that **absorb certain wavelengths of light** and reflect others. Plants have several pigments, so they can absorb a **wider range of wavelengths**:
- **Chlorophyll a**: the **primary pigment**, found in the **reaction centre**; absorbs red and blue-violet light (peaks at about 680 nm in PSII and 700 nm in PSI). Appears blue-green.
- **Chlorophyll b**: an **accessory pigment**; absorbs blue and red light; appears yellow-green.
- **Carotenoids**: **accessory pigments** that absorb **blue and violet** light and reflect yellow and orange. They include **carotene** (orange) and **xanthophylls** (yellow). They also protect chlorophyll from damage by too much light.

### Photosystems
Pigments are arranged in the thylakoid membranes in **photosystems**. Each photosystem has:
- a **light harvesting system** (**antenna complex**): hundreds of accessory pigment molecules (chlorophyll b, carotenoids and some chlorophyll a) held by proteins. They absorb light energy and **pass it on** to the reaction centre.
- a **reaction centre**: a pair of **chlorophyll a** molecules. When energy reaches it, electrons in the chlorophyll a are **excited** to a higher energy level and leave it, passing to an electron acceptor.

There are two photosystems:
- **Photosystem I (PSI)**: reaction centre absorbs best at **700 nm** (P700).
- **Photosystem II (PSII)**: reaction centre absorbs best at **680 nm** (P680).

An **absorption spectrum** shows how much light each pigment absorbs at each wavelength. An **action spectrum** shows the rate of photosynthesis at each wavelength. They match closely, showing that the pigments absorbing that light are used in photosynthesis. Green light is mostly reflected.

### Thin layer chromatography of pigments (PAG 6)
1. Grind leaves with **propanone** (acetone) and sand to extract the pigments.
2. Draw a **pencil** baseline 1–2 cm from the bottom of a TLC plate (pencil doesn’t dissolve).
3. Use a capillary tube to place small spots of extract on the line, letting each dry before adding the next, to build up a concentrated spot.
4. Place the plate in a beaker with a small amount of **solvent** (e.g. a mixture of petroleum ether and propanone), **below** the baseline. Cover the beaker to stop the solvent evaporating.
5. When the solvent has almost reached the top, remove the plate and mark the **solvent front** in pencil.
6. Measure the distance moved by each pigment spot and calculate the **Rf value**:
$$R_f=\frac{\text{distance moved by the pigment}}{\text{distance moved by the solvent}}$$
7. Compare Rf values with known values to identify pigments. More soluble pigments that are less attracted to the plate travel further: carotene has the highest Rf (near the top), then xanthophylls, chlorophyll a, then chlorophyll b.

Safety: the solvents are flammable and give off harmful vapour; use a fume cupboard, no flames, wear eye protection and gloves.

## The light-dependent stage
This takes place in the **thylakoid membranes**. It uses light energy to produce **ATP** and **reduced NADP**, which are used in the light-independent stage, and releases **oxygen** as a by-product.

### Photolysis of water
In PSII, light energy (via an enzyme) splits water:
$$2H_2O\rightarrow4H^++4e^-+O_2$$
This happens in the thylakoid space (lumen). Water is the **source of electrons** to replace those lost from PSII; it also provides **protons (H⁺)** for the proton gradient and to reduce NADP; **oxygen** is released as a **waste product** (some is used in respiration; the rest diffuses out through stomata).

### Non-cyclic photophosphorylation
This involves **both PSII and PSI** and produces **ATP**, **reduced NADP** and **oxygen**.
1. Light energy is absorbed by **PSII** and passed to the reaction centre. Two **electrons** in chlorophyll a are **excited** to a higher energy level and leave the chlorophyll.
2. They are passed to an **electron acceptor**, then along a chain of **electron carriers** (the **electron transport chain**) in the thylakoid membrane, in a series of redox reactions. The electrons lose energy at each step.
3. The energy released is used to **pump protons (H⁺)** from the stroma **into the thylakoid space**. Together with the H⁺ from photolysis, this creates a **proton gradient** (high H⁺ concentration inside the thylakoid).
4. Protons **diffuse back** into the stroma down their concentration gradient through **ATP synthase** (a channel protein enzyme). The flow of protons drives the synthesis of **ATP** from ADP + Pᵢ. This is **chemiosmosis**. Making ATP using light energy is **photophosphorylation**.
5. Meanwhile, light is absorbed by **PSI**, exciting its electrons, which leave the reaction centre. They are replaced by the electrons arriving from the electron transport chain from PSII.
6. The excited electrons from PSI pass via another carrier (ferredoxin) to **NADP**. NADP accepts the electrons and H⁺ from the stroma, forming **reduced NADP** (NADPH), catalysed by NADP reductase.
7. The electrons lost from PSII are replaced by electrons from **photolysis** of water.

It is called non-cyclic because the electrons travel in one direction: from water, through PSII and PSI, to NADP.

### Cyclic photophosphorylation
This involves **only PSI**.
1. Light excites electrons in PSI.
2. The electrons pass to an electron acceptor and then **back to PSI** via the electron carriers (the cytochrome complex), pumping H⁺ and producing a **small amount of ATP** by chemiosmosis.
3. **No reduced NADP** is made, no photolysis happens and **no oxygen** is released.

Cyclic photophosphorylation provides extra ATP for the Calvin cycle (which needs more ATP than reduced NADP) and for other processes such as active transport in guard cells.

| | Non-cyclic | Cyclic |
| Photosystems | PSII and PSI | PSI only |
| Photolysis | Yes | No |
| Products | ATP, reduced NADP, O₂ | ATP only |
| Electron path | Water → PSII → ETC → PSI → NADP | PSI → ETC → PSI |

## The light-independent stage: the Calvin cycle
This takes place in the **stroma**. It uses the **ATP** and **reduced NADP** from the light-dependent stage to make **triose phosphate (TP)** from CO₂. It does not need light directly, but stops soon after light is removed because ATP and reduced NADP run out.

1. **Carbon fixation**: CO₂ diffuses into the leaf through stomata, then into the chloroplast stroma. It combines with **ribulose bisphosphate (RuBP)**, a 5-carbon compound. The reaction is catalysed by the enzyme **ribulose bisphosphate carboxylase (RuBisCO)**. This produces an unstable 6-carbon compound, which immediately splits into **two molecules of glycerate 3-phosphate (GP)**, a 3-carbon compound.
   CO₂ (1C) + RuBP (5C) → 2 × GP (3C)
2. **Reduction**: GP is **reduced** to **triose phosphate (TP)**, a 3-carbon sugar, using **reduced NADP** (which supplies the hydrogen) and **ATP** (which supplies the energy). NADP is regenerated and returns to the thylakoids.
3. **Regeneration of RuBP**: most of the TP (**5 out of every 6** molecules) is used to **regenerate RuBP**, using more **ATP**. This keeps the cycle going.
4. The remaining TP (1 in 6) is used to make organic compounds.

For each CO₂ fixed, 3 ATP and 2 reduced NADP are used. To make one molecule of a 6-carbon sugar (hexose), the cycle must turn **6 times**, fixing 6 CO₂; this produces 12 TP, of which 10 are used to regenerate 6 RuBP and 2 make one hexose.

RuBisCO is a slow enzyme, so there is a lot of it: it may be the most abundant protein on Earth. Oxygen competes with CO₂ for its active site (photorespiration), which wastes energy, especially at high temperatures.

### Uses of triose phosphate
TP is the starting point for making all the plant’s organic molecules:
- **Carbohydrates**: two TP → **hexose** sugars (glucose, fructose) → **sucrose** (for transport), **starch** (storage), **cellulose** (cell walls).
- **Lipids**: TP → **glycerol**; GP → **fatty acids** (via acetyl CoA). Used in membranes and storage.
- **Amino acids**: GP is converted into some amino acids, with **nitrogen** from **nitrate ions** absorbed from the soil (and sulfur for some). Amino acids are used to make proteins and nucleic acids (with phosphate).
- Most TP is **recycled** to **regenerate RuBP**.

## Factors affecting photosynthesis
### Limiting factors
The rate of photosynthesis is affected by **light intensity**, **carbon dioxide concentration** and **temperature**. A **limiting factor** is the factor that is **in shortest supply** and so limits the rate. Increasing a limiting factor increases the rate; increasing any other factor does not.

On a graph of rate against light intensity:
- At low light intensity, the rate **rises** as light increases: **light** is the limiting factor.
- The curve then **levels off** (plateau): another factor (CO₂ or temperature) is now limiting.
- At higher CO₂ concentration or temperature, the plateau is **higher**.

### Light intensity
Light provides the energy for the **light-dependent stage**: exciting electrons, photolysis, and making ATP and reduced NADP. More light → more ATP and reduced NADP → faster Calvin cycle (up to a point). Very high light intensity can damage chlorophyll.
Light **wavelength** also matters: red and blue light are absorbed best.

### Carbon dioxide concentration
CO₂ is the substrate for **carbon fixation** by RuBisCO. The atmosphere contains only about 0.04% CO₂, so it is often the limiting factor. More CO₂ → faster fixation, more GP and TP. Above about 0.4% CO₂, stomata begin to close.

### Temperature
The light-independent stage is **controlled by enzymes** (e.g. RuBisCO), so its rate increases with temperature up to an optimum (around 25–30 °C in many plants). Above this, enzymes **denature**, and **photorespiration** increases (oxygen binds RuBisCO more), and stomata may close to reduce water loss, reducing CO₂ uptake. The light-dependent stage is less affected by temperature (though its enzymes and membranes can also be damaged).

### Water stress
When water is scarce, plants respond (via **abscisic acid**) by **closing their stomata** to reduce water loss. This reduces **CO₂ uptake**, so the rate of photosynthesis falls. In severe drought, cells lose turgor, leaves wilt, and enzymes may be inhibited. So water rarely limits photosynthesis directly (less than 1% of water taken up is used in photosynthesis), but water stress does, through stomatal closure.

### Effects on the levels of GP, RuBP and TP
These questions test your understanding of the cycle. Think about which reaction is affected: things that use up a compound or make it.

| Change | GP | RuBP | TP | Why |
| **Light intensity falls** | **Rises** | **Falls** | **Falls** | Less ATP and reduced NADP from the light-dependent stage, so **GP is not reduced** to TP: GP builds up and TP falls. Less TP means less RuBP is regenerated, while RuBP is still being used to fix CO₂, so RuBP falls. |
| **CO₂ concentration falls** | **Falls** | **Rises** | **Falls** | Less CO₂ to combine with RuBP, so **less GP is made**: GP falls, TP falls. RuBP is still being regenerated from TP but **not used** as fast, so RuBP builds up. |
| **Temperature falls** (or rises above the optimum) | Falls | Falls | Falls | All the enzyme-controlled reactions of the Calvin cycle slow down. |

### Investigating the rate of photosynthesis (PAG 10)
Use an aquatic plant such as **Elodea** or Cabomba (pondweed):
- **Counting bubbles** of oxygen per minute from a cut stem (simple but not accurate: bubbles vary in size).
- Better: a **photosynthometer**: collect the gas given off in a capillary tube, then pull the bubble into a measured part of the tube and measure its length; volume = πr² × length.
- To vary **light intensity**, change the **distance** of a lamp from the plant. Light intensity is proportional to 1 / d² (the **inverse square law**).
- Control variables: **temperature** (use a water bath or a heat filter/glass tank between lamp and plant, as the lamp gives off heat), **CO₂ concentration** (add excess sodium hydrogencarbonate solution), the same plant and length of stem, acclimatisation time before measuring, wavelength of light; do it in a dark room.
- Limitations: the gas collected is not pure oxygen (some nitrogen dissolved in the water), some oxygen is used in respiration (so the measured rate is the **net** rate), some oxygen dissolves in water.

Other methods: leaf discs (cut with a cork borer, air removed with a syringe so they sink in sodium hydrogencarbonate solution; time how long they take to float in light), or measure CO₂ uptake with a data logger or hydrogencarbonate indicator.

> Worked example: inverse square law
> A lamp is moved from 10 cm to 20 cm from a plant. Light intensity ∝ 1/d², so it changes from 1/100 to 1/400: it falls to one quarter.

! In GP/RuBP/TP questions, explain using the reactions: “light is needed to make ATP and reduced NADP, which are needed to reduce GP to TP”. “CO₂ is needed to combine with RuBP to form GP”. Many students state the changes without explaining them.

? Why do plants contain accessory pigments? :: To absorb a wider range of wavelengths of light, passing the energy to the reaction centre, so more light energy is used.
? What are the products of non-cyclic photophosphorylation? :: ATP, reduced NADP and oxygen.
? What is the role of water in photosynthesis? :: It is split by photolysis to provide electrons for PSII, protons for the proton gradient and NADP reduction, and releases oxygen.
? What happens to GP and RuBP if CO₂ concentration falls? :: Less CO₂ combines with RuBP, so GP falls and RuBP builds up.
? Why does the Calvin cycle stop soon after the light is switched off? :: ATP and reduced NADP from the light-dependent stage run out, so GP cannot be reduced to TP and RuBP is not regenerated.
`,
mnem:[['Chloroplast sites: “Light on the Lamellae (thylakoids), Calvin in the Cytoplasm-like Stroma”','Light-dependent: thylakoid membranes. Light-independent: stroma.'],['Calvin cycle: “Really Good Taste”','<b>R</b>uBP (5C) + CO₂ → 2 <b>G</b>P (3C) → <b>T</b>P (3C), using ATP and reduced NADP; 5 of every 6 TP regenerate RuBP.'],['Photosystems: “PSII comes first; 680 then 700”','Numbered in order of discovery: electrons go PSII (P680) → PSI (P700).'],['Non-cyclic vs cyclic: “Non-cyclic Needs water, gives NADPH and O₂; Cyclic Circles, ATP only”','Cyclic uses PSI only.'],['Pigments by Rf: “Carrots Xpect Chips And Chicken Burgers”','<b>Car</b>otene (top), <b>X</b>anthophyll, <b>Ch</b>lorophyll <b>a</b>, <b>Ch</b>lorophyll <b>b</b> (lowest).'],['Dark = GP up: “No light, GP gets stuck”','Low light: GP rises (can’t be reduced), RuBP and TP fall. Low CO₂: RuBP rises (not used), GP and TP fall.'],['Limiting factors: “LCT: Light, CO₂, Temperature”','The one in shortest supply limits the rate.']]
});

S.addTopic({id:'5.2.2',mod:5,as:false,title:'Respiration',short:'Why cells respire, the mitochondrion, glycolysis, the link reaction, the Krebs cycle, oxidative phosphorylation, anaerobic respiration, respiratory substrates and RQ.',
spec:['(a) the need for cellular respiration: active transport, metabolic reactions','(b) the structure of the mitochondrion: inner and outer membranes, cristae, matrix, mitochondrial DNA','(c) the process and site of glycolysis','(d) the link reaction and its site in the cell','(e) the process and site of the Krebs cycle: decarboxylation, dehydrogenation, reduction of NAD and FAD, substrate-level phosphorylation','(f) the importance of coenzymes: NAD, FAD and coenzyme A','(g) the process and site of oxidative phosphorylation: electron carriers, oxygen, cristae','(h) the chemiosmotic theory: electron transport chain, proton gradients, ATP synthase','(i) (i) anaerobic respiration in eukaryotes: mammals and yeast; why it yields less ATP; (ii) practical investigations into respiration rates in yeast under aerobic and anaerobic conditions','(j) the difference in relative energy values of carbohydrates, lipids and proteins as respiratory substrates','(k) the use and interpretation of the respiratory quotient (RQ)','(l) practical investigations into the effect of factors such as temperature, substrate concentration and respiratory substrates on the rate of respiration; respirometers'],
pags:['pag10-1'],
pmt:[['PMT summary notes 5.2','Summary/5.2. Energy for Biological Processes.pdf'],['PMT mind map 5.2.2','Mind-Maps/5.2.2 Respiration.pdf']].map(([l,f])=>[l,N5+f]),
keys:['ATP','active transport','metabolism','anabolic','mitochondrion|mitochondria','outer membrane','inner membrane','cristae','matrix','intermembrane space','mitochondrial DNA','glycolysis','cytoplasm','phosphorylation','hexose bisphosphate','triose phosphate','pyruvate','NAD','reduced NAD','link reaction','decarboxylation','dehydrogenation','acetyl CoA','coenzyme A','Krebs cycle','oxaloacetate','citrate','FAD','reduced FAD','substrate-level phosphorylation','oxidative phosphorylation','electron transport chain','electron carriers','proton gradient','chemiosmosis','ATP synthase','final electron acceptor','oxygen','water','anaerobic respiration','lactate','lactate dehydrogenase','oxygen debt','ethanol','ethanal','pyruvate decarboxylase','alcoholic fermentation','respiratory substrate','carbohydrates','lipids','proteins','energy value','respiratory quotient|RQ','respirometer','soda lime|potassium hydroxide','yeast'],
notes:String.raw`
## Why cells need respiration
All living cells need a continuous supply of **energy** for:
- **Active transport** of substances against concentration gradients (e.g. Na⁺/K⁺ pumps, loading sucrose into phloem, root hair uptake of ions)
- **Anabolic reactions**: building large molecules (proteins from amino acids, DNA replication, polysaccharides)
- **Movement**: muscle contraction, cilia and flagella, moving chromosomes in cell division, vesicles
- **Maintaining body temperature** in endotherms (heat released)
- Cell division, nerve impulses (resetting the resting potential), secretion and many other processes.

The energy comes from **respiration**: the breakdown of organic molecules such as glucose. It is transferred to **ATP**, the universal **energy currency** of cells. ATP is hydrolysed (by ATPase) to ADP and Pᵢ, releasing energy in small, manageable amounts exactly where it is needed. ATP is made by phosphorylating ADP.

**Aerobic respiration** has four stages:
1. **Glycolysis**: in the **cytoplasm**
2. **Link reaction**: in the **mitochondrial matrix**
3. **Krebs cycle**: in the **mitochondrial matrix**
4. **Oxidative phosphorylation**: on the **inner mitochondrial membrane** (cristae).

## The mitochondrion
@@ mitochondrion

- **Outer membrane**: smooth, contains channel proteins (porins) that let small molecules such as pyruvate pass in.
- **Inner membrane**: folded into **cristae**, giving a **large surface area** for the **electron transport chain** proteins and **ATP synthase**. It is impermeable to most small ions, including **H⁺**, so a **proton gradient** can be maintained.
- **Intermembrane space**: the narrow gap between the two membranes. Protons are pumped into it, so it has a high H⁺ concentration.
- **Matrix**: the fluid inside, containing the **enzymes** for the **link reaction** and **Krebs cycle**, coenzymes (NAD, FAD), oxaloacetate, **mitochondrial DNA** (circular) and **70S ribosomes**, so the mitochondrion can make some of its own proteins.

Active cells (muscle, sperm, liver, companion cells) have many mitochondria with many cristae.

## The role of coenzymes
**Coenzymes** are non-protein organic molecules that help enzymes work. In respiration:
- **NAD** (nicotinamide adenine dinucleotide) and **FAD** (flavin adenine dinucleotide) are **hydrogen carriers**. Dehydrogenase enzymes remove hydrogen atoms from respiratory substrates (**dehydrogenation**) and pass them to NAD or FAD, which become **reduced** (reduced NAD, reduced FAD). The reduced coenzymes carry the hydrogen (protons and **high-energy electrons**) to the **electron transport chain**, where most ATP is made.
- **Coenzyme A (CoA)** carries **acetyl groups** (2-carbon) from the link reaction to the Krebs cycle.

(In photosynthesis, the hydrogen carrier is **NADP**, not NAD.)

## 1. Glycolysis
Glycolysis happens in the **cytoplasm** and does **not need oxygen**. One glucose (6C) is split into **two pyruvate** (3C) molecules.
1. **Phosphorylation**: glucose is phosphorylated using **two ATP** molecules, forming **hexose bisphosphate** (fructose 1,6-bisphosphate). This makes glucose more reactive and traps it in the cell.
2. **Lysis**: hexose bisphosphate splits into **two triose phosphate (TP)** molecules (3C).
3. **Oxidation**: each TP is **oxidised** (dehydrogenated) by removing hydrogen. The hydrogen is accepted by **NAD**, forming **reduced NAD**.
4. **ATP formation**: each TP is converted into **pyruvate**, producing **two ATP** per TP by **substrate-level phosphorylation** (a phosphate is transferred directly from an intermediate to ADP).

Net yield per glucose molecule:
- **2 ATP** (4 made − 2 used)
- **2 reduced NAD**
- **2 pyruvate**.

## 2. The link reaction
Pyruvate is **actively transported** from the cytoplasm into the **mitochondrial matrix** (if oxygen is available). In the matrix:
1. **Decarboxylation**: a carboxyl group is removed from pyruvate, released as **CO₂**.
2. **Dehydrogenation**: hydrogen is removed and accepted by **NAD**, forming **reduced NAD**.
3. The remaining 2-carbon **acetyl group** combines with **coenzyme A**, forming **acetyl CoA**.

pyruvate + NAD + CoA → acetyl CoA + CO₂ + reduced NAD

Per glucose (two pyruvates): **2 acetyl CoA, 2 CO₂, 2 reduced NAD**. No ATP is made directly.

## 3. The Krebs cycle
The Krebs cycle happens in the **mitochondrial matrix**. It is a cycle of enzyme-controlled reactions:
1. **Acetyl CoA** (2C) delivers its acetyl group to **oxaloacetate** (4C), forming **citrate** (6C). Coenzyme A is released and goes back to the link reaction.
2. Citrate is **decarboxylated** (losing CO₂) and **dehydrogenated** (reducing NAD), forming a 5-carbon compound.
3. The 5C compound is **decarboxylated** and **dehydrogenated** again (another CO₂ and reduced NAD), forming a 4-carbon compound. One **ATP** is made by **substrate-level phosphorylation**.
4. The 4C compound is converted back to **oxaloacetate** through further **dehydrogenations**, reducing one **FAD** and one more **NAD**.
5. Oxaloacetate is regenerated and can combine with another acetyl CoA.

You do not need the names of the intermediates other than citrate and oxaloacetate.

Per turn of the cycle (one acetyl CoA): **2 CO₂, 3 reduced NAD, 1 reduced FAD, 1 ATP**.
Per glucose (two turns): **4 CO₂, 6 reduced NAD, 2 reduced FAD, 2 ATP**.

The importance of the key processes:
- **Decarboxylation** releases CO₂ as a waste product (exhaled).
- **Dehydrogenation** provides hydrogen atoms (protons and electrons) to reduce NAD and FAD, which carry them to the electron transport chain: this is where most of the energy goes.
- **Substrate-level phosphorylation** makes a small amount of ATP directly.

### Totals so far per glucose
| Stage | ATP | Reduced NAD | Reduced FAD | CO₂ |
| Glycolysis | 2 | 2 | 0 | 0 |
| Link reaction | 0 | 2 | 0 | 2 |
| Krebs cycle | 2 | 6 | 2 | 4 |
| **Total** | **4** | **10** | **2** | **6** |

## 4. Oxidative phosphorylation
This happens on the **inner mitochondrial membrane** (**cristae**). It produces most of the ATP, using the energy carried by reduced NAD and reduced FAD. It needs **oxygen**.
1. **Reduced NAD** and **reduced FAD** release their **hydrogen atoms**, which split into **protons (H⁺)** and **electrons (e⁻)**. NAD and FAD are **regenerated** (oxidised) and return to glycolysis, the link reaction and the Krebs cycle.
2. The **electrons** pass along a series of **electron carriers** (proteins in the inner membrane): the **electron transport chain**. They pass by redox reactions, each carrier being reduced and then oxidised, and the electrons **lose energy** at each step.
3. The energy released is used to **actively pump protons** from the **matrix** into the **intermembrane space**.
4. This creates a **proton gradient** (high H⁺ concentration in the intermembrane space, also an electrochemical gradient), because the inner membrane is impermeable to H⁺.
5. Protons **diffuse back** into the matrix, down their gradient, through channel proteins linked to the enzyme **ATP synthase**. The flow of protons causes part of ATP synthase to rotate, driving the synthesis of **ATP from ADP + Pᵢ**. This is **chemiosmosis**.
6. At the end of the chain, **oxygen** acts as the **final electron acceptor**: it combines with the electrons and protons to form **water**.
   4H⁺ + 4e⁻ + O₂ → 2H₂O

Without oxygen, electrons cannot leave the chain, so the chain stops, reduced NAD and FAD cannot be oxidised, and the Krebs cycle and link reaction stop too.

### The chemiosmotic theory
Proposed by **Peter Mitchell** (1961): ATP synthesis is driven by a **proton gradient** across a membrane, created by an electron transport chain. The flow of protons through **ATP synthase** provides the energy to make ATP. The same mechanism works in **mitochondria** (oxidative phosphorylation) and **chloroplasts** (photophosphorylation), but:
- in mitochondria, protons are pumped from the **matrix** into the **intermembrane space**; the energy comes from **reduced NAD and FAD**; the final electron acceptor is **oxygen**
- in chloroplasts, protons are pumped from the **stroma** into the **thylakoid space**; the energy comes from **light**; the final electron acceptor is **NADP**.

### The ATP yield
Each reduced NAD can theoretically produce about **2.5 ATP**, and each reduced FAD about **1.5 ATP** (reduced FAD enters the chain later, so fewer protons are pumped).
- 10 reduced NAD × 2.5 = 25 ATP
- 2 reduced FAD × 1.5 = 3 ATP
- substrate-level ATP = 4
- **Total ≈ 32 ATP** per glucose (older textbooks say 38; the real figure is lower, about 30, because some protons leak across the membrane and ATP is used to transport pyruvate and ADP into the mitochondrion).

## Anaerobic respiration
When **oxygen is not available**, oxidative phosphorylation stops. Reduced NAD cannot be oxidised, so NAD runs out and glycolysis would stop too. Anaerobic respiration solves this by **regenerating NAD** so that **glycolysis can continue**, producing a small amount of ATP.

### Lactate fermentation (mammals, e.g. muscle cells during intense exercise)
- **Pyruvate** accepts hydrogen from **reduced NAD**, forming **lactate**, catalysed by **lactate dehydrogenase**.
  pyruvate + reduced NAD → lactate + NAD
- NAD is regenerated and goes back to glycolysis.
- It is a single step and is **reversible**.

What happens to lactate:
- It builds up in muscles, lowering pH, which inhibits enzymes and contributes to muscle fatigue.
- It is carried in the blood to the **liver**, where it is converted back to **pyruvate** (and then glucose or respired) when oxygen is available. The extra oxygen needed for this, and to restore ATP and creatine phosphate, is the **oxygen debt** (why you keep breathing hard after exercise).

### Alcoholic fermentation (yeast and plants, e.g. roots in waterlogged soil)
1. **Pyruvate** is **decarboxylated** to **ethanal** (2C), releasing **CO₂**; catalysed by **pyruvate decarboxylase**.
2. **Ethanal** accepts hydrogen from **reduced NAD**, forming **ethanol**; catalysed by **ethanol dehydrogenase** (alcohol dehydrogenase). NAD is regenerated.
   pyruvate → ethanal + CO₂; ethanal + reduced NAD → ethanol + NAD
- This is **irreversible**; ethanol is toxic at high concentrations (yeast dies at about 15% ethanol).
- Used in brewing (ethanol) and baking (CO₂ makes bread rise).

### Why anaerobic respiration yields much less ATP
Anaerobic respiration only produces the **2 ATP** (net) from **glycolysis** per glucose, compared with about 32 for aerobic respiration. This is because:
- **no oxidative phosphorylation**: without oxygen as the final electron acceptor, the electron transport chain stops, so no ATP is made by chemiosmosis
- the link reaction and Krebs cycle do not happen
- much of the energy remains **locked in lactate or ethanol**, which are not fully broken down.

Benefits of being able to respire anaerobically: organisms (and muscles) can still make some ATP quickly when oxygen is short, e.g. during a sprint, in waterlogged soil, or for yeast in sugary liquids.

### Investigating respiration in yeast (PAG 10)
- Mix yeast with glucose solution in a flask or test tube. For **anaerobic** conditions, boil the glucose solution first (to remove dissolved oxygen), cool, and add a layer of **oil or paraffin** to stop oxygen entering. For **aerobic** conditions, leave open or bubble air through.
- Measure the rate of CO₂ production: count bubbles, collect gas in a syringe or measuring cylinder over water, use a gas syringe, or use a CO₂ sensor; or use an indicator such as **methylene blue** or **DCPIP** (redox indicators accept hydrogen from dehydrogenase enzymes and lose colour).
- Variables to control: temperature (water bath), volume and concentration of glucose, mass of yeast, pH, acclimatisation time.

## Respiratory substrates
A **respiratory substrate** is any organic molecule that can be broken down in respiration to release energy for ATP. **Glucose** (carbohydrate) is the main one, but **lipids** and **proteins** can also be used.

| Substrate | Mean energy value (kJ g⁻¹) | Notes |
| **Carbohydrate** | about **16** | Used first; easily broken down |
| **Lipid** | about **39** | Highest energy: lipids have many more **hydrogen atoms** per molecule, so more reduced NAD/FAD and more protons for oxidative phosphorylation. Fatty acids enter as acetyl CoA (β-oxidation); glycerol enters glycolysis as TP. |
| **Protein** | about **17** | Used when carbohydrate and fat stores run out (e.g. starvation); amino acids are deaminated and their keto acids enter the Krebs cycle or form pyruvate/acetyl CoA |

The energy released depends mostly on the **number of hydrogen atoms** per unit mass, because most ATP is made by the electron transport chain from hydrogen carried by NAD and FAD. More hydrogen atoms means more oxygen is needed too.

## The respiratory quotient (RQ)
$$RQ=\frac{\text{volume of CO}_2\text{ produced}}{\text{volume of O}_2\text{ consumed}}$$
(using moles or volumes of gas; equal moles of gas have equal volumes)

| Respiratory substrate | RQ |
| Carbohydrate | **1.0** |
| Protein | about **0.9** |
| Lipid | about **0.7** |
| Anaerobic respiration (yeast) | **above 1** (CO₂ is produced with no O₂ used; RQ is infinity when fully anaerobic) |

> Worked example: RQ of glucose and a fatty acid
> Glucose: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O. RQ = 6 ÷ 6 = 1.0.
> Oleic acid: C₁₈H₃₄O₂ + 25.5O₂ → 18CO₂ + 17H₂O. RQ = 18 ÷ 25.5 = 0.71.

Interpreting RQ: an RQ of 0.7 at rest suggests the organism is respiring mainly fat; an RQ of 0.8–0.9 is typical of a mixed diet; an RQ greater than 1 suggests some anaerobic respiration, or the conversion of carbohydrate to fat.

## Respirometers
A **respirometer** measures the **rate of oxygen uptake** by small organisms (e.g. germinating seeds, woodlice, maggots).
1. Two tubes are set up: one contains the organisms, and the **control tube** contains the same volume of inert material (e.g. glass beads) to compensate for changes in temperature and pressure.
2. Each tube contains **soda lime** or **potassium hydroxide (KOH)**, which **absorbs CO₂**. A gauze separates the organisms from it.
3. A **manometer** (capillary U-tube) with coloured fluid connects the two tubes.
4. As the organisms respire, they take in **O₂**, and the CO₂ they produce is absorbed, so the volume of gas in the tube **decreases** and the pressure falls; the fluid in the manometer **moves towards** the tube with the organisms.
5. The distance the fluid moves in a set time is measured. Volume of O₂ used = πr² × distance moved. A syringe is used to reset the fluid.
6. Rate = volume ÷ time (÷ mass of organisms, to compare).

To find the **RQ**: repeat **without** the CO₂ absorbent. The change in volume now = CO₂ produced − O₂ consumed. So CO₂ produced = O₂ consumed (from the first experiment) + change in the second.

Variables to investigate: temperature (water bath), different respiratory substrates, substrate concentration. Control: mass and type of organism, temperature, time of acclimatisation. Ethical use of living organisms: handle carefully, avoid contact with soda lime, return them.

! Learn where each stage happens: glycolysis in the **cytoplasm**; link reaction and Krebs cycle in the **matrix**; oxidative phosphorylation on the **inner membrane (cristae)**. In anaerobic respiration, the key point is that **NAD is regenerated** so **glycolysis can continue**.

? Why is oxygen needed for aerobic respiration? :: It is the final electron acceptor in the electron transport chain, combining with electrons and protons to form water; without it the chain and Krebs cycle stop.
? What happens to pyruvate in the link reaction? :: It is decarboxylated (CO₂ removed) and dehydrogenated (reducing NAD), forming an acetyl group that joins coenzyme A to make acetyl CoA.
? Why do lipids release more energy per gram than carbohydrates? :: They contain more hydrogen atoms per gram, which are used to make more reduced NAD/FAD, so more ATP is made by oxidative phosphorylation.
? Why does anaerobic respiration produce so little ATP? :: Only glycolysis takes place (2 ATP); no oxidative phosphorylation, link reaction or Krebs cycle; energy remains in lactate or ethanol.
? An organism has an RQ of 0.7. What is it respiring? :: Mainly lipids.
`,
mnem:[['Stages and sites: “Go Like Kids On Holiday: Glycolysis in the Cytoplasm, Link and Krebs in the Matrix, Oxidative phosphorylation on the cristae”','Cytoplasm → matrix → matrix → inner membrane.'],['Glycolysis: “Phos, Split, Oxidise, Pay back”','Phosphorylation (2 ATP in) → lysis → oxidation (NAD reduced) → pyruvate (4 ATP out). Net 2 ATP, 2 NADH.'],['Link reaction: “Pyruvate loses a C and an H, then grabs CoA”','Decarboxylation + dehydrogenation → acetyl CoA.'],['Krebs per turn: “2 CO₂, 3 NAD, 1 FAD, 1 ATP: 2-3-1-1”','Double it per glucose.'],['ETC: “Oxygen is the Final Friend”','Oxygen is the final electron acceptor, forming water.'],['Anaerobic: “Muscles make Lactate (Lovely and reversible); Yeast makes Ethanol and CO₂ (Party!)”','Both regenerate NAD so glycolysis continues.'],['RQ: “Carbs 1, Proteins 0.9, Lipids 0.7: Count down”','Above 1 means anaerobic respiration.'],['Energy values: “Lipids are Loaded (39), Carbs and Proteins are Close (16, 17)”','More hydrogen atoms = more energy.']]
});

S.addCards({
'5.1.4':{t:[['Hormone','A chemical messenger secreted by an endocrine gland directly into the blood, acting on target cells with complementary receptors.'],['Endocrine gland','A ductless gland that secretes hormones directly into the blood.'],['Exocrine gland','A gland that secretes substances into a duct.'],['First messenger','A hormone that binds to a receptor on the cell surface, triggering a second messenger inside.'],['Second messenger','A molecule (e.g. cAMP) produced inside a cell in response to a hormone, activating enzymes.'],['Adenylyl cyclase','An enzyme activated by hormone binding that converts ATP to cyclic AMP.'],['Adrenal cortex','The outer part of the adrenal gland, producing steroid hormones: aldosterone, cortisol and androgens.'],['Adrenal medulla','The inner part of the adrenal gland, producing adrenaline and noradrenaline.'],['Islets of Langerhans','Groups of endocrine cells in the pancreas containing α and β cells.'],['α cells','Cells in the islets of Langerhans that secrete glucagon.'],['β cells','Cells in the islets of Langerhans that secrete insulin.'],['Glycogenesis','The conversion of glucose into glycogen.'],['Glycogenolysis','The breakdown of glycogen into glucose.'],['Gluconeogenesis','The production of glucose from non-carbohydrate sources such as amino acids and glycerol.'],['Insulin','A hormone that lowers blood glucose by increasing uptake by cells and glycogenesis.'],['Glucagon','A hormone that raises blood glucose by stimulating glycogenolysis and gluconeogenesis in the liver.'],['Type 1 diabetes','Diabetes in which the β cells are destroyed by an autoimmune response, so no insulin is produced.'],['Type 2 diabetes','Diabetes in which cells become resistant to insulin and/or less insulin is produced; linked to obesity and lifestyle.']],
 q:[['How do steroid hormones act?','Pass through the membrane, bind to receptors in the cytoplasm or nucleus, and act as transcription factors.'],['Describe how adrenaline acts on a liver cell.','Binds to receptor; activates adenylyl cyclase; ATP → cAMP; cAMP activates protein kinases; glycogen broken down to glucose.'],['Name the hormones of the adrenal cortex.','Mineralocorticoids (aldosterone), glucocorticoids (cortisol), androgens.'],['Give three effects of adrenaline.','Increased heart rate; dilated pupils; raised blood glucose; dilated bronchioles; blood diverted to muscles.'],['How do the islets look in a stained section of pancreas?','Lighter-staining rounded clusters of cells among darker-staining acini.'],['Describe the response to a rise in blood glucose.','β cells secrete insulin; more glucose transporters in cell membranes; glycogenesis; more respiration; blood glucose falls.'],['Describe the response to a fall in blood glucose.','α cells secrete glucagon; acts on liver; glycogenolysis and gluconeogenesis; blood glucose rises.'],['Why does glucagon not affect muscle cells?','Muscle cells lack glucagon receptors.'],['Describe how β cells release insulin.','Glucose enters and is respired; ATP rises; ATP-sensitive K⁺ channels close; depolarisation; voltage-gated Ca²⁺ channels open; Ca²⁺ in; exocytosis of insulin.'],['Compare the causes of Type 1 and Type 2 diabetes.','Type 1: autoimmune destruction of β cells. Type 2: insulin resistance linked to obesity, diet, inactivity.'],['Why is insulin from GM bacteria better than from pigs?','Identical to human insulin; cheaper; large quantities; fewer ethical concerns; fewer rejection reactions.'],['How might stem cells treat diabetes?','Differentiate into β cells and be implanted to produce insulin.']],
 m:[{q:'Which cells secrete insulin?',o:['α cells','β cells','Acinar cells','Hepatocytes'],a:1,e:'β cells in the islets of Langerhans.'},
  {q:'Glucagon causes:',o:['glycogenesis','glycogenolysis','more glucose transporters in muscle','fat storage'],a:1,e:'Glycogen is broken down to glucose in the liver.'},
  {q:'What is the second messenger in adrenaline action?',o:['Adrenaline','Adenylyl cyclase','Cyclic AMP','Glucose'],a:2,e:'cAMP activates enzymes inside the cell.'},
  {q:'When blood glucose rises, ATP-sensitive K⁺ channels in β cells:',o:['open','close','are unaffected','pump K⁺ in'],a:1,e:'ATP from respiring glucose closes them, causing depolarisation.'},
  {q:'Which hormone is produced by the adrenal medulla?',o:['Cortisol','Aldosterone','Adrenaline','Insulin'],a:2,e:'The medulla secretes adrenaline and noradrenaline.'},
  {q:'Type 1 diabetes is caused by:',o:['insulin resistance','obesity','autoimmune destruction of β cells','too much glucagon'],a:2,e:'Type 1 is autoimmune.'},
  {q:'The main treatment for Type 2 diabetes is initially:',o:['insulin injections','diet, exercise and weight loss','a pancreas transplant','stem cell therapy'],a:1,e:'Lifestyle changes first, then drugs.'},
  {q:'Gluconeogenesis is:',o:['glucose → glycogen','glycogen → glucose','glucose from non-carbohydrates','glucose → fat'],a:2,e:'From glycerol and amino acids.'},
  {q:'An exocrine gland:',o:['secretes hormones into the blood','secretes into a duct','has no ducts','only produces enzymes in the blood'],a:1,e:'Exocrine = via ducts.'}]},
'5.1.5':{t:[['Tropism','A directional growth response to a directional stimulus.'],['Phototropism','Growth in response to the direction of light.'],['Geotropism','Growth in response to gravity.'],['Thigmonasty','A non-directional response to touch, e.g. Mimosa folding its leaves.'],['Auxin','A plant hormone that promotes cell elongation in shoots and causes apical dominance.'],['Gibberellin','A plant hormone that causes stem elongation and seed germination.'],['Abscisic acid','A plant hormone that causes stomatal closure and seed dormancy.'],['Ethene','A gaseous plant hormone that promotes fruit ripening and leaf abscission.'],['Apical dominance','Inhibition of side bud growth by auxin produced in the apical bud.'],['Abscission','The shedding of leaves, flowers or fruit.'],['Central nervous system','The brain and spinal cord.'],['Peripheral nervous system','The neurones that connect the CNS to the rest of the body.'],['Somatic nervous system','The part of the nervous system under conscious control, stimulating skeletal muscles.'],['Autonomic nervous system','The part of the nervous system under subconscious control, stimulating smooth muscle, cardiac muscle and glands.'],['Cerebrum','The part of the brain controlling conscious thought, memory, language, vision and voluntary movement.'],['Cerebellum','The part of the brain coordinating movement and balance.'],['Medulla oblongata','The part of the brain controlling heart rate and breathing rate.'],['Hypothalamus','The part of the brain controlling homeostasis (temperature, water balance) and the pituitary.'],['Reflex','A rapid, automatic, involuntary response to a stimulus.'],['Sarcomere','The repeating unit of a myofibril, between two Z lines.'],['Sarcoplasmic reticulum','A specialised ER in muscle fibres that stores calcium ions.'],['Tropomyosin','A protein that blocks the myosin-binding sites on actin in resting muscle.'],['Neuromuscular junction','The synapse between a motor neurone and a muscle fibre.'],['Creatine phosphate','A molecule in muscle that rapidly regenerates ATP by donating a phosphate to ADP.']],
 q:[['Explain positive phototropism in shoots.','Auxin moves to the shaded side, causing more cell elongation there, so the shoot bends towards the light.'],['How does auxin cause cell elongation?','Causes H⁺ pumping into cell walls; low pH activates expansins; cell walls loosen; cell takes up water and elongates.'],['What are two plant chemical defences against herbivores?','Alkaloids (e.g. caffeine, nicotine) and tannins; pheromones to attract predators of herbivores.'],['How does ethene cause leaf fall?','Stimulates cellulase production, which digests cell walls in the abscission layer.'],['How does ABA close stomata?','Ions (K⁺) leave guard cells; water potential rises; water leaves by osmosis; guard cells become flaccid.'],['Give three commercial uses of plant hormones.','Ethene to ripen fruit; auxin rooting powders; synthetic auxin weedkillers; gibberellins for seedless grapes and malting.'],['Describe the knee jerk reflex.','Tap stretches quadriceps; stretch receptors; sensory neurone synapses directly with motor neurone in spinal cord; quadriceps contracts.'],['Give the survival value of reflexes.','Fast; involuntary so brain is free; innate; prevent injury.'],['How do baroreceptors affect heart rate?','High blood pressure → more impulses along vagus nerve → SAN slowed → heart rate decreases.'],['Describe the fight or flight response.','Hypothalamus activates sympathetic system and adrenal medulla (adrenaline); heart rate up, breathing up, blood glucose up, pupils dilate, blood to muscles.'],['Compare skeletal and smooth muscle.','Skeletal: striated, multinucleate, voluntary, rapid contraction, fatigues. Smooth: unstriated, spindle cells, involuntary, slow, sustained.'],['What happens to the bands in contraction?','Sarcomere, I band and H zone shorten; A band stays the same.'],['What is the role of ATP in muscle contraction?','Detaches myosin heads from actin; hydrolysis re-cocks the head; active transport of Ca²⁺ back into sarcoplasmic reticulum.']],
 m:[{q:'Which hormone stimulates amylase production in germinating seeds?',o:['Auxin','Gibberellin','ABA','Ethene'],a:1,e:'Gibberellin acts on the aleurone layer.'},
  {q:'Removing the apical bud of a plant causes:',o:['the plant to grow taller','side buds to grow','leaves to fall','stomata to close'],a:1,e:'Less auxin, so apical dominance is lost.'},
  {q:'Which part of the brain controls balance and coordination?',o:['Cerebrum','Cerebellum','Medulla oblongata','Hypothalamus'],a:1,e:'The cerebellum.'},
  {q:'The parasympathetic nerve that slows the heart is the:',o:['accelerator nerve','vagus nerve','phrenic nerve','optic nerve'],a:1,e:'Vagus nerve releases acetylcholine at the SAN.'},
  {q:'During muscle contraction, which band stays the same length?',o:['I band','H zone','A band','Sarcomere'],a:2,e:'The A band is the length of the myosin filaments.'},
  {q:'What does calcium bind to in muscle contraction?',o:['Actin','Myosin','Troponin','Tropomyosin'],a:2,e:'Ca²⁺ binds troponin, which moves tropomyosin.'},
  {q:'A rise in blood CO₂ is detected by:',o:['baroreceptors','chemoreceptors','stretch receptors','photoreceptors'],a:1,e:'Chemoreceptors in the carotid arteries, aorta and medulla.'},
  {q:'Synthetic auxins kill broad-leaved weeds because:',o:['they stop photosynthesis','they cause uncontrolled growth','they close stomata','they cause leaf fall'],a:1,e:'The weeds grow too fast and die.'},
  {q:'Creatine phosphate is used to:',o:['store calcium','regenerate ATP rapidly','break down lactate','bind to actin'],a:1,e:'Donates phosphate to ADP.'},
  {q:'Which is part of the autonomic nervous system?',o:['Somatic system','Sympathetic system','Spinal cord','Cerebrum'],a:1,e:'Autonomic = sympathetic + parasympathetic.'}]},
'5.2.1':{t:[['Autotroph','An organism that makes its own organic compounds from inorganic ones, e.g. by photosynthesis.'],['Heterotroph','An organism that obtains organic compounds by eating other organisms.'],['Compensation point','The light intensity at which the rate of photosynthesis equals the rate of respiration.'],['Thylakoid','A flattened membrane sac in a chloroplast; site of the light-dependent stage.'],['Granum','A stack of thylakoids.'],['Stroma','The fluid matrix of the chloroplast; site of the light-independent stage.'],['Photosystem','A complex of pigments in the thylakoid membrane, with a light harvesting system and a reaction centre.'],['Accessory pigments','Pigments such as chlorophyll b and carotenoids that absorb light and pass the energy to the reaction centre.'],['Rf value','Distance moved by a pigment ÷ distance moved by the solvent front.'],['Photolysis','The splitting of water using light energy, producing protons, electrons and oxygen.'],['Photophosphorylation','Making ATP from ADP and Pi using light energy.'],['Chemiosmosis','The flow of protons down their gradient through ATP synthase, driving ATP synthesis.'],['Non-cyclic photophosphorylation','Uses PSII and PSI, producing ATP, reduced NADP and oxygen.'],['Cyclic photophosphorylation','Uses PSI only, producing ATP only.'],['RuBisCO','The enzyme that catalyses the fixation of CO₂ with RuBP.'],['RuBP','Ribulose bisphosphate: the 5-carbon CO₂ acceptor in the Calvin cycle.'],['GP','Glycerate 3-phosphate: the 3-carbon product of carbon fixation.'],['TP','Triose phosphate: the 3-carbon sugar made by reducing GP.'],['Limiting factor','The factor in shortest supply that limits the rate of a process.']],
 q:[['How are photosynthesis and respiration linked?','Products of one are the raw materials of the other.'],['Describe the structure of a chloroplast.','Double membrane envelope; thylakoids stacked into grana; intergranal lamellae; stroma with enzymes, starch grains, DNA and ribosomes.'],['Why are accessory pigments important?','They absorb a wider range of wavelengths and pass the energy to the reaction centre.'],['How is an Rf value calculated?','Distance moved by pigment ÷ distance moved by solvent front.'],['Describe non-cyclic photophosphorylation.','Light excites electrons in PSII; electrons pass along ETC, pumping H⁺; ATP made by chemiosmosis; PSI electrons excited and reduce NADP; photolysis replaces PSII electrons.'],['Describe the Calvin cycle.','CO₂ + RuBP → 2 GP (RuBisCO); GP reduced to TP using ATP and reduced NADP; most TP regenerates RuBP using ATP.'],['Give three uses of TP.','Hexose sugars (sucrose, starch, cellulose); glycerol and fatty acids (lipids); amino acids; regenerating RuBP.'],['What happens to GP, RuBP and TP when light intensity falls?','GP rises; RuBP and TP fall.'],['How does water stress reduce photosynthesis?','Stomata close (ABA) so less CO₂ enters.'],['How would you change light intensity in a photosynthesis experiment?','Move the lamp; intensity ∝ 1/d².'],['Why put a glass tank of water between a lamp and pondweed?','To absorb heat, keeping temperature constant.']],
 m:[{q:'Where does the Calvin cycle take place?',o:['Thylakoid membrane','Stroma','Intermembrane space','Cytoplasm'],a:1,e:'The light-independent stage is in the stroma.'},
  {q:'Which product of the light-dependent stage is NOT used in the Calvin cycle?',o:['ATP','Reduced NADP','Oxygen','None: all are used'],a:2,e:'Oxygen is a by-product.'},
  {q:'CO₂ combines with RuBP to form:',o:['TP','two molecules of GP','glucose','oxaloacetate'],a:1,e:'The unstable 6C compound splits into 2 GP.'},
  {q:'Cyclic photophosphorylation produces:',o:['ATP only','ATP and reduced NADP','ATP, reduced NADP and O₂','O₂ only'],a:0,e:'PSI only; no photolysis or NADP reduction.'},
  {q:'If CO₂ concentration falls, what happens to RuBP?',o:['Falls','Rises','No change','Becomes GP faster'],a:1,e:'RuBP is not used to fix CO₂, so it builds up.'},
  {q:'A pigment moves 3.2 cm; the solvent front moves 8.0 cm. The Rf is:',o:['0.25','0.4','2.5','4.8'],a:1,e:'3.2 ÷ 8.0 = 0.4.'},
  {q:'Which pigment is in the reaction centre?',o:['Chlorophyll a','Chlorophyll b','Carotene','Xanthophyll'],a:0,e:'Chlorophyll a is the primary pigment.'},
  {q:'A lamp moves from 10 cm to 5 cm. Light intensity:',o:['doubles','halves','increases four times','stays the same'],a:2,e:'1/d²: (10/5)² = 4.'},
  {q:'What is the source of electrons that replace those lost from PSII?',o:['NADP','Photolysis of water','PSI','ATP'],a:1,e:'Water is split.'},
  {q:'What proportion of TP is used to regenerate RuBP?',o:['1/6','1/2','5/6','All of it'],a:2,e:'5 of every 6 TP.'}]},
'5.2.2':{t:[['Glycolysis','The splitting of glucose into two pyruvate in the cytoplasm, producing 2 ATP and 2 reduced NAD (net).'],['Link reaction','The conversion of pyruvate to acetyl CoA in the matrix, releasing CO₂ and reducing NAD.'],['Krebs cycle','A cycle of reactions in the matrix that oxidises acetyl groups, producing CO₂, reduced NAD, reduced FAD and ATP.'],['Oxidative phosphorylation','ATP synthesis using energy from the electron transport chain, on the inner mitochondrial membrane.'],['Decarboxylation','The removal of carbon dioxide from a molecule.'],['Dehydrogenation','The removal of hydrogen from a molecule.'],['Substrate-level phosphorylation','Making ATP by transferring a phosphate directly from a substrate to ADP.'],['NAD','A coenzyme that carries hydrogen from respiratory substrates to the electron transport chain.'],['Coenzyme A','A coenzyme that carries acetyl groups from the link reaction to the Krebs cycle.'],['Cristae','Folds of the inner mitochondrial membrane, giving a large surface area for the ETC and ATP synthase.'],['Final electron acceptor','Oxygen, which combines with electrons and protons at the end of the ETC to form water.'],['ATP synthase','An enzyme in the inner membrane that makes ATP as protons flow through it.'],['Lactate fermentation','Anaerobic respiration in mammals: pyruvate is reduced to lactate, regenerating NAD.'],['Alcoholic fermentation','Anaerobic respiration in yeast: pyruvate → ethanal + CO₂, ethanal → ethanol, regenerating NAD.'],['Oxygen debt','The extra oxygen needed after exercise to break down lactate and restore ATP.'],['Respiratory substrate','An organic molecule broken down in respiration to release energy.'],['Respiratory quotient','CO₂ produced ÷ O₂ consumed.'],['Respirometer','Apparatus for measuring the rate of oxygen uptake by organisms.']],
 q:[['Why do organisms need ATP?','Active transport, anabolic reactions, movement, maintaining body temperature, cell division.'],['Describe the structure of a mitochondrion.','Double membrane; inner folded into cristae; matrix with enzymes, DNA and ribosomes; intermembrane space.'],['Describe glycolysis.','Glucose phosphorylated by 2 ATP to hexose bisphosphate; split into 2 TP; TP oxidised (NAD reduced); converted to pyruvate making 4 ATP.'],['What are the products of the link reaction per glucose?','2 acetyl CoA, 2 CO₂, 2 reduced NAD.'],['What are the products of one turn of the Krebs cycle?','2 CO₂, 3 reduced NAD, 1 reduced FAD, 1 ATP.'],['Describe oxidative phosphorylation.','Reduced NAD/FAD release H; electrons pass along ETC; energy pumps H⁺ into intermembrane space; H⁺ diffuses back through ATP synthase making ATP; oxygen is the final acceptor, forming water.'],['Why is the inner membrane folded?','Large surface area for ETC proteins and ATP synthase.'],['Describe lactate fermentation.','Pyruvate accepts H from reduced NAD forming lactate (lactate dehydrogenase), regenerating NAD.'],['Why is anaerobic respiration important?','Regenerates NAD so glycolysis can continue to make some ATP without oxygen.'],['What are the RQ values for different substrates?','Carbohydrate 1.0; protein 0.9; lipid 0.7.'],['How does a respirometer work?','Soda lime absorbs CO₂; O₂ uptake reduces volume; manometer fluid moves; volume = πr² × distance.'],['Why do lipids release more energy per gram?','More hydrogen atoms, so more reduced NAD/FAD and more ATP from oxidative phosphorylation.']],
 m:[{q:'Where does the Krebs cycle take place?',o:['Cytoplasm','Mitochondrial matrix','Inner membrane','Intermembrane space'],a:1,e:'Link reaction and Krebs cycle are in the matrix.'},
  {q:'Net ATP from glycolysis per glucose is:',o:['1','2','4','36'],a:1,e:'4 made − 2 used = 2.'},
  {q:'What is the final electron acceptor in aerobic respiration?',o:['NAD','FAD','Oxygen','Water'],a:2,e:'Oxygen combines with electrons and protons to form water.'},
  {q:'Which compound combines with acetyl CoA in the Krebs cycle?',o:['Citrate','Pyruvate','Oxaloacetate','Glucose'],a:2,e:'Oxaloacetate (4C) + acetyl (2C) → citrate (6C).'},
  {q:'In yeast, anaerobic respiration produces:',o:['lactate','ethanol and CO₂','lactate and CO₂','water and CO₂'],a:1,e:'Alcoholic fermentation.'},
  {q:'An RQ of 0.7 suggests the substrate is:',o:['glucose','protein','lipid','a mixture under anaerobic conditions'],a:2,e:'Lipids have an RQ of about 0.7.'},
  {q:'In a respirometer, soda lime is used to:',o:['absorb O₂','absorb CO₂','release O₂','keep temperature constant'],a:1,e:'So the volume change shows O₂ uptake.'},
  {q:'Protons are pumped into which region during oxidative phosphorylation?',o:['Matrix','Intermembrane space','Cytoplasm','Thylakoid space'],a:1,e:'Creating a proton gradient across the inner membrane.'},
  {q:'Which process produces most ATP in aerobic respiration?',o:['Glycolysis','Link reaction','Krebs cycle','Oxidative phosphorylation'],a:3,e:'About 28 of the ~32 ATP.'},
  {q:'Calculate the RQ: C₁₈H₃₆O₂ + 26O₂ → 18CO₂ + 18H₂O.',o:['0.69','1.0','1.44','0.5'],a:0,e:'18 ÷ 26 = 0.69.'},
  {q:'Why does anaerobic respiration yield less ATP?',o:['Glycolysis stops','No oxidative phosphorylation','More NAD is made','Glucose is not used'],a:1,e:'Only glycolysis produces ATP.'}]}
});

S.addMemo({
 cloze:[{id:'cz-insulin',t:'5.1.4',title:'Insulin secretion by β cells',text:'When blood glucose rises, glucose enters the β cells and is [[respired|metabolised]], increasing the concentration of [[ATP]]. ATP causes [[potassium|K+]] channels to close, so the membrane [[depolarises]]. Voltage-gated [[calcium]] channels open and the ions diffuse in. They cause [[vesicles]] containing insulin to fuse with the membrane, releasing insulin by [[exocytosis]].'},
  {id:'cz-glucose',t:'5.1.4',title:'Blood glucose control',text:'When blood glucose falls, [[α|alpha]] cells in the islets of Langerhans secrete [[glucagon]]. It binds to receptors on [[liver]] cells and stimulates [[glycogenolysis]], the breakdown of glycogen, and [[gluconeogenesis]], making glucose from non-carbohydrates. When blood glucose rises, [[β|beta]] cells secrete [[insulin]], which stimulates [[glycogenesis]]. This is an example of [[negative]] feedback.'},
  {id:'cz-contract',t:'5.1.5',title:'Muscle contraction',text:'An action potential travels down the [[T-tubules|T tubules]] and causes the [[sarcoplasmic reticulum]] to release calcium ions. These bind to [[troponin]], which moves [[tropomyosin]] away from the binding sites on [[actin]]. [[Myosin]] heads bind, forming cross-bridges, and tilt in the [[power stroke]], pulling actin towards the centre of the sarcomere. [[ATP]] binds to the myosin head, causing it to detach.'},
  {id:'cz-auxin',t:'5.1.5',title:'Phototropism',text:'Auxin is produced in the shoot [[tip]]. When light comes from one side, auxin moves to the [[shaded]] side. Auxin causes [[cell elongation]] by making cell walls more [[flexible|plastic]]. The shaded side grows [[faster]], so the shoot bends [[towards]] the light. This is positive [[phototropism]].'},
  {id:'cz-ldr',t:'5.2.1',title:'Light-dependent stage',text:'Light excites electrons in [[photosystem II|PSII]]. They pass along the electron [[transport]] chain, releasing energy that pumps [[protons|H+]] into the thylakoid space. Protons diffuse back through [[ATP synthase]], making ATP: this is [[chemiosmosis]]. Electrons from PSI reduce [[NADP]]. Electrons lost from PSII are replaced by the [[photolysis]] of water, which also releases [[oxygen]].'},
  {id:'cz-calvin',t:'5.2.1',title:'The Calvin cycle',text:'In the [[stroma]], carbon dioxide combines with [[RuBP]], catalysed by the enzyme [[RuBisCO]], forming two molecules of [[GP]]. GP is reduced to [[TP]] using [[ATP]] and [[reduced NADP]]. Five out of every six TP molecules are used to [[regenerate]] RuBP.'},
  {id:'cz-glycolysis',t:'5.2.2',title:'Glycolysis',text:'Glycolysis occurs in the [[cytoplasm]]. Glucose is [[phosphorylated]] using two ATP to form hexose bisphosphate, which splits into two [[triose phosphate|TP]] molecules. These are [[oxidised|dehydrogenated]], reducing [[NAD]], and converted to [[pyruvate]]. The net yield is [[2|two]] ATP per glucose.'},
  {id:'cz-oxphos',t:'5.2.2',title:'Oxidative phosphorylation',text:'Reduced NAD and reduced FAD release hydrogen atoms, which split into protons and [[electrons]]. The electrons pass along the [[electron transport chain]] on the [[cristae|inner membrane]]. The energy released pumps protons into the [[intermembrane space]], forming a proton gradient. Protons diffuse back through [[ATP synthase]]. [[Oxygen]] is the final electron acceptor, forming [[water]].'},
  {id:'cz-anaerobic',t:'5.2.2',title:'Anaerobic respiration',text:'In mammals, pyruvate accepts hydrogen from reduced NAD to form [[lactate]], catalysed by lactate [[dehydrogenase]]. In yeast, pyruvate is [[decarboxylated]] to [[ethanal]], which is then reduced to [[ethanol]]. In both cases [[NAD]] is regenerated, so [[glycolysis]] can continue.'}],
 order:[{id:'ord-contract',t:'5.1.5',title:'Muscle contraction',steps:['Action potential arrives at the neuromuscular junction','Sarcolemma depolarises','Action potential spreads down T-tubules','Sarcoplasmic reticulum releases Ca²⁺','Ca²⁺ binds to troponin','Tropomyosin moves, exposing binding sites on actin','Myosin heads bind to actin (cross-bridges)','Power stroke pulls actin towards the M line','ATP binds and the myosin head detaches','ATP hydrolysis re-cocks the myosin head']},
  {id:'ord-reflex',t:'5.1.5',title:'A reflex arc',steps:['Stimulus','Receptor','Sensory neurone','Relay neurone in the spinal cord','Motor neurone','Effector','Response']},
  {id:'ord-calvin',t:'5.2.1',title:'The Calvin cycle',steps:['CO₂ diffuses into the stroma','CO₂ combines with RuBP (RuBisCO)','Unstable 6C compound forms','It splits into two GP','GP is reduced to TP using reduced NADP and ATP','Some TP makes glucose and other organic molecules','Most TP regenerates RuBP using ATP']},
  {id:'ord-resp',t:'5.2.2',title:'Stages of aerobic respiration',steps:['Glycolysis in the cytoplasm','Pyruvate actively transported into the matrix','Link reaction forms acetyl CoA','Krebs cycle in the matrix','Reduced NAD and FAD carry hydrogen to the cristae','Electron transport chain pumps protons','Protons flow through ATP synthase','Oxygen accepts electrons and forms water']},
  {id:'ord-tlc',t:'5.2.1',title:'Thin layer chromatography of pigments',steps:['Grind leaves with propanone and sand','Draw a pencil baseline on the TLC plate','Spot extract on the baseline, drying between spots','Stand the plate in solvent below the baseline','Cover the beaker','Remove when the solvent nears the top','Mark the solvent front in pencil','Measure distances and calculate Rf values']}],
 sort:[{id:'srt-hormones',t:'5.1.5',title:'Which plant hormone?',bins:['Auxin','Gibberellin','Abscisic acid','Ethene'],items:[['Apical dominance',0],['Stem elongation',1],['Stomatal closure in drought',2],['Fruit ripening',3],['Phototropism',0],['Seed germination (amylase)',1],['Rooting powder',0],['Seed dormancy',2],['Leaf abscission',3],['Seedless grapes',1]]},
  {id:'srt-brain',t:'5.1.5',title:'Which part of the brain?',bins:['Cerebrum','Cerebellum','Medulla oblongata','Hypothalamus'],items:[['Conscious thought and memory',0],['Balance and coordination',1],['Controls heart rate',2],['Thermoregulation',3],['Controls breathing rate',2],['Language and vision',0],['Osmoreceptors',3],['Fine control of movement',1]]},
  {id:'srt-ans',t:'5.1.5',title:'Sympathetic or parasympathetic?',bins:['Sympathetic','Parasympathetic'],items:[['Increases heart rate',0],['Stimulates digestion',1],['Dilates pupils',0],['Noradrenaline at the effector',0],['Vagus nerve',1],['Constricts bronchioles',1],['Fight or flight',0],['Rest and digest',1]]},
  {id:'srt-sites',t:'5.2.2',title:'Where does it happen?',bins:['Cytoplasm','Mitochondrial matrix','Inner mitochondrial membrane','Thylakoid membrane','Chloroplast stroma'],items:[['Glycolysis',0],['Krebs cycle',1],['Link reaction',1],['Electron transport chain in respiration',2],['Photolysis of water',3],['Calvin cycle',4],['Lactate fermentation',0],['Photophosphorylation',3],['RuBisCO fixes CO₂',4]]},
  {id:'srt-gp',t:'5.2.1',title:'What happens to GP?',bins:['GP rises','GP falls'],items:[['Light intensity decreases',0],['CO₂ concentration decreases',1],['Plant moved from light to dark',0],['Temperature falls below the optimum',1]]},
  {id:'srt-rq',t:'5.2.2',title:'RQ value',bins:['About 0.7','About 0.9','1.0','Greater than 1'],items:[['Lipid',0],['Protein',1],['Glucose',2],['Yeast respiring anaerobically',3],['Starch',2],['Fatty acids',0]]},
  {id:'srt-diabetes',t:'5.1.4',title:'Type 1 or Type 2 diabetes?',bins:['Type 1','Type 2'],items:[['Autoimmune destruction of β cells',0],['Insulin resistance',1],['Linked to obesity',1],['Usually starts in childhood',0],['Treated by insulin injections from diagnosis',0],['Treated first by diet and exercise',1]]}]
});
})();
