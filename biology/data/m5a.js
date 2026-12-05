/* Module 5 part A: 5.1.1 Communication and homeostasis, 5.1.2 Excretion, 5.1.3 Neuronal communication */
(function(){
const S=window.SPEC;
const N5='Notes/OCR-A/5-Communication-Homeostasis-and-Energy/';

S.addTopic({id:'5.1.1',mod:5,as:false,title:'Communication and homeostasis',short:'Why multicellular organisms need communication, cell signalling, homeostasis and feedback, and temperature control in ectotherms and endotherms.',
spec:['(a) the need for communication systems in multicellular organisms','(b) the communication between cells by cell signalling','(c) the principles of homeostasis: receptors, effectors, negative and positive feedback','(d) the physiological and behavioural responses involved in temperature control in ectotherms and endotherms: peripheral temperature receptors, the hypothalamus, effectors in skin and muscles'],
pags:[],
pmt:[['PMT summary notes 5.1','Summary/5.1. Communication and Homeostasis.pdf'],['PMT mind map 5.1.1','Mind-Maps/5.1.1 Homeostasis.pdf']].map(([l,f])=>[l,N5+f]),
keys:['stimulus','receptor','effector','response','cell signalling','neuronal','hormonal','homeostasis','internal environment','negative feedback','positive feedback','set point|optimum','coordination centre','ectotherm','endotherm','thermoregulation','hypothalamus','peripheral temperature receptors','thermoreceptors','vasodilation','vasoconstriction','arterioles','sweating','evaporation','hair erector muscles','shivering','metabolic rate','thyroxine','basking','behavioural','physiological'],
notes:String.raw`
## Why multicellular organisms need communication
Multicellular organisms are made of many cells, organised into tissues and organs with **specialised** functions. Their cells depend on each other, so their activities must be **coordinated**. They also need to respond to **changes in the environment**, both:
- the **external environment** (e.g. temperature, light, predators), and
- the **internal environment**, i.e. the **tissue fluid** that bathes cells (its temperature, pH, water potential, glucose concentration).

Cells need a constant internal environment for **enzymes** to work at a steady rate and for cells to function properly. A good communication system:
- covers the **whole body**
- lets cells communicate **specifically** (the right message goes to the right cells)
- is **fast** where needed (e.g. escaping a predator)
- allows both **short-term** and **long-term** responses.

A **stimulus** is a change in the environment. It is detected by a **receptor**, which passes information to a **coordinator** (the brain, spinal cord or an endocrine gland), which sends a signal to an **effector** (a muscle or gland) that brings about a **response**:
**stimulus → receptor → communication pathway → coordinator → effector → response**

## Cell signalling
**Cell signalling** is how one cell releases a chemical that is detected by another cell, which then responds. Mammals have two main systems:
- **Neuronal system**: an interconnected network of **neurones** that signal to each other at **synapses** using **neurotransmitters**. It is **fast**, short-lived and localised (e.g. muscle contraction).
- **Hormonal system**: **endocrine glands** release **hormones** into the blood. Hormones travel to **target cells** with complementary **receptors**. It is **slower**, longer-lasting and widespread (e.g. growth, blood glucose control).

Cells can signal to:
- **adjacent cells** (e.g. neurones at a synapse)
- **distant cells** (e.g. hormones in the blood).

In both, the signal molecule binds to a **specific receptor** on the target cell, whose shape is **complementary** to it. Cell signalling also coordinates the immune response (cytokines, see 4.1.1).

## Homeostasis
**Homeostasis** is the **maintenance of a relatively constant internal environment**, within narrow limits, despite changes in the internal or external environment. Examples include body temperature, blood glucose concentration, blood water potential, blood pH, and blood pressure.

The parts of a homeostatic system:
- **Receptors (sensors)**: detect a change from the optimum (**set point**).
- **Coordination centre**: e.g. the hypothalamus; receives information from receptors and coordinates a response.
- **Effectors**: muscles or glands that carry out the response.

### Negative feedback
**Negative feedback** is when a change in a factor triggers a response that **reverses the change**, returning the factor towards the **optimum**.
1. A factor (e.g. temperature) rises above the optimum.
2. Receptors detect the change.
3. The coordinator sends signals to effectors.
4. Effectors bring about responses that lower the factor.
5. The factor returns to the optimum; receptors detect this and the response stops.

The factor fluctuates slightly around the set point. Having **separate mechanisms** that move the factor up or down (e.g. insulin and glucagon) gives a faster, more controlled response.

### Positive feedback
**Positive feedback** is when a change triggers a response that **increases the change further**, moving the factor **away** from the optimum. It is **not** part of homeostasis but is useful in some situations:
- **Childbirth**: the baby’s head pushes on the cervix → the hormone **oxytocin** is released → the uterus contracts more strongly → more pressure on the cervix → more oxytocin, until the baby is born.
- **Blood clotting**: platelets release chemicals that activate more platelets.
- **Action potential**: opening some sodium ion channels causes depolarisation, which opens more channels (5.1.3).
- It can be harmful: **hypothermia** (low body temperature slows enzymes and metabolism, so less heat is produced and the temperature falls further).

## Temperature control
Enzymes work best at an optimum temperature. If the body is too cold, enzyme activity falls and metabolism slows; if too hot, enzymes denature. So organisms control their temperature: **thermoregulation**.

### Ectotherms
**Ectotherms** (e.g. reptiles, amphibians, fish, insects) **cannot control their body temperature internally**, so it varies with the environment. They control it mainly by **behaviour**:
- **Basking** in the sun, or lying on warm surfaces (conduction), to warm up; **orientating** the body to expose a large surface area to the sun.
- Moving into **shade**, burrows or water, or orienting to expose less surface, to cool down.
- **Increasing respiration** by contracting muscles (e.g. locusts or bees “shivering” wing muscles before flight).
- Being less active at night or in cold weather.
- Some changes in body colour (darker absorbs more heat).

Advantages: they need **less food** (they use less energy to keep warm), so they can survive with less food and more of their energy goes into growth. Disadvantages: they are **less active in cold conditions** (vulnerable to predators) and may not be able to live in very cold places.

### Endotherms
**Endotherms** (mammals and birds) **maintain a constant body temperature** using heat from **metabolism**, whatever the external temperature (within limits). They use **physiological** and **behavioural** responses.

Advantages: constant temperature whatever the environment; can be **active at all times**, including cold nights; can live in cold places. Disadvantages: need **much more food** (a large part of their energy is used to maintain body temperature), so less goes into growth; can overheat in hot climates.

### How endotherms control their temperature
1. **Receptors**:
   - **Peripheral temperature receptors** in the **skin** detect changes in the **external** temperature and send impulses to the hypothalamus. This gives an early warning.
   - **Thermoreceptors in the hypothalamus** detect changes in the temperature of the **blood** flowing through it (the core temperature).
2. **Coordinator**: the **hypothalamus** in the brain acts as the thermoregulatory centre. It has a **heat loss centre** and a **heat gain centre**, which send impulses through the **autonomic nervous system** to effectors.
3. **Effectors** in the skin and muscles respond.

### Responses to being too hot
| Response | How it works |
| **Vasodilation** | **Arterioles** near the skin surface **dilate** (their smooth muscle relaxes), so more blood flows through capillaries near the surface; more heat is lost by **radiation** from the skin (skin goes red). Shunt vessels constrict. |
| **Sweating** | Sweat glands secrete sweat onto the skin; **evaporation** of water from sweat **uses heat energy** from the body (latent heat), cooling the skin. |
| **Hairs lie flat** | **Hair erector muscles relax**, so hairs lie flat, trapping **less** insulating air near the skin, so more heat is lost. |
| **Lower metabolic rate** | Less heat is produced by respiration (e.g. less thyroxine secreted). |
| Behaviour | Moving to shade, removing clothes, panting (dogs), licking fur, spreading out, being inactive. |

### Responses to being too cold
| Response | How it works |
| **Vasoconstriction** | Arterioles near the surface **constrict** (smooth muscle contracts), so less blood flows near the skin and **less heat is lost** by radiation (skin goes pale). |
| **Shivering** | Rapid, involuntary contraction and relaxation of skeletal muscles; **respiration** in the muscle cells releases heat. |
| **Hairs stand up** | **Hair erector muscles contract**, raising hairs, which trap a layer of **insulating air** (in humans: goosebumps). |
| **Less sweating** | Less heat lost by evaporation. |
| **Higher metabolic rate** | More **thyroxine** and **adrenaline** are released, increasing the rate of respiration in cells, especially in the liver, so more heat is produced. |
| Behaviour | Moving into the sun or shelter, huddling, curling up (less surface area), putting on clothes, hibernation. |

! In thermoregulation answers, be precise: it is the **arterioles** that dilate or constrict, not capillaries (capillaries have no muscle), and blood vessels do not “move” closer to the skin. Heat is lost by **radiation**, and sweat cools because **evaporation** needs heat energy.

? Why do multicellular organisms need communication systems? :: To coordinate the activities of specialised cells and respond to changes in the internal and external environment.
? What is negative feedback? :: A change triggers a response that reverses it, returning the factor to the optimum.
? Give an example of positive feedback. :: Oxytocin in childbirth (also blood clotting, action potentials).
? Explain why ectotherms need less food than endotherms. :: They don’t use energy from respiration to keep their body temperature constant.
`,
mnem:[['The control loop: “Silly Rabbits Can Eat Radishes”','<b>S</b>timulus → <b>R</b>eceptor → <b>C</b>oordinator → <b>E</b>ffector → <b>R</b>esponse.'],['Negative vs positive: “Negative Neutralises, Positive Pushes”','Negative feedback reverses the change; positive feedback amplifies it (childbirth, clotting, action potential).'],['Too hot: “Very Sweaty, Flat hairs”','<b>V</b>asodilation, <b>S</b>weating, hairs <b>F</b>lat, lower metabolism.'],['Too cold: “Very Shivery, Hairs Up”','<b>V</b>asoconstriction, <b>S</b>hivering, <b>H</b>airs raised (hair erector muscles contract), more thyroxine.'],['Ecto vs endo: “Ecto = Exterior heat, Endo = Endogenous (inside) heat”','Ectotherms rely on behaviour and the environment; endotherms use metabolic heat.']]
});

S.addTopic({id:'5.1.2',mod:5,as:false,title:'Excretion as an example of homeostatic control',short:'Excretion, the liver and urea, kidney structure and the nephron, osmoregulation with ADH, kidney failure and its treatment, and urine tests.',
spec:['(a) the term excretion and its importance in maintaining metabolism and homeostasis','(b) (i) the structure and functions of the mammalian liver: glycogen storage, detoxification, urea formation (ornithine cycle in outline); (ii) the histology of liver tissue','(c) (i) the structure, mechanisms of action and functions of the mammalian kidney: ultrafiltration, selective reabsorption, production of urine; (ii) kidney dissection; (iii) the histology of nephrons','(d) the control of the water potential of the blood: osmoreceptors, hypothalamus, posterior pituitary, ADH, collecting ducts','(e) the effects of kidney failure and its treatments: GFR, electrolyte balance, haemodialysis, transplants','(f) how excretory products can be used in medical diagnosis: monoclonal antibodies in pregnancy tests; testing for anabolic steroids and drugs'],
pags:[],
pmt:[['PMT summary notes 5.1','Summary/5.1. Communication and Homeostasis.pdf'],['PMT mind map 5.1.2','Mind-Maps/5.1.2 Excretion.pdf']].map(([l,f])=>[l,N5+f]),
keys:['excretion','metabolic waste','carbon dioxide','urea','ammonia','deamination','ornithine cycle','liver','hepatic artery','hepatic portal vein','hepatic vein','bile duct','lobule','hepatocytes','sinusoids','Kupffer cells','central vein','glycogen','detoxification','catalase','alcohol dehydrogenase','kidney','cortex','medulla','pelvis','ureter','renal artery','renal vein','nephron','Bowman’s capsule','glomerulus','afferent arteriole','efferent arteriole','podocytes','basement membrane','ultrafiltration','proximal convoluted tubule','microvilli','selective reabsorption','co-transport','loop of Henle','descending limb','ascending limb','countercurrent multiplier','distal convoluted tubule','collecting duct','osmoregulation','water potential','osmoreceptors','hypothalamus','posterior pituitary','ADH|antidiuretic hormone','aquaporins','glomerular filtration rate|GFR','electrolyte balance','kidney failure','haemodialysis','dialysis fluid','partially permeable membrane','countercurrent','kidney transplant','immunosuppressants','monoclonal antibodies','hCG','pregnancy test','anabolic steroids','gas chromatography'],
notes:String.raw`
## Excretion
**Excretion** is the **removal of metabolic waste** from the body. **Metabolic waste** is any substance **produced by cells** that is toxic or not needed in large amounts.

Do not confuse excretion with **egestion** (getting rid of undigested food as faeces), which was never inside cells.

The main excretory products in mammals are:
- **Carbon dioxide**, from **respiration**. Excreted by the **lungs**. If it builds up, it lowers blood pH (respiratory acidosis): CO₂ forms carbonic acid, and H⁺ ions also reduce haemoglobin’s ability to carry oxygen.
- **Nitrogenous waste (urea)**, from the **deamination of excess amino acids** in the **liver**. Excreted by the **kidneys** in urine.
- **Bile pigments** (from the breakdown of haemoglobin in old red blood cells), made in the liver, excreted in faeces via bile.

Excretion is important because the build-up of waste would be **toxic**, would disturb **pH** and **water potential**, and would inhibit enzymes and so disturb metabolism. So excretion is part of homeostasis.

## The liver
### Gross structure and blood supply
The liver is the largest internal organ, below the diaphragm. It has two blood supplies:
- the **hepatic artery**, bringing **oxygenated** blood from the aorta (oxygen for the liver cells’ respiration)
- the **hepatic portal vein**, bringing **deoxygenated** blood from the **gut**, rich in absorbed products of digestion (glucose, amino acids, also toxins).
Blood leaves through the **hepatic vein** to the vena cava. **Bile** is carried away in the **bile duct** to the gall bladder and then the small intestine.

### Histology
The liver is divided into **lobules**, roughly hexagonal units made of **hepatocytes** (liver cells) arranged in rows.
- Branches of the hepatic artery and hepatic portal vein run between lobules, with a branch of the bile duct (an **interlobular** “portal triad”).
- Blood from both vessels **mixes** and flows along **sinusoids**: wide capillaries lined with hepatocytes, towards a **central (intralobular) vein** in the middle of each lobule. Central veins join to form the hepatic vein.
- The mixing of blood increases the oxygen content of the blood from the gut, giving hepatocytes enough oxygen.
- **Kupffer cells** (specialised macrophages) in the sinusoids break down old red blood cells and ingest pathogens.
- Hepatocytes secrete **bile** into tiny **bile canaliculi**, which carry it in the opposite direction to the blood, to the bile duct.
- Hepatocytes have a **large surface area** (microvilli), dense cytoplasm, many **mitochondria**, lots of rough and smooth ER and Golgi, reflecting their high metabolic activity.

When drawing a stained section, show lobules, the central vein and portal triads, with rows of hepatocytes radiating outwards.

### Functions of the liver
**1. Storage of glycogen**
Hepatocytes convert excess glucose into **glycogen** (glycogenesis) under the control of insulin, and store it as granules (about 100–120 g). When blood glucose falls, glycogen is broken down to glucose (glycogenolysis) under the control of glucagon and adrenaline (see 5.1.4).

**2. Detoxification**
The liver breaks down toxic substances, making them harmless or less harmful, so they can be excreted:
- **Hydrogen peroxide** is broken down by **catalase** into water and oxygen.
- **Alcohol (ethanol)** is broken down by **alcohol dehydrogenase** into **ethanal**, then by aldehyde dehydrogenase into **ethanoate** (acetate), which combines with coenzyme A to form acetyl CoA (used in respiration). Both steps produce **reduced NAD**. With heavy drinking, NAD is used up, so less is available to break down fatty acids; fat builds up in hepatocytes, causing **fatty liver**, which can lead to hepatitis and **cirrhosis**.
- **Paracetamol** and other drugs are broken down in the liver; an overdose can cause liver failure.

**3. Formation of urea**
The body cannot store excess amino acids, and they contain a lot of energy, so they are processed:
1. **Deamination**: the **amino group (−NH₂)** is removed from an excess amino acid, forming **ammonia (NH₃)** and a **keto acid**. The keto acid can be respired or converted into carbohydrate or fat.
2. Ammonia is very **soluble and highly toxic** (it would raise pH and disrupt cells), so it is quickly combined with **carbon dioxide** in the **ornithine cycle** to form **urea**, which is less soluble and less toxic.
   2NH₃ + CO₂ → CO(NH₂)₂ + H₂O
3. Urea is released into the blood and filtered out by the kidneys.
You do not need the details of the ornithine cycle.

Other liver functions (not on the spec in detail): making bile, cholesterol and plasma proteins; breaking down hormones; storing vitamins and iron.

## The kidneys
### Gross structure
Humans have two kidneys at the back of the abdomen. Each receives blood from a **renal artery** (from the aorta) and returns it via a **renal vein**. Urine leaves each kidney through a **ureter** to the **bladder**, and out through the **urethra**.

A kidney cut lengthways (you may dissect one) shows:
- a tough outer **capsule**
- the **cortex**: the dark outer region, containing the Bowman’s capsules and convoluted tubules
- the **medulla**: the lighter inner region, arranged as **pyramids**, containing the loops of Henle and collecting ducts
- the **pelvis**: the central cavity that collects urine and leads into the ureter.

Each kidney contains about a million **nephrons**, the functional units.

### The nephron
@@ nephron

| Part | Where | What happens |
| **Bowman’s capsule** with **glomerulus** | Cortex | **Ultrafiltration** |
| **Proximal convoluted tubule (PCT)** | Cortex | **Selective reabsorption** of glucose, amino acids, most water and ions |
| **Loop of Henle** | Medulla | Creates a low water potential in the medulla so water can be reabsorbed |
| **Distal convoluted tubule (DCT)** | Cortex | Fine-tuning of ion and pH balance |
| **Collecting duct** | Cortex to medulla | Reabsorption of water, controlled by ADH |

Blood vessels: the **afferent arteriole** brings blood from the renal artery to the **glomerulus** (a knot of capillaries). The **efferent arteriole** carries it away; it is **narrower** than the afferent arteriole. The efferent arteriole branches into capillaries around the tubules (and the vasa recta along the loop of Henle), then into the renal vein.

### 1. Ultrafiltration
Ultrafiltration is filtration under **high pressure** at a molecular level.
- The efferent arteriole is narrower than the afferent arteriole, so a **high hydrostatic pressure** builds up in the glomerulus.
- This forces small molecules out of the blood into the Bowman’s capsule through three layers:
  1. the **endothelium** of the capillary, which has **fenestrations** (pores)
  2. the **basement membrane**, a mesh of collagen and glycoproteins that acts as the **filter**: it stops molecules with a relative molecular mass above about 69 000, so **blood cells and large plasma proteins stay in the blood**
  3. the **podocytes**: specialised cells lining the Bowman’s capsule, with foot-like extensions (**major and minor processes**) leaving **gaps** for the filtrate to pass through quickly.
- The **glomerular filtrate** contains water, glucose, amino acids, urea, mineral ions, vitamins and small hormones. Its composition is like plasma but without large proteins.

### 2. Selective reabsorption in the PCT
About 85% of the filtrate is reabsorbed in the PCT, including **all of the glucose and amino acids**, most water and ions, and some urea.

PCT cells are adapted for this:
- **Microvilli** on the inner (luminal) surface give a **large surface area** for reabsorption.
- Many **co-transporter proteins** in the membrane facing the lumen.
- Many **mitochondria** to provide **ATP** for active transport.
- The outer surface is folded (basal infoldings) to increase surface area for transport into the blood.
- Tight junctions between cells stop substances leaking back.

How it works:
1. **Sodium–potassium pumps** in the membrane facing the blood actively transport **Na⁺ out** of the PCT cell into the tissue fluid and blood, using ATP. This lowers the Na⁺ concentration inside the cell.
2. Na⁺ diffuses from the filtrate into the cell down its concentration gradient through **co-transporter proteins**, carrying **glucose or amino acids** with it (**co-transport**, secondary active transport).
3. Glucose and amino acids then diffuse into the blood through carrier proteins (facilitated diffusion).
4. As solutes are removed, the water potential of the filtrate rises and that of the cells and blood falls, so **water** follows by **osmosis**.
5. Some urea is reabsorbed by diffusion because its concentration in the filtrate becomes high.

Glucose normally does not appear in urine. If blood glucose is very high (untreated diabetes), there are not enough co-transporters to reabsorb it all, so glucose appears in the urine.

### 3. The loop of Henle: creating a water potential gradient
The loop of Henle creates a **very low water potential** (high solute concentration) in the **medulla**, so that water can be reabsorbed from the collecting duct by osmosis. It works as a **countercurrent multiplier**: the fluid flows down one limb and up the other, in opposite directions.
1. **Ascending limb**: the walls are **impermeable to water**. Na⁺ and Cl⁻ ions are **actively transported out** (in the thick upper part) or diffuse out (at the bottom) into the **tissue fluid of the medulla**. This lowers the water potential of the medulla. The filtrate in the ascending limb becomes more dilute as it rises.
2. **Descending limb**: the walls are **permeable to water** (and less permeable to ions). As the filtrate flows down, **water moves out by osmosis** into the medulla, where the water potential is low; the water is carried away by the blood capillaries (vasa recta). The filtrate becomes more concentrated (lowest water potential at the bottom of the loop).
3. Because the flow is countercurrent, the medulla tissue fluid has an increasing solute concentration towards the bottom (the tip of the pyramid).

The **longer the loop of Henle**, the lower the water potential in the medulla, and the more concentrated the urine can be. Desert animals such as the kangaroo rat have very long loops.

### 4. The distal convoluted tubule
The DCT fine-tunes the balance of water, ions and pH. Its cells have many mitochondria for active transport. The permeability of its walls is altered by hormones.

### 5. The collecting duct
The collecting duct passes down through the **medulla**, where the water potential is **low**. Water moves out of the duct by **osmosis** into the medulla and then into the blood. How much water leaves depends on how **permeable** the walls are, which is controlled by **ADH**.

The final fluid is **urine**: water, urea, excess ions, and other wastes such as creatinine. It does **not** normally contain glucose, amino acids or proteins.

## Osmoregulation: controlling blood water potential
**Osmoregulation** is the control of the **water potential of the blood**. It is an example of **negative feedback**.

### Antidiuretic hormone (ADH)
ADH is made in the **hypothalamus** and stored in, and released from, the **posterior pituitary gland**.

How ADH works:
1. ADH travels in the blood and binds to **receptors** on the cell membranes of the **collecting duct** (and DCT) cells.
2. This triggers a cascade inside the cell (involving cyclic AMP), which causes **vesicles** containing **aquaporins** (water channel proteins) to **fuse** with the cell membrane facing the lumen.
3. More aquaporins make the walls **more permeable to water**, so **more water is reabsorbed** by osmosis into the medulla and blood.
4. A **small volume** of **concentrated urine** is produced.

When ADH levels fall, aquaporins are removed from the membrane by endocytosis into vesicles, the walls become less permeable, and a **large volume of dilute urine** is produced.

### When blood water potential falls (dehydration)
Caused by sweating, not drinking enough, or eating a salty meal.
1. **Osmoreceptors** in the **hypothalamus** detect the fall: water leaves the osmoreceptor cells by osmosis, so they **shrink**.
2. This stimulates neurosecretory cells in the hypothalamus, so **more ADH** is released from the **posterior pituitary** into the blood.
3. The collecting duct walls become **more permeable** to water.
4. More water is reabsorbed into the blood; a **small volume of concentrated urine** is produced.
5. Blood water potential rises back towards normal. You also feel thirsty.

### When blood water potential rises (too much water)
1. Osmoreceptors detect the rise (they swell).
2. **Less ADH** is released.
3. Collecting duct walls become **less permeable**.
4. Less water is reabsorbed; a **large volume of dilute urine** is produced.
5. Blood water potential falls back towards normal.

## Kidney failure
**Kidney failure** is when the kidneys stop working properly and can no longer remove waste or balance fluids and ions. Causes include **diabetes** (high blood glucose damages the glomeruli), **high blood pressure** (damages the capillaries), infection, and injury.

### Measuring kidney function: GFR
The **glomerular filtration rate (GFR)** is the volume of blood filtered by the glomeruli per minute. Normal GFR is about 90–120 cm³ min⁻¹. A GFR below **15 cm³ min⁻¹** indicates kidney failure. GFR is usually estimated from the blood concentration of **creatinine** (a breakdown product of creatine in muscle), taking into account age, sex and body size. Creatinine rises in the blood as kidney function falls.

### Effects of kidney failure
- **Urea** and other wastes build up in the blood, causing weight loss, vomiting and fatigue.
- **Electrolyte (ion) balance** is lost: high K⁺ can cause abnormal heart rhythms; changes in Ca²⁺ and phosphate weaken bones.
- **Fluid** builds up in the tissues (oedema), e.g. in the lungs, legs and ankles; blood pressure rises.
- **Protein** and **blood** may appear in the urine as glomeruli are damaged.
- Anaemia (the kidneys make the hormone EPO, which stimulates red blood cell production).
Without treatment, kidney failure is fatal.

### Treatment 1: renal dialysis (haemodialysis)
In **haemodialysis**, the patient’s blood is passed through a **dialysis machine**:
1. Blood is taken from a vein (usually in the arm) and **heparin** is added to stop it clotting.
2. Inside the machine, blood flows past a **partially permeable membrane** (dialysis membrane). On the other side is **dialysis fluid**, flowing in the **opposite direction** (**countercurrent**), which maintains a concentration gradient all along the membrane.
3. The dialysis fluid contains **glucose and ions at the normal blood concentrations**, but **no urea**. So urea and excess ions **diffuse out** of the blood into the fluid, while glucose and useful ions do not (no concentration gradient). Excess water is removed by osmosis/pressure.
4. **Blood cells and proteins** cannot pass through the membrane.
5. Bubbles are removed and the cleaned blood is returned to a vein.

It is done about **three times a week** for several hours. Patients must control their diet (limit salt, protein, fluid).
- Advantages: keeps patients alive while they wait for a transplant; widely available.
- Disadvantages: time-consuming and restricts lifestyle; diet is restricted; risk of infection, blood clots and fluid build-up between sessions; expensive in the long term.

(Peritoneal dialysis, using the lining of the abdomen as the membrane, is an alternative but not required in detail.)

### Treatment 2: kidney transplant
A healthy kidney from a donor (living or recently dead) is attached to the patient’s blood vessels and bladder.
- Advantages: the patient is free from dialysis and diet restrictions; better quality of life; cheaper than long-term dialysis.
- Disadvantages: major surgery with risks; a **shortage of donors**; the kidney must be a close **tissue match**, because the immune system may **reject** it (T killer cells attack the non-self antigens). Patients take **immunosuppressant drugs** for life, which increase the risk of infection; the kidney may still fail eventually.

## Using urine in medical diagnosis
Urine contains products of metabolism, so testing it can diagnose conditions. Small molecules (relative mass below about 69 000) pass into the filtrate and may end up in urine.

### Pregnancy testing with monoclonal antibodies
When an embryo implants, it secretes the hormone **human chorionic gonadotrophin (hCG)**, which appears in the urine. Pregnancy tests use **monoclonal antibodies**: identical antibodies produced from a single clone of B cells, all complementary to the same antigen (here, hCG).
1. The urine is applied to the absorbent end of the test stick.
2. It moves up the stick. In the first zone are **mobile antibodies** complementary to hCG, attached to a **coloured bead** (or dye). If hCG is present, it binds to these antibodies.
3. The urine carries the hCG–antibody–bead complexes up the stick to the **test window**, where **immobilised antibodies** (fixed to the stick) also bind to hCG. The complexes are held there, the beads build up and a **coloured line** appears: **pregnant**.
4. Further up is a **control window** with immobilised antibodies that bind to the mobile antibodies themselves (whether or not hCG is bound). A coloured line here shows the **test has worked**.

So two lines = pregnant; one line (control only) = not pregnant; no control line = test has failed.

### Testing for anabolic steroids and drugs
**Anabolic steroids** (e.g. nandrolone) increase protein synthesis in muscles, building muscle mass. They are banned in sport. Steroids are small, so they pass into the urine. Urine samples are tested by **gas chromatography / mass spectrometry (GC/MS)**:
- The sample is vaporised and passed through a column with a liquid; substances separate depending on their solubility and take different times to pass through (retention time).
- Mass spectrometry identifies them by mass.
- The results are compared with known standards.
Urine is also tested for recreational drugs (e.g. cannabis, cocaine) and medicinal drugs, often first using **immunoassays** with monoclonal antibodies, then confirmed with GC/MS.

Other urine tests: **glucose** (diabetes), **protein** (kidney damage or high blood pressure), **ketones** (diabetes), blood cells (infection, kidney damage).

! For ultrafiltration, mention three things: **high hydrostatic pressure** (efferent arteriole narrower than afferent), the **basement membrane** acting as the filter, and **podocytes**. For selective reabsorption, describe the Na⁺/K⁺ pump on the blood side **and** co-transport of Na⁺ with glucose on the lumen side.

? Why is the efferent arteriole narrower than the afferent? :: To create a high hydrostatic pressure in the glomerulus, which forces small molecules out (ultrafiltration).
? Why is glucose not normally found in urine? :: It is all reabsorbed in the PCT by co-transport with Na⁺.
? Why can animals with longer loops of Henle make more concentrated urine? :: More ions are pumped out, so the water potential of the medulla is lower, and more water is reabsorbed from the collecting duct by osmosis.
? How does ADH increase water reabsorption? :: It binds to receptors on collecting duct cells, causing vesicles containing aquaporins to fuse with the membrane, making the walls more permeable to water.
? Why does dialysis fluid contain glucose? :: So that glucose does not diffuse out of the blood: there is no concentration gradient.
`,
mnem:[['Liver vessels: “Artery for Air, Portal for Products”','<b>Hepatic artery</b> brings oxygen; <b>hepatic portal vein</b> brings digested products from the gut; <b>hepatic vein</b> takes blood away.'],['Liver jobs: “GUD: Glycogen, Urea, Detox”','Stores <b>G</b>lycogen; makes <b>U</b>rea (deamination + ornithine cycle); <b>D</b>etoxifies alcohol and H₂O₂.'],['Nephron order: “Big Purple Lions Dance Carefully”','<b>B</b>owman’s capsule → <b>P</b>CT → <b>L</b>oop of Henle → <b>D</b>CT → <b>C</b>ollecting duct.'],['Filtration barrier: “EBP: Endothelium, Basement membrane, Podocytes”','The basement membrane is the actual filter.'],['Loop of Henle: “Descending Drinks, Ascending Abandons salt”','Descending limb: water leaves (permeable to water). Ascending limb: ions pumped out, impermeable to water.'],['ADH: “Add Damn H₂O”','More ADH = more aquaporins = more water reabsorbed = less, concentrated urine.'],['Pregnancy test: “Two lines? Tiny human”','Test line (hCG trapped) + control line (test worked).']]
});

S.addTopic({id:'5.1.3',mod:5,as:false,title:'Neuronal communication',short:'Sensory receptors as transducers, neurone structure, resting and action potentials, saltatory conduction, and synapses.',
spec:['(a) the roles of mammalian sensory receptors in converting stimuli into nerve impulses: the Pacinian corpuscle as a transducer','(b) the structure and functions of sensory, relay and motor neurones; myelinated and non-myelinated neurones','(c) the generation and transmission of nerve impulses: resting potential, action potential (including positive feedback), transmission in myelinated neurones, frequency of impulses','(d) the structure and roles of synapses: the cholinergic synapse, neurotransmitters, summation, inhibitory and excitatory synapses'],
pags:[],
pmt:[['PMT summary notes 5.1','Summary/5.1. Communication and Homeostasis.pdf'],['PMT mind map 5.1.3','Mind-Maps/5.1.3 Neuronal Communication.pdf']].map(([l,f])=>[l,N5+f]),
keys:['sensory receptor','transducer','generator potential','Pacinian corpuscle','stretch-mediated sodium channels','lamellae','threshold','sensory neurone','relay neurone','motor neurone','cell body','dendrites','dendron','axon','myelin sheath','Schwann cells','nodes of Ranvier','saltatory conduction','resting potential','polarised','sodium–potassium pump','voltage-gated channels','depolarisation','action potential','positive feedback','repolarisation','hyperpolarisation','refractory period','all-or-nothing','frequency of impulses','local currents','synapse','synaptic cleft','presynaptic','postsynaptic','synaptic knob','calcium ions','vesicles','exocytosis','neurotransmitter','acetylcholine','cholinergic','acetylcholinesterase','receptors','excitatory','inhibitory','spatial summation','temporal summation','unidirectional'],
notes:String.raw`
## Sensory receptors
**Sensory receptors** detect stimuli. Each type is **specific** to one type of stimulus. They act as **transducers**: they convert one form of energy (the stimulus) into **electrical energy** (a nerve impulse).

| Receptor | Stimulus | Energy change |
| Photoreceptors (rods and cones in the eye) | Light | Light → electrical |
| Mechanoreceptors (e.g. **Pacinian corpuscle** in skin) | Pressure, movement | Mechanical → electrical |
| Chemoreceptors (nose, tongue, carotid body) | Chemicals | Chemical → electrical |
| Thermoreceptors (skin, hypothalamus) | Temperature | Heat → electrical |

When a receptor is stimulated, it produces a **generator potential** (receptor potential). The stronger the stimulus, the bigger the generator potential. If it reaches a **threshold**, an **action potential** is produced in the sensory neurone.

### The Pacinian corpuscle
A **Pacinian corpuscle** is a mechanoreceptor that detects **pressure and vibration**. It is found deep in the skin, especially in the fingertips and soles of the feet, and in joints.

Structure: the ending of a **sensory neurone** is surrounded by many layers of connective tissue (**lamellae**), separated by layers of gel. The membrane of the neurone ending contains **stretch-mediated sodium ion channels**.

How it works:
1. At rest, the stretch-mediated Na⁺ channels are **too narrow** for Na⁺ ions to pass through; the neurone has a resting potential.
2. When **pressure** is applied, the corpuscle **changes shape** and the lamellae press on the neurone ending, **stretching** its membrane.
3. The stretch-mediated Na⁺ channels **widen**, and **Na⁺ ions diffuse into** the neurone.
4. The influx of positive ions **depolarises** the membrane, producing a **generator potential**.
5. If the generator potential reaches the **threshold**, it triggers an **action potential** that travels along the sensory neurone.

## Neurones
**Neurones** are cells specialised to transmit electrical impulses quickly. All have:
- a **cell body** containing the nucleus, many mitochondria and lots of rough ER and ribosomes (to make neurotransmitters)
- **dendrites**: short extensions that carry impulses **towards** the cell body
- an **axon**: a long extension that carries impulses **away from** the cell body.

### Three types of neurone
| Neurone | Function | Structure |
| **Sensory** | Carries impulses **from receptors to the CNS** | Long **dendron** from the receptor to the cell body; cell body is near the middle (outside the CNS, in a ganglion); short axon into the CNS |
| **Relay** (intermediate) | Carries impulses **between** sensory and motor neurones, within the CNS | Many short dendrites and a short axon |
| **Motor** | Carries impulses **from the CNS to effectors** (muscles or glands) | Cell body in the CNS with many dendrites; a **long axon** to the effector |

@@ neurone

### Myelinated and non-myelinated neurones
In many neurones (about a third of peripheral neurones), the axon is wrapped in a **myelin sheath**, made by **Schwann cells** that wrap their cell membrane around the axon many times. Myelin is an **electrical insulator** (lipid-rich). Between Schwann cells are tiny gaps of exposed membrane, about 2–3 µm long, called **nodes of Ranvier**, spaced about 1–3 mm apart.

| | Myelinated | Non-myelinated |
| Insulation | Myelin sheath from Schwann cells | None (Schwann cells surround several axons loosely) |
| Depolarisation | Only at the **nodes of Ranvier** | Along the whole length of the axon |
| Conduction | **Saltatory**: the impulse jumps from node to node | Continuous wave |
| Speed | Fast: up to about **100 m s⁻¹** | Slow: about 1–2 m s⁻¹ |
| Use | Long-distance, fast responses (e.g. reflexes) | Short distances, slower processes (e.g. control of digestion) |

## The resting potential
In a neurone that is not transmitting an impulse, the inside of the axon is **negative** compared with the outside. The potential difference across the membrane is about **−70 mV**: the **resting potential**. The membrane is **polarised**.

How it is established and maintained:
1. **Sodium–potassium pumps** in the membrane **actively transport** 3 Na⁺ **out** of the axon for every 2 K⁺ **in**, using **ATP**. So there are more positive ions outside than inside.
2. The membrane is **more permeable to K⁺** than to Na⁺: many K⁺ channels are open, while most Na⁺ channels are closed. So K⁺ ions **diffuse back out** of the axon down their concentration gradient, while few Na⁺ diffuse back in.
3. Large negatively charged molecules (proteins, phosphates) stay inside.
4. The result is an excess of positive charge outside and a negative potential inside: −70 mV.

## The action potential
An **action potential** is a rapid change in the potential difference across the membrane, from −70 mV to about **+40 mV** and back again, lasting about 1–2 ms.

@@ action-potential

1. **Stimulus**: energy from a stimulus causes some **sodium ion channels** to open. Na⁺ ions **diffuse into** the axon, down their electrochemical gradient. The inside becomes less negative.
2. **Depolarisation**: if the potential reaches the **threshold** (about **−55 mV**), **voltage-gated sodium ion channels open**. More Na⁺ floods in, which makes the inside more positive, which opens **more** voltage-gated Na⁺ channels: this is **positive feedback**. The potential rises rapidly to about **+40 mV**.
3. **Repolarisation**: at about +40 mV, the voltage-gated Na⁺ channels **close** and **voltage-gated potassium ion channels open**. K⁺ ions **diffuse out** of the axon, so the inside becomes more negative again.
4. **Hyperpolarisation**: the K⁺ channels are slow to close, so too many K⁺ ions leave and the potential briefly **overshoots** below the resting potential (about −80 mV).
5. **Return to resting potential**: the K⁺ channels close, and the **sodium–potassium pump** and leakage restore the resting potential of −70 mV.

### The refractory period
After an action potential, there is a short time, the **refractory period**, when the membrane **cannot be stimulated** again (or needs a much bigger stimulus), because the voltage-gated sodium channels are closed and cannot open (they are recovering). It is important because:
- it ensures action potentials travel in **one direction only** (they cannot go backwards into the region that has just fired)
- it produces **discrete (separate) impulses**, so they do not merge
- it **limits the frequency** of impulses.

### The all-or-nothing principle
An action potential is only produced if the stimulus reaches the **threshold**. If it does, the action potential is **always the same size** (+40 mV), however strong the stimulus. A **stronger stimulus** produces a **higher frequency** of action potentials (more per second), not bigger ones. More neurones may also be stimulated. So the brain interprets the **frequency** of impulses as the **intensity** of the stimulus.

## Transmission along the axon
### Non-myelinated neurones
1. When part of the axon depolarises, the inside becomes positive there.
2. Na⁺ ions that have entered **diffuse sideways** along the inside of the axon towards the negative resting region next to it: **local currents**.
3. This depolarises the next region to the threshold, opening its voltage-gated Na⁺ channels, so an action potential is produced there.
4. The region behind is in its refractory period, so the impulse moves forwards as a **wave of depolarisation**.

### Myelinated neurones: saltatory conduction
Myelin insulates the axon, so ions cannot move across the membrane where it is covered. **Depolarisation only happens at the nodes of Ranvier**. Local currents flow along the axon between nodes, so the action potential **“jumps” from node to node**: **saltatory conduction**. This is **much faster**, because fewer regions need to depolarise. It is also more **energy-efficient**: fewer ions move, so the Na⁺/K⁺ pump uses less ATP to restore them.

### Other factors affecting speed
- **Axon diameter**: wider axons conduct faster (less resistance to ion flow, less leakage of ions).
- **Temperature**: higher temperature speeds up diffusion of ions (until proteins denature). This is relevant in ectotherms.

## Synapses
A **synapse** is a junction between two neurones (or a neurone and an effector). Impulses cross it by **chemical** means: neurotransmitters diffuse across the gap.

@@ synapse

### Structure of a synapse
- **Presynaptic neurone** with a swollen end: the **synaptic knob**. It contains many **mitochondria** (to make ATP for synthesising neurotransmitter and for exocytosis), **smooth ER**, and **vesicles** containing **neurotransmitter**. Its membrane has **voltage-gated calcium ion channels**.
- **Synaptic cleft**: a gap of about **20 nm** between the two neurones.
- **Postsynaptic neurone**: its membrane has **receptor proteins** complementary to the neurotransmitter, which are linked to sodium ion channels.

A **cholinergic synapse** uses **acetylcholine (ACh)** as its neurotransmitter.

### Transmission across a cholinergic synapse
1. An **action potential** arrives at the synaptic knob and depolarises it.
2. **Voltage-gated calcium ion channels** open, and **Ca²⁺ ions diffuse into** the synaptic knob.
3. The Ca²⁺ ions cause **vesicles** containing **acetylcholine** to move to and **fuse with the presynaptic membrane**, releasing ACh into the cleft by **exocytosis**.
4. ACh **diffuses across** the synaptic cleft.
5. ACh binds to **complementary receptors** on the **postsynaptic membrane**. This causes **sodium ion channels to open**.
6. **Na⁺ ions diffuse into** the postsynaptic neurone, depolarising it. If enough Na⁺ enters to reach the **threshold**, a new action potential is generated.
7. **Acetylcholinesterase** (an enzyme in the cleft) **hydrolyses** ACh into **choline and ethanoic acid (acetate)**. This stops ACh continually stimulating the postsynaptic neurone and lets the next impulse be transmitted.
8. Choline and ethanoic acid **diffuse back** into the presynaptic knob, where they are recombined into ACh using **ATP** and stored in vesicles again.

### Why synapses are important
- **Unidirectional transmission**: impulses can only pass in **one direction**, because only the presynaptic neurone has vesicles of neurotransmitter and only the postsynaptic membrane has receptors.
- **Divergence**: one neurone can connect to many others, so information can be spread to different parts of the body.
- **Convergence**: many neurones can connect to one, so information from several sources is combined.
- **Summation** (see below): low-frequency impulses can be amplified.
- **Filtering out** low-level background stimuli that do not reach the threshold.
- **Memory and learning**: new synaptic connections form.
- **Acclimatisation**: after repeated stimulation, the presynaptic neurone runs out of vesicles (synaptic fatigue), so we stop responding to an unimportant constant stimulus (e.g. the feel of clothes).

### Excitatory and inhibitory synapses
- **Excitatory synapses**: the neurotransmitter makes the postsynaptic membrane **more permeable to Na⁺**, so it is **depolarised**, making an action potential **more likely**. ACh at most synapses is excitatory.
- **Inhibitory synapses**: the neurotransmitter (e.g. **GABA**) opens **chloride ion (Cl⁻) channels** and/or **potassium ion (K⁺) channels** in the postsynaptic membrane. Cl⁻ diffuses in and K⁺ diffuses out, making the inside **more negative** (**hyperpolarisation**, e.g. to −80 mV). So it is **less likely** that an action potential will be produced, because more Na⁺ is needed to reach the threshold.

### Summation
Often one impulse does not release enough neurotransmitter to reach the threshold in the postsynaptic neurone. **Summation** is when the effects of several impulses add together to reach the threshold:
- **Spatial summation**: **many different presynaptic neurones** release neurotransmitter **at the same time** onto one postsynaptic neurone. The combined amount reaches the threshold.
- **Temporal summation**: **one presynaptic neurone** releases neurotransmitter **several times in quick succession** (high frequency of impulses). The neurotransmitter builds up in the cleft until the threshold is reached.

If both excitatory and inhibitory synapses act on the same neurone, whether it fires depends on the overall balance.

### Drugs and synapses
Many drugs act at synapses, for example by mimicking the neurotransmitter (binding to receptors), blocking receptors, inhibiting the enzyme that breaks it down (e.g. some nerve gases inhibit acetylcholinesterase, so muscles stay contracted), or stopping its release. You may be asked to apply your knowledge to unfamiliar examples.

! For synapse questions, follow the full sequence: action potential arrives → Ca²⁺ channels open → Ca²⁺ diffuses in → vesicles fuse with the presynaptic membrane → neurotransmitter released by exocytosis → diffuses across the cleft → binds to receptors → Na⁺ channels open → depolarisation → action potential if threshold reached → neurotransmitter broken down.

? Why is a Pacinian corpuscle described as a transducer? :: It converts mechanical energy (pressure) into electrical energy (a generator potential and then nerve impulses).
? Why is depolarisation an example of positive feedback? :: Na⁺ entering makes the membrane more positive, which opens more voltage-gated Na⁺ channels, so more Na⁺ enters.
? How does the nervous system tell the difference between a weak and a strong stimulus? :: A stronger stimulus produces a higher frequency of action potentials (all are the same size).
? Why does saltatory conduction speed up transmission? :: Depolarisation happens only at the nodes of Ranvier, so the impulse jumps from node to node.
? Why can synapses only transmit in one direction? :: Only the presynaptic neurone releases neurotransmitter; only the postsynaptic membrane has receptors.
`,
mnem:[['Neurone direction: “Dendrites Deliver to the body, Axons Away”','Dendrites carry impulses towards the cell body; axons carry them away.'],['Neurone types: “SRM: Sensory, Relay, Motor”','Sensory: receptor → CNS. Relay: inside CNS. Motor: CNS → effector.'],['Resting potential: “3 Salty out, 2 Potassium in”','Na⁺/K⁺ pump: 3 Na⁺ out, 2 K⁺ in; K⁺ leaks out. Result −70 mV.'],['Action potential: “Sodium Swims in, Potassium Pops out”','Depolarisation: Na⁺ in. Repolarisation: K⁺ out. Then hyperpolarisation and the pump restores −70 mV.'],['Numbers: “−70 rest, −55 threshold, +40 peak”','Learn these three potentials.'],['Synapse sequence: “Can Very Excited Dogs Bark Noisily Daily?”','<b>C</b>a²⁺ in → <b>V</b>esicles fuse → <b>E</b>xocytosis → <b>D</b>iffuses across cleft → <b>B</b>inds receptors → <b>N</b>a⁺ channels open → <b>D</b>epolarisation (then acetylcholinesterase).'],['Summation: “Spatial = Several neurones, Temporal = Time (one neurone, repeated)”','Both help the postsynaptic membrane reach threshold.'],['Saltatory: “Salt jumps”','Saltare = to jump: the impulse jumps between nodes of Ranvier.']]
});

S.addCards({
'5.1.1':{t:[['Stimulus','A change in the internal or external environment.'],['Receptor','A cell or organ that detects a stimulus.'],['Effector','A muscle or gland that brings about a response.'],['Cell signalling','Communication between cells using chemical messengers that bind to specific receptors.'],['Homeostasis','The maintenance of a relatively constant internal environment within narrow limits.'],['Negative feedback','A change triggers a response that reverses the change, returning the factor to the optimum.'],['Positive feedback','A change triggers a response that increases the change further.'],['Ectotherm','An animal that relies on external sources of heat and controls its temperature mainly by behaviour.'],['Endotherm','An animal that maintains a constant body temperature using heat from metabolism.'],['Vasodilation','Widening of arterioles, increasing blood flow near the skin surface.'],['Vasoconstriction','Narrowing of arterioles, reducing blood flow near the skin surface.'],['Peripheral temperature receptors','Thermoreceptors in the skin that detect changes in external temperature.'],['Hypothalamus','The part of the brain that acts as the thermoregulatory centre and detects blood temperature.']],
 q:[['Compare neuronal and hormonal communication.','Neuronal: fast, short-lived, localised, by impulses and neurotransmitters. Hormonal: slower, long-lasting, widespread, hormones carried in blood.'],['Why must the internal environment be kept constant?','So enzymes work at a steady rate; to avoid denaturing enzymes or disrupting cells by osmosis.'],['Describe negative feedback in general terms.','Receptor detects change from optimum; coordinator; effectors reverse the change; factor returns to optimum.'],['Give two examples of positive feedback.','Oxytocin in childbirth; blood clotting; depolarisation in action potentials; hypothermia.'],['Give two behavioural responses of ectotherms.','Basking in the sun; moving into shade or burrows; orientating body.'],['Where are temperature receptors in endotherms?','In the skin (peripheral) and in the hypothalamus (blood temperature).'],['How does sweating cool the body?','Evaporation of water from sweat uses heat energy from the skin.'],['How does shivering warm the body?','Rapid muscle contractions increase respiration, which releases heat.'],['What happens to hair erector muscles in the cold?','They contract, raising hairs to trap an insulating layer of air.'],['Give an advantage of being an endotherm.','Can be active in cold conditions and at night; can live in colder habitats.']],
 m:[{q:'Which is an example of positive feedback?',o:['Control of blood glucose','Release of oxytocin during childbirth','Sweating when hot','ADH release when dehydrated'],a:1,e:'Oxytocin increases contractions, which increases oxytocin.'},
  {q:'Where are the thermoreceptors that monitor core body temperature?',o:['Skin','Hypothalamus','Medulla oblongata','Pituitary gland'],a:1,e:'The hypothalamus monitors blood temperature.'},
  {q:'When an endotherm is too hot, the arterioles near the skin:',o:['constrict','dilate','move closer to the surface','close completely'],a:1,e:'Vasodilation increases heat loss by radiation.'},
  {q:'Which is a physiological response to cold?',o:['Moving into the sun','Huddling','Shivering','Basking'],a:2,e:'Shivering is physiological; the others are behavioural.'},
  {q:'An advantage of ectothermy is:',o:['activity at night','less food needed','constant body temperature','survival in polar regions'],a:1,e:'Less energy is used to maintain body temperature.'},
  {q:'In homeostasis, the role of an effector is to:',o:['detect the change','coordinate a response','bring about a response','release neurotransmitter'],a:2,e:'Effectors are muscles or glands.'},
  {q:'Hormonal communication compared with neuronal is:',o:['faster and short-lived','slower and longer-lasting','faster and widespread','slower and localised'],a:1,e:'Hormones are carried in blood and have longer-lasting effects.'}]},
'5.1.2':{t:[['Excretion','The removal of metabolic waste from the body.'],['Metabolic waste','A substance produced by cells that is toxic or not needed, e.g. CO₂, urea.'],['Deamination','The removal of the amino group from an excess amino acid, forming ammonia and a keto acid.'],['Ornithine cycle','A series of reactions in the liver that converts ammonia and carbon dioxide into urea.'],['Hepatic portal vein','The vessel carrying blood from the gut to the liver, rich in absorbed nutrients.'],['Hepatocyte','A liver cell.'],['Sinusoid','A wide capillary in a liver lobule where blood from the hepatic artery and portal vein mixes.'],['Kupffer cell','A specialised macrophage in liver sinusoids that breaks down old red blood cells.'],['Nephron','The functional unit of the kidney.'],['Glomerulus','A knot of capillaries inside the Bowman’s capsule where ultrafiltration happens.'],['Podocyte','A cell lining the Bowman’s capsule with foot-like processes leaving gaps for filtrate.'],['Ultrafiltration','Filtration of blood under high pressure, removing small molecules into the Bowman’s capsule.'],['Selective reabsorption','The reabsorption of useful substances from the filtrate back into the blood, mainly in the PCT.'],['Countercurrent multiplier','The arrangement of the loop of Henle that creates a low water potential in the medulla.'],['Osmoregulation','The control of the water potential of the blood.'],['Osmoreceptors','Cells in the hypothalamus that detect changes in blood water potential.'],['ADH','Antidiuretic hormone: released by the posterior pituitary; increases the permeability of collecting ducts to water.'],['Aquaporins','Water channel proteins inserted into collecting duct membranes under ADH control.'],['GFR','Glomerular filtration rate: the volume of blood filtered by the glomeruli per minute.'],['Haemodialysis','Removing wastes from the blood by passing it alongside dialysis fluid across a partially permeable membrane.'],['Monoclonal antibodies','Identical antibodies produced by a single clone of plasma cells, specific to one antigen.'],['hCG','Human chorionic gonadotrophin: a hormone made by the embryo, detected in pregnancy tests.']],
 q:[['Name two excretory products and their source.','CO₂ from respiration; urea from deamination of excess amino acids.'],['What are the two blood supplies to the liver?','Hepatic artery (oxygenated) and hepatic portal vein (from gut, nutrient-rich).'],['How does the liver detoxify alcohol?','Alcohol dehydrogenase converts ethanol to ethanal; then ethanoate, which forms acetyl CoA; NAD is reduced.'],['How is urea made?','Deamination of amino acids gives ammonia, which combines with CO₂ in the ornithine cycle to form urea.'],['Name the three layers of the filtration barrier.','Capillary endothelium (fenestrated), basement membrane, podocytes.'],['What is not in the glomerular filtrate?','Blood cells and large plasma proteins.'],['How are PCT cells adapted?','Microvilli, many mitochondria, co-transporter proteins, basal infoldings.'],['Describe how glucose is reabsorbed in the PCT.','Na⁺/K⁺ pumps remove Na⁺ from the cell into blood; Na⁺ diffuses in from filtrate via co-transporters with glucose; glucose diffuses into blood.'],['What happens in the ascending limb of the loop of Henle?','Na⁺ and Cl⁻ actively transported out; walls impermeable to water.'],['What happens when you are dehydrated?','Osmoreceptors shrink; more ADH from posterior pituitary; collecting ducts more permeable; more water reabsorbed; small volume of concentrated urine.'],['What are the effects of kidney failure?','Urea build-up, electrolyte imbalance, fluid retention (oedema), high blood pressure, anaemia.'],['Why does dialysis fluid flow countercurrent to blood?','To maintain a concentration gradient along the whole membrane.'],['Give two disadvantages of a kidney transplant.','Rejection risk and lifelong immunosuppressants; shortage of donors; surgery risks.'],['How does a pregnancy test show a positive result?','hCG binds mobile antibodies with coloured beads; immobilised antibodies at the test window trap the complex; a coloured line forms.'],['How are urine samples tested for anabolic steroids?','Gas chromatography / mass spectrometry, compared with known standards.']],
 m:[{q:'Which blood vessel brings blood from the gut to the liver?',o:['Hepatic artery','Hepatic vein','Hepatic portal vein','Renal vein'],a:2,e:'Hepatic portal vein carries absorbed products.'},
  {q:'Where does ultrafiltration occur?',o:['Proximal convoluted tubule','Loop of Henle','Bowman’s capsule','Collecting duct'],a:2,e:'From the glomerulus into the Bowman’s capsule.'},
  {q:'Why is the hydrostatic pressure high in the glomerulus?',o:['The afferent arteriole is narrower than the efferent','The efferent arteriole is narrower than the afferent','Podocytes pump blood','ADH increases pressure'],a:1,e:'The narrow efferent arteriole raises pressure.'},
  {q:'Which part of the nephron is impermeable to water?',o:['Descending limb','Ascending limb','PCT','Collecting duct with ADH'],a:1,e:'Ions leave the ascending limb, but water cannot.'},
  {q:'ADH is released from the:',o:['hypothalamus','anterior pituitary','posterior pituitary','adrenal cortex'],a:2,e:'Made in the hypothalamus, released by the posterior pituitary.'},
  {q:'What effect does ADH have?',o:['Collecting duct becomes less permeable to water','More aquaporins in collecting duct membranes','More glucose reabsorbed','More urea excreted'],a:1,e:'Vesicles with aquaporins fuse with the membrane.'},
  {q:'Dialysis fluid contains:',o:['urea at high concentration','no glucose','glucose at normal blood concentration','plasma proteins'],a:2,e:'So glucose is not lost from the blood.'},
  {q:'The hormone detected in pregnancy tests is:',o:['ADH','hCG','oestrogen','insulin'],a:1,e:'Human chorionic gonadotrophin.'},
  {q:'Which enzyme breaks down hydrogen peroxide in the liver?',o:['Alcohol dehydrogenase','Catalase','Amylase','Acetylcholinesterase'],a:1,e:'Catalase: H₂O₂ → water + oxygen.'},
  {q:'A GFR below which value indicates kidney failure?',o:['120 cm³ min⁻¹','90 cm³ min⁻¹','60 cm³ min⁻¹','15 cm³ min⁻¹'],a:3,e:'Below 15 cm³ min⁻¹.'},
  {q:'Animals in deserts have long loops of Henle because:',o:['they filter more blood','a lower water potential in the medulla lets more water be reabsorbed','they make more urea','they have more glomeruli'],a:1,e:'Longer loop = steeper gradient = concentrated urine.'}]},
'5.1.3':{t:[['Transducer','A cell that converts one form of energy into another, e.g. a receptor converting a stimulus into an electrical impulse.'],['Generator potential','A depolarisation of a receptor cell membrane produced by a stimulus.'],['Pacinian corpuscle','A pressure receptor in the skin with stretch-mediated sodium channels.'],['Sensory neurone','A neurone that carries impulses from receptors to the CNS.'],['Relay neurone','A neurone that carries impulses between sensory and motor neurones within the CNS.'],['Motor neurone','A neurone that carries impulses from the CNS to effectors.'],['Myelin sheath','An insulating layer around some axons, made by Schwann cells.'],['Node of Ranvier','A gap in the myelin sheath where depolarisation can occur.'],['Saltatory conduction','The jumping of an action potential from node to node along a myelinated axon.'],['Resting potential','The potential difference across the membrane of a neurone at rest, about −70 mV.'],['Action potential','A rapid change in potential across the membrane, from −70 mV to +40 mV and back.'],['Threshold','The potential (about −55 mV) that must be reached to trigger an action potential.'],['Depolarisation','The inside of the membrane becoming less negative (more positive) as Na⁺ enters.'],['Repolarisation','The return of the membrane potential towards negative as K⁺ leaves.'],['Hyperpolarisation','The membrane potential becoming more negative than the resting potential.'],['Refractory period','A short time after an action potential when a new one cannot be generated.'],['All-or-nothing','An action potential is either produced at full size or not at all.'],['Synapse','The junction between two neurones or a neurone and an effector.'],['Acetylcholine','The neurotransmitter used at cholinergic synapses.'],['Acetylcholinesterase','The enzyme that hydrolyses acetylcholine in the synaptic cleft.'],['Spatial summation','Neurotransmitter from many presynaptic neurones adding together to reach threshold.'],['Temporal summation','Neurotransmitter from one presynaptic neurone firing repeatedly adding together to reach threshold.'],['Inhibitory synapse','A synapse whose neurotransmitter hyperpolarises the postsynaptic membrane, making an action potential less likely.']],
 q:[['How does a Pacinian corpuscle produce a generator potential?','Pressure deforms the lamellae, stretching the membrane; stretch-mediated Na⁺ channels widen; Na⁺ enters, depolarising it.'],['How is the resting potential maintained?','Na⁺/K⁺ pump (3 Na⁺ out, 2 K⁺ in); membrane more permeable to K⁺, which diffuses out.'],['Describe depolarisation.','Threshold reached; voltage-gated Na⁺ channels open; Na⁺ diffuses in; positive feedback opens more channels; potential reaches +40 mV.'],['Describe repolarisation.','Na⁺ channels close; voltage-gated K⁺ channels open; K⁺ diffuses out.'],['Why is there a refractory period?','Na⁺ channels are closed and recovering; ensures one-way transmission and discrete impulses.'],['What determines the speed of conduction?','Myelination, axon diameter, temperature.'],['Why does a myelinated neurone use less ATP?','Ion movement only at nodes, so fewer ions need pumping back.'],['Describe transmission at a cholinergic synapse.','AP arrives; Ca²⁺ channels open; Ca²⁺ in; vesicles fuse; ACh released by exocytosis; diffuses; binds receptors; Na⁺ channels open; depolarisation.'],['What is the role of acetylcholinesterase?','Hydrolyses ACh so it doesn’t keep stimulating the postsynaptic membrane; products recycled.'],['How do inhibitory synapses work?','Neurotransmitter opens Cl⁻ and K⁺ channels; Cl⁻ in, K⁺ out; hyperpolarisation.'],['Why do synaptic knobs contain many mitochondria?','To make ATP for resynthesising neurotransmitter and for exocytosis.']],
 m:[{q:'The resting potential of a neurone is about:',o:['+40 mV','−55 mV','−70 mV','0 mV'],a:2,e:'Inside is negative at rest.'},
  {q:'Which ions diffuse into the axon during depolarisation?',o:['K⁺','Na⁺','Cl⁻','Ca²⁺'],a:1,e:'Voltage-gated Na⁺ channels open.'},
  {q:'What causes vesicles to fuse with the presynaptic membrane?',o:['Na⁺ influx','Ca²⁺ influx','K⁺ efflux','ACh binding'],a:1,e:'Calcium ions trigger exocytosis.'},
  {q:'A stronger stimulus results in:',o:['bigger action potentials','a higher frequency of action potentials','slower action potentials','longer refractory periods'],a:1,e:'All-or-nothing: size is constant, frequency increases.'},
  {q:'Saltatory conduction occurs because:',o:['axons are wide','myelin insulates the axon so depolarisation only occurs at nodes','there are more Na⁺ pumps','synapses are close together'],a:1,e:'Impulses jump between nodes of Ranvier.'},
  {q:'Which neurone has a long dendron and a cell body outside the CNS?',o:['Motor','Relay','Sensory','All of them'],a:2,e:'Sensory neurones.'},
  {q:'Temporal summation involves:',o:['many presynaptic neurones firing at once','one presynaptic neurone firing repeatedly','inhibitory neurotransmitters','the refractory period'],a:1,e:'Repeated release builds up neurotransmitter.'},
  {q:'Acetylcholinesterase breaks acetylcholine into:',o:['acetyl CoA and choline','choline and ethanoic acid','glucose and ethanol','amino acids'],a:1,e:'Choline and ethanoic acid (acetate) are recycled.'},
  {q:'Hyperpolarisation is caused by:',o:['Na⁺ channels staying open','K⁺ channels being slow to close','Ca²⁺ entering','the Na⁺/K⁺ pump stopping'],a:1,e:'Too many K⁺ ions leave.'},
  {q:'An inhibitory neurotransmitter causes:',o:['Na⁺ to enter','Cl⁻ to enter and K⁺ to leave','Ca²⁺ to enter','vesicles to fuse'],a:1,e:'The postsynaptic membrane is hyperpolarised.'}]}
});

S.addMemo({
 cloze:[{id:'cz-thermo',t:'5.1.1',title:'Responding to overheating',text:'If body temperature rises, [[thermoreceptors]] in the hypothalamus detect the higher blood temperature. The heat loss centre sends impulses to effectors. [[Arterioles]] near the skin surface dilate: [[vasodilation]]. More heat is lost by [[radiation]]. Sweat glands secrete more sweat; [[evaporation]] of the water uses heat energy. [[Hair erector]] muscles relax, so hairs lie flat. This is an example of [[negative]] feedback.'},
  {id:'cz-ultra',t:'5.1.2',title:'Ultrafiltration',text:'The [[efferent]] arteriole is narrower than the [[afferent]] arteriole, so a high [[hydrostatic]] pressure builds up in the glomerulus. Small molecules are forced through the fenestrated capillary [[endothelium]], the [[basement membrane]], which acts as the filter, and between the [[podocytes]] into the Bowman’s capsule. Blood cells and large plasma [[proteins]] stay in the blood.'},
  {id:'cz-adh',t:'5.1.2',title:'ADH and osmoregulation',text:'When the water potential of the blood falls, [[osmoreceptors]] in the hypothalamus shrink. More [[ADH]] is released from the [[posterior pituitary]]. ADH binds to receptors on [[collecting duct]] cells, causing vesicles containing [[aquaporins]] to fuse with the membrane. The walls become more [[permeable]] to water, so more water is reabsorbed by [[osmosis]]. A small volume of [[concentrated]] urine is produced.'},
  {id:'cz-resting',t:'5.1.3',title:'The resting potential',text:'The sodium–potassium pump actively transports [[3]] sodium ions out of the axon for every [[2]] potassium ions in, using [[ATP]]. The membrane is more permeable to [[potassium]] ions, which diffuse back out. So the inside of the axon is [[negative]] relative to the outside, at about [[-70|−70]] mV. The membrane is [[polarised]].'},
  {id:'cz-ap',t:'5.1.3',title:'The action potential',text:'A stimulus causes some sodium channels to open. If the potential reaches the [[threshold]] of about −55 mV, [[voltage-gated]] sodium channels open and Na⁺ ions diffuse in. This is [[positive]] feedback. The potential reaches about [[+40|40]] mV. The sodium channels close and [[potassium]] channels open, so K⁺ diffuses out: [[repolarisation]]. Too many K⁺ ions leave, causing [[hyperpolarisation]]. During the [[refractory]] period, another action potential cannot be generated.'},
  {id:'cz-synapse',t:'5.1.3',title:'Cholinergic synapse',text:'When an action potential arrives at the synaptic knob, voltage-gated [[calcium]] ion channels open. The ions cause [[vesicles]] to fuse with the presynaptic membrane, releasing [[acetylcholine]] by [[exocytosis]]. It diffuses across the synaptic [[cleft]] and binds to [[receptors]] on the postsynaptic membrane, opening [[sodium]] ion channels. The enzyme [[acetylcholinesterase]] breaks it down into choline and ethanoic acid.'}],
 order:[{id:'ord-nephron',t:'5.1.2',title:'Path of filtrate through a nephron',steps:['Glomerulus','Bowman’s capsule','Proximal convoluted tubule','Descending limb of loop of Henle','Ascending limb of loop of Henle','Distal convoluted tubule','Collecting duct','Renal pelvis','Ureter']},
  {id:'ord-ap',t:'5.1.3',title:'Events of an action potential',steps:['Membrane at resting potential (−70 mV)','Stimulus opens some Na⁺ channels','Threshold of −55 mV reached','Voltage-gated Na⁺ channels open and Na⁺ floods in','Potential reaches +40 mV','Na⁺ channels close and voltage-gated K⁺ channels open','K⁺ diffuses out (repolarisation)','Hyperpolarisation','Na⁺/K⁺ pump restores the resting potential']},
  {id:'ord-synapse',t:'5.1.3',title:'Transmission across a cholinergic synapse',steps:['Action potential arrives at the synaptic knob','Voltage-gated Ca²⁺ channels open','Ca²⁺ diffuses into the knob','Vesicles fuse with the presynaptic membrane','Acetylcholine released by exocytosis','Acetylcholine diffuses across the cleft','Acetylcholine binds to postsynaptic receptors','Na⁺ channels open and Na⁺ diffuses in','Postsynaptic membrane depolarises','Acetylcholinesterase hydrolyses acetylcholine']},
  {id:'ord-adh',t:'5.1.2',title:'Response to dehydration',steps:['Water potential of the blood falls','Osmoreceptors in the hypothalamus shrink','Posterior pituitary releases more ADH','ADH travels in the blood to the kidneys','ADH binds to receptors on collecting duct cells','Vesicles with aquaporins fuse with the membrane','More water is reabsorbed by osmosis','Small volume of concentrated urine produced']},
  {id:'ord-pacinian',t:'5.1.3',title:'How a Pacinian corpuscle responds',steps:['Pressure is applied to the skin','The lamellae are deformed','The neurone membrane is stretched','Stretch-mediated Na⁺ channels widen','Na⁺ ions diffuse into the neurone','A generator potential is produced','Threshold is reached','An action potential travels along the sensory neurone']}],
 sort:[{id:'srt-hotcold',t:'5.1.1',title:'Too hot or too cold response?',bins:['Response to overheating','Response to cold'],items:[['Vasodilation',0],['Shivering',1],['Sweating',0],['Hair erector muscles contract',1],['Vasoconstriction',1],['More thyroxine released',1],['Hairs lie flat',0],['Panting',0]]},
  {id:'srt-feedback',t:'5.1.1',title:'Negative or positive feedback?',bins:['Negative feedback','Positive feedback'],items:[['Blood glucose control',0],['Oxytocin in childbirth',1],['Osmoregulation by ADH',0],['Opening of voltage-gated Na⁺ channels',1],['Body temperature control',0],['Blood clotting',1]]},
  {id:'srt-nephron',t:'5.1.2',title:'Where in the nephron?',bins:['Bowman’s capsule','PCT','Loop of Henle','Collecting duct'],items:[['Ultrafiltration',0],['Podocytes',0],['All glucose reabsorbed',1],['Microvilli and many mitochondria',1],['Countercurrent multiplier',2],['Na⁺ and Cl⁻ pumped into the medulla',2],['Permeability controlled by ADH',3],['Aquaporins inserted',3]]},
  {id:'srt-ions',t:'5.1.3',title:'Which ion moves?',bins:['Na⁺ in','K⁺ out','Ca²⁺ in','Cl⁻ in'],items:[['Depolarisation of the axon',0],['Repolarisation of the axon',1],['Triggers vesicle fusion at the synaptic knob',2],['GABA opening chloride channels at an inhibitory synapse',3],['Generator potential in a Pacinian corpuscle',0],['Hyperpolarisation after an action potential',1]]}]
});
})();
