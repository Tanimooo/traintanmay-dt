/* Module 3: Exchange and transport (3.1.1 Exchange surfaces, 3.1.2 Transport in animals, 3.1.3 Transport in plants) */
(function(){
const S=window.SPEC;
const N3='Notes/OCR-A/3-Exchange-and-Transport/';

S.addTopic({id:'3.1.1',mod:3,as:true,title:'Exchange surfaces',short:'Why big organisms need exchange surfaces, the human gas exchange system, ventilation, spirometry, and gas exchange in fish and insects.',
spec:['(a) the need for specialised exchange surfaces: size, metabolic rate, surface area to volume ratio','(b) features of an efficient exchange surface: large surface area, thin barrier, good blood supply or ventilation','(c) the structures and functions of the components of the mammalian gas exchange system: the distribution and functions of cartilage, ciliated epithelium, goblet cells, smooth muscle and elastic fibres in the trachea, bronchi, bronchioles and alveoli','(d) the mechanism of ventilation in mammals: the roles of the diaphragm, intercostal muscles and ribs','(e) the relationship between vital capacity, tidal volume, breathing rate and oxygen uptake; using a spirometer','(f) ventilation and gas exchange in bony fish and insects: gills, countercurrent flow, spiracles, tracheae, tracheoles; dissection of gas exchange surfaces'],
pags:['pag2-2'],
pmt:[['PMT summary notes 3.1','Summary/3.1. Exchange Surfaces.pdf'],['PMT mind map 3.1.1','Mind-Maps/3.1.1 Exchange Surfaces.pdf']].map(([l,f])=>[l,N3+f]),
keys:['surface area to volume ratio','metabolic rate','diffusion distance','concentration gradient','alveoli|alveolus','squamous epithelium','capillary','surfactant','trachea','bronchi|bronchus','bronchiole','cartilage','ciliated epithelium','goblet cell','mucus','smooth muscle','elastic fibres','diaphragm','external intercostal muscles','internal intercostal muscles','ribs','inspiration','expiration','thorax|thoracic cavity','pressure','spirometer','tidal volume','vital capacity','breathing rate','residual volume','ventilation rate','oxygen uptake','soda lime','gills','gill filaments','lamellae','operculum','countercurrent','buccal cavity','spiracles','tracheae','tracheoles','tracheal fluid'],
notes:String.raw`
## Why do organisms need exchange surfaces?
Every cell needs a supply of oxygen and nutrients, and must get rid of carbon dioxide and other wastes. A **single-celled organism** such as Amoeba can exchange everything by **diffusion** across its surface because:
- its **surface area to volume ratio (SA:V)** is large, so the surface is big enough to supply the whole volume
- the **diffusion distance** to the middle of the cell is tiny
- its **metabolic rate** is low (it needs little oxygen).

As organisms get bigger:
- their SA:V ratio gets **smaller**: volume increases faster than surface area (for a cube, SA grows as L² but volume as L³)
- the **distance** from the surface to the middle increases, and diffusion is only fast over very short distances
- many have a **high metabolic rate**, especially active animals and those that keep themselves warm (mammals and birds), so they need a lot of oxygen quickly.

Diffusion across the body surface alone is too slow, so large organisms have **specialised exchange surfaces** (lungs, gills, leaves) and **transport systems** (blood, xylem) to carry substances to and from them.

> Worked example: SA:V
> Cube of side 2 cm: SA = 6 × 2² = 24 cm²; V = 2³ = 8 cm³; SA:V = 3:1.
> Cube of side 5 cm: SA = 150 cm²; V = 125 cm³; SA:V = 1.2:1. The larger cube has less surface per unit volume.

## Features of an efficient exchange surface
Fick’s law sums it up: rate of diffusion ∝ (surface area × difference in concentration) ÷ thickness of the barrier. So good exchange surfaces have:
1. **A large surface area**: e.g. millions of alveoli, root hairs, many gill lamellae.
2. **A thin barrier** to reduce the diffusion distance: e.g. alveolar walls one cell thick, made of squamous epithelium.
3. **A good blood supply** (in animals): blood constantly carries away the substance that has diffused in, maintaining a **steep concentration gradient**.
4. **Ventilation** (for gases): moving fresh air or water across the surface also maintains the gradient.

## The mammalian gas exchange system
@@ lungs

Air passes: nose or mouth → **trachea** → two **bronchi** → many **bronchioles** → millions of **alveoli**. The lungs are inside the **thorax** (chest cavity), protected by the **ribs**, with **intercostal muscles** between them, and sealed at the bottom by the **diaphragm**. The lungs are covered by **pleural membranes** with fluid between them, which reduces friction during breathing.

### Tissues in the airways
| Tissue | Where | Function |
| **Cartilage** | Trachea (C-shaped rings) and bronchi (irregular plates); none in bronchioles | Supports the airways and keeps them **open**, stopping them collapsing when air pressure falls during inspiration. The C-shape lets the oesophagus behind the trachea expand when swallowing. |
| **Ciliated epithelium** | Trachea, bronchi and larger bronchioles | **Cilia** beat in a co-ordinated wave to move mucus (with trapped dust and microorganisms) up to the throat, where it is swallowed. |
| **Goblet cells** | Within the ciliated epithelium | Secrete **mucus**, which traps dust, pollen and microorganisms. |
| **Smooth muscle** | Trachea, bronchi and especially bronchioles | Contracts to **constrict** the airways (e.g. in response to irritants; too much in asthma) and relaxes to dilate them, controlling air flow. |
| **Elastic fibres** | Throughout, especially in alveolar walls | Stretch when we breathe in and **recoil** when we breathe out, helping push air out; also restore the airways after smooth muscle contracts. |

### Alveoli
@@ alveolus

The alveoli are the actual gas exchange surface:
- about 300–500 million in the lungs, giving a **huge surface area** (about 70 m²)
- the walls are **one cell thick**, made of **squamous epithelium**, and the capillaries next to them have walls one cell thick too, so the **diffusion distance** is less than 1 µm
- each alveolus is surrounded by a dense **network of capillaries**; blood flow removes O₂ and brings CO₂, keeping a steep **concentration gradient**
- **ventilation** brings fresh air in and removes stale air, also maintaining the gradient
- the inside is coated in a thin layer of liquid containing **lung surfactant**, which reduces surface tension so the alveoli do not collapse when we breathe out; gases dissolve in this liquid before diffusing
- **elastic fibres** let them stretch and recoil.

Oxygen diffuses from the air in the alveolus into the blood; carbon dioxide diffuses the other way.

## Ventilation (breathing)
Air moves from a region of higher pressure to a region of lower pressure. Breathing changes the volume of the thorax, which changes the pressure inside it.

### Inspiration (breathing in): an active process
1. The **diaphragm contracts**, flattening and moving down.
2. The **external intercostal muscles contract** and the **internal intercostal muscles relax**, pulling the **ribs up and out**.
3. The **volume of the thorax increases**, so the **pressure inside falls** below atmospheric pressure.
4. Air is drawn **into** the lungs.

### Normal expiration (breathing out): mostly passive
1. The **diaphragm relaxes** and is pushed back up into a dome by the organs below.
2. The **external intercostal muscles relax** and the ribs move **down and in** under gravity.
3. The **elastic fibres** in the alveoli recoil.
4. The **volume of the thorax decreases**, so the **pressure rises** above atmospheric.
5. Air is forced **out** of the lungs.

**Forced expiration** (e.g. exercise, coughing) is active: the **internal intercostal muscles contract**, pulling the ribs down and in more forcefully, and the abdominal muscles contract, pushing the diaphragm up.

! In ventilation answers, always link the chain: muscles contract → volume of thorax increases → pressure decreases (below atmospheric) → air moves in **down a pressure gradient**. “Lungs expand so air is sucked in” does not earn the marks.

## Measuring lung function
### Lung volumes
- **Tidal volume**: the volume of air moved in or out of the lungs in each breath at rest (about 0.5 dm³).
- **Vital capacity**: the maximum volume of air that can be breathed out after taking the deepest possible breath (about 4.5–5 dm³). It depends on size, age, sex and fitness.
- **Inspiratory reserve volume**: the extra air that can be breathed in beyond a normal breath.
- **Expiratory reserve volume**: the extra air that can be forced out beyond a normal breath.
- **Residual volume**: the air that always stays in the lungs and cannot be breathed out (about 1.5 dm³), so the alveoli don’t collapse.
- **Total lung capacity** = vital capacity + residual volume.
- **Breathing rate**: the number of breaths per minute.
- **Ventilation rate** = tidal volume × breathing rate (dm³ min⁻¹).

### The spirometer
A **spirometer** is a chamber of air (or oxygen) floating on water, connected to a mouthpiece. As the person breathes in and out, the chamber moves down and up, and a pen (or a data logger) draws a trace (a **spirogram**). Inside, **soda lime** absorbs the CO₂ the person breathes out. So over time the total volume of gas in the chamber **decreases** by the volume of **oxygen used**: the trace slopes downwards.

How to read a spirogram:
- Tidal volume: height of one normal breath (trough to peak).
- Breathing rate: count the breaths in one minute (peaks per unit time).
- Vital capacity: height from the deepest breath in to the deepest breath out.
- **Oxygen uptake**: the fall in the trace over time (e.g. the drop in the troughs per minute).

Safety: the person should be healthy (no asthma), the soda lime must not be breathed in (it is caustic), the mouthpiece is sterilised, the chamber filled with medical-grade oxygen, and the water must not get into the air tubes. A nose clip makes sure all air goes through the mouthpiece.

> Worked example: ventilation rate and oxygen uptake
> From a spirogram: tidal volume = 0.5 dm³; 15 breaths in one minute. Ventilation rate = 0.5 × 15 = 7.5 dm³ min⁻¹.
> The troughs fall from 3.2 dm³ to 2.9 dm³ in 1.5 min. Oxygen uptake = 0.3 ÷ 1.5 = 0.2 dm³ min⁻¹.

During exercise, both tidal volume and breathing rate increase, so ventilation rate and oxygen uptake rise.

## Gas exchange in bony fish
Water has a much lower oxygen concentration than air and is denser and more viscous, so fish need a very efficient system and must keep water flowing over the gills in one direction.

### Structure of the gills
- Four pairs of **gills** on each side of the head, covered by a bony flap, the **operculum**.
- Each gill has a bony **gill arch** supporting many thin **gill filaments** (primary lamellae).
- Each filament is covered in many tiny **gill lamellae** (secondary lamellae) at right angles to it. These give a very **large surface area**, are **thin** (short diffusion distance) and have a **dense capillary network**.
- Gill rakers on the arches stop food particles damaging the filaments.
- The tips of adjacent filaments overlap, increasing resistance to water flow so the water moves more slowly, giving more time for exchange.

### Ventilation in bony fish
A continuous one-way flow of water over the gills is kept up even when the fish is not swimming:
1. The mouth opens and the **floor of the buccal cavity is lowered**: the volume increases, the pressure falls, and water flows in. The operculum is closed.
2. The mouth closes and the **floor of the buccal cavity is raised**: the pressure increases, forcing water over the gills.
3. The opercular cavity expands (pressure falls) to draw water over the gills, then the **operculum opens** and water flows out.

Fast-swimming fish (e.g. tuna) use **ram ventilation**: they swim with their mouth open.

### The countercurrent system
In the lamellae, **blood flows in the opposite direction to the water**. So blood always meets water with a **higher oxygen concentration** than itself. A **diffusion gradient is maintained along the whole length** of the lamella, and up to about 80% of the oxygen in the water is absorbed. With parallel flow (same direction), the concentrations would quickly become equal (equilibrium at about 50%) and no more oxygen would diffuse.

## Gas exchange in insects
Insects have a hard exoskeleton with a waterproof waxy layer, so gas cannot be exchanged across their body surface; they also need to conserve water. Instead they have a **tracheal system** that takes air directly to the tissues:
- **Spiracles**: small openings along the abdomen and thorax. They can be opened and closed by **sphincters**; closing them reduces water loss.
- **Tracheae**: tubes about 1 mm wide leading in from the spiracles, lined with **chitin** in spiral bands that keep them open (like cartilage in our trachea) but make them impermeable to gas.
- **Tracheoles**: much narrower branches (less than 1 µm), with no chitin, so gases can diffuse through their walls. They run between cells and into muscle fibres, delivering oxygen **directly** to respiring cells. There is a huge number of them, giving a large surface area.
- The ends of the tracheoles are filled with **tracheal fluid**. During exercise, muscle cells respire anaerobically and produce lactate, which lowers their water potential; fluid is drawn out of the tracheoles into the cells by osmosis, so more of the tracheole surface is filled with air and gases diffuse faster.

### Ventilation in insects
Small or inactive insects rely on diffusion. Larger, active insects ventilate:
- **Mechanical ventilation**: muscle movements of the thorax and abdomen change the body volume and pressure, pumping air in and out of the tracheae.
- **Collapsible air sacs** in the tracheal system act as reservoirs, squeezed to push air through.
- **Discontinuous gas exchange cycles**: the spiracles stay closed for long periods (reducing water loss) and open briefly, often with pumping movements, to release CO₂.

### Dissecting gas exchange systems
You may dissect a fish head to see the gills (see PAG 2.2), or a locust or cockroach to see tracheae (they look silvery because they contain air). Looking at a gill filament in water under a microscope shows the lamellae.

? Why can’t a large animal rely on diffusion across its skin? :: Its SA:V ratio is too small and the diffusion distance to the inner cells too large, and it has a high metabolic rate, so diffusion would be too slow to supply enough oxygen.
? Explain how the countercurrent system improves oxygen uptake. :: Blood and water flow in opposite directions, so the water next to the blood always has a higher oxygen concentration; a diffusion gradient is maintained along the whole lamella.
? Why does the volume of gas in a spirometer decrease over time? :: CO₂ breathed out is absorbed by soda lime, while O₂ is taken up by the body, so the total volume falls by the volume of O₂ used.
? Why do bronchioles have no cartilage? :: They are narrow, and smooth muscle and elastic fibres are enough; lack of cartilage lets them be constricted or dilated to control air flow.
`,
mnem:[['Airway tissues: “Can Charlie Get Some Elastic?”','<b>C</b>artilage, <b>C</b>iliated epithelium, <b>G</b>oblet cells, <b>S</b>mooth muscle, <b>E</b>lastic fibres.'],['Breathing in: “Up and Out, Down and Flat”','Ribs go <b>up and out</b> (external intercostals contract); diaphragm goes <b>down and flat</b> (contracts). Volume up, pressure down, air in.'],['Exchange surface features: “Big Thin Wet and Wanted”','Big surface area, Thin barrier, moist (Wet), and a good blood supply/ventilation keeps the gas Wanted on the other side (steep gradient).'],['Countercurrent: “Opposites keep the gradient”','Blood and water flow opposite ways, so blood always meets water that has more oxygen.'],['Insect route: “Spy, Track, Tracker”','<b>Spi</b>racles → <b>Tra</b>cheae → <b>Trache</b>oles → respiring cells.']]
});

S.addTopic({id:'3.1.2',mod:3,as:true,title:'Transport in animals',short:'Circulatory systems, blood vessels, tissue fluid, the heart and cardiac cycle, control of heartbeat, ECGs, and haemoglobin.',
spec:['(a) the need for transport systems in multicellular animals','(b) different types of circulatory system: single, double, open and closed, in insects, fish and mammals','(c) the structure and functions of arteries, arterioles, capillaries, venules and veins','(d) the formation of tissue fluid from plasma','(e) the external and internal structure of the mammalian heart; dissection of a heart','(f) the cardiac cycle; pressure and volume changes and valve movements','(g) how heart action is initiated and coordinated: SAN, AVN, Purkyne tissue; ECGs, including abnormal rhythms (tachycardia, bradycardia, fibrillation, ectopic heartbeat)','(h) the role of haemoglobin in transporting oxygen and carbon dioxide: carbonic anhydrase, haemoglobinic acid, HbCO₂, the chloride shift','(i) the oxygen dissociation curve for fetal and adult human haemoglobin; the Bohr effect'],
pags:['pag2-1'],
pmt:[['PMT summary notes 3.2','Summary/3.2. Transport in Animals.pdf'],['PMT mind map 3.1.2','Mind-Maps/3.1.2 Transport in Animals.pdf']].map(([l,f])=>[l,N3+f]),
keys:['single circulatory system','double circulatory system','open circulatory system','closed circulatory system','haemolymph','artery','arteriole','capillary','venule','vein','elastic fibres','smooth muscle','collagen','endothelium','lumen','valves','tissue fluid','hydrostatic pressure','oncotic pressure','lymph','atrium|atria','ventricle','septum','atrioventricular valve','semilunar valve','aorta','pulmonary artery','pulmonary vein','vena cava','coronary arteries','cardiac muscle','myogenic','cardiac cycle','systole','diastole','sinoatrial node|SAN','atrioventricular node|AVN','bundle of His','Purkyne fibres|Purkyne tissue','ECG|electrocardiogram','tachycardia','bradycardia','fibrillation','ectopic','haemoglobin','oxyhaemoglobin','partial pressure','oxygen dissociation curve','cooperative binding','Bohr effect','fetal haemoglobin','carbonic anhydrase','hydrogencarbonate','chloride shift','haemoglobinic acid','carbaminohaemoglobin'],
notes:String.raw`
## Why animals need transport systems
Large, active multicellular animals cannot rely on diffusion to supply their cells because of:
- their **small surface area to volume ratio**
- the **long diffusion distances** to cells deep in the body
- their **high metabolic rate**, needing lots of oxygen and glucose and producing lots of waste.

A **mass transport system** moves substances quickly in bulk over long distances. It needs a fluid (blood), a pump (the heart), vessels, and often valves to keep flow in one direction. Besides oxygen and nutrients, blood carries hormones, antibodies, waste products (CO₂, urea) and heat.

## Types of circulatory system
### Open and closed
- **Open circulatory system** (insects and many other invertebrates): there are few vessels. The heart pumps the blood, called **haemolymph**, into the body cavity (**haemocoel**), where it bathes the organs directly at low pressure, then returns to the heart through open-ended vessels. Haemolymph carries food and nitrogenous waste but does **not** carry oxygen (insects use their tracheal system for that). Flow is slow and cannot be directed to particular organs.
- **Closed circulatory system** (vertebrates, earthworms): blood stays **inside vessels**. Substances leave and enter by diffusion through capillary walls. Blood is pumped at **higher pressure**, flows faster, and flow to different organs can be adjusted by constricting or dilating vessels.

### Single and double
- **Single circulation** (fish): blood passes through the heart **once** per complete circuit: heart → gills → body → heart. Blood pressure falls a lot in the gill capillaries, so it flows slowly to the body. This is enough for fish because they are supported by water, don’t keep their body warm, and so have a relatively low metabolic rate.
- **Double circulation** (mammals and birds): blood passes through the heart **twice** per circuit.
  - **Pulmonary circulation**: right side of the heart → lungs → left side.
  - **Systemic circulation**: left side → body → right side.
  The heart re-pressurises the blood after it has passed through the lungs, so blood reaches the body at **high pressure** and flows fast, delivering oxygen quickly to support a **high metabolic rate**. The lungs receive blood at a **lower pressure**, which avoids damaging the delicate capillaries and gives time for gas exchange.

## Blood vessels
| Vessel | Structure | How it fits its function |
| **Artery** | Thick wall; lots of **elastic fibres** and **smooth muscle**; outer layer of **collagen**; narrow lumen; smooth **endothelium** lining | Carries blood **away from the heart** at **high pressure**. Elastic fibres stretch as blood surges in (systole) and **recoil** during diastole, smoothing the flow and maintaining pressure. Collagen stops the wall bursting. The smooth endothelium reduces friction. |
| **Arteriole** | More smooth muscle, fewer elastic fibres | Smooth muscle contracts (**vasoconstriction**) or relaxes (vasodilation) to control blood flow into capillary beds. |
| **Capillary** | Wall is **one cell thick** (endothelium only); lumen about 7 µm, just wide enough for one red blood cell; gaps between endothelial cells | Site of exchange with tissues: short diffusion distance; huge numbers give a large surface area; red cells squeezed against the wall slow the flow, giving more time for diffusion. |
| **Venule** | Thin walls with a little smooth muscle | Collect blood from capillaries and join to form veins. |
| **Vein** | Thin wall with little elastic or smooth muscle; **wide lumen**; **valves** | Carries blood **back to the heart** at **low pressure**. A wide lumen reduces resistance; valves stop backflow. Veins are squeezed by contracting skeletal muscles around them, pushing blood towards the heart. |

## Blood, tissue fluid and lymph
**Blood** is plasma (a watery fluid containing dissolved glucose, amino acids, ions, hormones, plasma proteins such as albumin, and CO₂) plus cells: erythrocytes, leucocytes (white blood cells) and platelets.

**Tissue fluid** is the fluid that surrounds the cells in tissues. It is formed from plasma and lets substances be exchanged between blood and cells.

### How tissue fluid forms
Two forces act across a capillary wall:
- **Hydrostatic pressure**: the pressure of the blood pushing outwards, caused by the heart’s contraction.
- **Oncotic pressure**: the tendency of water to move **into** the blood by osmosis, because of the **plasma proteins** (mainly albumin), which are too large to leave. It is about −3.3 kPa throughout the capillary.

1. At the **arterial end** of a capillary, the hydrostatic pressure (about 4.6 kPa) is **greater** than the oncotic pressure, so fluid is **forced out** through gaps in the capillary wall. This fluid contains water, glucose, amino acids, fatty acids, ions and oxygen, but **not** red blood cells or large plasma proteins (too big). This is tissue fluid. Its formation is called **ultrafiltration**.
2. Substances are exchanged between tissue fluid and cells by diffusion, facilitated diffusion and active transport.
3. At the **venous end**, the hydrostatic pressure has fallen (about 2.3 kPa) because fluid has left and because of friction, so the **oncotic pressure is now greater**. Water moves **back into** the capillary by osmosis, carrying waste such as CO₂ and urea.
4. Not all the fluid returns. About 10% drains into blind-ended **lymph capillaries**, where it becomes **lymph**. Lymph vessels have valves and are squeezed by surrounding muscles; lymph passes through **lymph nodes** (where lymphocytes fight infection) and returns to the blood near the heart (subclavian veins).

| | Blood | Tissue fluid | Lymph |
| Cells | Red, white cells, platelets | Very few white cells | Lymphocytes |
| Proteins | Plasma proteins | Very few | Few (more than tissue fluid) |
| Fats | Some | Few | More (absorbed from the gut) |
| Oxygen | High (arterial) | Lower | Low |

If blood pressure is too high, or plasma protein levels are too low (malnutrition), more fluid stays in the tissues: **oedema** (swelling).

## The mammalian heart
@@ heart

The heart is made of **cardiac muscle**, which is **myogenic**: it contracts and relaxes on its own without nervous stimulation, and it does not fatigue. Its own blood supply comes from the **coronary arteries**, which branch from the aorta and run over its surface (blockage causes a heart attack).

### Structure
- **Four chambers**: two thin-walled **atria** at the top receive blood; two thick-walled **ventricles** below pump it out.
- The **septum** separates the right side (deoxygenated blood) from the left side (oxygenated), so the two never mix.
- The **left ventricle wall is much thicker** than the right because it pumps blood all round the body at high pressure (systemic circulation), while the right pumps to the nearby lungs at lower pressure.
- **Atrial walls are thin** because they only pump blood a short distance into the ventricles.
- **Atrioventricular (AV) valves** between atria and ventricles: the **tricuspid** (right) and **bicuspid or mitral** (left). They are held by **tendinous cords** (chordae tendineae) attached to papillary muscles, which stop the valves turning inside out when the ventricles contract.
- **Semilunar valves** at the base of the **aorta** and **pulmonary artery** stop blood flowing back into the ventricles.

### Blood flow through the heart
**Vena cava** → **right atrium** → tricuspid valve → **right ventricle** → semilunar valve → **pulmonary artery** → lungs → **pulmonary vein** → **left atrium** → bicuspid valve → **left ventricle** → semilunar valve → **aorta** → body.

The pulmonary artery is the only artery carrying deoxygenated blood; the pulmonary vein is the only vein carrying oxygenated blood.

## The cardiac cycle
One complete heartbeat takes about 0.8 s at rest. **Systole** means contraction, **diastole** means relaxation. **Valves open and close because of pressure differences**: a valve opens when the pressure behind it is higher than the pressure in front, and closes when pressure in front is higher.

1. **Atrial systole**: the atria contract; atrial pressure rises above ventricular pressure, so the AV valves are open and blood is pushed into the ventricles. The ventricles are relaxed. The semilunar valves are closed.
2. **Ventricular systole**: the ventricles contract from the base upwards. Ventricular pressure rises above atrial pressure, so the **AV valves close** (the first heart sound, “lub”). When ventricular pressure rises above the pressure in the aorta and pulmonary artery, the **semilunar valves open** and blood is ejected into the arteries.
3. **Diastole**: the ventricles and atria relax. Ventricular pressure falls below arterial pressure, so the **semilunar valves close** (the second sound, “dub”). Blood flows into the atria from the veins; when atrial pressure exceeds ventricular pressure, the AV valves open and blood flows passively into the ventricles.

### Reading pressure graphs
On a graph of pressure in the left atrium, left ventricle and aorta:
- **AV valve closes** where ventricular pressure first rises above atrial pressure.
- **Semilunar valve opens** where ventricular pressure rises above aortic pressure.
- **Semilunar valve closes** where ventricular pressure falls below aortic pressure (there is a small bump, the dicrotic notch, in the aortic trace).
- **AV valve opens** where ventricular pressure falls below atrial pressure.

$$\text{cardiac output}=\text{heart rate}\times\text{stroke volume}$$
Stroke volume is the volume of blood pumped out of the left ventricle in each beat.

> Worked example: cardiac output and heart rate
> The cardiac cycle lasts 0.75 s. Heart rate = 60 ÷ 0.75 = 80 beats min⁻¹. If stroke volume = 70 cm³, cardiac output = 80 × 70 = 5600 cm³ min⁻¹ = 5.6 dm³ min⁻¹.

## Control of the heartbeat
1. The **sinoatrial node (SAN)**, a small patch of specialised tissue in the wall of the right atrium, is the **pacemaker**. It sends out regular **waves of electrical excitation**.
2. The wave spreads across both **atria**, causing them to contract (atrial systole).
3. A layer of **non-conducting collagen tissue** between atria and ventricles stops the wave passing directly to the ventricles.
4. The wave reaches the **atrioventricular node (AVN)**, which **delays** it by about 0.1 s. This lets the atria empty completely before the ventricles contract.
5. The AVN passes the wave down the **bundle of His** (in the septum) to the apex (bottom) of the heart.
6. It spreads up through the walls of the ventricles along **Purkyne fibres** (Purkyne tissue), so the ventricles contract **from the bottom upwards**, squeezing blood up and out into the arteries.

The heart rate can be changed by nerves from the medulla oblongata and by adrenaline (see 5.1.5).

### Electrocardiograms (ECGs)
An **ECG** records the electrical activity of the heart using electrodes on the skin.
- **P wave**: depolarisation (excitation) of the **atria**, causing atrial systole.
- **QRS complex**: depolarisation of the **ventricles**, causing ventricular systole. It is large because the ventricles have more muscle.
- **T wave**: repolarisation (recovery) of the ventricles.
- Heart rate = 60 ÷ time between two R peaks (in seconds).

Abnormal rhythms:
| Condition | ECG | Meaning |
| **Tachycardia** | Regular but fast: over 100 beats per minute at rest | Normal during exercise or fever; at rest can mean a problem with the SAN or heart disease |
| **Bradycardia** | Regular but slow: under 60 beats per minute | Normal in very fit people; otherwise may need an artificial pacemaker |
| **Ectopic heartbeat** | An extra beat early in the cycle, followed by a longer pause | Common and usually harmless; frequent ones can be serious |
| **Atrial fibrillation** | No clear P waves; irregular, rapid, uncoordinated activity | Atria quiver instead of contracting; blood is not pumped efficiently; increased risk of clots and stroke |

## Transport of oxygen: haemoglobin
**Haemoglobin (Hb)** is a globular, conjugated protein with four polypeptide chains, each with a **haem** group containing **Fe²⁺**. Each haem binds one O₂ molecule, so one Hb carries up to four O₂ (8 oxygen atoms), forming **oxyhaemoglobin**: Hb + 4O₂ ⇌ HbO₈.

**Partial pressure of oxygen (pO₂)** measures oxygen concentration, in kPa. In the lungs pO₂ is high, so Hb **loads** (associates with) oxygen; in respiring tissues pO₂ is low, so Hb **unloads** (dissociates) it.

### The oxygen dissociation curve
A graph of % saturation of Hb against pO₂ is **S-shaped (sigmoid)** because of **cooperative binding**:
- At low pO₂, it is hard for the first O₂ to bind because the haem groups are hidden inside the molecule: the curve is shallow.
- When the first O₂ binds, Hb **changes shape**, making it much easier for the second and third O₂ to bind: the curve is steep. A small change in pO₂ causes a big change in saturation.
- The fourth O₂ is harder to bind (most sites full), so the curve flattens at the top.

The steep middle section matches the pO₂ in respiring tissues, so a small drop in pO₂ (e.g. when muscles work harder) releases a lot of oxygen.

### The Bohr effect
When tissues respire faster, they produce more **CO₂**. Higher pCO₂ lowers the pH of the blood (more H⁺), which changes the shape of Hb slightly and **lowers its affinity for oxygen**. The curve **shifts to the right**, so at any pO₂ Hb is less saturated and **releases more oxygen** to the tissues that need it most. In the lungs, CO₂ is low, so the curve shifts back to the left and Hb loads oxygen readily.

### Fetal haemoglobin
Fetal haemoglobin has a **higher affinity for oxygen** than adult haemoglobin: its curve is **to the left** of the adult curve. In the placenta, at the same pO₂, fetal Hb is more saturated than the mother’s, so oxygen moves from maternal blood to fetal blood. Soon after birth, fetal Hb is replaced by adult Hb, which releases oxygen more easily to the tissues.

## Transport of carbon dioxide
CO₂ is carried in three ways:
1. About **5%** dissolved in the plasma.
2. About **10–20%** combined with the amino groups of haemoglobin, forming **carbaminohaemoglobin** (HbCO₂).
3. About **75–85%** as **hydrogencarbonate ions (HCO₃⁻)** in the plasma, formed inside red blood cells:
   - CO₂ diffuses into the red blood cell.
   - The enzyme **carbonic anhydrase** catalyses CO₂ + H₂O → H₂CO₃ (carbonic acid).
   - Carbonic acid dissociates: H₂CO₃ → H⁺ + HCO₃⁻.
   - **HCO₃⁻ diffuses out** of the red cell into the plasma. To balance the charge, **chloride ions (Cl⁻) move in**: the **chloride shift**.
   - The **H⁺ ions bind to haemoglobin**, forming **haemoglobinic acid (HHb)**. This **buffers** the blood (stopping pH falling too far) and makes Hb release its oxygen (part of the Bohr effect).

In the lungs, all these reactions reverse: HCO₃⁻ re-enters the cell, re-forms CO₂, which diffuses into the alveoli.

! Oxygen dissociation questions: “shift to the right = lower affinity = releases more O₂ to respiring tissues” (more CO₂, the Bohr effect, also animals with high metabolic rate). “Shift to the left = higher affinity = loads O₂ at low pO₂” (fetal Hb, llamas at altitude, lugworms in burrows).

? Why does the left ventricle have a thicker wall than the right? :: It pumps blood all round the body (systemic circulation), which needs a much higher pressure than pumping to the lungs.
? Why is there a delay at the AVN? :: To let the atria finish contracting and empty into the ventricles before the ventricles contract.
? Why does tissue fluid not contain plasma proteins? :: They are too large to pass through the gaps in the capillary wall.
? Explain how the Bohr effect helps active muscles. :: More respiration produces more CO₂, lowering pH; Hb’s affinity for O₂ falls; the curve shifts right; more O₂ is released to the muscles.
`,
mnem:[['Blood through the heart: “Very Rude Tigers Run Past Leopards; Bad Lions Snack Annually”','<b>V</b>ena cava → <b>R</b>ight atrium → <b>T</b>ricuspid → <b>R</b>ight ventricle → <b>P</b>ulmonary artery → <b>L</b>ungs/pulmonary vein → <b>L</b>eft atrium → <b>B</b>icuspid → <b>L</b>eft ventricle → <b>S</b>emilunar valve → <b>A</b>orta.'],['Arteries go Away','<b>A</b>rteries carry blood <b>A</b>way from the heart; veins carry it back (and have valVes).'],['Heartbeat control: “Sandy Always Bakes Pies”','<b>S</b>AN → <b>A</b>VN (delay) → <b>B</b>undle of His → <b>P</b>urkyne fibres (ventricles contract from the apex up).'],['ECG: “P for Pumping atria, QRS for Really Squeezing ventricles, T for Taking a rest”','P wave = atrial depolarisation; QRS = ventricular depolarisation; T = ventricular repolarisation.'],['Bohr shift: “CO₂ pushes Right, Releases”','More CO₂ → curve shifts <b>right</b> → Hb <b>releases</b> more O₂. Fetal Hb is <b>left</b>: it <b>loads</b>.'],['CO₂ transport: “5, 10, 85”','About 5% dissolved, about 10% as carbaminohaemoglobin, about 85% as hydrogencarbonate ions.']]
});

S.addTopic({id:'3.1.3',mod:3,as:true,title:'Transport in plants',short:'Xylem and phloem, the water pathway from root to leaf, transpiration and the potometer, xerophytes and hydrophytes, and translocation.',
spec:['(a) the need for transport systems in multicellular plants','(b) the structure and function of the vascular system in roots, stems and leaves of herbaceous dicotyledonous plants; xylem vessels, sieve tube elements and companion cells','(c) why transpiration is a consequence of gas exchange; the factors affecting transpiration; using a potometer','(d) the transport of water into the plant, through the plant and to the air: apoplast and symplast pathways, the Casparian strip, cohesion–tension, root pressure','(e) the adaptations of plants to the availability of water: xerophytes and hydrophytes','(f) the mechanism of translocation as an energy-requiring process transporting assimilates, especially sucrose, from source to sink'],
pags:['pag5-2'],
pmt:[['PMT summary notes 3.3','Summary/3.3. Transport in Plants.pdf'],['PMT mind map 3.1.3','Mind-Maps/3.1.3 Transport in Plants.pdf']].map(([l,f])=>[l,N3+f]),
keys:['dicotyledonous','vascular bundle','xylem','phloem','lignin','pits','sieve tube element','sieve plate','companion cell','plasmodesmata','transpiration','stomata','guard cells','potometer','light intensity','temperature','humidity','air movement|wind','water potential gradient','root hair','apoplast','symplast','vacuolar','endodermis','Casparian strip','suberin','root pressure','cohesion','adhesion','tension','capillary action','transpiration stream','xerophyte','marram grass','hydrophyte','aerenchyma','translocation','assimilates','sucrose','source','sink','active loading','proton pump|H+ ions','co-transport','mass flow','hydrostatic pressure'],
notes:String.raw`
## Why plants need transport systems
Plants are multicellular and many are large, so they face the same problems as large animals: a **small surface area to volume ratio** and **long distances** between where substances are taken in and where they are needed. Their metabolic rate is lower than animals’, but:
- **water and mineral ions** are absorbed by the roots but needed everywhere, especially in the leaves for photosynthesis
- **sugars** made in the leaves are needed in the roots, growing tips, flowers, fruits and storage organs.

So plants have a **vascular system** of two tissues: **xylem** carries water and mineral ions **up** from the roots; **phloem** carries sugars and other assimilates **up or down** to where they are needed.

## The vascular system in a dicotyledonous plant
Herbaceous (non-woody) dicotyledonous plants have two seed leaves and broad leaves with branching veins. The xylem and phloem are arranged in **vascular bundles**.
- **Stem**: bundles are arranged in a **ring** near the outside, with **xylem on the inside** and **phloem on the outside**, separated by a layer of dividing cells, the **cambium**. Placing bundles round the edge gives strength and flexibility against bending in the wind, like scaffolding.
- **Root**: the vascular tissue is in the **centre**, with xylem in an **X shape** and phloem between the arms. This helps the root resist pulling (tension) forces as the plant is pushed by the wind, anchoring it. It is surrounded by the **endodermis** and pericycle.
- **Leaf**: vascular bundles form the **midrib and veins**, with xylem on top and phloem underneath; they also support the leaf.

@@ stem
@@ root

## Xylem
@@ xylem-phloem

**Xylem tissue** contains **xylem vessels**, fibres (for support) and living **xylem parenchyma** cells.

How xylem vessels form and how they suit their job:
- Long cells join end to end. Their walls are thickened with **lignin**, which kills the cells; the end walls break down, forming **continuous hollow tubes** with **no cytoplasm or end walls** to impede water flow.
- **Lignin** waterproofs the walls and strengthens them so they don’t collapse under the tension of the water column. It is laid down in rings, spirals or as a solid layer with holes, which still lets the stem bend and grow.
- **Pits** (bordered pits): gaps in the lignin where water and ions can move sideways between vessels or out to surrounding cells, and get round blockages such as air bubbles.
- Narrow tubes help water rise by **capillary action** (adhesion to the walls).

Xylem carries water and dissolved mineral ions in one direction: **upwards**.

## Phloem
**Phloem tissue** transports **organic compounds (assimilates)**, mainly **sucrose** and amino acids, from **sources** to **sinks**. Transport is in both directions.
- **Sieve tube elements** are living cells joined end to end to form **sieve tubes**. They have **no nucleus**, very little cytoplasm and few organelles, leaving room for flow. Their end walls are perforated to form **sieve plates**, which let the phloem sap pass through.
- **Companion cells** are next to each sieve tube element. They have a **nucleus**, dense cytoplasm, **many mitochondria** (producing ATP for active loading) and ribosomes. They carry out the living functions for the sieve tube element, which has lost its organelles. They are connected by many **plasmodesmata**.

| | Xylem vessel | Phloem sieve tube |
| Cells | Dead | Living |
| Walls | Lignified | Cellulose |
| End walls | None (continuous tube) | Sieve plates |
| Contents | No cytoplasm | Little cytoplasm, no nucleus |
| Carries | Water and mineral ions | Sucrose and amino acids (assimilates) |
| Direction | Up only | Up and down |
| Mechanism | Passive (cohesion–tension) | Needs ATP (active loading) |

## Transpiration
**Transpiration** is the **loss of water vapour from the leaves (and stems) of a plant, mainly through the stomata**.

### Why transpiration is a consequence of gas exchange
For photosynthesis, leaves must take in CO₂ from the air through **stomata** (pores in the lower epidermis). When stomata open for gas exchange, water vapour inevitably diffuses out. So transpiration is the unavoidable cost of gas exchange.

### The process
@@ leaf

1. Water moves from the xylem into the **mesophyll cells** by osmosis (and along cell walls).
2. Water **evaporates** from the surfaces of mesophyll cell walls into the **air spaces** inside the leaf.
3. Water vapour **diffuses** out of the leaf through open stomata, down a **water vapour potential gradient**, into the drier air outside.

Transpiration is useful: it pulls water and mineral ions up the plant (the **transpiration stream**), keeps cells turgid and cools the leaves. But too much causes wilting.

### Factors affecting the rate of transpiration
| Factor | Effect | Why |
| **Light intensity** | Higher light → faster | Stomata open in the light (for photosynthesis), giving more pores for water vapour to escape |
| **Temperature** | Higher → faster | Water molecules have more kinetic energy, so evaporation and diffusion are faster; warmer air holds more water, so the gradient is steeper |
| **Humidity** | Higher humidity → slower | Less difference in water vapour concentration between the inside and outside of the leaf: shallower gradient |
| **Air movement (wind)** | More wind → faster | Moving air blows away the layer of humid air next to the leaf, keeping the gradient steep |
| **Soil water availability** | Less water → slower | Plant closes stomata to conserve water |

Plant features also matter: number and position of stomata, the thickness of the waxy cuticle, leaf area.

### Measuring transpiration with a potometer
A **potometer** measures the rate of **water uptake** by a cut shoot, which is close to the rate of transpiration (about 99% of water taken up is lost by transpiration; a little is used in photosynthesis and to keep cells turgid).
1. Cut the shoot **under water** at a slant, so air does not enter the xylem and break the water column, and to give a large surface area.
2. Assemble the potometer **under water** and check it is airtight and watertight (seal joints with petroleum jelly).
3. Dry the leaves and let the shoot **acclimatise** to the conditions.
4. Introduce an air bubble into the capillary tube and time how far it moves in a set time.
5. Reset the bubble with the reservoir and repeat; then change one condition (light, fan, humidity using a plastic bag).

Rate of water uptake = volume ÷ time, where volume = πr² × distance moved by the bubble.

> Worked example: potometer
> The bubble moves 32 mm in 4 minutes in a capillary with radius 0.5 mm.
> Volume = π × 0.5² × 32 = 25.1 mm³. Rate = 25.1 ÷ 4 = 6.3 mm³ min⁻¹.
> To compare plants, divide by the total leaf surface area.

## The movement of water through the plant
### 1. Into the root
Root hair cells have a large surface area (long thin extensions). They actively pump **mineral ions** from the soil into their cytoplasm, which **lowers the water potential** of the root hair cell below that of the soil water. Water then enters by **osmosis**, down the water potential gradient.

### 2. Across the root cortex
Water moves across the root cortex to the xylem by two main pathways:
- **Apoplast pathway**: water moves through the **cell walls** and spaces between cells. Cellulose walls are freely permeable, and cohesion pulls water along. This offers little resistance, so most water travels this way.
- **Symplast pathway**: water moves through the **cytoplasm** of cells, from cell to cell through **plasmodesmata**, by osmosis down a water potential gradient. (Some books also describe a **vacuolar** pathway through the vacuoles.)

### 3. The endodermis and the Casparian strip
The **endodermis** is a ring of cells around the vascular tissue. Its cell walls contain a waxy, waterproof band called the **Casparian strip**, made of **suberin**. Water in the apoplast pathway is **blocked** by it and must cross into the **cytoplasm** (symplast pathway) of the endodermal cells. This means:
- water and ions have to pass through **plasma membranes**, so the plant can **control** which minerals enter the xylem and keep out toxic substances
- endodermal cells **actively pump mineral ions into the xylem**, lowering the water potential of the xylem, so water follows by osmosis; the Casparian strip stops these ions leaking back out.

### 4. Root pressure
The active pumping of ions into the xylem by the endodermis creates **root pressure**, which pushes water a little way up the xylem. Evidence it is an active process: it stops if respiratory inhibitors (cyanide) are added or if oxygen is removed, and it rises with temperature. Root pressure is small and only important in young plants or when transpiration is very low (e.g. at night); you can see it as water droplets on leaf edges in the early morning (guttation).

### 5. Up the xylem: the cohesion–tension theory
Most water moves up the xylem because of **transpiration**:
1. Water evaporates from the leaf and diffuses out of the stomata.
2. This lowers the water potential of the mesophyll cells, so water moves into them from the xylem.
3. Water molecules are held together by **hydrogen bonds**: **cohesion**. So when water leaves the top of the xylem, it pulls a **continuous column** of water up behind it.
4. This creates **tension** (negative pressure) in the xylem.
5. Water molecules also stick to the walls of the narrow xylem vessels: **adhesion**, which helps by **capillary action**.

Evidence for cohesion–tension:
- The diameter of a tree trunk **decreases** during the day, when transpiration is fastest, because the tension pulls the xylem walls inwards.
- When a stem is cut, air is drawn **in** rather than water leaking out, and the water column breaks so the plant cannot draw up water any more.
- The rate of water flow in the xylem changes with the rate of transpiration.

Because it is driven by the evaporation of water (energy from the sun), water movement in the xylem is **passive**: the plant uses no ATP to move it.

## Adaptations to water availability
### Xerophytes: plants of dry or windy conditions
Xerophytes (e.g. **marram grass**, cacti) are adapted to **reduce water loss**:
- **Thick waxy cuticle**: reduces evaporation through the epidermis.
- **Sunken stomata** in pits: trap a layer of moist air, reducing the water vapour potential gradient.
- **Rolled leaves** (marram grass): stomata are on the inside, where humid air is trapped.
- **Hairs** on the leaf surface: trap moist air near the stomata.
- **Fewer stomata**, or stomata that open at night (CAM plants such as cacti).
- **Reduced leaf area**: needles (conifers) or spines (cacti) have a small surface area for water loss.
- **Succulent tissues** store water (cacti).
- **Long or widespread roots** to reach deep water or collect rain quickly.
- **Leaf loss** in very dry periods.

### Hydrophytes: plants living in water
Hydrophytes (e.g. **water lilies**) have the opposite problems: plenty of water, but they need to float, get oxygen to submerged parts and avoid waterlogging.
- **Large air spaces (aerenchyma)** in leaves and stems: make leaves float, store oxygen and let oxygen diffuse to submerged roots.
- **Stomata on the upper surface** of floating leaves, in contact with the air.
- **Thin or no waxy cuticle**: water loss is not a problem.
- **Reduced xylem**: support and water transport are less important because water provides support and surrounds the plant.
- **Large, flat leaves** float on the surface to catch light.
- **Hydathodes**: structures that release excess water.

## Translocation
**Translocation** is the **movement of assimilates (mainly sucrose) in the phloem from sources to sinks**. It requires energy.
- A **source** is where assimilates are **made or released**: green leaves (photosynthesis), or storage organs (tubers, bulbs) when they are mobilised in spring.
- A **sink** is where assimilates are **used or stored**: roots, growing shoot tips (meristems), developing fruits, seeds and storage organs.

### Active loading of sucrose at the source
1. Companion cells use ATP to **actively pump H⁺ ions out** into the surrounding cell walls (apoplast) with proton pumps. This creates a **high concentration of H⁺ outside** the companion cell.
2. H⁺ ions diffuse back **into** the companion cell through **co-transporter proteins**, bringing **sucrose molecules with them**. This is **co-transport** (secondary active transport): sucrose is moved against its concentration gradient using the H⁺ gradient.
3. Sucrose builds up in the companion cell and diffuses into the sieve tube element through **plasmodesmata**.

### Mass flow
4. The high sucrose concentration in the sieve tube at the source **lowers the water potential**, so **water enters** from the nearby xylem by **osmosis**.
5. This increases the **hydrostatic pressure** in the sieve tube near the source.
6. At the sink, sucrose is **removed** (by diffusion or active transport) and used in respiration or converted to starch. This raises the water potential, so water leaves by osmosis, and the **hydrostatic pressure is lower** at the sink.
7. So there is a **pressure gradient** from source to sink, and the phloem sap moves along it by **mass flow**.

Evidence for active loading: companion cells have many mitochondria; translocation stops if a respiratory inhibitor is applied; the pH around companion cells is low (many H⁺ ions); sucrose in phloem sap is at a higher concentration than in surrounding cells; aphid mouthparts inserted into the phloem show the sap is under pressure; radioactive tracers (¹⁴CO₂) show sugars move from leaves to sinks.

! Water in the xylem moves passively (cohesion–tension). Sucrose in the phloem needs ATP (active loading). Many students lose marks by saying xylem transport is active.

? Why is the Casparian strip important? :: It blocks the apoplast pathway, forcing water and ions into the symplast through membranes, so the plant controls what enters the xylem; it also stops ions pumped into the xylem leaking back.
? Explain why a potometer measures water uptake, not transpiration. :: Some water taken up is used in photosynthesis or to keep cells turgid, so not all of it is lost by transpiration.
? Explain how humidity affects transpiration. :: Higher humidity reduces the water vapour potential gradient between the leaf air spaces and the air outside, so diffusion of water vapour out is slower.
? Describe how sucrose is loaded into the phloem. :: Companion cells pump H⁺ out using ATP; H⁺ diffuses back in through co-transporter proteins carrying sucrose; sucrose then diffuses into the sieve tube through plasmodesmata.
`,
mnem:[['Stem vs root: “XI-PO: Xylem Inside, Phloem Outside”','In the stem’s vascular bundles, xylem is inside and phloem outside. In the root, xylem forms a central X.'],['Transpiration factors: “Light, Temp, Humid, Wind: LTHW”','Light ↑ (stomata open), temperature ↑, humidity ↓ and wind ↑ all make transpiration faster.'],['Water pathways: “Walls are the Apoplast, the Symplast is the Soup”','Apoplast = through cell walls and spaces; symplast = through cytoplasm via plasmodesmata.'],['Xerophyte features: “Silly Cacti Really Hate Losing Water”','<b>S</b>unken stomata, thick waxy <b>C</b>uticle, <b>R</b>olled leaves, <b>H</b>airs, <b>L</b>ong roots, reduced leaf area (<b>W</b>ater storage too).'],['Translocation: “Source Sweet, Sink Sucks”','Sucrose loaded at the source raises pressure; it is removed at the sink; sap flows from high to low pressure by mass flow.']]
});

S.addCards({
'3.1.1':{t:[['Surface area to volume ratio','The surface area of an organism divided by its volume; decreases as size increases.'],['Ventilation','The movement of air or water over a gas exchange surface, maintaining a concentration gradient.'],['Alveolus','A tiny air sac in the lungs where gas exchange happens.'],['Lung surfactant','A substance coating the inside of alveoli that reduces surface tension and stops them collapsing.'],['Goblet cell','A cell in the airway epithelium that secretes mucus.'],['Ciliated epithelium','Tissue with hair-like cilia that beat to move mucus along the airways.'],['Tidal volume','The volume of air breathed in or out in one breath at rest.'],['Vital capacity','The maximum volume of air that can be breathed out after the deepest possible breath in.'],['Residual volume','The volume of air that remains in the lungs after the strongest possible exhalation.'],['Breathing rate','The number of breaths per minute.'],['Ventilation rate','Tidal volume × breathing rate.'],['Spirometer','A device that measures volumes of air breathed in and out, and oxygen uptake.'],['Countercurrent flow','Blood and water flowing in opposite directions across the gill lamellae, maintaining a concentration gradient along the whole length.'],['Operculum','The bony flap covering the gills of a bony fish.'],['Gill lamellae','Thin plates on the gill filaments with a dense capillary network, giving a large surface area for gas exchange.'],['Spiracle','An opening on the surface of an insect through which air enters and leaves the tracheal system.'],['Tracheole','The narrowest tube of an insect’s tracheal system, with no chitin, delivering oxygen directly to cells.']],
 q:[['Give three features of an efficient exchange surface.','Large surface area; thin barrier (short diffusion distance); good blood supply or ventilation to maintain the gradient.'],['Why do large organisms need specialised exchange surfaces?','Small SA:V ratio, long diffusion distances and high metabolic rate mean diffusion across the body surface is too slow.'],['What is the function of cartilage in the trachea?','Keeps the airway open so it does not collapse during inspiration.'],['What is the function of elastic fibres in the alveoli?','Stretch during inspiration and recoil during expiration, helping to push air out.'],['What does smooth muscle in bronchioles do?','Contracts to constrict the airway, controlling air flow.'],['Describe inspiration.','Diaphragm contracts and flattens; external intercostals contract, ribs move up and out; thorax volume increases; pressure falls below atmospheric; air enters.'],['Why is normal expiration passive?','Muscles relax and elastic fibres recoil; no muscle contraction is needed.'],['Why does a spirometer trace slope downwards over time?','Soda lime absorbs CO₂, so the volume decreases by the oxygen used.'],['How do you calculate oxygen uptake from a spirogram?','Find the decrease in volume (e.g. of the troughs) over a measured time.'],['How do fish ventilate their gills?','Floor of buccal cavity lowers (water in), then raises (water forced over gills); operculum opens to let water out.'],['Why do insects not use their body surface for gas exchange?','Their waxy exoskeleton reduces water loss but is impermeable to gases.'],['What happens to tracheal fluid during exercise?','Lactate lowers water potential of muscle cells, fluid moves into cells by osmosis, so more air reaches the tracheole ends.']],
 m:[{q:'Which tissue in the trachea secretes mucus?',o:['Ciliated epithelium','Goblet cells','Smooth muscle','Cartilage'],a:1,e:'Goblet cells secrete mucus; cilia move it.'},
  {q:'During inspiration, which is correct?',o:['Diaphragm relaxes and pressure in thorax rises','External intercostals contract and pressure in thorax falls','Internal intercostals contract and ribs move up','Volume of thorax decreases'],a:1,e:'Volume increases and pressure falls, so air moves in.'},
  {q:'A person takes 12 breaths per minute with a tidal volume of 0.45 dm³. What is the ventilation rate?',o:['0.0375 dm³ min⁻¹','5.4 dm³ min⁻¹','12.45 dm³ min⁻¹','26.7 dm³ min⁻¹'],a:1,e:'0.45 × 12 = 5.4 dm³ min⁻¹.'},
  {q:'Why is countercurrent flow more efficient than parallel flow?',o:['Water flows faster','A concentration gradient is maintained along the whole lamella','There are more lamellae','Blood holds more oxygen'],a:1,e:'Equilibrium is never reached, so diffusion continues all along.'},
  {q:'Which structure in an insect delivers oxygen directly to muscle cells?',o:['Spiracle','Trachea','Tracheole','Haemolymph'],a:2,e:'Tracheoles penetrate between and into cells.'},
  {q:'What is absorbed by soda lime in a spirometer?',o:['Oxygen','Water vapour only','Carbon dioxide','Nitrogen'],a:2,e:'Soda lime absorbs CO₂.'},
  {q:'Which structure contains no cartilage?',o:['Trachea','Bronchus','Bronchiole','Larynx'],a:2,e:'Bronchioles have smooth muscle and elastic fibres but no cartilage.'},
  {q:'Vital capacity is:',o:['the volume of each breath at rest','the volume left in the lungs after breathing out fully','the maximum volume breathed out after a deepest breath in','tidal volume × breathing rate'],a:2,e:'Learn the lung volume definitions.'},
  {q:'What is the main function of lung surfactant?',o:['Kills bacteria','Reduces surface tension so alveoli do not collapse','Moves mucus','Absorbs oxygen'],a:1,e:'Surfactant lowers surface tension in the alveoli.'},
  {q:'A cube of side 4 cm has a SA:V ratio of:',o:['0.67:1','1.5:1','4:1','6:1'],a:1,e:'96 ÷ 64 = 1.5.'}]},
'3.1.2':{t:[['Open circulatory system','A system in which blood (haemolymph) is not always in vessels but bathes the organs directly.'],['Closed circulatory system','A system in which blood is always contained within vessels.'],['Single circulatory system','Blood passes through the heart once for each complete circuit of the body (fish).'],['Double circulatory system','Blood passes through the heart twice for each complete circuit: pulmonary and systemic circulations.'],['Tissue fluid','Fluid surrounding cells, formed from plasma forced out of capillaries; it lacks red cells and large proteins.'],['Hydrostatic pressure','The pressure exerted by a fluid, e.g. blood pressure pushing fluid out of capillaries.'],['Oncotic pressure','The tendency of water to move into the blood by osmosis because of plasma proteins.'],['Lymph','Tissue fluid that has drained into lymph vessels.'],['Myogenic','Muscle that contracts without stimulation from nerves, e.g. cardiac muscle.'],['Cardiac cycle','The sequence of events in one heartbeat: atrial systole, ventricular systole and diastole.'],['Systole','Contraction of the heart muscle.'],['Diastole','Relaxation of the heart muscle.'],['Sinoatrial node (SAN)','The pacemaker of the heart, in the right atrium wall, which sends out waves of excitation.'],['Atrioventricular node (AVN)','Tissue between the atria and ventricles that delays the wave of excitation, then passes it to the bundle of His.'],['Purkyne fibres','Conducting fibres in the ventricle walls that spread excitation so the ventricles contract from the apex upwards.'],['Stroke volume','The volume of blood pumped out of the left ventricle in one beat.'],['Cardiac output','The volume of blood pumped by the heart per minute: heart rate × stroke volume.'],['Tachycardia','A fast heart rate, over 100 beats per minute at rest.'],['Bradycardia','A slow heart rate, under 60 beats per minute.'],['Fibrillation','Irregular, uncoordinated contraction of the atria or ventricles.'],['Ectopic heartbeat','An extra heartbeat out of the normal rhythm.'],['Partial pressure of oxygen','The concentration of oxygen, measured in kPa.'],['Bohr effect','A rise in carbon dioxide lowers haemoglobin’s affinity for oxygen, shifting the dissociation curve to the right.'],['Chloride shift','The movement of chloride ions into red blood cells to balance the hydrogencarbonate ions leaving.']],
 q:[['Why do fish manage with a single circulation?','Lower metabolic rate (supported by water, not maintaining body temperature), so lower pressure delivery is enough.'],['Why is a double circulation an advantage?','Blood is re-pressurised after the lungs, so it reaches the body at high pressure and flows fast, supporting a high metabolic rate.'],['How are arteries adapted?','Thick walls with elastic fibres (stretch and recoil), smooth muscle, collagen; narrow lumen; smooth endothelium.'],['How are veins adapted?','Wide lumen, thin walls, valves to prevent backflow.'],['How are capillaries adapted?','Walls one cell thick; narrow lumen; huge numbers giving large surface area.'],['How is tissue fluid formed?','At the arterial end, hydrostatic pressure exceeds oncotic pressure, forcing fluid out of the capillary.'],['How does water return to the capillary?','At the venous end, hydrostatic pressure is lower than oncotic pressure, so water moves back in by osmosis.'],['What do tendinous cords do?','Stop the atrioventricular valves turning inside out when the ventricles contract.'],['What causes valves to open and close?','Differences in blood pressure on either side.'],['What does the QRS complex show?','Depolarisation of the ventricles (ventricular systole).'],['Why does the oxygen dissociation curve have an S shape?','Cooperative binding: after the first O₂ binds, Hb changes shape, making it easier for more to bind.'],['Why does fetal Hb have a higher affinity for O₂?','So it can take O₂ from the mother’s Hb in the placenta at the same partial pressure.'],['What does carbonic anhydrase do?','Catalyses CO₂ + H₂O → H₂CO₃ in red blood cells.'],['What is haemoglobinic acid?','Hb that has taken up H⁺ ions, buffering the blood.']],
 m:[{q:'Which vessel has the thickest layer of elastic fibres?',o:['Vein','Capillary','Artery','Venule'],a:2,e:'Arteries need to stretch and recoil with each heartbeat.'},
  {q:'What causes the AV valves to close?',o:['Atrial pressure rising above ventricular pressure','Ventricular pressure rising above atrial pressure','Aortic pressure rising','The SAN'],a:1,e:'When ventricles contract, their pressure exceeds atrial pressure.'},
  {q:'The time between R peaks on an ECG is 0.6 s. What is the heart rate?',o:['36 bpm','60 bpm','100 bpm','120 bpm'],a:2,e:'60 ÷ 0.6 = 100 bpm.'},
  {q:'Which statement about the Bohr effect is correct?',o:['More CO₂ increases Hb affinity for O₂','More CO₂ shifts the curve to the left','More CO₂ shifts the curve to the right, releasing more O₂','It only happens in the lungs'],a:2,e:'Higher CO₂ lowers affinity, so O₂ is released to respiring tissues.'},
  {q:'Which component is NOT found in tissue fluid?',o:['Glucose','Oxygen','Large plasma proteins','Amino acids'],a:2,e:'Plasma proteins are too large to leave the capillaries.'},
  {q:'Which structure delays the impulse between atria and ventricles?',o:['SAN','AVN','Bundle of His','Purkyne fibres'],a:1,e:'The AVN delays by about 0.1 s.'},
  {q:'What is the main form in which CO₂ is carried in the blood?',o:['Dissolved in plasma','Carbaminohaemoglobin','Hydrogencarbonate ions','Bound to Fe²⁺'],a:2,e:'About 80% as HCO₃⁻.'},
  {q:'An ECG with no clear P waves and an irregular rhythm suggests:',o:['Bradycardia','Tachycardia','Atrial fibrillation','A normal heart'],a:2,e:'Atria quiver instead of contracting.'},
  {q:'Stroke volume 75 cm³, heart rate 72 bpm. Cardiac output is:',o:['0.96 dm³ min⁻¹','5.4 dm³ min⁻¹','147 cm³ min⁻¹','54 dm³ min⁻¹'],a:1,e:'75 × 72 = 5400 cm³ = 5.4 dm³ min⁻¹.'},
  {q:'Insects have:',o:['an open circulation; haemolymph does not carry oxygen','a closed double circulation','an open circulation with haemoglobin','a single closed circulation'],a:0,e:'Insects deliver oxygen by tracheae, not blood.'},
  {q:'Which blood vessel carries oxygenated blood to the left atrium?',o:['Pulmonary artery','Aorta','Pulmonary vein','Vena cava'],a:2,e:'Pulmonary veins return oxygenated blood from the lungs.'}]},
'3.1.3':{t:[['Xylem','Plant tissue that transports water and mineral ions up from the roots; made of dead, lignified vessels.'],['Phloem','Plant tissue that transports assimilates such as sucrose from sources to sinks; made of sieve tube elements and companion cells.'],['Lignin','A strong, waterproof polymer that thickens xylem walls.'],['Pit','A gap in the lignin of xylem walls that allows water to move sideways between vessels.'],['Sieve tube element','A living phloem cell with no nucleus and perforated end walls (sieve plates).'],['Companion cell','A cell next to a sieve tube element with a nucleus and many mitochondria; actively loads sucrose.'],['Transpiration','The loss of water vapour from the leaves and stems of a plant, mainly through the stomata.'],['Transpiration stream','The movement of water from the roots, up the xylem, to the leaves, driven by transpiration.'],['Potometer','A device that measures the rate of water uptake by a cut shoot.'],['Apoplast pathway','The movement of water through cell walls and intercellular spaces.'],['Symplast pathway','The movement of water through the cytoplasm of cells, via plasmodesmata.'],['Casparian strip','A band of waterproof suberin in the walls of endodermal cells that blocks the apoplast pathway.'],['Root pressure','Pressure in the xylem caused by the active pumping of ions into the xylem by endodermal cells.'],['Cohesion','The attraction between water molecules due to hydrogen bonding.'],['Adhesion','The attraction between water molecules and the walls of the xylem.'],['Xerophyte','A plant adapted to living in dry conditions.'],['Hydrophyte','A plant adapted to living in or on water.'],['Translocation','The movement of assimilates in the phloem from sources to sinks; it requires energy.'],['Source','A part of a plant that makes or releases assimilates, e.g. leaves.'],['Sink','A part of a plant that uses or stores assimilates, e.g. roots, fruits, growing tips.'],['Assimilates','Organic substances made by the plant from the products of photosynthesis, e.g. sucrose, amino acids.']],
 q:[['How are vascular bundles arranged in a stem?','In a ring near the outside, xylem inside, phloem outside, cambium between.'],['How is xylem arranged in a root?','In a central X shape with phloem between the arms.'],['Why is transpiration a consequence of gas exchange?','Stomata open to let CO₂ in for photosynthesis, so water vapour diffuses out.'],['Describe the cohesion–tension theory.','Water evaporates from leaves; water is pulled up xylem as a continuous column held by cohesion (hydrogen bonds); creates tension; adhesion to walls helps.'],['Give two pieces of evidence for cohesion–tension.','Tree trunks get narrower during the day; cut stems draw air in rather than leaking water.'],['How does water enter root hair cells?','By osmosis, because active uptake of ions lowers their water potential below that of the soil.'],['Give evidence that root pressure is active.','It stops with respiratory inhibitors or no oxygen, and rises with temperature.'],['Why cut the shoot under water when setting up a potometer?','To stop air entering the xylem and breaking the water column.'],['Give three adaptations of marram grass.','Rolled leaves, sunken stomata, hairs, thick waxy cuticle.'],['Give three adaptations of water lilies.','Aerenchyma (air spaces), stomata on upper surface, thin cuticle, reduced xylem.'],['Describe active loading of sucrose.','Companion cells pump H⁺ out (ATP); H⁺ diffuses back with sucrose via co-transporters; sucrose diffuses into sieve tubes via plasmodesmata.'],['How does mass flow occur in the phloem?','Water enters at the source by osmosis, raising hydrostatic pressure; sucrose is removed at the sink, lowering pressure; sap flows down the pressure gradient.']],
 m:[{q:'Which factor would DECREASE the rate of transpiration?',o:['Increased wind speed','Increased temperature','Increased humidity','Increased light intensity'],a:2,e:'Humid air reduces the water vapour potential gradient.'},
  {q:'Water enters the endodermis through the symplast because:',o:['the cell walls contain lignin','the Casparian strip blocks the apoplast','there are no plasmodesmata','root pressure pushes it'],a:1,e:'Suberin in the Casparian strip is waterproof.'},
  {q:'Which statement about xylem is correct?',o:['Made of living cells','Transports sucrose','Walls strengthened by lignin','Has sieve plates'],a:2,e:'Xylem vessels are dead, lignified tubes.'},
  {q:'A bubble moves 25 mm in 5 min in a capillary of radius 0.4 mm. What is the rate of water uptake?',o:['2.5 mm³ min⁻¹','5.0 mm³ min⁻¹','12.6 mm³ min⁻¹','2.0 mm³ min⁻¹'],a:0,e:'π × 0.4² × 25 = 12.6 mm³; ÷ 5 = 2.5 mm³ min⁻¹.'},
  {q:'Which is a sink?',o:['A mature leaf in sunlight','A growing root tip','A potato tuber sprouting in spring','The xylem'],a:1,e:'Growing tips use sucrose; sprouting tubers release it (sources).'},
  {q:'Which feature reduces water loss in xerophytes?',o:['Stomata on upper surface','Aerenchyma','Sunken stomata','Thin cuticle'],a:2,e:'Sunken stomata trap moist air.'},
  {q:'What drives water up the xylem in a tall tree?',o:['Root pressure only','Active transport by xylem cells','Transpiration pull (cohesion–tension)','Translocation'],a:2,e:'Evaporation from leaves pulls the water column up.'},
  {q:'What is the role of companion cells?',o:['Transport water','Provide ATP and carry out metabolic functions for sieve tube elements','Strengthen the stem','Produce lignin'],a:1,e:'Companion cells have mitochondria and a nucleus.'},
  {q:'Which pathway moves water through cell walls?',o:['Symplast','Apoplast','Vacuolar','Plasmodesmata'],a:1,e:'Apoplast: walls and spaces.'},
  {q:'Translocation stops when a respiratory inhibitor is added. This shows that:',o:['xylem transport is active','translocation needs ATP','sucrose moves by diffusion only','water moves by osmosis'],a:1,e:'Active loading requires ATP from respiration.'}]}
});

S.addMemo({
 cloze:[{id:'cz-vent',t:'3.1.1',title:'Inspiration',text:'During inspiration, the diaphragm [[contracts]] and flattens. The [[external]] intercostal muscles contract, moving the ribs [[up and out|upwards and outwards]]. The volume of the thorax [[increases]], so the pressure inside it [[decreases|falls]] below [[atmospheric]] pressure. Air moves into the lungs down a [[pressure]] gradient. During normal expiration the muscles relax and [[elastic]] fibres in the alveoli recoil.'},
  {id:'cz-alveoli',t:'3.1.1',title:'Alveoli as an exchange surface',text:'There are millions of alveoli, giving a large [[surface area]]. Their walls are one cell thick and made of [[squamous]] epithelium, giving a short [[diffusion distance]]. Each is surrounded by a dense network of [[capillaries]], and blood flow maintains a steep [[concentration gradient]], as does [[ventilation]]. A layer of [[surfactant]] stops the alveoli collapsing.'},
  {id:'cz-cardiac',t:'3.1.2',title:'The cardiac cycle',text:'In atrial [[systole]], the atria contract and push blood into the ventricles through the open [[atrioventricular|AV]] valves. In ventricular systole, the ventricles contract; ventricular pressure rises above atrial pressure, so the AV valves [[close]]. When ventricular pressure exceeds the pressure in the aorta, the [[semilunar]] valves open and blood is ejected. In [[diastole]], the heart muscle relaxes; ventricular pressure falls below arterial pressure, so the semilunar valves close, and blood flows into the [[atria]] from the veins.'},
  {id:'cz-heartcontrol',t:'3.1.2',title:'Control of the heartbeat',text:'Cardiac muscle is [[myogenic]]. The [[sinoatrial node|SAN]] in the wall of the right atrium sends out waves of excitation that spread across the atria, which contract. Non-conducting [[collagen]] tissue stops the wave reaching the ventricles directly. The [[atrioventricular node|AVN]] delays the wave so the atria can empty, then passes it down the [[bundle of His]] to the apex. [[Purkyne]] fibres carry it up the ventricle walls, so the ventricles contract from the [[bottom|apex|base]] upwards.'},
  {id:'cz-tissuefluid',t:'3.1.2',title:'Tissue fluid formation',text:'At the arterial end of a capillary, [[hydrostatic]] pressure is greater than [[oncotic]] pressure, so fluid is forced out through gaps in the capillary wall to form tissue fluid. Red blood cells and large plasma [[proteins]] stay in the blood. At the venous end, hydrostatic pressure is [[lower]], so water moves back in by [[osmosis]]. Excess tissue fluid drains into the [[lymph]] vessels.'},
  {id:'cz-co2',t:'3.1.2',title:'Carbon dioxide transport',text:'Carbon dioxide diffuses into red blood cells, where the enzyme [[carbonic anhydrase]] catalyses its reaction with water to form [[carbonic acid]]. This dissociates into H⁺ and [[hydrogencarbonate|HCO3-]] ions. Hydrogencarbonate ions diffuse out into the plasma and [[chloride]] ions move in to balance the charge: the chloride [[shift]]. The H⁺ ions bind to haemoglobin to form [[haemoglobinic acid]], which causes haemoglobin to release more [[oxygen]].'},
  {id:'cz-cohesion',t:'3.1.3',title:'Cohesion–tension',text:'Water [[evaporates]] from mesophyll cell walls into the air spaces and diffuses out through the [[stomata]]. Water moves from the xylem into the mesophyll cells to replace it. Water molecules are attracted to each other by [[hydrogen]] bonds, which is called [[cohesion]], so a continuous column of water is pulled up the xylem. This creates [[tension]] in the xylem. Water also sticks to the xylem walls by [[adhesion]]. The process is [[passive]]: no ATP is used.'},
  {id:'cz-transloc',t:'3.1.3',title:'Translocation',text:'Companion cells use [[ATP]] to pump H⁺ ions out into the surrounding cell walls. H⁺ ions diffuse back in through [[co-transporter|cotransporter]] proteins, carrying [[sucrose]] with them. Sucrose diffuses into the sieve tube elements through [[plasmodesmata]]. This lowers the water potential, so water enters by [[osmosis]], increasing the [[hydrostatic]] pressure at the source. At the [[sink]], sucrose is removed and the pressure is lower, so sap moves by [[mass flow]].'}],
 order:[{id:'ord-blood',t:'3.1.2',title:'Blood flow through the heart',steps:['Vena cava','Right atrium','Tricuspid valve','Right ventricle','Pulmonary artery','Lungs','Pulmonary vein','Left atrium','Bicuspid valve','Left ventricle','Aorta']},
  {id:'ord-water',t:'3.1.3',title:'The journey of water from soil to air',steps:['Water enters root hair cells by osmosis','Water crosses the cortex by the apoplast and symplast pathways','The Casparian strip forces water into the endodermis cytoplasm','Water enters the xylem','Water is pulled up the xylem by cohesion–tension','Water moves into mesophyll cells','Water evaporates into the leaf air spaces','Water vapour diffuses out through the stomata']},
  {id:'ord-fish',t:'3.1.1',title:'Ventilation in a bony fish',steps:['Mouth opens and the floor of the buccal cavity lowers','Water flows into the buccal cavity','Mouth closes and the floor of the buccal cavity rises','Water is forced over the gills','The operculum opens','Water leaves through the opercular opening']},
  {id:'ord-heartbeat',t:'3.1.2',title:'Spread of excitation through the heart',steps:['SAN sends out a wave of excitation','Wave spreads across both atria','Atria contract','Wave reaches the AVN and is delayed','Wave travels down the bundle of His','Wave spreads up the ventricle walls through Purkyne fibres','Ventricles contract from the apex upwards']}],
 sort:[{id:'srt-vessels',t:'3.1.2',title:'Artery, vein or capillary?',bins:['Artery','Vein','Capillary'],items:[['Valves',1],['Wall one cell thick',2],['Thick layer of elastic fibres',0],['Wide lumen, thin wall',1],['Carries blood at high pressure away from the heart',0],['Site of exchange with tissues',2],['Lumen just wide enough for one red blood cell',2],['Blood at low pressure returning to the heart',1],['Narrow lumen and thick smooth muscle layer',0]]},
  {id:'srt-transp',t:'3.1.3',title:'Faster or slower transpiration?',bins:['Increases transpiration','Decreases transpiration'],items:[['Higher light intensity',0],['Higher humidity',1],['Windy day',0],['Lower temperature',1],['Thick waxy cuticle',1],['Sunken stomata',1],['Higher temperature',0],['Stomata closing in the dark',1]]},
  {id:'srt-xp',t:'3.1.3',title:'Xylem or phloem?',bins:['Xylem','Phloem'],items:[['Lignin',0],['Sieve plates',1],['Companion cells',1],['Dead cells',0],['Transports sucrose',1],['Transports water and mineral ions',0],['Pits',0],['Movement up and down the plant',1],['Movement needs ATP',1],['Moves by cohesion–tension',0]]},
  {id:'srt-plants',t:'3.1.3',title:'Xerophyte or hydrophyte?',bins:['Xerophyte','Hydrophyte'],items:[['Sunken stomata',0],['Aerenchyma (large air spaces)',1],['Rolled leaves',0],['Stomata on the upper surface',1],['Thick waxy cuticle',0],['Little or no cuticle',1],['Spines instead of leaves',0],['Reduced xylem',1]]}]
});
})();
