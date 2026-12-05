/* Module 4: Biodiversity, evolution and disease (4.1.1 Disease and immunity, 4.2.1 Biodiversity, 4.2.2 Classification and evolution) */
(function(){
const S=window.SPEC;
const N4='Notes/OCR-A/4-Biodiversity-Evolution-and-Disease/';

S.addTopic({id:'4.1.1',mod:4,as:true,title:'Communicable diseases, disease prevention and the immune system',short:'Pathogens and how they spread, plant defences, non-specific and specific immunity, antibodies, vaccination, medicines and antibiotic resistance.',
spec:['(a) the different types of pathogen that cause communicable diseases in plants and animals: bacteria, viruses, protoctista and fungi','(b) the means of transmission of animal and plant communicable pathogens','(c) plant defences against pathogens: chemicals and callose deposition','(d) the primary non-specific defences in animals: skin, blood clotting, wound repair, inflammation, expulsive reflexes, mucous membranes','(e) (i) the structure and mode of action of phagocytes: neutrophils, antigen-presenting cells, cytokines, opsonins, phagosomes, lysosomes; (ii) examining and drawing cells in blood smears','(f) the structure, roles and modes of action of B and T lymphocytes: interleukins, clonal selection and expansion, plasma cells, T helper and T killer cells','(g) the primary and secondary immune responses; memory cells','(h) the structure and general functions of antibodies','(i) the action of opsonins, agglutinins and anti-toxins','(j) active and passive immunity; natural and artificial immunity','(k) autoimmune diseases, e.g. arthritis','(l) the principles of vaccination and vaccination programmes','(m) possible sources of medicines; personalised medicine','(n) the benefits and risks of using antibiotics; antibiotic resistance'],
pags:['pag1-1'],
pmt:[['PMT summary notes 4.1','Summary/4.1. Communicable Diseases Prevention and the Immune System.pdf'],['PMT mind map 4.1.1','Mind-Maps/4.1.1 Communicable Diseases, Disease Prevention, and the Immune System.pdf']].map(([l,f])=>[l,N4+f]),
keys:['pathogen','communicable','bacteria','virus','protoctista','fungi','tuberculosis','bacterial meningitis','ring rot','HIV','influenza','tobacco mosaic virus','malaria','late blight','black sigatoka','athlete’s foot','vector','direct transmission','indirect transmission','spores','callose','chemical defences','skin','keratin','blood clotting','platelets','fibrin','inflammation','histamine','mucous membranes','expulsive reflexes','phagocyte','neutrophil','macrophage','antigen-presenting cell','phagosome','lysosome','phagolysosome','opsonins','cytokines','lymphocyte','T helper cell','T killer cell','T regulator cell','B cell','plasma cell','memory cell','clonal selection','clonal expansion','interleukins','antigen','antibody','variable region','constant region','disulfide bridges','hinge region','agglutinins','anti-toxins','primary immune response','secondary immune response','active immunity','passive immunity','natural immunity','artificial immunity','autoimmune disease','rheumatoid arthritis','vaccination','herd immunity','epidemic','pandemic','antibiotic','penicillin','antibiotic resistance','MRSA','personalised medicine'],
notes:String.raw`
## Pathogens and communicable disease
A **communicable disease** is one that can be passed from one organism to another. It is caused by a **pathogen**: a microorganism that causes disease.

### The four types of pathogen
| Type | How it causes disease | Examples you need |
| **Bacteria** | Prokaryotes. Most damage cells by releasing **toxins**; some invade and break down tissues. | **Tuberculosis (TB)** (humans and cattle); **bacterial meningitis** (humans); **ring rot** (potatoes, tomatoes) |
| **Viruses** | Not cells; DNA or RNA in a protein coat. They **invade host cells**, take over the cell’s machinery to make new viruses, and the host cell bursts (lysis) to release them. | **HIV/AIDS** (humans); **influenza** (animals including humans); **tobacco mosaic virus (TMV)** (plants) |
| **Protoctista** | Eukaryotic single-celled organisms. Some invade cells and feed on them; often need a **vector** to transfer them. | **Malaria** (humans, spread by Anopheles mosquitoes); **potato/tomato late blight** |
| **Fungi** | Grow hyphae through tissues, digesting cells; release **spores** that spread easily. | **Black sigatoka** (bananas); **athlete’s foot** (humans); **ringworm** (cattle) |

You do not need to know the pathogens’ binomial names, or detailed symptoms.

### Transmission
**Animal pathogens** are spread by:
- **direct contact**: touching an infected person or surfaces (fomites), sexual contact (HIV), exchange of body fluids (HIV via blood, from mother to baby across the placenta or in breast milk)
- **inoculation**: through a break in the skin, an animal bite, a puncture wound or sharing needles
- **ingestion**: contaminated food or water
- **droplet infection (inhalation)**: pathogens in droplets coughed or sneezed out are breathed in (influenza, TB)
- **spores**: fungal spores in the air or on surfaces (athlete’s foot)
- **vectors**: another organism carries the pathogen between hosts, e.g. female Anopheles mosquitoes carry the malaria protoctist; rats and fleas spread plague.

**Plant pathogens** are spread by:
- **direct contact** between a healthy plant and a diseased one (TMV, ring rot)
- **soil contamination**: pathogens or spores stay in the soil and infect the next crop (ring rot, black sigatoka)
- **vectors**: wind, water, animals (insects) and humans carry spores or pathogens; e.g. late blight spores are spread by wind and water.

**Social and climatic factors** increase transmission: overcrowded living and working conditions, poor ventilation, poor nutrition, HIV infection (weakens the immune system), lack of clean water and sanitation; warm, humid climates (fungi and protoctists thrive; mosquitoes breed).

## Plant defences against pathogens
Plants cannot move away from pathogens and have no immune system, but they **recognise** pathogens using receptors and respond.

### Passive (always present) defences
- **Cellulose cell walls** and a **waxy cuticle** form physical barriers.
- **Lignin** thickening of cell walls is waterproof and hard to digest.
- **Stomatal closure** when pathogens are detected.
- **Callose** in sieve plates of phloem can block the spread of pathogens.
- **Tylose** formation: a balloon-like swelling that fills xylem vessels, blocking them.
- Antimicrobial chemicals are present in some tissues.

### Active defences (triggered by infection)
1. Receptors on plant cells recognise molecules from the pathogen’s cell walls.
2. This triggers the release of signalling molecules, which switch on genes for defences.
3. **Callose deposition**: callose (a polysaccharide of β-1,3 glucose) is laid down between the cell wall and membrane in cells next to the infected ones, forming **papillae**. These block the pathogen and stop it spreading. Callose also blocks **plasmodesmata** and **sieve plates**, cutting off infected areas.
4. **Chemical defences** are produced:
   - **insect repellents** (e.g. pine resin, citronella)
   - **insecticides** (e.g. pyrethrins, caffeine)
   - **antibacterial compounds** (phenols, antibacterial gossypol, defensins)
   - **antifungal compounds** (phenols, saponins, caffeine)
   - **anti-oomycetes** (glucanases)
   - **toxins** that are released when the plant is attacked (e.g. cyanide-producing compounds)
5. Infected cells may undergo **necrosis** (deliberate cell death) to sacrifice infected tissue.

Many of these chemicals are used by humans as medicines or pesticides.

## Non-specific defences in animals
These act against **any** pathogen and respond in the same way every time. The first line keeps pathogens **out**.

- **Skin**: a tough physical barrier. The outer layer (epidermis) is made of dead, **keratinised** cells. **Skin flora** (healthy bacteria) out-compete pathogens. **Sebum**, an oily substance from sebaceous glands, contains fatty acids that inhibit pathogen growth.
- **Mucous membranes**: line the airways, gut and genital areas. They secrete **mucus**, which traps microorganisms; mucus contains **lysozymes** (enzymes that break down bacterial cell walls) and phagocytes. In the airways, cilia move mucus away.
- **Expulsive reflexes**: **coughing** and **sneezing** force out irritants and pathogens from the airways; **vomiting** and **diarrhoea** expel pathogens from the gut.
- **Body fluids**: tears, urine and stomach acid. Lysozymes in tears; hydrochloric acid in the stomach kills most pathogens; the acidity of the vagina inhibits pathogens.

### Blood clotting and wound repair
When the skin is cut, pathogens can get in. Blood clotting seals the wound quickly:
1. **Platelets** come into contact with collagen in the damaged blood vessel wall and stick to it.
2. Platelets release substances, including **thromboplastin** (thrombokinase) and **serotonin**. Serotonin makes the smooth muscle in the vessel wall contract, narrowing it and reducing blood flow.
3. These start a **cascade of reactions**: thromboplastin activates prothrombin to form **thrombin**; thrombin converts soluble **fibrinogen** into insoluble **fibrin**.
4. **Fibrin** forms a mesh of fibres that traps **platelets and red blood cells**, forming a **clot**.
5. The clot dries to form a **scab**, which keeps pathogens out while the skin repairs.

**Wound repair**: stem cells in the epidermis divide by mitosis to make new cells; collagen fibres are made under the scab; new blood capillaries grow. The wound contracts.

You do not need to know the names of all the clotting factors.

### Inflammation
When tissue is damaged or infected:
1. **Mast cells** in the tissue release **histamine** and **cytokines**.
2. **Histamine** makes the arterioles **dilate** (vasodilation), causing localised heat and redness; raised temperature helps prevent pathogens reproducing.
3. Histamine also makes capillary walls **more permeable** (leaky), so more fluid (tissue fluid) leaves the blood: this causes **swelling** (oedema) and pain.
4. **Cytokines** attract **phagocytes** (white blood cells) to the site, where they engulf pathogens.

**Fever**: cytokines stimulate the hypothalamus to raise body temperature, which slows pathogen reproduction and speeds up the specific immune response.

## Phagocytes
**Phagocytes** are white blood cells that engulf and digest pathogens: **phagocytosis**. There are two main types:
- **Neutrophils**: the most common white blood cell (about 70%), with a **multi-lobed nucleus** and granular cytoplasm. They are short-lived and travel in the blood, squeezing out of capillaries to reach infected tissue. Pus is mostly dead neutrophils.
- **Macrophages**: larger, longer-lived phagocytes found in organs (lungs, liver, lymph nodes). They develop from **monocytes** (which have a kidney-shaped nucleus). As well as engulfing pathogens, they act as **antigen-presenting cells (APCs)**.

### The process of phagocytosis
1. Pathogens release chemicals that attract phagocytes. Cytokines released by other cells also attract them.
2. The phagocyte recognises **non-self antigens** on the pathogen. Binding is helped by **opsonins**: chemicals (including antibodies and complement proteins) that bind to the pathogen and **tag** it, making it easier for the phagocyte to recognise and engulf.
3. The phagocyte engulfs the pathogen by **endocytosis**, forming a vesicle called a **phagosome**.
4. **Lysosomes** fuse with the phagosome, forming a **phagolysosome**.
5. **Lysozymes** (hydrolytic enzymes) from the lysosome digest the pathogen.
6. The soluble products are absorbed or released.

### Antigen presentation
When a **macrophage** digests a pathogen, it puts the pathogen’s **antigens** onto its own cell surface membrane, attached to proteins called **MHC** (major histocompatibility complex) proteins. It is now an **antigen-presenting cell (APC)**. APCs present the antigens to lymphocytes, linking the non-specific and specific responses.

### Blood smears
A **blood smear** is a thin layer of blood on a slide, stained (e.g. with Leishman’s or Wright’s stain) so the nuclei of white cells show up. You may be asked to identify:
- **Erythrocytes**: red blood cells, biconcave, no nucleus; by far the most numerous.
- **Neutrophils**: multi-lobed nucleus, granular cytoplasm.
- **Lymphocytes**: small, with a large round nucleus filling almost the whole cell; little cytoplasm.
- **Monocytes**: the largest white cells, with a kidney-shaped nucleus.
- **Platelets**: tiny cell fragments.

When drawing them, use clear continuous lines, no shading, draw the cell proportions accurately and label with ruled lines.

## The specific immune response
The specific response is slower at first but **targets one particular antigen**, and it produces **memory cells**, giving long-term immunity.

An **antigen** is a molecule (usually a protein or glycoprotein) on the surface of a cell or virus that triggers an immune response. The body recognises its own cells (**self**) by their antigens and attacks **non-self** antigens.

**Lymphocytes** are white blood cells made in the bone marrow:
- **B lymphocytes** (B cells) mature in the **bone marrow**. They have **antibodies** on their surface as receptors.
- **T lymphocytes** (T cells) mature in the **thymus**. They have **T cell receptors** on their surface.

There are millions of different B and T cells, each with receptors that fit **one specific antigen** shape.

### Cell-mediated response: T lymphocytes
1. A pathogen is engulfed by a macrophage, which becomes an **APC** and presents the antigen.
2. **Clonal selection**: the T helper cell with receptors **complementary** to the presented antigen binds to it. This activates the T cell.
3. **Clonal expansion**: the activated T cell divides rapidly by **mitosis**, producing many clones. They differentiate into:
   - **T helper cells**: release **interleukins** (a type of cytokine) that stimulate **B cells** to divide and produce antibodies, stimulate phagocytes, and activate T killer cells.
   - **T killer cells** (cytotoxic T cells): attach to **infected body cells** (displaying the antigen) and kill them by producing **perforin**, which makes holes in the cell membrane so the cell becomes freely permeable and dies.
   - **T memory cells**: stay in the body for a long time, ready to respond quickly to a second infection.
   - **T regulator cells**: suppress the immune response once the pathogen is destroyed, preventing an autoimmune response.

### Humoral response: B lymphocytes
"Humoral" means it involves antibodies in body fluids.
1. **Clonal selection**: a B cell with antibodies complementary to the antigen binds to it (on the pathogen, or presented by an APC). The B cell engulfs the antigen and presents it on its surface.
2. **Activated T helper cells** bind to this B cell and release **interleukins**, which activate it. This is an example of **cell signalling**.
3. **Clonal expansion**: the activated B cell divides rapidly by mitosis to form clones, which differentiate into:
   - **Plasma cells**: produce and secrete large amounts of **antibodies** (about 2000 per second) specific to the antigen. They have lots of rough ER and Golgi and live only a few days.
   - **B memory cells**: survive for a long time in the blood, giving long-term immunity.
   - **B effector cells**: divide to form plasma cell clones.

### Cell signalling
The immune response depends on cells communicating:
- macrophages release **monokines** that attract neutrophils and stimulate B cells
- T helper cells release **interleukins** that stimulate clonal expansion of B and T cells and the production of antibodies
- **interferon** released by virus-infected cells inhibits viral replication in nearby cells and activates T killer cells.

## Primary and secondary immune responses
- **Primary immune response**: the first time the body meets an antigen. It is **slow**, because there are only a few B and T cells with the right receptors, and clonal selection and expansion take time (several days). The concentration of antibodies is **low**, so the person usually develops **symptoms**.
- **Secondary immune response**: when the body meets the same antigen again. **Memory cells** recognise it, and divide very rapidly into plasma cells and T killer cells. The response is **faster**, antibody concentration is **much higher**, and it lasts longer. The pathogen is usually destroyed **before symptoms appear**: the person is **immune**.

On a graph of antibody concentration against time, the secondary response rises sooner, much more steeply and to a much higher peak.

## Antibodies
@@ antibody

**Antibodies** (immunoglobulins) are **Y-shaped glycoproteins** made by plasma cells.
- **Four polypeptide chains**: two long **heavy chains** and two short **light chains**, held together by **disulfide bridges** (quaternary structure).
- Each antibody has **two antigen-binding sites**, at the tips of the arms, in the **variable regions**. The variable region has a **specific shape**, determined by its amino acid sequence, that is **complementary** to one particular antigen. The antibody binds to the antigen to form an **antigen–antibody complex**.
- The **constant region** is the same in all antibodies of a class. It binds to receptors on phagocytes.
- The **hinge region** gives flexibility, so the antibody can bind to two antigens that are different distances apart.

### How antibodies help
- **Opsonins**: antibodies (and other proteins) bind to antigens on pathogens, **tagging** them so they are recognised and engulfed by phagocytes more easily.
- **Agglutinins**: each antibody has two binding sites, so it can bind to two pathogens at once. This causes the pathogens to **clump together (agglutination)**, so they cannot spread, and phagocytes can engulf many at once.
- **Anti-toxins**: antibodies bind to **toxins** produced by pathogens (e.g. tetanus, diphtheria toxins), **neutralising** them so they cannot harm cells.
- Antibodies can also block the binding sites that viruses use to enter cells.

## Types of immunity
| | Natural | Artificial |
| **Active** (the body makes its own antibodies and memory cells; long-lasting) | Catching the disease and recovering | Vaccination |
| **Passive** (antibodies are given; no memory cells, so short-lived) | Antibodies passing from mother to baby across the **placenta** or in breast milk (**colostrum**) | Injection of antibodies, e.g. anti-tetanus or anti-venom |

- **Active immunity** takes time to develop (the primary response) but gives **long-term** protection because memory cells are made.
- **Passive immunity** is **immediate** but **short-term**: the antibodies are broken down and no memory cells are made.

## Autoimmune diseases
An **autoimmune disease** happens when the immune system stops recognising **self** antigens and attacks the body’s own cells. The cause is not fully understood; it may involve T regulator cells not working properly, genetics and environmental triggers. Treatment usually uses **immunosuppressant** drugs, which lower immune activity (but increase the risk of infection).

Examples:
- **Rheumatoid arthritis**: the immune system attacks the **joints** (the synovial membranes), causing pain, swelling and inflammation.
- **Lupus**: attacks connective tissue in many organs (skin, joints, kidneys).
- **Type 1 diabetes**: attacks the insulin-secreting β cells of the pancreas.
- **Multiple sclerosis**: attacks the myelin sheath of neurones.

## Vaccination
A **vaccine** contains **antigens** in a safe form, which stimulate a **primary immune response** without causing the disease, so memory cells are produced. If the real pathogen infects the person later, a fast **secondary response** destroys it before symptoms develop. This is **artificial active immunity**.

Vaccines may contain:
- **killed (inactivated)** pathogens
- **attenuated** (weakened) live pathogens
- **toxoids**: inactivated toxins (tetanus, diphtheria)
- isolated **antigens** made by genetic engineering (e.g. hepatitis B)
- mRNA coding for the antigen (e.g. some COVID-19 vaccines).

**Booster** doses increase the number of memory cells.

### Vaccination programmes
- **Routine vaccinations** are given to children (e.g. MMR for measles, mumps and rubella; 6-in-1; meningitis; HPV for teenagers).
- **Herd immunity**: when a large enough proportion of a population is vaccinated, the pathogen cannot spread easily, so unvaccinated people (babies, those who cannot be vaccinated) are protected too.
- **Ring vaccination**: vaccinating everyone around a new case, used to contain outbreaks (e.g. Ebola; used to eradicate smallpox).
- An **epidemic** is when a disease spreads rapidly to many people in one area; a **pandemic** is when it spreads worldwide.

**Why vaccines and programmes change**:
- Some pathogens (e.g. **influenza**) **mutate** often, so their antigens change (**antigenic variability**). Memory cells from last year’s infection or vaccine no longer recognise the new strain, so a **new flu vaccine** is made each year based on the strains most likely to spread, and given to high-risk groups.
- New diseases emerge (e.g. COVID-19).
- Global issues: vaccines must be kept cold, are expensive, need trained staff; war and poverty make it hard to vaccinate everyone; some people refuse vaccination.

## Sources of medicines
Many medicines come from living organisms, which is one reason to **maintain biodiversity**:
- **Penicillin** from the fungus Penicillium
- **Aspirin**, based on salicylic acid from willow bark
- **Digoxin** (heart failure) from foxgloves
- **Taxol** (cancer) from Pacific yew trees
- **Vincristine and vinblastine** (leukaemia) from the Madagascan periwinkle
- **Prialt** (pain relief) from cone snail venom.

Most medicines are now made synthetically, but scientists still search for new compounds in nature (**bioprospecting**), and many species not yet discovered may contain useful compounds.

**Personalised medicine**: using information about a person’s **genome** (and their pathogen’s genome) to choose the drugs and doses that will work best for them, with fewer side effects. **Synthetic biology** uses genetic engineering to make medicines, e.g. bacteria producing insulin.

## Antibiotics
**Antibiotics** are chemicals that kill bacteria (**bactericidal**) or stop them growing (**bacteriostatic**) without damaging human cells, by targeting features that bacteria have and our cells don’t (e.g. **peptidoglycan cell walls**, 70S ribosomes). **Penicillin** was discovered by Alexander Fleming in 1928 and widely used from the 1940s. Antibiotics do **not** work against viruses.

### Benefits
Antibiotics have saved millions of lives by treating bacterial infections such as TB and meningitis, and make surgery, chemotherapy and transplants much safer.

### Antibiotic resistance
1. Within a population of bacteria there is **variation**. A random **mutation** may give a bacterium a gene that makes it resistant to an antibiotic (e.g. an enzyme that breaks down penicillin).
2. When the antibiotic is used, non-resistant bacteria die, but the resistant bacteria **survive** and **reproduce** (by binary fission), passing on the resistance gene. Bacteria can also pass resistance genes to other bacteria on **plasmids** (horizontal gene transfer).
3. Over time, the proportion of resistant bacteria increases. This is **natural selection**; the antibiotic is the **selection pressure**.

Examples: **MRSA** (methicillin-resistant Staphylococcus aureus) and **Clostridium difficile**, both common in hospitals.

### Reducing resistance
- Doctors should **only prescribe antibiotics when necessary** (not for viral infections) and use narrow-spectrum ones where possible.
- Patients should **complete the full course** so all bacteria are killed.
- Reduce use of antibiotics in **farming** (preventive use in livestock).
- Good **hygiene** in hospitals (hand washing, isolating infected patients).
- Develop new antibiotics.

! Phagocytes are non-specific; lymphocytes are specific. In immunology answers, use precise words: “complementary” antigen, “clonal selection”, “clonal expansion by mitosis”, “plasma cells secrete antibodies”, “memory cells”. Never say antibodies “kill” pathogens: they bind to antigens, causing agglutination, opsonisation or neutralisation.

? Why is the secondary immune response faster than the primary? :: Memory cells already exist that recognise the antigen; they divide rapidly into plasma cells, so more antibodies are made sooner.
? Why does passive immunity not last long? :: The antibodies given are broken down and no memory cells are made.
? Why is a new flu vaccine needed each year? :: The flu virus mutates often, changing its antigens, so existing memory cells do not recognise new strains.
? Explain how antibiotic resistance spreads. :: Random mutation gives resistance; the antibiotic kills non-resistant bacteria; resistant ones survive and reproduce, passing on the gene (also on plasmids); the proportion of resistant bacteria increases.
`,
mnem:[['Four pathogens: “Big Vicious Pirates Fight”','<b>B</b>acteria, <b>V</b>iruses, <b>P</b>rotoctista, <b>F</b>ungi.'],['Disease examples: “TB-Meningitis-Ring rot are Bacteria; HIV-Flu-TMV are Viruses; Malaria-Blight are Protoctists; Sigatoka-Athlete’s foot are Fungi”','Learn each as a set of four groups, e.g. tell yourself “Bacteria: TB, Meningitis, Ring rot”.'],['Phagocytosis: “Opsonin, Engulf, Phagosome, Lysosome, Digest, Present”','Remember “OEPLDP”: Old Elephants Prefer Large Delicious Pies.'],['Antibody roles: “AON: Agglutinin, Opsonin, Neutraliser (anti-toxin)”','Antibodies clump, tag and neutralise; they never kill directly.'],['Immunity grid: “Natural = Nature (catch it or mum), Artificial = Arm (needle)”','Active makes memory (long); Passive borrows antibodies (short).'],['Inflammation: “Hot, Red, Swollen, Sore”','Histamine: vasodilation (hot, red), leaky capillaries (swollen), pain; cytokines bring phagocytes.'],['T cell jobs: “Help, Kill, Remember, Regulate”','T helper (interleukins), T killer (perforin), T memory, T regulator.']]
});

S.addTopic({id:'4.2.1',mod:4,as:true,title:'Biodiversity',short:'Levels of biodiversity, sampling techniques, species richness and evenness, Simpson’s index, genetic diversity, threats, and conservation.',
spec:['(a) how biodiversity may be considered at different levels: habitat, species (richness and evenness) and genetic','(b) (i) how sampling is used in measuring biodiversity: random and non-random (opportunistic, stratified, systematic); (ii) practical sampling: quadrats, sweep nets, pitfall traps and pooters','(c) how to measure species richness and species evenness','(d) the use and interpretation of Simpson’s Index of Diversity (D)','(e) how genetic biodiversity may be assessed: proportion of polymorphic gene loci','(f) the factors affecting biodiversity: human population growth, agriculture (monoculture), climate change','(g) the ecological, economic and aesthetic reasons for maintaining biodiversity','(h) in situ and ex situ methods of maintaining biodiversity','(i) international and local conservation agreements: CITES, the Rio Convention on Biological Diversity, the Countryside Stewardship Scheme'],
pags:['pag3-1'],
pmt:[['PMT summary notes 4.2','Summary/4.2. Biodiversity.pdf'],['PMT mind map 4.2.1','Mind-Maps/4.2.1 Biodiversity.pdf']].map(([l,f])=>[l,N4+f]),
keys:['biodiversity','habitat biodiversity','species biodiversity','genetic biodiversity','species richness','species evenness','sampling','random sampling','non-random sampling','opportunistic sampling','stratified sampling','systematic sampling','transect','quadrat','sweep net','pitfall trap','pooter','Tullgren funnel','kick sampling','abundance','percentage cover','sampling bias','Simpson’s Index of Diversity','polymorphic','gene loci|locus','alleles','proportion of polymorphic gene loci','monoculture','climate change','deforestation','keystone species','interdependence','genetic resource','soil depletion','aesthetic','in situ','ex situ','marine conservation zones','wildlife reserves','seed banks','botanic gardens','zoos','captive breeding','CITES','Convention on Biological Diversity|CBD|Rio','Countryside Stewardship Scheme'],
notes:String.raw`
## What is biodiversity?
**Biodiversity** is the **variety of living organisms** in an area. It can be considered at three levels:
- **Habitat biodiversity**: the number of different **habitats** in an area. A **habitat** is the place where an organism lives. The UK has many habitats, e.g. **sand dunes, woodland, meadows, streams**. More habitats means more species.
- **Species biodiversity**: made up of two parts:
  - **Species richness**: the **number of different species** in an area.
  - **Species evenness**: how **similar the population sizes** of each species are (how evenly individuals are spread between species).
  A community where species are both many and similarly abundant has high species biodiversity.
- **Genetic biodiversity**: the variety of **genes and alleles** within a species. Different **alleles** of the same genes produce variety, e.g. different breeds of dog or varieties of apple. Greater genetic diversity helps a species adapt to change (e.g. new diseases or climate).

## Sampling
It is usually impossible to count every organism in a habitat, so we take **samples** and use them to **estimate** the numbers of each species in the whole habitat. The sample must be **representative**.

### Random sampling
Every individual has an equal chance of being picked. This **avoids bias** (the investigator choosing “interesting” spots).
1. Lay out two tape measures at right angles to make a grid over the area.
2. Use a **random number generator** to pick coordinates.
3. Sample (e.g. place a quadrat) at each coordinate.

Disadvantage: may miss rare species or particular areas, so may not represent the whole habitat.

### Non-random sampling
- **Opportunistic**: sampling where it is convenient, using knowledge of the area. Quick and easy but **biased** (large or colourful species are noticed more).
- **Stratified**: dividing the habitat into areas that are clearly different (e.g. grassy and wooded), then sampling each area separately in proportion to its size. Ensures all parts are represented, but can over-represent small areas.
- **Systematic**: taking samples at **fixed intervals** across the habitat, usually along a line (**transect**). Used where conditions change across a habitat (e.g. from a pond edge to dry land, or up a rocky shore).
  - **Line transect**: record the species touching the line at regular intervals.
  - **Belt transect**: place quadrats along the line at regular intervals (interrupted belt) or continuously.

### Sampling techniques
| Technique | What it samples | How |
| **Quadrat** (frame quadrat) | Plants and slow-moving or sessile animals | A square frame (e.g. 0.5 m × 0.5 m) placed on the ground; count individuals or estimate **percentage cover**. A **point quadrat** is a frame with pins: record each species each pin touches. |
| **Sweep net** | Insects in long grass and vegetation | A strong net is swept through vegetation; insects are tipped out and identified. |
| **Pitfall trap** | Small invertebrates moving on the ground (beetles, spiders) | A container sunk into the ground with its rim level with the surface, with a roof to keep out rain and predators; left overnight. |
| **Pooter** | Small insects | Suck through one tube; insects are drawn up the other tube into a container; a gauze stops them reaching your mouth. |
| **Tree beating** | Invertebrates in trees | Shake or beat branches; organisms fall onto a sheet below. |
| **Kick sampling** | Organisms in streams | Kick the river bed for a set time upstream of a net held downstream. |
| **Tullgren funnel** | Invertebrates in leaf litter | A lamp above leaf litter in a funnel; invertebrates move away from heat and light and fall into a collecting jar. |

To make samples **representative**:
- take a **large number** of samples
- use **random** sampling to avoid bias
- sample at **different times** (day, season) and in all parts of the habitat
- use the **same method and size** each time.

Ethical issues: return organisms to the same place, minimise disturbance, and take care in areas such as streams.

## Measuring species richness and evenness
- **Species richness** is found by counting the number of different species identified in the samples, using identification keys.
- **Species evenness** needs the **number of individuals** (or percentage cover) of each species.
- **Abundance** can be recorded as a count, as percentage cover, or with the **ACFOR** scale (Abundant, Common, Frequent, Occasional, Rare), which is quick but subjective.

## Simpson’s Index of Diversity
Simpson’s Index (D) takes account of **both species richness and species evenness**:
$$D=1-\sum\left(\frac{n}{N}\right)^2$$
where n is the number of individuals of each species and N is the total number of all individuals of all species. The formula is given in the exam, but you must be able to use it.

- D is always between **0 and 1**.
- A value **near 1** means **high biodiversity**: the habitat is usually stable and can cope better with change (e.g. a disease that kills one species will have a small effect on the others).
- A value **near 0** means **low biodiversity**: the habitat is dominated by one or a few species and is less able to withstand change.

> Worked example: Simpson’s Index
> Species: A = 10, B = 6, C = 4. N = 20.
> n/N: 0.5, 0.3, 0.2. Squared: 0.25, 0.09, 0.04. Sum = 0.38.
> D = 1 − 0.38 = 0.62.
> Habitat 2 has A = 18, B = 1, C = 1. Sum of squares = 0.81 + 0.0025 + 0.0025 = 0.815, so D = 0.185. Same richness, but much lower evenness, so lower diversity.

! Always show your table of n/N and (n/N)² in Simpson’s calculations. A common error is forgetting to subtract the sum from 1.

## Genetic biodiversity
Each gene has a position on a chromosome called its **locus** (plural loci). A gene locus is **polymorphic** if it has **two or more alleles** in a population. Measuring the proportion of polymorphic loci shows how genetically diverse a population is.
$$\text{proportion of polymorphic gene loci}=\frac{\text{number of polymorphic gene loci}}{\text{total number of loci}}$$

> Worked example: genetic diversity
> A population is tested at 40 gene loci; 12 have more than one allele. Proportion = 12 ÷ 40 = 0.3 (30%).

Genetic diversity **increases** with:
- **mutations**, creating new alleles
- **interbreeding** between populations (**gene flow**), bringing in new alleles.

Genetic diversity **decreases** with:
- **selective breeding** (artificial selection): only a few individuals with desired traits breed, so other alleles are lost; e.g. **rare breeds** and **pedigree animals**
- **captive breeding** in zoos, starting from a small number of individuals
- the **founder effect** (a small group starts a new population) and **genetic bottlenecks** (a population crashes, then recovers from a few survivors)
- **genetic drift** in small populations
- natural selection favouring certain alleles.

Low genetic diversity makes a population vulnerable: it may not survive a new disease or environmental change, and inbreeding increases genetic disorders.

## Factors affecting biodiversity
- **Human population growth**: the world population has grown rapidly. More people need more land for housing, farming and industry, causing **habitat loss** (deforestation, draining wetlands); more resources are over-used (overfishing, logging) and there is more **pollution**.
- **Agriculture**: farmers clear natural habitats to grow crops, often as a **monoculture** (one crop variety over a large area). Monoculture reduces habitat and species diversity and genetic diversity of crops; **hedgerows** are removed, **pesticides** kill non-target species and **herbicides** kill wild plants; fertilisers cause eutrophication of rivers.
- **Climate change**: increasing global temperatures and changing rainfall patterns. Species must adapt, migrate to new areas or become extinct. Ice caps melt, sea levels rise, habitats change faster than species can adapt; e.g. coral bleaching; spread of insect vectors (and diseases such as malaria) into new areas.
- Others: introduction of non-native (**invasive**) species, hunting and poaching.

## Why maintain biodiversity?
### Ecological reasons
- **Interdependence**: organisms depend on each other for food, shelter, pollination and seed dispersal, so loss of one species can affect many others.
- **Keystone species**: a species that has a disproportionately large effect on its ecosystem. If it is lost, the ecosystem changes dramatically. E.g. sea otters eat sea urchins; without otters, urchins destroy kelp forests. Beavers create wetlands. Elephants keep the savannah open.
- **Genetic resource**: wild species and crop varieties contain alleles that may be useful in future, e.g. disease resistance or drought tolerance to breed into crops; new medicines.
- Stable ecosystems with high biodiversity are better at withstanding change.

### Economic reasons
- Many **medicines**, foods, fibres, fuels and building materials come from living organisms.
- **Reducing soil depletion**: continuous monoculture uses up the same nutrients every year, so soil becomes depleted and needs expensive fertilisers; crop rotation and mixed farming maintain soil fertility.
- **Ecotourism** brings money to areas with high biodiversity.
- **Ecosystem services**: pollination of crops by insects, natural pest control, clean water, flood protection by wetlands, carbon storage by forests.
- Wild relatives of crops can be bred to give higher yields.

### Aesthetic reasons
- People enjoy and are inspired by natural landscapes, plants and animals; this benefits mental health and wellbeing, and is the basis of art and recreation.
- **Protecting landscapes** for their beauty.

Some people also argue we have a moral or ethical responsibility to protect species.

## Conservation
### In situ conservation (in the natural habitat)
- **Wildlife reserves** (national parks, nature reserves): areas where habitats are protected. Methods include controlling or preventing human access, controlling grazing, removing invasive species, restoring damaged habitats, feeding animals, and anti-poaching measures.
- **Marine conservation zones** (MCZs): protect marine habitats and species by limiting fishing and other activities.

Advantages: protects the whole ecosystem and habitat; species keep their natural behaviour; larger populations can be protected. Disadvantages: poaching and conflict with local people; may not help where the threat is still present.

### Ex situ conservation (outside the natural habitat)
- **Zoos**: **captive breeding programmes** for endangered species (e.g. giant pandas), with reintroduction into the wild where possible; research and education. Problems: small populations, low genetic diversity, animals may not survive in the wild, some species are hard to breed in captivity.
- **Botanic gardens**: grow rare plants, breed them, and reintroduce them.
- **Seed banks**: store seeds of many species (e.g. the Millennium Seed Bank at Kew) in cold, dry conditions so they stay viable for many years. Seeds take up little space and can be used to grow plants and restore habitats. Seeds are tested regularly by germinating some.

Advantages: protects species from threats; can increase numbers; genetic diversity can be managed. Disadvantages: expensive; the species may lose natural behaviours; limited genetic diversity.

### Conservation agreements
- **CITES** (Convention on International Trade in Endangered Species, 1973): regulates international trade in endangered species and their products (e.g. ivory). Trade in the most endangered species is banned; others need permits.
- **Rio Convention on Biological Diversity (CBD)** (Earth Summit, 1992): countries agreed to conserve biodiversity, use resources **sustainably**, share the benefits of genetic resources fairly, and share scientific knowledge. Each country must develop a plan for conservation.
- **Countryside Stewardship Scheme (CSS)** (England, 1991): paid farmers and landowners to manage their land in ways that conserve wildlife and landscape (e.g. maintaining hedgerows, restoring habitats, creating field margins). It was replaced by Environmental Stewardship schemes.

? Why is random sampling used? :: To avoid bias so the sample is representative of the habitat.
? What does a Simpson’s Index close to 1 mean? :: High biodiversity; the habitat is more stable and better able to withstand change.
? Why does selective breeding reduce genetic diversity? :: Only a few individuals with the desired characteristics breed, so many alleles are lost from the population.
? Give an advantage of seed banks. :: Seeds are small and can be stored for a long time in cold, dry conditions, so many species can be conserved cheaply in a small space.
`,
mnem:[['Three levels: “HSG: Have Some Genes”','<b>H</b>abitat, <b>S</b>pecies (richness + evenness), <b>G</b>enetic.'],['Sampling types: “Really Shy Students Observe”','<b>R</b>andom, <b>S</b>tratified, <b>S</b>ystematic, <b>O</b>pportunistic (the last three are non-random).'],['Simpson’s: “Near 1, Nice and fun; near 0, a lonely hero”','D near 1 = high diversity; near 0 = dominated by one species.'],['Threats: “People, Ploughs, Planet”','Human <b>P</b>opulation growth, agriculture (<b>P</b>loughs, monoculture), climate change (<b>P</b>lanet heating).'],['Reasons to conserve: “EEA: Ecological, Economic, Aesthetic”','Ecological (keystone species, genetic resource), Economic (medicines, soil depletion), Aesthetic (landscapes).'],['In situ vs ex situ: “In = In the wild; Ex = Exit the wild”','In situ: reserves, marine conservation zones. Ex situ: zoos, botanic gardens, seed banks.'],['Agreements: “CITES Cites trade, Rio Rescues diversity, CSS Supports farmers”','CITES = trade in endangered species; CBD = sustainable use; Countryside Stewardship = paying landowners.']]
});

S.addTopic({id:'4.2.2',mod:4,as:true,title:'Classification and evolution',short:'Taxonomy, binomial names, five kingdoms and three domains, phylogeny, evidence for evolution, variation, adaptation, and natural selection.',
spec:['(a) the biological classification of species: domain, kingdom, phylum, class, order, family, genus, species','(b) the binomial system of naming species and its advantages','(c) (i) the features used to classify organisms into the five kingdoms: Prokaryotae, Protoctista, Fungi, Plantae, Animalia; (ii) the evidence for new systems such as the three domains','(d) the relationship between classification and phylogeny','(e) the evidence for the theory of evolution by natural selection: Darwin and Wallace; fossil, DNA and molecular evidence','(f) the different types of variation: intraspecific and interspecific; continuous and discontinuous; genetic and environmental causes; standard deviation and t-tests to compare variation','(g) the different types of adaptations: anatomical, physiological and behavioural; convergent evolution','(h) the mechanism of natural selection','(i) how evolution in some species has implications for humans: pesticide resistance in insects, drug resistance in microorganisms'],
pags:[],
pmt:[['PMT summary notes 4.2','Summary/4.2. Biodiversity.pdf'],['PMT mind map 4.2.2','Mind-Maps/4.2.2 Classification and Evolution.pdf']].map(([l,f])=>[l,N4+f]),
keys:['classification','taxonomy','taxonomic hierarchy','domain','kingdom','phylum','class','order','family','genus','species','binomial','Prokaryotae','Protoctista','Fungi','Plantae','Animalia','chitin','saprotrophic','autotrophic','heterotrophic','three domains','Bacteria','Archaea','Eukarya','phylogeny','phylogenetic tree','common ancestor','Darwin','Wallace','natural selection','fossil record','comparative anatomy','homologous structures','pentadactyl limb','comparative biochemistry','cytochrome c','ribosomal RNA','DNA sequencing','variation','intraspecific','interspecific','continuous variation','discontinuous variation','polygenic','genetic variation','environmental variation','standard deviation','t-test','adaptation','anatomical','physiological','behavioural','innate','learned','convergent evolution','analogous structures','selection pressure','reproductive success','allele frequency','pesticide resistance','drug resistance'],
notes:String.raw`
## Classification
**Classification** is the process of sorting living organisms into groups. The science of naming and classifying organisms is **taxonomy**. Organisms are grouped by shared features, which ideally reflect how closely related they are.

Why classify?
- To identify species and make the huge number of organisms manageable.
- To predict characteristics: if one member of a group has a feature, the others probably do too.
- To show **evolutionary relationships**.
- To allow scientists everywhere to share information about organisms.

### The taxonomic hierarchy
Groups are arranged in a hierarchy of **taxa** (singular taxon), from largest to smallest:
**Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species**

Moving down the hierarchy, each group contains **fewer organisms**, which are **more similar** to each other and more **closely related**. Groups do not overlap.

| Taxon | Human | Grey wolf |
| Domain | Eukarya | Eukarya |
| Kingdom | Animalia | Animalia |
| Phylum | Chordata | Chordata |
| Class | Mammalia | Mammalia |
| Order | Primates | Carnivora |
| Family | Hominidae | Canidae |
| Genus | Homo | Canis |
| Species | sapiens | lupus |

A **species** is a group of organisms with similar characteristics that can **interbreed to produce fertile offspring**. (A horse and donkey produce a mule, which is infertile, so they are different species.)

### The binomial system
Each species has a two-part Latin name, devised by **Linnaeus**:
- the first part is the **genus** (with a capital letter)
- the second part is the **species** (lower case).
E.g. **Homo sapiens**, **Panthera leo** (lion). Names are written in *italics* (or underlined when handwritten). After the first use, the genus can be shortened: H. sapiens.

Advantages:
- It is **universal**: scientists worldwide use the same name, whatever language they speak, avoiding confusion from **common names** (e.g. “robin” means different birds in the UK and USA).
- Each name is **unique** to one species.
- The genus name shows which species are closely related.

## The five kingdoms
| Kingdom | Features | Examples |
| **Prokaryotae** | **Prokaryotic** cells: no nucleus or membrane-bound organelles; small 70S ribosomes; naked circular DNA; cell wall of **peptidoglycan**; unicellular; feed by absorption, some photosynthesise | Bacteria |
| **Protoctista** | **Eukaryotic**; mostly **unicellular**; some have chloroplasts (autotrophic), some ingest food (heterotrophic); some have cilia or flagella; a “catch-all” kingdom for eukaryotes that don’t fit elsewhere | Amoeba, Paramecium, algae, Plasmodium |
| **Fungi** | Eukaryotic; mostly **multicellular** (yeast is unicellular); body of thread-like **hyphae** forming a **mycelium**; cell walls of **chitin**; **saprotrophic** (secrete enzymes and absorb digested food); store glycogen; no chloroplasts | Mushrooms, moulds, yeast |
| **Plantae** | Eukaryotic, multicellular; cell walls of **cellulose**; **chloroplasts**, so **autotrophic** (photosynthesis); store starch; large vacuoles | Mosses, ferns, flowering plants |
| **Animalia** | Eukaryotic, multicellular; **no cell walls**; **heterotrophic** (ingest food); store glycogen; most move; have nervous coordination | Insects, fish, mammals |

The original classification was based on **observable features** (anatomy, how organisms feed, cell structure seen with microscopes).

## The three domains
New evidence from **molecular biology** led to a new system above the kingdoms. In 1990 **Carl Woese** compared the base sequences of **ribosomal RNA (rRNA)** and found that prokaryotes are not one group but two very different groups. He proposed **three domains**:
- **Bacteria**: true bacteria. Cell walls containing **peptidoglycan**; 70S ribosomes; membranes made of unbranched lipids; one type of RNA polymerase.
- **Archaea**: prokaryotes that often live in **extreme** conditions (hot springs, salt lakes, anaerobic swamps). No peptidoglycan in their cell walls; their membranes contain branched lipids; 70S ribosomes, but their RNA polymerase and the way they start protein synthesis are **similar to eukaryotes**. Their genes have some introns and they have histone-like proteins. So they are more closely related to eukaryotes than to bacteria.
- **Eukarya**: all organisms with **eukaryotic** cells (80S ribosomes, nucleus, membrane-bound organelles): protoctists, fungi, plants and animals.

So the **six-kingdom** system splits Prokaryotae into Eubacteria and Archaebacteria.

Evidence used in new classification systems:
- **DNA base sequences**: the more similar, the more closely related the species.
- **Amino acid sequences** of common proteins, e.g. **cytochrome c** (in respiration) or haemoglobin.
- **Immunological evidence**: antibodies against one species’ protein bind more to proteins from closely related species.
- rRNA sequences, cell membrane structure.

| | Five kingdoms | Three domains |
| Based on | Observable features | Molecular evidence (rRNA, DNA, proteins) |
| Prokaryotes | One kingdom | Two domains: Bacteria and Archaea |
| Eukaryotes | Four kingdoms | One domain: Eukarya |

Classification changes as new evidence appears: this is how science works (evidence is peer reviewed and ideas updated).

## Classification and phylogeny
**Phylogeny** is the **evolutionary history and relationships** of organisms. It is shown on a **phylogenetic tree**:
- The tips of the branches are present-day species; branch points (nodes) represent **common ancestors**.
- Species that share a more recent common ancestor are **more closely related**.
- The earliest species is at the base (the root).

Classification describes groups; phylogeny explains **why** they are grouped as they are. Modern classification aims to reflect phylogeny, so each group contains organisms descended from a common ancestor. Phylogeny can be used to classify organisms when they are not yet fully understood, and does not rely on a fixed hierarchy of ranks.

## Evolution by natural selection
**Evolution** is the change in the inherited characteristics of a population over time. **Charles Darwin** and **Alfred Russel Wallace** independently developed the theory of **evolution by natural selection**, presenting their ideas jointly in 1858; Darwin published On the Origin of Species in 1859.

Darwin’s observations (e.g. on the Galápagos Islands, including finches with different beaks on different islands):
- Organisms produce **more offspring** than can survive.
- Population sizes stay **fairly constant** over time.
- There is **variation** between individuals of a species.
- Some variation is **inherited**.

His conclusions:
- There is a **struggle for existence**: competition for limited resources.
- Individuals best **adapted** to their environment are more likely to **survive and reproduce** (“survival of the fittest”), passing on their characteristics.
- Over many generations this leads to gradual change, and possibly new species.

Wallace, working in South-East Asia, came to the same conclusions and contributed evidence such as **warning colours** in animals. Darwin and Wallace did not know about genes; today we combine their ideas with genetics.

### Evidence for evolution
- **Fossil record**: fossils are found in rock layers (strata); the oldest are in the deepest layers. They show:
  - simpler organisms in older rocks and more complex ones in newer rocks
  - plants appear before animals that depend on them
  - sequences of gradual change, e.g. the evolution of the horse
  - many extinct species.
  Limitations: the record is **incomplete**, because fossilisation is rare (needs the right conditions, and soft-bodied organisms rarely fossilise); many fossils are destroyed by erosion or not yet found.
- **Comparative anatomy**: **homologous structures** are structures that have the **same basic structure** but may be used for **different functions**, e.g. the **pentadactyl limb** (five-digit limb) in humans (arm), bats (wing), whales (flipper), horses (leg). This suggests they evolved from a **common ancestor** (divergent evolution).
- **Comparative biochemistry**:
  - **Genomic DNA**: the more similar the base sequences of two species’ DNA, the more closely related they are; the differences build up over time due to mutation, so they can show how long ago species diverged (a “molecular clock”).
  - **Molecular evidence**: the amino acid sequences of proteins found in all living things, e.g. **cytochrome c**, and the base sequence of rRNA. Fewer differences mean a more recent common ancestor.

## Variation
**Variation** is the differences in characteristics between organisms.
- **Interspecific variation**: differences **between different species** (e.g. between a lion and a tiger).
- **Intraspecific variation**: differences **between individuals of the same species** (e.g. heights of people).

### Continuous and discontinuous variation
| | Continuous | Discontinuous |
| Values | Any value within a range | Distinct categories, nothing in between |
| Graph | Histogram or line graph; often a **normal distribution** (bell curve) | Bar chart |
| Genes | Many genes: **polygenic** | One or a few genes |
| Environment | Big effect | Little or no effect |
| Examples | Height, mass, leaf length, skin colour, milk yield, number of leaves | Blood group, sex, bacteria’s ability to use lactose, flower colour in some plants, pea shape |

### Causes of variation
- **Genetic**: different **alleles** (from mutation), **meiosis** (independent assortment and crossing over), **random fertilisation**, and **sexual reproduction** combining genes from two parents. E.g. blood group in humans, antibiotic resistance in bacteria.
- **Environmental**: diet, climate, light, soil, lifestyle. E.g. scars, a plant’s height in shade, accent. Clones (identical twins, plants from cuttings) show only environmental variation.
- Most characteristics (height, skin colour, body mass) are caused by **both**: genes set the potential, the environment determines how much of it is reached.

### Statistics for variation
- **Standard deviation** measures the **spread** of data around the mean. About 68% of values lie within ±1 standard deviation of the mean and about 95% within ±2. A large standard deviation means more variation.
$$s=\sqrt{\frac{\sum(x-\bar{x})^2}{n-1}}$$
- **Student’s t-test** compares the **means of two groups** to see whether the difference is **significant**:
$$t=\frac{|\bar{x}_1-\bar{x}_2|}{\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}}$$
Degrees of freedom = n₁ + n₂ − 2. If the calculated t is greater than the critical value at p = 0.05, the difference is significant (less than 5% probability it is due to chance), so reject the null hypothesis.

See topic 1.1 for full worked examples of these tests.

## Adaptations
An **adaptation** is a feature that increases an organism’s chance of **surviving and reproducing** in its environment.
- **Anatomical** (structural): physical features, e.g. the thick fur and small ears of an Arctic fox; the long beak of a hummingbird; a streamlined body in fish; the marram grass rolled leaf.
- **Physiological**: processes inside the body, e.g. poison production in snakes; antifreeze proteins in the blood of polar fish; antibiotic production in fungi; kangaroo rats producing very concentrated urine; desert plants opening stomata at night.
- **Behavioural**: the way an organism acts, which can be **innate** (inherited instinct, e.g. woodlice moving away from light, courtship displays) or **learned** (e.g. birds learning which prey taste bad), e.g. migration, playing dead (possums), mating rituals.

**Hibernation** has both parts: the behaviour of finding shelter, and the physiological lowering of metabolic rate. Say which part you mean.

### The marsupial and placental mole: convergent evolution
**Convergent evolution** is when **unrelated** species evolve **similar features** because they live in **similar environments** and face similar selection pressures. Their features are **analogous structures**: same function but different origin.

Example: the **marsupial mole** (Australia) and the **placental mole** (Europe) are not closely related (they separated a very long time ago), but both live underground and burrow, so both have:
- a streamlined, tube-shaped body
- velvety fur that lies smoothly in any direction
- tiny or no eyes and no external ears
- strong, spade-like front limbs with large claws for digging.
Other examples: wings in birds, bats and insects; the streamlined shape of sharks and dolphins.

## Natural selection
1. In a population there is **genetic variation** between individuals, caused by **mutation** (new alleles), meiosis and random fertilisation.
2. A change in the environment creates a **selection pressure** (e.g. a predator, disease, competition, climate change).
3. Individuals with an allele that gives an **advantageous characteristic** are more likely to **survive** (others die or reproduce less).
4. These individuals **reproduce** and **pass on the advantageous allele** to their offspring (**reproductive success**).
5. Over many generations, the **frequency of the advantageous allele increases** in the population.
6. The characteristics of the population change: the population **evolves**.

! In natural selection answers, the organism never “decides” or “tries” to adapt, and mutations are not caused by the selection pressure. Use the word **allele**: “individuals with the advantageous allele survive and reproduce, passing on the allele, so its frequency increases over generations”.

## Evolution and humans
### Pesticide resistance in insects
Farmers use pesticides to kill insect pests. A mutation may give some insects resistance (e.g. an enzyme that breaks down the pesticide). The pesticide is a selection pressure: resistant insects survive and reproduce, so resistance spreads. Examples: mosquitoes resistant to DDT, Colorado potato beetles. Implications:
- crop losses increase, threatening **food security**
- resistant **disease vectors** such as mosquitoes spread malaria more easily
- new pesticides must be developed, which is expensive; stronger pesticides may harm other species.

### Drug resistance in microorganisms
Antibiotic resistance in bacteria (e.g. MRSA, C. difficile, multidrug-resistant TB) develops in the same way (see 4.1.1). Antiviral and antimalarial drug resistance also occur. Implications: infections become harder or impossible to treat, more people die, surgery becomes riskier, and new drugs are urgently needed. To slow resistance: avoid overusing drugs, finish courses, reduce use in farming, improve hygiene.

? Give two advantages of the binomial system. :: It is universal, so scientists in all countries use the same name; each name is unique, avoiding confusion caused by common names.
? Why was the three-domain system introduced? :: Molecular evidence (rRNA sequences) showed prokaryotes form two very different groups, Archaea and Bacteria, and Archaea are more similar to eukaryotes in some ways.
? What is convergent evolution? :: Unrelated species evolve similar features because they live in similar environments with similar selection pressures.
? Why is the fossil record incomplete? :: Fossilisation needs rare conditions; soft-bodied organisms rarely fossilise; many fossils are destroyed or not yet found.
`,
mnem:[['Taxonomic hierarchy: “Dear King Philip Came Over For Good Spaghetti”','<b>D</b>omain, <b>K</b>ingdom, <b>P</b>hylum, <b>C</b>lass, <b>O</b>rder, <b>F</b>amily, <b>G</b>enus, <b>S</b>pecies.'],['Five kingdoms: “Pretty Pink Flamingos Prefer Air”','<b>P</b>rokaryotae, <b>P</b>rotoctista, <b>F</b>ungi, <b>P</b>lantae, <b>A</b>nimalia.'],['Three domains: “BAE: Bacteria, Archaea, Eukarya”','Archaea are the “weird extremists” closer to us than to bacteria.'],['Evidence for evolution: “Fossils, Forelimbs, Formulae”','Fossil record, comparative anatomy (homologous pentadactyl limb), comparative biochemistry (DNA, cytochrome c).'],['Adaptations: “ABP: Anatomy, Behaviour, Physiology”','Anatomical = structure; Behavioural = actions; Physiological = processes inside.'],['Natural selection: “VSSRF: Variation, Selection pressure, Survive, Reproduce, Frequency”','Variation exists → pressure acts → advantageous allele survives → reproduces → allele frequency rises.'],['Continuous vs discontinuous: “Continuous = Countless values, Discontinuous = Distinct categories”','Continuous: polygenic, environment matters, histogram. Discontinuous: one or few genes, bar chart.']]
});

S.addCards({
'4.1.1':{t:[['Pathogen','A microorganism that causes disease.'],['Communicable disease','A disease that can be spread between organisms.'],['Vector','An organism that carries a pathogen from one host to another, e.g. a mosquito.'],['Callose','A polysaccharide deposited by plants to block infected cells, plasmodesmata and sieve plates.'],['Opsonin','A molecule that binds to a pathogen, tagging it so phagocytes recognise and engulf it more easily.'],['Phagosome','A vesicle containing an engulfed pathogen inside a phagocyte.'],['Phagolysosome','A phagosome fused with a lysosome, in which the pathogen is digested.'],['Antigen-presenting cell','A cell that displays foreign antigens on its surface, attached to MHC proteins, to lymphocytes.'],['Neutrophil','A phagocyte with a multi-lobed nucleus; the most common white blood cell.'],['Cytokines','Cell-signalling molecules that, for example, attract phagocytes or stimulate lymphocytes.'],['Interleukins','Cytokines released by T helper cells that stimulate B cells and other T cells.'],['Clonal selection','The binding of the lymphocyte with complementary receptors to a specific antigen, activating it.'],['Clonal expansion','Rapid division of an activated lymphocyte by mitosis to produce many identical clones.'],['Plasma cell','A cell derived from a B lymphocyte that secretes large amounts of specific antibody.'],['Memory cell','A long-lived lymphocyte that responds rapidly to a second infection by the same antigen.'],['T killer cell','A T lymphocyte that destroys infected body cells using perforin.'],['Antibody','A Y-shaped glycoprotein, made by plasma cells, that binds specifically to an antigen.'],['Agglutinin','An antibody that causes pathogens to clump together.'],['Anti-toxin','An antibody that binds to and neutralises a toxin.'],['Active immunity','Immunity where the body makes its own antibodies and memory cells.'],['Passive immunity','Immunity from antibodies given from another source; no memory cells are made.'],['Autoimmune disease','A disease in which the immune system attacks the body’s own cells.'],['Herd immunity','When enough of a population is vaccinated, the pathogen cannot spread, protecting unvaccinated people.'],['Epidemic','A rapid spread of a disease to many people in an area.'],['Pandemic','An epidemic that spreads across countries and continents.']],
 q:[['Name a bacterial, viral, protoctist and fungal disease of humans.','TB or bacterial meningitis; HIV or influenza; malaria; athlete’s foot.'],['Name a bacterial, viral, protoctist and fungal disease of plants.','Ring rot; tobacco mosaic virus; potato/tomato late blight; black sigatoka.'],['Describe blood clotting.','Platelets release thromboplastin and serotonin; cascade converts prothrombin to thrombin; thrombin converts fibrinogen to insoluble fibrin; fibrin mesh traps platelets and red cells.'],['What does histamine do in inflammation?','Vasodilation (heat, redness) and makes capillaries more permeable (swelling).'],['Describe phagocytosis.','Pathogen recognised (opsonins help), engulfed into a phagosome, lysosomes fuse to form a phagolysosome, lysozymes digest the pathogen.'],['What do T helper cells do?','Release interleukins that activate B cells to divide and make antibodies, and activate T killer cells and phagocytes.'],['Describe the structure of an antibody.','Four polypeptide chains (two heavy, two light) held by disulfide bridges; variable regions with antigen-binding sites; constant region; hinge region.'],['Why is the secondary response faster?','Memory cells recognise the antigen and divide rapidly into plasma cells.'],['Give an example of natural passive immunity.','Antibodies passing across the placenta or in breast milk.'],['Give an example of an autoimmune disease.','Rheumatoid arthritis (also lupus, type 1 diabetes).'],['Why does flu need a new vaccine each year?','The virus mutates, changing its antigens (antigenic variability).'],['How can antibiotic resistance be reduced?','Prescribe only when necessary, complete courses, reduce farm use, good hospital hygiene.'],['Name three medicines from living organisms.','Penicillin (fungus), aspirin (willow), taxol (yew), digoxin (foxglove).'],['How do plants respond actively to pathogens?','Callose deposition, production of chemicals (antibacterial, antifungal, insecticides), necrosis.']],
 m:[{q:'Tobacco mosaic virus is an example of a pathogen that is a:',o:['bacterium','virus','fungus','protoctist'],a:1,e:'TMV is a plant virus.'},
  {q:'Which cells secrete antibodies?',o:['T helper cells','Plasma cells','Neutrophils','Macrophages'],a:1,e:'Plasma cells come from activated B cells.'},
  {q:'Which immunity results from vaccination?',o:['Natural active','Natural passive','Artificial active','Artificial passive'],a:2,e:'The body makes its own antibodies and memory cells.'},
  {q:'What is the role of opsonins?',o:['Clump pathogens','Neutralise toxins','Tag pathogens to make phagocytosis easier','Make holes in cell membranes'],a:2,e:'Opsonins enhance phagocytosis.'},
  {q:'What binds the antigen on an antibody?',o:['Constant region','Hinge region','Variable region','Disulfide bridge'],a:2,e:'The variable region has a shape complementary to the antigen.'},
  {q:'Which statement about the secondary immune response is correct?',o:['It is slower than the primary','It produces fewer antibodies','It involves memory cells','It only involves phagocytes'],a:2,e:'Memory cells make it faster and stronger.'},
  {q:'Malaria is caused by a protoctist spread by:',o:['droplets','contaminated water','a mosquito vector','spores in soil'],a:2,e:'Female Anopheles mosquitoes are the vector.'},
  {q:'Which substance forms the mesh of a blood clot?',o:['Fibrinogen','Fibrin','Thrombin','Histamine'],a:1,e:'Insoluble fibrin forms the mesh.'},
  {q:'Rheumatoid arthritis is an example of:',o:['a communicable disease','an autoimmune disease','antibiotic resistance','passive immunity'],a:1,e:'The immune system attacks the joints.'},
  {q:'Antibiotics are effective against:',o:['viruses','bacteria','all pathogens','fungi and viruses'],a:1,e:'Antibiotics target bacterial features like peptidoglycan walls.'},
  {q:'Which cell in a blood smear has a multi-lobed nucleus?',o:['Lymphocyte','Monocyte','Neutrophil','Erythrocyte'],a:2,e:'Neutrophils have a lobed nucleus.'}]},
'4.2.1':{t:[['Biodiversity','The variety of living organisms in an area.'],['Habitat biodiversity','The number of different habitats in an area.'],['Species richness','The number of different species in an area.'],['Species evenness','How similar the population sizes of the different species in an area are.'],['Genetic biodiversity','The variety of genes and alleles within a species.'],['Random sampling','Sampling in which every individual has an equal chance of being selected, to avoid bias.'],['Opportunistic sampling','Non-random sampling based on convenience or prior knowledge.'],['Stratified sampling','Dividing a habitat into areas and sampling each separately in proportion to its size.'],['Systematic sampling','Sampling at regular intervals, e.g. along a transect.'],['Pitfall trap','A container sunk into the ground to catch small ground-moving invertebrates.'],['Pooter','A device for sucking up small insects into a container.'],['Polymorphic gene locus','A gene locus that has two or more alleles in a population.'],['Monoculture','Growing a single variety of one crop over a large area.'],['Keystone species','A species that has a disproportionately large effect on its ecosystem.'],['In situ conservation','Conserving species in their natural habitat, e.g. wildlife reserves, marine conservation zones.'],['Ex situ conservation','Conserving species outside their natural habitat, e.g. zoos, botanic gardens, seed banks.'],['CITES','International agreement regulating trade in endangered species and their products.'],['Rio Convention on Biological Diversity','1992 agreement to conserve biodiversity, use resources sustainably and share benefits.'],['Countryside Stewardship Scheme','A scheme that paid landowners to manage land to conserve wildlife and landscape.']],
 q:[['Give the formula for Simpson’s Index.','D = 1 − Σ(n/N)².'],['What does a low Simpson’s Index mean?','Low biodiversity; dominated by few species; less able to cope with change.'],['How do you carry out random sampling?','Grid with tape measures; random number generator for coordinates; sample at each.'],['When is systematic sampling used?','When conditions change across a habitat, e.g. along a transect.'],['How can you make samples representative?','Large number of samples, random, all parts of the habitat, different times.'],['Give two causes of reduced genetic diversity.','Selective breeding; captive breeding; founder effect; bottleneck; genetic drift.'],['How does monoculture reduce biodiversity?','Habitats are cleared, hedgerows removed, pesticides and herbicides kill other species; one crop variety only.'],['Give two ecological reasons for conservation.','Protect keystone species and interdependence; maintain genetic resources.'],['Give two economic reasons for conservation.','Medicines and food sources; reducing soil depletion; ecotourism; ecosystem services such as pollination.'],['Give a disadvantage of zoos for conservation.','Low genetic diversity; animals may not survive when released; expensive.'],['How do seed banks work?','Seeds stored cold and dry; tested regularly by germination; used to restore species.']],
 m:[{q:'Species richness is:',o:['the number of individuals','the number of different species','how evenly individuals are spread among species','the number of habitats'],a:1,e:'Richness = number of species.'},
  {q:'Calculate D for: A = 5, B = 5 (N = 10).',o:['0','0.25','0.5','1'],a:2,e:'(0.5)² + (0.5)² = 0.5; D = 1 − 0.5 = 0.5.'},
  {q:'Which technique samples invertebrates in leaf litter?',o:['Sweep net','Tullgren funnel','Kick sampling','Point quadrat'],a:1,e:'Animals move away from heat and light into a jar.'},
  {q:'Out of 50 loci, 15 are polymorphic. The proportion of polymorphic loci is:',o:['0.15','0.3','0.35','3.3'],a:1,e:'15 ÷ 50 = 0.3.'},
  {q:'A seed bank is an example of:',o:['in situ conservation','ex situ conservation','CITES','a marine conservation zone'],a:1,e:'Ex situ: outside the natural habitat.'},
  {q:'Which agreement regulates international trade in endangered species?',o:['CBD','CSS','CITES','Kyoto Protocol'],a:2,e:'CITES = Convention on International Trade in Endangered Species.'},
  {q:'Stratified sampling involves:',o:['sampling at regular intervals along a line','dividing the habitat into areas and sampling each','sampling where convenient','using random coordinates over the whole area'],a:1,e:'Each stratum is sampled separately.'},
  {q:'A Simpson’s index close to 0 indicates:',o:['high diversity','a stable community','dominance by one or a few species','many evenly spread species'],a:2,e:'Low D = low diversity.'},
  {q:'Which is a keystone species example?',o:['A rare orchid','Sea otters controlling sea urchins','Monoculture wheat','Domestic dogs'],a:1,e:'Otters protect kelp forests.'}]},
'4.2.2':{t:[['Taxonomy','The science of naming and classifying organisms.'],['Species','A group of organisms with similar characteristics that can interbreed to produce fertile offspring.'],['Binomial system','Naming each species with two Latin words: genus and species.'],['Domain','The highest taxonomic rank: Bacteria, Archaea or Eukarya.'],['Archaea','A domain of prokaryotes, often living in extreme environments, more closely related to eukaryotes than bacteria are.'],['Saprotrophic','Feeding by secreting enzymes onto dead matter and absorbing the products, as fungi do.'],['Phylogeny','The evolutionary history and relationships of organisms.'],['Phylogenetic tree','A diagram showing evolutionary relationships, with branch points representing common ancestors.'],['Homologous structures','Structures with the same basic structure but different functions, showing a common ancestor, e.g. the pentadactyl limb.'],['Analogous structures','Structures with the same function but different origins, as a result of convergent evolution.'],['Convergent evolution','Unrelated species evolving similar features because they live in similar environments.'],['Interspecific variation','Variation between different species.'],['Intraspecific variation','Variation between individuals of the same species.'],['Continuous variation','Variation with any value in a range, usually polygenic and affected by environment.'],['Discontinuous variation','Variation in distinct categories, controlled by one or a few genes.'],['Adaptation','A feature that increases an organism’s chance of surviving and reproducing in its environment.'],['Selection pressure','An environmental factor that affects the survival of individuals with certain characteristics.'],['Natural selection','The process by which individuals with advantageous alleles survive and reproduce more, so allele frequencies change over generations.']],
 q:[['List the taxonomic hierarchy.','Domain, kingdom, phylum, class, order, family, genus, species.'],['Give features of fungi.','Eukaryotic; chitin cell walls; hyphae and mycelium; saprotrophic; store glycogen; no chloroplasts.'],['Give features of the Prokaryotae.','No nucleus or membrane-bound organelles; 70S ribosomes; peptidoglycan cell walls; circular DNA; unicellular.'],['How do Archaea differ from Bacteria?','No peptidoglycan; different membrane lipids; RNA polymerase and protein synthesis similar to eukaryotes.'],['What evidence led to the three-domain system?','Differences in rRNA base sequences (Woese) and other molecular evidence.'],['Name three types of evidence for evolution.','Fossils, comparative anatomy (homologous structures), comparative biochemistry (DNA, proteins).'],['What does standard deviation tell you?','The spread of data around the mean.'],['Give an example of a physiological adaptation.','Venom production, antifreeze proteins, concentrated urine.'],['Give the features shared by marsupial and placental moles.','Tube-shaped body, velvety fur, tiny eyes, no external ears, spade-like digging forelimbs.'],['Describe how natural selection works.','Variation from mutation; selection pressure; individuals with advantageous allele survive and reproduce; allele passed on; allele frequency increases over generations.'],['Give two implications of pesticide resistance.','Crop losses and food insecurity; malaria spread by resistant mosquitoes; cost of new pesticides.']],
 m:[{q:'Which is the correct order (largest to smallest)?',o:['Kingdom, class, phylum, order','Kingdom, phylum, class, order','Phylum, kingdom, order, class','Domain, phylum, kingdom, class'],a:1,e:'Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species.'},
  {q:'Which kingdom has cell walls made of chitin?',o:['Plantae','Prokaryotae','Fungi','Protoctista'],a:2,e:'Fungal walls contain chitin.'},
  {q:'Which molecule did Woese compare to propose three domains?',o:['Cytochrome c','Haemoglobin','Ribosomal RNA','Collagen'],a:2,e:'He compared rRNA base sequences.'},
  {q:'The pentadactyl limb is evidence of:',o:['convergent evolution','a common ancestor','environmental variation','the fossil record'],a:1,e:'Homologous structures share a common ancestor.'},
  {q:'Blood group is an example of:',o:['continuous variation','discontinuous variation','environmental variation','interspecific variation'],a:1,e:'Distinct categories controlled by one gene.'},
  {q:'Which is a behavioural adaptation?',o:['Thick fur','Antifreeze proteins','Migration','Venom production'],a:2,e:'Migration is something the animal does: behaviour.'},
  {q:'Similar body shapes of sharks and dolphins are an example of:',o:['homologous structures','convergent evolution','divergent evolution','artificial selection'],a:1,e:'Unrelated, similar environments.'},
  {q:'Archaea are:',o:['eukaryotes','prokaryotes more closely related to eukaryotes than bacteria are','a kind of fungus','viruses'],a:1,e:'Molecular evidence links Archaea to Eukarya.'},
  {q:'In natural selection, what increases over generations?',o:['The mutation rate','The frequency of the advantageous allele','The size of every individual','The selection pressure'],a:1,e:'Allele frequency changes.'}]}
});

S.addMemo({
 cloze:[{id:'cz-phago',t:'4.1.1',title:'Phagocytosis',text:'A phagocyte recognises the [[non-self]] antigens on a pathogen. [[Opsonins]] bind to the pathogen, making it easier to recognise. The phagocyte engulfs the pathogen by [[endocytosis]], forming a vesicle called a [[phagosome]]. [[Lysosomes]] fuse with it to form a [[phagolysosome]], and [[lysozymes]] digest the pathogen. A macrophage then displays the antigens on its surface and becomes an [[antigen-presenting cell|APC]].'},
  {id:'cz-humoral',t:'4.1.1',title:'The humoral response',text:'A B cell with antibodies [[complementary]] to the antigen binds to it: clonal [[selection]]. T [[helper]] cells release [[interleukins]], which activate the B cell. The B cell divides by [[mitosis]]: clonal [[expansion]]. The clones become [[plasma]] cells, which secrete [[antibodies]], and [[memory]] cells, which give long-term immunity.'},
  {id:'cz-clot',t:'4.1.1',title:'Blood clotting',text:'Platelets stick to exposed [[collagen]] in the damaged vessel wall and release thromboplastin and [[serotonin]], which narrows the vessel. A cascade converts prothrombin to [[thrombin]], which converts soluble [[fibrinogen]] into insoluble [[fibrin]]. The fibrin mesh traps platelets and [[red blood cells|erythrocytes]], forming a clot that dries into a [[scab]].'},
  {id:'cz-simpson',t:'4.2.1',title:'Simpson’s Index',text:'Simpson’s Index of Diversity takes into account species [[richness]] and species [[evenness]]. It is calculated as D = 1 − Σ(n/N)², where n is the number of individuals of [[each species]] and N is the [[total]] number of individuals. A value close to [[1]] shows high biodiversity, and the habitat is more [[stable]]. A value close to [[0]] shows the habitat is [[dominated]] by one or a few species.'},
  {id:'cz-natsel',t:'4.2.2',title:'Natural selection',text:'There is genetic [[variation]] in a population, caused by [[mutation]]. A change in the environment creates a [[selection pressure]]. Individuals with an [[advantageous]] allele are more likely to [[survive]] and [[reproduce]], passing on the allele to their [[offspring]]. Over many [[generations]], the [[frequency]] of the allele in the population increases.'},
  {id:'cz-domains',t:'4.2.2',title:'Three domains',text:'Carl [[Woese]] compared the base sequences of ribosomal [[RNA]] and proposed three domains. [[Bacteria]] have cell walls containing [[peptidoglycan]]. [[Archaea]] lack peptidoglycan, often live in [[extreme]] environments, and their RNA polymerase is similar to that of [[eukaryotes]]. All eukaryotic organisms are in the domain [[Eukarya]].'}],
 order:[{id:'ord-taxa',t:'4.2.2',title:'Taxonomic hierarchy (largest to smallest)',steps:['Domain','Kingdom','Phylum','Class','Order','Family','Genus','Species']},
  {id:'ord-phago',t:'4.1.1',title:'Phagocytosis',steps:['Pathogen releases chemicals that attract the phagocyte','Opsonins bind to the pathogen','Phagocyte recognises the non-self antigens','Pathogen is engulfed by endocytosis','A phagosome forms','A lysosome fuses with it to form a phagolysosome','Lysozymes digest the pathogen','Antigens are presented on the cell surface']},
  {id:'ord-immune',t:'4.1.1',title:'Specific immune response to a new pathogen',steps:['Macrophage engulfs the pathogen and becomes an antigen-presenting cell','T helper cell with a complementary receptor binds (clonal selection)','T helper cell divides by mitosis (clonal expansion)','T helper cells release interleukins','Interleukins activate the B cell with complementary antibodies','B cell divides by mitosis','Clones differentiate into plasma cells and memory cells','Plasma cells secrete antibodies']},
  {id:'ord-natsel',t:'4.2.2',title:'Antibiotic resistance by natural selection',steps:['A random mutation gives one bacterium a resistance allele','The antibiotic is used (selection pressure)','Non-resistant bacteria die','Resistant bacteria survive','Resistant bacteria reproduce by binary fission','The resistance allele is passed on','The proportion of resistant bacteria increases']},
  {id:'ord-random',t:'4.2.1',title:'Random sampling with quadrats',steps:['Lay two tape measures at right angles to make a grid','Generate random coordinates','Place the quadrat at the first coordinate','Identify and count each species (or estimate % cover)','Repeat for many random coordinates','Calculate the mean for each species','Calculate Simpson’s Index of Diversity']}],
 sort:[{id:'srt-pathogens',t:'4.1.1',title:'Which type of pathogen?',bins:['Bacterium','Virus','Protoctist','Fungus'],items:[['Tuberculosis',0],['Ring rot',0],['Bacterial meningitis',0],['HIV/AIDS',1],['Influenza',1],['Tobacco mosaic virus',1],['Malaria',2],['Potato late blight',2],['Black sigatoka',3],['Athlete’s foot',3]]},
  {id:'srt-immunity',t:'4.1.1',title:'Type of immunity',bins:['Natural active','Natural passive','Artificial active','Artificial passive'],items:[['Recovering from chickenpox',0],['Antibodies in breast milk',1],['MMR vaccine',2],['Injection of anti-venom',3],['Antibodies crossing the placenta',1],['Flu jab',2],['Anti-tetanus antibody injection',3],['Catching a cold',0]]},
  {id:'srt-specific',t:'4.1.1',title:'Specific or non-specific defence?',bins:['Non-specific','Specific'],items:[['Skin',0],['Inflammation',0],['Plasma cells secreting antibodies',1],['Neutrophil phagocytosis',0],['T killer cells',1],['Coughing',0],['Memory cells',1],['Blood clotting',0],['Clonal selection',1]]},
  {id:'srt-conserv',t:'4.2.1',title:'In situ or ex situ?',bins:['In situ','Ex situ'],items:[['Wildlife reserve',0],['Seed bank',1],['Marine conservation zone',0],['Zoo captive breeding',1],['Botanic garden',1],['National park',0]]},
  {id:'srt-kingdoms',t:'4.2.2',title:'Which kingdom?',bins:['Prokaryotae','Protoctista','Fungi','Plantae','Animalia'],items:[['Peptidoglycan cell wall',0],['Chitin cell wall, saprotrophic',2],['Cellulose cell wall, chloroplasts',3],['No cell wall, heterotrophic, multicellular',4],['Mostly unicellular eukaryotes, e.g. Amoeba',1],['No nucleus',0],['Hyphae forming a mycelium',2]]},
  {id:'srt-variation',t:'4.2.2',title:'Continuous or discontinuous variation?',bins:['Continuous','Discontinuous'],items:[['Height',0],['Blood group',1],['Leaf length',0],['Body mass',0],['Sex',1],['Ability to roll tongue',1],['Milk yield',0]]},
  {id:'srt-adapt',t:'4.2.2',title:'Type of adaptation',bins:['Anatomical','Physiological','Behavioural'],items:[['Thick fur in Arctic fox',0],['Venom production in snakes',1],['Bird migration',2],['Streamlined body',0],['Antifreeze proteins in polar fish',1],['Courtship display',2],['Small ears to reduce heat loss',0],['Possum playing dead',2]]}]
});
})();
