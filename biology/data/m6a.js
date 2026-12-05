/* Module 6 part A: 6.1.1 Cellular control, 6.1.2 Patterns of inheritance, 6.1.3 Manipulating genomes */
(function(){
const S=window.SPEC;
const N6='Notes/OCR-A/6-Genetics-Evolution-and-Ecosystems/';

S.addTopic({id:'6.1.1',mod:6,as:false,title:'Cellular control',short:'Gene mutations and their effects, control of gene expression (lac operon, transcription factors, splicing, cAMP), homeobox and Hox genes, mitosis and apoptosis.',
spec:['(a) types of gene mutations and their possible effects on protein production and function','(b) the regulatory mechanisms that control gene expression at the transcriptional level (lac operon, transcription factors), post-transcriptional level (editing primary mRNA, removing introns) and post-translational level (activation of proteins by cyclic AMP)','(c) the genetic control of the development of body plans: homeobox genes and Hox genes','(d) the importance of mitosis and apoptosis as mechanisms controlling the development of body form; responses to internal and external stimuli'],
pags:[],
pmt:[['PMT summary notes 6.1','Summary/6.1. Genetics and Evolution.pdf'],['PMT mind map 6.1.1','Mind-Maps/6.1.1 Cellular Control.pdf']].map(([l,f])=>[l,N6+f]),
keys:['mutation','gene mutation','substitution','insertion','deletion','frameshift','silent mutation','missense','nonsense','stop codon','degenerate','mutagen','beneficial','neutral','harmful','gene expression','transcription factor','promoter','operon','lac operon','structural genes','lacZ','lacY','β-galactosidase','lactose permease','regulatory gene','lacI','repressor protein','operator','RNA polymerase','inducer','lactose','primary mRNA|pre-mRNA','introns','exons','splicing','mature mRNA','post-translational','cyclic AMP|cAMP','protein kinase','phosphorylation','body plan','homeobox','homeodomain','Hox genes','conserved','mitosis','apoptosis','programmed cell death','caspases','blebs','phagocytes','stimuli','stress','growth factors'],
notes:String.raw`
## Gene mutations
A **gene mutation** is a **change in the base sequence of DNA**. Mutations happen **randomly**, mostly during **DNA replication** (in interphase), and the rate is increased by **mutagens** such as ionising radiation (X-rays, UV light), certain chemicals (e.g. benzene, tar in tobacco) and some viruses.

Because DNA codes for proteins through the **genetic code** (triplets of bases, each coding for one amino acid), changing the base sequence may change the **amino acid sequence** of a polypeptide, and therefore its **primary structure**, **tertiary structure** and **function**.

### Types of gene mutation
- **Substitution** (point mutation): one base is replaced by another. Only one codon is affected. Possible effects:
  - **Silent mutation**: the new codon codes for the **same amino acid**, because the code is **degenerate** (most amino acids have several codons). No change to the protein.
  - **Missense mutation**: the new codon codes for a **different amino acid**. The protein may still work or may be altered (e.g. **sickle cell anaemia**: a substitution changes glutamic acid to valine in haemoglobin, so haemoglobin molecules stick together and red cells become sickle-shaped).
  - **Nonsense mutation**: the new codon is a **stop codon**, so translation stops early, producing a **shortened, usually non-functional** protein (e.g. some forms of Duchenne muscular dystrophy).
- **Insertion**: one or more bases are **added**.
- **Deletion**: one or more bases are **removed**.

Insertions and deletions (unless of three bases or a multiple of three) cause a **frameshift**: every codon **after** the mutation is changed, because the bases are read in groups of three from a fixed starting point. This usually changes many amino acids and often creates a premature stop codon, so the protein is **non-functional** (e.g. some forms of cystic fibrosis, Tay–Sachs disease). An insertion or deletion of three bases adds or removes one amino acid without a frameshift (e.g. the most common cystic fibrosis mutation, ΔF508, deletes three bases).

Other types: **expanding triple nucleotide repeats** (e.g. CAG repeated many times in **Huntington’s disease**, increasing at each generation).

### Effects of mutations
- **Neutral**: no effect on the protein, or a change that does not affect fitness (e.g. in a non-coding region, a silent mutation, or a change that does not affect the active site).
- **Beneficial**: produces a protein that gives an **advantage** (e.g. lactase persistence in adults; antibiotic resistance in bacteria; resistance to HIV in some people). Beneficial mutations are the raw material of **evolution**.
- **Harmful**: produces a non-functional or altered protein that causes disease (e.g. cystic fibrosis, sickle cell anaemia) or uncontrolled cell division (**cancer**).
Whether a mutation is beneficial or harmful may depend on the **environment**: the sickle cell allele is harmful in homozygotes but heterozygotes are **resistant to malaria**, an advantage where malaria is common.

Mutations in body cells (**somatic**) affect only that individual; mutations in **gametes** can be passed to offspring.

## Controlling gene expression
Almost every cell in an organism contains the **same genes**, but different cells **express** different genes, so they make different proteins and become specialised. Gene expression is controlled at several levels.

### 1. Transcriptional level
**Transcription factors** (eukaryotes)
- **Transcription factors** are proteins that **bind to specific DNA sequences** (e.g. the **promoter** region just before a gene).
- Some **activate** transcription by helping **RNA polymerase** bind to the promoter; others **repress** it by blocking binding.
- So they switch genes **on or off**. Which transcription factors are active in a cell depends on signals such as hormones (e.g. oestrogen binds to a receptor and the complex acts as a transcription factor).
- You don’t need to know specific transcription factors.

**Chromatin remodelling** (eukaryotes): DNA tightly wound round histones (**heterochromatin**) cannot be transcribed; loosely packed **euchromatin** can. Modifying histones (e.g. acetylation loosens, methylation tightens) controls access by RNA polymerase. This is **epigenetics**.

### The lac operon (prokaryotes)
An **operon** is a group of genes, controlled by the **same promoter**, that are **transcribed together** as one unit. The **lac operon** in E. coli controls the genes for using **lactose**. E. coli normally respires glucose; it only needs the enzymes to use lactose when lactose is present and glucose is not.

The parts of the lac operon:
- **Structural genes**:
  - **lacZ** codes for **β-galactosidase**, which hydrolyses lactose into glucose and galactose
  - **lacY** codes for **lactose permease**, a transport protein that lets lactose into the cell
  - **lacA** codes for transacetylase.
- **Operator** (O): a DNA sequence next to the structural genes, where the **repressor protein** binds.
- **Promoter** (P): where **RNA polymerase** binds to start transcription.
- **Regulatory gene (lacI)**: found away from the operon (with its own promoter); codes for the **repressor protein**.

**When lactose is absent:**
1. The regulatory gene is transcribed and translated to make the **repressor protein**.
2. The repressor binds to the **operator**.
3. This **blocks RNA polymerase** from binding to the promoter (or moving along the DNA).
4. The structural genes are **not transcribed**, so no β-galactosidase or permease is made. This saves energy and resources.

**When lactose is present:**
1. **Lactose** (actually its isomer allolactose) binds to the **repressor protein** at a second binding site.
2. This **changes the shape** of the repressor, so it can **no longer bind** to the operator; it is released.
3. **RNA polymerase** can now bind to the **promoter** and transcribe the structural genes.
4. **β-galactosidase** and **lactose permease** are made, so the cell can take in and break down lactose.
Lactose is an **inducer**: the lac operon is an **inducible** operon.

**Role of glucose and cAMP**: transcription is only fast when glucose is absent. Low glucose increases **cAMP** in the cell; cAMP binds to a protein called **CRP** (cAMP receptor protein), which binds near the promoter and helps RNA polymerase bind. When glucose is present, cAMP is low, so transcription stays low even if lactose is present. So E. coli uses glucose first.

### 2. Post-transcriptional level
In eukaryotes, transcription produces **primary mRNA** (pre-mRNA), which contains:
- **exons**: the coding regions
- **introns**: non-coding regions within the gene.

Before it leaves the nucleus, primary mRNA is **edited**:
1. **Splicing**: the **introns are removed** and the **exons are joined** together by enzyme complexes called spliceosomes, forming **mature mRNA**. Exons can be joined in different combinations (alternative splicing), so one gene can code for several different proteins.
2. A **cap** (modified nucleotide) is added to the 5′ end and a **tail** of adenine nucleotides (poly-A tail) to the 3′ end. These help the mRNA leave the nucleus, bind to ribosomes, and protect it from being broken down.
3. In some cases, **RNA editing** changes individual nucleotides (by insertion, deletion or substitution), so different proteins can be made from the same mRNA.

The lifespan of mRNA in the cytoplasm also controls how much protein is made.

### 3. Post-translational level
After translation, proteins are often modified before they become active, e.g. by adding carbohydrates (glycoproteins) or lipids, folding, or being cut (e.g. insulin is made as a longer precursor). Many proteins are **activated by phosphorylation**:
- A hormone such as **adrenaline** or **glucagon** binds to a receptor on the cell surface membrane.
- This activates **adenylyl cyclase**, which converts ATP into **cyclic AMP (cAMP)**.
- **cAMP** activates **protein kinase A (PKA)**.
- PKA **phosphorylates** other proteins (adding a phosphate group from ATP), changing their tertiary structure and **activating** them; e.g. enzymes that break down glycogen to glucose.
This is a **cascade**, which amplifies the signal.

## Genetic control of body plans
A **body plan** is the general structure of an organism: the arrangement of the head, body segments, limbs and organs along its axes (head to tail, back to front, left to right). The development of the body plan is controlled by genes.

### Homeobox genes
- **Homeobox genes** are a group of genes that contain a **homeobox**: a sequence of **180 base pairs**.
- The homeobox codes for a part of a protein called the **homeodomain**, about **60 amino acids** long.
- The homeodomain **binds to DNA**, so homeobox proteins act as **transcription factors**: they switch other genes on or off (regulating gene expression), controlling the development of the body plan.
- Homeobox sequences are **highly conserved**: they are very similar in **plants, animals and fungi**. This means they have changed very little during evolution, because any mutation in them would be so damaging (body plan disrupted) that the organism would be unlikely to survive. This also suggests all these organisms share a **common ancestor**.

### Hox genes
**Hox genes** are a **subset of homeobox genes**, found in **animals**. They control the development of the body **from head to tail** (anterior–posterior axis), determining **which body parts grow where** (e.g. where legs, wings, antennae form).
- Hox genes are arranged in **clusters** on chromosomes, and the order of the genes along the chromosome matches the order in which they are expressed along the body (head genes at one end, tail genes at the other).
- Mutations in Hox genes cause dramatic effects, e.g. fruit flies (Drosophila) with **legs growing from the head** instead of antennae, or an extra pair of wings.
- Humans and other mammals have four clusters (39 Hox genes); simpler animals have fewer.
- Hox genes control segmentation in the embryo: in vertebrates, the embryo forms blocks of tissue called **somites**, which develop into vertebrae, ribs and muscles depending on which Hox genes are expressed.

Radial symmetry (e.g. jellyfish) and bilateral symmetry (most animals) also depend on such genes.

## Mitosis and apoptosis
Body form develops by a balance between producing new cells and removing unwanted ones.

### Mitosis
**Mitosis** produces new, genetically identical cells for growth, repair and development. Hox genes and other regulatory genes control **when and where** cells divide, by controlling the **cell cycle** (see 2.1.6). Genes that regulate the cell cycle respond to internal and external signals (e.g. growth factors stimulate division).

### Apoptosis (programmed cell death)
**Apoptosis** is the **controlled, programmed death of cells** that are no longer needed or are damaged. It is an orderly process that does not damage surrounding tissue (unlike necrosis, which is uncontrolled death from injury and releases cell contents, causing inflammation).
1. **Enzymes** (caspases) break down the **cytoskeleton**.
2. The cytoplasm becomes dense and organelles are tightly packed.
3. The cell surface membrane changes, forming small bulges called **blebs**.
4. **Chromatin condenses**, the nuclear envelope breaks down and the **DNA breaks into fragments**.
5. The cell breaks up into **vesicles** (apoptotic bodies), which are **engulfed by phagocytes** and digested, so the contents do not leak out and cause inflammation.

Roles of apoptosis in development:
- Removing **webbing** between fingers and toes in the human embryo, so the digits separate.
- Removing a tadpole’s **tail** during metamorphosis.
- Removing unneeded neurones and synapses as the nervous system develops; removing self-reactive T cells in the thymus.
- Removing damaged or infected cells, and cells with damaged DNA, which helps prevent cancer.
About 50–70 billion cells die by apoptosis in an adult each day.

### Control by stimuli
Mitosis and apoptosis are controlled by genes that respond to **internal and external stimuli**:
- **Internal**: DNA damage, lack of nutrients, oxidative stress, signals from neighbouring cells.
- **External**: hormones, growth factors, cytokines (e.g. from T killer cells), nitric oxide, temperature, radiation, viral infection.
Cells release chemical signals that stimulate or inhibit mitosis and apoptosis in other cells. If the balance fails, there may be too much cell division (**cancer**) or too much cell death (degenerative diseases such as Alzheimer’s).

! Mutations change the base sequence; this may change the amino acid sequence, the tertiary structure (e.g. of an active site) and so the protein’s function. Always follow this chain in answers: base sequence → amino acid sequence (primary structure) → hydrogen/ionic bonds/disulfide bridges → tertiary structure → function.

? Why might a substitution mutation have no effect? :: The genetic code is degenerate, so the new codon may code for the same amino acid (silent mutation); or the change may not affect the active site or tertiary structure.
? Why does a deletion of one base usually have a bigger effect than a substitution? :: It causes a frameshift, changing every codon after it, so many amino acids change.
? What happens to the lac operon when lactose is present? :: Lactose binds to the repressor, changing its shape so it cannot bind to the operator; RNA polymerase binds to the promoter and transcribes the structural genes.
? Why are homeobox genes highly conserved? :: Mutations in them would disrupt the body plan so badly that the organism would not survive to reproduce.
? Give two roles of apoptosis in development. :: Removing webbing between fingers; removing a tadpole’s tail; removing unwanted neurones or T cells.
`,
mnem:[['Mutation types: “SID: Substitution, Insertion, Deletion”','Insertion and deletion cause frameshifts; substitution affects one codon.'],['Substitution outcomes: “SMN: Silent, Missense, Nonsense”','Silent = same amino acid; Missense = different amino acid; Nonsense = stop codon.'],['Lac operon parts: “ZYA are workers, O is the door, P is the parking spot, I makes the guard”','lacZ (β-galactosidase), lacY (permease); Operator binds repressor; Promoter binds RNA polymerase; lacI makes the repressor.'],['Lac operon logic: “Lactose Lifts the Lock”','Lactose binds the repressor so it leaves the operator; RNA polymerase can transcribe.'],['Gene control levels: “Transcription, Post-transcription, Post-translation: TPP”','Transcription factors and operons; splicing introns; cAMP activating proteins by phosphorylation.'],['Introns and exons: “Introns are In the way; Exons are Expressed”','Introns are removed in splicing.'],['Homeobox: “180 bases, 60 amino acids: 3 to 1”','The homeobox (180 bp) codes for the homeodomain (60 amino acids), which binds DNA.'],['Apoptosis steps: “Cut, Bleb, Break, Bag, Bite”','Enzymes cut the cytoskeleton → blebs → DNA breaks → vesicles (bags) → engulfed by phagocytes (bite).']]
});

S.addTopic({id:'6.1.2',mod:6,as:false,title:'Patterns of inheritance',short:'Genetic and environmental variation, genetic diagrams, linkage and epistasis, chi-squared, Hardy–Weinberg, factors affecting evolution, speciation and artificial selection.',
spec:['(a) (i) the contribution of both environmental and genetic factors to phenotypic variation; (ii) how sexual reproduction can lead to genetic variation within a species: meiosis and random fertilisation','(b) (i) genetic diagrams to show patterns of inheritance: monogenic, dihybrid, multiple alleles, sex linkage, codominance; (ii) the use of phenotypic ratios to identify linkage (autosomal and sex linkage) and epistasis','(c) using the chi-squared (χ²) test to determine the significance of the difference between observed and expected results','(d) the genetic basis of continuous and discontinuous variation','(e) the factors that can affect the evolution of a species: stabilising and directional selection, genetic drift, genetic bottleneck, founder effect','(f) the use of the Hardy–Weinberg principle to calculate allele frequencies in populations','(g) the role of isolating mechanisms in the evolution of new species: allopatric and sympatric speciation','(h) (i) the principles of artificial selection and its uses; (ii) the ethical considerations surrounding the use of artificial selection'],
pags:[],
pmt:[['PMT summary notes 6.1','Summary/6.1. Genetics and Evolution.pdf'],['PMT mind map 6.1.2','Mind-Maps/6.1.2 Inheritance Patterns.pdf']].map(([l,f])=>[l,N6+f]),
keys:['genotype','phenotype','gene','allele','locus','homozygous','heterozygous','dominant','recessive','codominance','multiple alleles','monogenic','dihybrid','sex linkage','X chromosome','carrier','haemophilia','autosomal linkage','crossing over','recombinant','recombination frequency','epistasis','recessive epistasis','dominant epistasis','9:3:3:1','9:3:4','12:3:1','13:3','test cross','F1','F2','chi-squared|χ²','observed','expected','degrees of freedom','critical value','null hypothesis','independent assortment','random fertilisation','etiolation','chlorosis','polygenic','stabilising selection','directional selection','disruptive selection','genetic drift','genetic bottleneck','founder effect','gene pool','allele frequency','Hardy–Weinberg','p² + 2pq + q²','speciation','reproductive isolation','allopatric','sympatric','geographical isolation','artificial selection','selective breeding','inbreeding','wild types','gene banks'],
notes:String.raw`
## Key words
- **Gene**: a section of DNA that codes for a polypeptide (or functional RNA).
- **Allele**: a different version of the same gene.
- **Locus**: the position of a gene on a chromosome.
- **Genotype**: the alleles an organism has for a characteristic (e.g. Bb).
- **Phenotype**: the observable characteristics of an organism, produced by the genotype and the environment.
- **Homozygous**: two identical alleles for a gene (BB or bb). **Heterozygous**: two different alleles (Bb).
- **Dominant**: an allele that is always expressed in the phenotype when present (capital letter).
- **Recessive**: an allele that is only expressed when two copies are present (no dominant allele).
- **Codominant**: both alleles are expressed in the phenotype of a heterozygote.

## Sources of phenotypic variation
### Genetic factors
Sexual reproduction produces genetically different offspring through:
- **Meiosis**:
  - **Crossing over** between non-sister chromatids of homologous chromosomes in **prophase I** swaps sections of DNA, producing new combinations of alleles.
  - **Independent assortment** of homologous chromosomes in **metaphase I** (and of chromatids in metaphase II): each pair lines up randomly, so many different combinations of maternal and paternal chromosomes go into the gametes (2²³ combinations in humans).
- **Random fertilisation**: any male gamete can fuse with any female gamete.
- **Mutations** create new alleles.

### Environmental factors
The environment affects how genes are expressed:
- **Etiolation** in plants: plants grown in the **dark** grow tall and thin with long internodes, pale yellow leaves and weak stems, as they use stored energy to grow upwards rapidly to reach light.
- **Chlorosis** in plants: leaves are **pale or yellow** because they cannot make enough chlorophyll, due to lack of light, lack of **magnesium or iron** ions in the soil, or viral infection. The genes for chlorophyll are present but not expressed fully.
- In animals, **diet** affects body mass; the coat colour of **Himalayan rabbits** and Siamese cats depends on temperature (an enzyme for dark pigment only works in the cooler extremities); height depends on nutrition.

Most phenotypes depend on **both** genes and the environment.

## The genetic basis of continuous and discontinuous variation
- **Discontinuous variation**: distinct categories, controlled by **one gene** (**monogenic**) or a few genes, each with a large effect, with little environmental effect (e.g. blood group, pea shape).
- **Continuous variation**: a range of values, controlled by **many genes** (**polygenic**), each with a small, additive effect, and strongly affected by the environment (e.g. height, mass, skin colour). The more genes involved, the more categories, and the more the distribution looks like a smooth normal curve.

## Genetic diagrams
Always set out genetic diagrams clearly:
1. State the key: letters for alleles.
2. Parental phenotypes and genotypes.
3. Gametes (circled).
4. A **Punnett square** for the offspring.
5. Offspring genotypes, phenotypes and **ratio**.

### Monohybrid (monogenic) inheritance
One gene with two alleles. A cross between two heterozygotes (Aa × Aa) gives:
- genotypes 1 AA : 2 Aa : 1 aa
- phenotypes **3 dominant : 1 recessive**.
A **test cross** (with a homozygous recessive) shows whether an organism with the dominant phenotype is homozygous or heterozygous: if any offspring show the recessive phenotype, the parent is heterozygous.

### Codominance
Both alleles are expressed in heterozygotes. Use a letter for the gene with superscripts for alleles, e.g. flower colour in snapdragons Cᴿ (red) and Cᵂ (white): CᴿCᵂ is **pink** (or roan cattle: red and white hairs). A cross between two heterozygotes gives a **1 : 2 : 1** phenotypic ratio.

### Multiple alleles
A gene has **more than two alleles** (though each individual has only two). E.g. **human ABO blood groups**: alleles Iᴬ, Iᴮ and Iᴼ. Iᴬ and Iᴮ are **codominant**; both are **dominant to Iᴼ**.
| Phenotype | Genotypes |
| Group A | IᴬIᴬ, IᴬIᴼ |
| Group B | IᴮIᴮ, IᴮIᴼ |
| Group AB | IᴬIᴮ |
| Group O | IᴼIᴼ |
A cross between IᴬIᴼ and IᴮIᴼ can give all four blood groups in a 1:1:1:1 ratio.

### Sex linkage
**Sex-linked genes** are on the **sex chromosomes**, usually the **X chromosome**. The Y chromosome is much smaller and lacks many of the genes on the X. So:
- **Females (XX)** have two copies; they can be homozygous or heterozygous. A heterozygous female is a **carrier** of a recessive allele.
- **Males (XY)** have only **one copy** of X-linked genes, so a single recessive allele is **always expressed**. Males are much more likely to have X-linked recessive disorders.
- Males inherit their X from their mother, so a father cannot pass an X-linked allele to his son.
Write genotypes with the X: Xᴴ Xʰ, Xʰ Y.

Examples: **haemophilia** (blood fails to clot because a clotting factor is missing), **red–green colour blindness**, **Duchenne muscular dystrophy**.

> Worked example: haemophilia
> Carrier mother Xᴴ Xʰ × normal father Xᴴ Y.
> Gametes: Xᴴ, Xʰ and Xᴴ, Y.
> Offspring: Xᴴ Xᴴ (normal female), Xᴴ Xʰ (carrier female), Xᴴ Y (normal male), Xʰ Y (male with haemophilia).
> So each son has a 50% chance of haemophilia; each daughter has a 50% chance of being a carrier.

### Dihybrid inheritance
Two genes on **different chromosomes** inherited together (e.g. pea seed colour and shape). Each gamete contains one allele of each gene, and because of **independent assortment** every combination is equally likely.
A cross between two double heterozygotes (AaBb × AaBb) produces four types of gamete each (AB, Ab, aB, ab), giving 16 combinations in a Punnett square and the phenotypic ratio:
**9 : 3 : 3 : 1** (both dominant : first dominant only : second dominant only : both recessive).
A dihybrid **test cross** (AaBb × aabb) gives **1 : 1 : 1 : 1**.

### Autosomal linkage
**Linked genes** are on the **same chromosome** (an autosome, i.e. not a sex chromosome). They tend to be **inherited together**, because they do not assort independently. So a dihybrid cross gives **far fewer recombinant phenotypes** than expected: e.g. instead of 9:3:3:1 you might get close to 3:1, or the parental combinations are much more common than expected.

Some recombinant offspring still appear because of **crossing over** in prophase I, which separates the linked alleles. The **closer together** two genes are on the chromosome, the **less likely** crossing over is to happen between them, and the fewer recombinants.
$$\text{recombination frequency}=\frac{\text{number of recombinant offspring}}{\text{total number of offspring}}$$
A recombination frequency below **50%** indicates linkage (50% means the genes assort independently). It can be used to map the relative distances between genes.

### Epistasis
**Epistasis** is when **one gene affects (masks or modifies) the expression of another gene** at a different locus. The genes are often involved in the same metabolic pathway: if one gene codes for an enzyme early in the pathway, a mutation there stops the later steps whatever alleles the other gene has. Epistasis changes the expected 9:3:3:1 ratio in a dihybrid cross:

| Type | How it works | F2 ratio | Example |
| **Recessive epistasis** | The **homozygous recessive** genotype at the first gene (aa) masks the second gene | **9 : 3 : 4** | Coat colour in mice or Labradors: ee prevents pigment being deposited in fur, so the dog is yellow whatever its B/b alleles (black B_, brown bb). Flower colour in Salvia. |
| **Dominant epistasis** | A **dominant allele** at the first gene (A_) masks the second gene | **12 : 3 : 1** or **13 : 3** | Squash fruit colour (12:3:1: white W_ masks yellow/green). Feather colour in chickens (13:3: the dominant I allele inhibits colour). |

> Worked example: recessive epistasis
> Gene E/e: E allows pigment to be deposited; ee gives no pigment (yellow). Gene B/b: B black, b brown.
> EeBb × EeBb gives E_B_ = 9 black, E_bb = 3 brown, ee__ = 4 yellow. Ratio 9 : 3 : 4.

! To identify the pattern from a ratio: 9:3:3:1 = independent dihybrid; 1:1:1:1 = dihybrid test cross; excess of parental types = autosomal linkage; 9:3:4 = recessive epistasis; 12:3:1 or 13:3 = dominant epistasis; different results in males and females = sex linkage.

## The chi-squared (χ²) test
The **chi-squared test** tells you whether the difference between **observed** and **expected** results (e.g. from a genetic cross) is **significant** or due to **chance**. It is used for **categorical** data (counts in categories).
$$\chi^2=\sum\frac{(O-E)^2}{E}$$
The formula is given in the exam.

Steps:
1. State the **null hypothesis**: there is **no significant difference** between the observed and expected results (any difference is due to chance).
2. Calculate the **expected** numbers from the expected ratio and the total.
3. For each category, calculate (O − E)² ÷ E, then add them up to get χ².
4. **Degrees of freedom** = number of categories − 1.
5. Look up the **critical value** at **p = 0.05** (5% probability) for that number of degrees of freedom.
6. If χ² is **less than** the critical value, the difference is **not significant**: **accept** the null hypothesis; the results fit the expected ratio. If χ² is **greater than** the critical value, the difference is **significant** (less than 5% probability it is due to chance): **reject** the null hypothesis. This might indicate linkage or epistasis.

> Worked example: χ² for a 9:3:3:1 cross
> Observed: 315, 108, 101, 32 (total 556). Expected: 556 × 9/16 = 312.75; × 3/16 = 104.25; 104.25; × 1/16 = 34.75.
> (O − E)²/E: 0.016 + 0.135 + 0.101 + 0.218 = 0.47.
> Degrees of freedom = 4 − 1 = 3; critical value at p = 0.05 = 7.82.
> 0.47 < 7.82, so the difference is not significant; accept the null hypothesis: the results fit a 9:3:3:1 ratio.

## Factors affecting evolution
**Evolution** is a change in **allele frequencies** in a population over time. A **population** is a group of organisms of the same species living in the same place at the same time that can interbreed. All the alleles in a population make up its **gene pool**. The **allele frequency** is how common an allele is in the gene pool.

Factors that change allele frequencies:
- **Mutation**: creates new alleles.
- **Natural selection**: individuals with advantageous alleles survive and reproduce more.
- **Gene flow**: movement of alleles between populations by migration.
- **Genetic drift**: random changes in allele frequency.
- **Large population size** reduces the effect of chance; small populations are more affected by drift.

### Types of selection
- **Stabilising selection**: favours the **average** phenotype and selects against the extremes. It happens when the environment is **stable**. The mean stays the same, but the range (standard deviation) **narrows**. Example: **human birth mass**: very small and very large babies have lower survival rates.
- **Directional selection**: favours **one extreme** phenotype, usually because of a **change in the environment**. The mean **shifts** in one direction over generations. Examples: **antibiotic resistance** in bacteria; **peppered moths** (darker moths favoured on soot-covered trees during the industrial revolution); longer fur in colder climates.
- (**Disruptive selection** favours **both extremes** over the mean and can lead to two forms or speciation; not required in detail.)

### Genetic drift
**Genetic drift** is a change in allele frequency due to **chance**, not selection: some individuals happen to reproduce more than others, passing on their alleles. It has the greatest effect in **small populations**, where chance events can cause alleles to be lost or become **fixed** (100%) quickly. It can reduce genetic diversity.

### Genetic bottleneck
A **bottleneck** happens when a large population is **suddenly reduced** to a few individuals by an event such as a natural disaster, disease or hunting. The survivors carry only a small part of the original gene pool, so **genetic diversity is reduced**, and some alleles may be lost. When the population recovers, it has **low genetic diversity**. Example: **northern elephant seals** were hunted to about 20 individuals in the 1890s; the present population of over 100 000 has very little genetic variation. Also cheetahs.

### The founder effect
The **founder effect** happens when a **small group** of individuals leaves a population and starts a **new population** (e.g. colonising an island). The new population’s gene pool contains only the alleles of the founders, so allele frequencies can be very different from the original population, with **less genetic diversity**. Rare alleles may become common. Example: the **Amish** in Pennsylvania, descended from a small group of founders, have a high frequency of **Ellis–van Creveld syndrome** (extra fingers, short stature).

## The Hardy–Weinberg principle
The **Hardy–Weinberg principle** states that the **allele frequencies** in a population will **stay constant** from generation to generation, provided that:
- the population is **large**
- mating is **random**
- there is **no mutation**
- there is **no migration** (no gene flow)
- there is **no natural selection** (all genotypes equally likely to survive and reproduce).

For a gene with two alleles, dominant A (frequency **p**) and recessive a (frequency **q**):
$$p+q=1$$
$$p^2+2pq+q^2=1$$
where p² = frequency of homozygous dominant (AA), 2pq = frequency of heterozygous (Aa), q² = frequency of homozygous recessive (aa).

The equations are given in the exam, but you must be able to use them.

> Worked example: Hardy–Weinberg
> Cystic fibrosis (recessive) affects 1 in 2500 people. Find the frequency of carriers.
> q² = 1/2500 = 0.0004, so q = √0.0004 = 0.02.
> p = 1 − 0.02 = 0.98.
> Carriers = 2pq = 2 × 0.98 × 0.02 = 0.0392, about 3.9%, or 1 in 25 people.

Uses: estimating the frequency of **carriers** of recessive alleles; testing whether a population is evolving (if observed genotype frequencies differ from those predicted, one of the conditions is not met, e.g. selection is happening).

## Speciation
A **species** is a group of organisms that can interbreed to produce fertile offspring. **Speciation** is the formation of **new species**. It happens when populations of a species become **reproductively isolated**, so there is **no gene flow** between them. Each population then experiences different **mutations**, different **selection pressures**, and **genetic drift**, so their allele frequencies change differently. Eventually they become so different that they can no longer interbreed to produce fertile offspring.

### Allopatric speciation (geographical isolation)
Populations are separated by a **physical barrier**, e.g. a river, a mountain range, an ocean, or a new road. The environments on each side differ, so different alleles are selected. Example: **Darwin’s finches** on different Galápagos islands; squirrels on either side of the Grand Canyon.

### Sympatric speciation (reproductive isolation without geographical separation)
Populations live in the **same area** but become reproductively isolated by:
- **Seasonal (temporal)** changes: different flowering or mating times.
- **Mechanical** changes: genitals or flower structures no longer compatible.
- **Behavioural** changes: different courtship rituals or songs (e.g. some birds and fruit flies).
- **Gametic** changes: sperm cannot fertilise eggs.
- **Polyploidy** (mainly in plants): errors in meiosis give gametes with extra sets of chromosomes; the offspring cannot breed with the parent species (e.g. many crop plants such as wheat).

**Hybrid sterility** (e.g. mules, offspring of a horse and donkey, which have an odd number of chromosomes and cannot pair them in meiosis) and hybrid inviability are post-zygotic isolating mechanisms.

## Artificial selection
**Artificial selection** (**selective breeding**) is when **humans** choose individuals with **desirable characteristics** to breed together, over many generations, so the characteristic becomes more common or more extreme.
1. Choose parents with the desired traits.
2. Breed them together.
3. Select the best offspring and breed them.
4. Repeat for many generations.

Examples:
- **Plants**: wheat with high yield, short stems and disease resistance; crops tolerant to drought; brassica varieties (cabbage, broccoli, cauliflower, kale) all bred from wild mustard.
- **Animals**: dairy cattle with high milk yield; beef cattle with high growth rate; sheep with fine wool; dog breeds.

### Problems and ethical considerations
- **Reduced genetic diversity**: the gene pool is reduced as only a few individuals breed; **inbreeding** increases the chance of **harmful recessive alleles** being inherited from both parents (inbreeding depression), causing **genetic disorders** and susceptibility to disease. The whole crop or herd may be vulnerable to a new disease or environmental change.
- **Animal welfare**: extreme traits can cause suffering, e.g. **dog breeds**: **pugs and bulldogs** have breathing problems (flattened faces), dachshunds have back problems, German shepherds hip dysplasia, Cavalier King Charles spaniels heart and brain problems; dairy cows with very large udders may get mastitis and leg problems; broiler chickens grow so fast their legs can’t support them.
- Is it right for humans to change species for their own benefit or appearance?

### Maintaining a genetic resource
Because selective breeding reduces genetic diversity, it is important to **conserve genetic material**:
- **Wild types** and old varieties (**landraces**) and **rare breeds** contain alleles that could be useful in the future (e.g. disease resistance, tolerance to new conditions due to climate change).
- **Seed banks** and **gene banks** (stored sperm, eggs, embryos) keep these alleles available for future breeding.

? How does sexual reproduction produce variation? :: Crossing over and independent assortment in meiosis, and random fertilisation of gametes.
? Why are males more likely to have haemophilia? :: The gene is on the X chromosome; males have only one X, so a single recessive allele is expressed.
? What does a χ² value greater than the critical value mean? :: The difference between observed and expected is significant; reject the null hypothesis.
? Give the conditions for Hardy–Weinberg. :: Large population, random mating, no mutation, no migration, no selection.
? How does allopatric speciation happen? :: A geographical barrier separates populations; no gene flow; different mutations and selection pressures; allele frequencies change until they can no longer interbreed to produce fertile offspring.
`,
mnem:[['Ratios: “9331 Free, 1111 Test, 934 Recessive Masks, 1231 Dominant Masks”','9:3:3:1 = independent dihybrid; 1:1:1:1 = test cross; 9:3:4 = recessive epistasis; 12:3:1 (or 13:3) = dominant epistasis.'],['Sources of variation: “Cross, Assort, Random, Mutate”','Crossing over (prophase I), independent assortment (metaphase I), random fertilisation, mutation.'],['Chi-squared: “Smaller Says Same”','If χ² is smaller than the critical value, the results are the same as expected (not significant).'],['Hardy–Weinberg conditions: “Large Random populations Never Move or get Selected”','Large, Random mating, No mutation, No migration, No selection.'],['Selection types: “Stabilising Squeezes, Directional Drags”','Stabilising narrows the range around the mean; directional shifts the mean.'],['Chance effects: “Drift, Bottle, Found”','Genetic drift, bottleneck (population crash), founder effect (small group starts new population): all reduce diversity in small populations.'],['Speciation: “Allo = Away, Sym = Same place”','Allopatric = geographical barrier; sympatric = reproductive isolation in the same area.'],['Environmental variation in plants: “Etiolated = Elongated in the dark; Chlorosis = Colourless”','Etiolation: tall, thin, pale in dark. Chlorosis: yellow leaves, lack of Mg or Fe or light.']]
});

S.addTopic({id:'6.1.3',mod:6,as:false,title:'Manipulating genomes',short:'DNA sequencing, bioinformatics and synthetic biology, DNA profiling, PCR, electrophoresis, genetic engineering, ethics of GM, and gene therapy.',
spec:['(a) the principles of DNA sequencing and new DNA sequencing techniques: Sanger sequencing to high-throughput sequencing','(b) (i) how gene sequencing has allowed genome-wide comparisons between individuals and species: bioinformatics and computational biology; (ii) predicting amino acid sequences; (iii) the development of synthetic biology','(c) the principles of DNA profiling and its uses: forensics and analysis of disease risk','(d) the principles of the polymerase chain reaction (PCR) and its application in DNA analysis','(e) the principles and uses of electrophoresis for separating nucleic acid fragments or proteins','(f) (i) the principles of genetic engineering: isolating genes and placing them in another organism using vectors; (ii) techniques: restriction enzymes, plasmids, DNA ligase, recombinant DNA, electroporation','(g) the ethical issues relating to the genetic manipulation of animals, plants and microorganisms: insect-resistant soya, GM pathogens for research, pharming, patenting and technology transfer','(h) the principles of, and potential for, gene therapy in medicine: somatic cell and germ line gene therapy'],
pags:['pag6-2'],
pmt:[['PMT summary notes 6.1','Summary/6.1. Genetics and Evolution.pdf'],['PMT mind map 6.1.3','Mind-Maps/6.1.3 Manipulating Genomes.pdf']].map(([l,f])=>[l,N6+f]),
keys:['genome','DNA sequencing','Sanger sequencing','chain termination','dideoxynucleotides|terminator bases','high-throughput sequencing','next-generation sequencing','bioinformatics','computational biology','genotype–phenotype','epidemiology','evolutionary relationships','synthetic biology','DNA profiling','fingerprinting','introns','satellite DNA|short tandem repeats|STRs','forensics','disease risk','PCR|polymerase chain reaction','denaturation','annealing','extension','primers','Taq polymerase','thermocycler','electrophoresis','agarose gel','fragments','negative charge','anode','DNA ladder','fluorescent','Southern blotting','probes','genetic engineering','recombinant DNA','restriction enzymes|restriction endonucleases','sticky ends','plasmid','vector','DNA ligase','reverse transcriptase','electroporation','transformation','marker genes','transgenic','GM soya','Bt toxin','pharming','patenting','technology transfer','gene therapy','somatic cell gene therapy','germ line gene therapy','liposomes','viral vectors','cystic fibrosis','SCID'],
notes:String.raw`
## DNA sequencing
The **genome** is all the genetic material of an organism. **DNA sequencing** is working out the **order of bases** in a section of DNA.

### Sanger sequencing (chain termination method)
Developed by **Fred Sanger** in 1977.
1. The DNA to be sequenced is **separated into single strands** (by heating) to act as a **template**.
2. It is mixed with:
   - a **primer** (short single-stranded DNA) that binds to the start of the template
   - **DNA polymerase**
   - plenty of normal **nucleotides** (A, T, C, G)
   - a small amount of **terminator nucleotides** (**dideoxynucleotides**, ddNTPs), each type labelled with a different **fluorescent dye** (or in early methods, radioactively, in four separate tubes).
3. DNA polymerase builds complementary strands. Whenever a **terminator base** is added by chance, **synthesis stops**, because a terminator has no OH group for the next nucleotide to bond to.
4. This produces DNA fragments of **every possible length**, each ending with a labelled terminator base.
5. The fragments are separated by size using **capillary electrophoresis** (or gel electrophoresis): smaller fragments move faster.
6. A laser detects the fluorescent label on each fragment as it passes, and a computer reads off the **base sequence** in order of fragment length.

Sanger sequencing is accurate but **slow** and **expensive** for whole genomes. The **Human Genome Project** (completed 2003) used it and took 13 years and about $3 billion.

### High-throughput (next-generation) sequencing
New techniques sequence **millions of fragments at the same time** (in parallel) on a single **flow cell**, often with automated machines and computers. They are much **faster** and **cheaper**: a whole human genome can now be sequenced in about a day for a few hundred pounds. Some read DNA in real time as nucleotides are added (pyrosequencing, nanopore sequencing). You don’t need the details of these techniques.

## Uses of gene sequencing
### Genome-wide comparisons: bioinformatics and computational biology
- **Bioinformatics**: developing the **software and computing tools** to store, organise and analyse huge amounts of biological data (e.g. databases of DNA sequences).
- **Computational biology**: using that data to build **models** and work out biological theories (e.g. predicting protein structure, modelling evolution).

Comparing genomes allows:
- **Genotype–phenotype relationships**: finding which genes or mutations are linked to diseases or traits, by comparing the genomes of many people (e.g. finding genes that increase disease risk; personalised medicine).
- **Epidemiology**: identifying pathogens and tracking how they spread and evolve, e.g. sequencing bacteria or viruses (such as SARS-CoV-2 variants, or MRSA strains) to trace outbreaks and antibiotic resistance.
- **Evolutionary relationships**: comparing genomes of different species shows how closely related they are; e.g. humans and chimpanzees share about 98.8% of their DNA. This has changed classification (e.g. the three domains).

### Predicting amino acid sequences
Once a gene’s base sequence is known, the **amino acid sequence** of the polypeptide can be predicted using the genetic code. This helps scientists predict the protein’s structure and function, and design drugs that bind to it. However, it is not always exact: alternative splicing, post-transcriptional editing and post-translational modifications can change the final protein.

### Synthetic biology
**Synthetic biology** is the design and construction of **new biological parts, systems or organisms**, or redesigning existing ones, for useful purposes. Sequencing makes it possible. Examples:
- **Genetic engineering** of microorganisms to make drugs (e.g. insulin, artemisinin for malaria).
- **Building genes or whole genomes** artificially (e.g. a synthetic bacterial genome in 2010).
- Using **biological systems or parts** (e.g. enzymes, ribosomes) in industry; designing organisms to make biofuels or break down pollutants.

## The polymerase chain reaction (PCR)
**PCR** is a technique to **make millions of copies of a specific section of DNA** quickly, from a tiny sample (e.g. a single hair or drop of blood). It is DNA replication in a test tube, done in a machine called a **thermocycler**.

The reaction mixture contains: the **DNA sample**, **primers**, free **nucleotides**, **Taq polymerase** (a DNA polymerase from the bacterium Thermus aquaticus, which lives in hot springs, so it is **thermostable** and does not denature at high temperatures), and a buffer.

1. **Denaturation** (about **95 °C**): the DNA is heated to break the **hydrogen bonds** between bases, separating the two strands.
2. **Annealing** (about **55–65 °C**): the mixture is cooled so that **primers** bind (by complementary base pairing) to the start of the target sequence on each single strand. Primers are short sequences of single-stranded DNA; they give a double-stranded starting point for the polymerase and select which section is copied. Two different primers are used, one for each strand.
3. **Extension (elongation)** (about **72 °C**): the optimum temperature for **Taq polymerase**, which adds **free nucleotides** to the primers, building complementary strands.

The cycle is repeated (typically 20–40 times). Each cycle **doubles** the amount of DNA: after n cycles, there are 2ⁿ copies of each original molecule. 30 cycles give over a billion copies.

Differences from natural replication: only short sections are copied; heat (not helicase) separates the strands; primers are DNA not RNA; it needs repeated temperature cycles.

Uses: DNA profiling (forensics, paternity), diagnosing infections and genetic diseases, sequencing, genetic engineering, studying ancient DNA.

## Gel electrophoresis
**Electrophoresis** separates **DNA fragments** (or proteins) according to their **size** (length).
1. The DNA is cut into fragments using **restriction enzymes** (or fragments produced by PCR).
2. An **agarose gel** is made with **wells** at one end. The gel is placed in a tank and covered with a **buffer solution** that conducts electricity.
3. DNA samples (mixed with a loading dye so you can see them) are placed into the wells with a micropipette. A **DNA ladder** (fragments of known sizes) is loaded into one well for comparison.
4. An **electric current** is passed through the gel. DNA is **negatively charged** (due to its **phosphate groups**), so the fragments move towards the **positive electrode (anode)**. The wells must be at the negative (cathode) end.
5. The gel is a mesh: **smaller fragments move faster and further**; larger fragments move more slowly.
6. After a set time, the DNA is made visible, e.g. by staining (e.g. with a dye that fluoresces under UV light), or by **Southern blotting** (transferring the DNA to a nylon membrane) and adding radioactive or fluorescent **DNA probes** (short single-stranded DNA complementary to the sequence of interest), then exposing to X-ray film or UV.
7. The result is a pattern of **bands**. The size of each fragment can be estimated by comparing with the ladder.

**Proteins** can also be separated by electrophoresis. They are first treated with a detergent (SDS) to denature them and give them an even negative charge, so they separate by size. This is used, for example, to identify abnormal haemoglobins in sickle cell disease.

## DNA profiling
**DNA profiling** (genetic fingerprinting) produces a pattern of bands that is **unique to each individual** (except identical twins). It is based on **non-coding regions** of DNA, especially **introns** and regions between genes that contain **short tandem repeats (STRs)** or other **satellite DNA**: short sequences of bases repeated many times. The **number of repeats** at each of these loci varies a lot between people, so the **lengths** of these regions differ.

### Producing a DNA profile
1. **Extract** DNA from a sample (blood, saliva, hair root, semen).
2. **Amplify** it using **PCR** (with primers for the repeat regions).
3. **Digest** (cut) the DNA with **restriction enzymes**, which cut at specific recognition sites (in modern profiling, PCR products of specific STR loci are used directly).
4. **Separate** the fragments by size using **gel electrophoresis**.
5. **Visualise** them with fluorescent tags, staining or probes (Southern blotting).
6. **Compare** the band patterns. The more bands match, the more closely the samples match.

### Uses
- **Forensics**: comparing DNA from a crime scene with suspects’ DNA, to identify or eliminate suspects; identifying bodies or victims of disasters.
- **Paternity and maternity** testing, and immigration cases: a child inherits half of its bands from each parent.
- **Analysis of disease risk**: identifying alleles or patterns of repeats associated with genetic diseases (e.g. Huntington’s disease), so people can be screened and advised.
- Conservation (identifying species, breeding programmes) and food fraud testing.

## Genetic engineering
**Genetic engineering** (recombinant DNA technology) is the **isolation of a gene** from one organism and its **transfer into another organism** (often of a different species), using a **vector**. The organism that receives the gene is **genetically modified (GM)** or **transgenic**. Because the genetic code is **universal**, the gene is expressed and the protein is made.

### Step 1: Obtaining the gene
- **Restriction enzymes** (restriction endonucleases) cut DNA at specific **recognition sites** (specific base sequences, usually **palindromic**, e.g. GAATTC). Many cut in a staggered way, leaving **sticky ends**: short single-stranded overhangs of unpaired bases. The enzyme’s active site is complementary to the recognition sequence.
- Or **mRNA** for the gene is extracted from cells that make the protein (e.g. β cells for insulin) and the enzyme **reverse transcriptase** makes a complementary **DNA (cDNA)** copy. This copy has **no introns**, so it can be expressed in bacteria (which cannot remove introns).
- Or the gene is made artificially from its known sequence, or copied by **PCR**.

### Step 2: Preparing the vector
A **vector** carries the gene into the host cell. Common vectors:
- **Plasmids**: small circular loops of DNA in bacteria. They often carry **antibiotic resistance genes** that can act as **marker genes**.
- **Viruses** (bacteriophages for bacteria; modified viruses for animal cells).
- Liposomes; Ti plasmids from Agrobacterium for plants.

The plasmid is cut with the **same restriction enzyme** used to cut out the gene, so it has **complementary sticky ends**.

### Step 3: Making recombinant DNA
- The gene and cut plasmid are mixed. The **sticky ends** pair by complementary base pairing (hydrogen bonds).
- **DNA ligase** forms **phosphodiester bonds** between the sugar–phosphate backbones, joining the gene into the plasmid permanently. This is **recombinant DNA**.

### Step 4: Transferring the vector into host cells
- **Electroporation**: a **small electric current** (high voltage pulse) is applied to the bacteria, making the cell surface membrane temporarily **more porous**, so plasmids can enter. (The power must be carefully controlled to avoid destroying the cells.) Electroporation can also be used to get DNA into the nuclei of eukaryotic cells.
- Or: heat shock with calcium ions (bacteria take up plasmids); viral vectors injecting DNA; Agrobacterium infecting plant cells; microinjection into eggs; gene guns.
This step is called **transformation**. Only a small proportion of bacteria take up the plasmid, and only some plasmids contain the gene.

### Step 5: Identifying transformed cells
**Marker genes** are used to identify bacteria that have taken up the recombinant plasmid, e.g.:
- **Antibiotic resistance**: grow bacteria on agar containing the antibiotic; only those with the plasmid survive.
- **Fluorescent markers** (e.g. GFP from jellyfish) that make transformed cells glow under UV light.
- **Replica plating** with two antibiotic resistance genes: the gene is inserted into one resistance gene, disrupting it, so recombinant bacteria are resistant to one antibiotic but not the other.
The transformed bacteria are then grown in **fermenters** to produce the protein in large amounts.

## Ethical issues of genetic manipulation
### GM plants: insect-resistant soya
**Soya beans** have been genetically modified to contain a gene from the bacterium Bacillus thuringiensis (**Bt**) that codes for a **toxin (Bt protein)** which kills certain insect pests (e.g. caterpillars) that eat the plant, but is harmless to humans and most other animals.
- For: **higher yields**; **less pesticide** spraying (cheaper, less harm to other wildlife); more food for a growing population; other GM crops can be made resistant to drought, herbicides or disease, or more nutritious (e.g. **Golden Rice** with extra vitamin A).
- Against: insects may evolve **resistance** to the Bt toxin; it may harm **non-target insects** (e.g. pollinators); reduced **biodiversity** if monocultures are used; GM genes might spread to **wild relatives** (cross-pollination), producing “superweeds”; consumer concerns about safety; companies control the seeds.

### GM microorganisms: pathogens for research
Scientists genetically modify **pathogens** to study how they cause disease, how they might mutate (e.g. to be transmitted between humans), and to develop **vaccines** and treatments (e.g. making vaccines against influenza or HIV, using modified viruses as vectors in gene therapy).
- For: understanding diseases, developing vaccines and treatments; preparing for pandemics.
- Against: risk of the pathogen **escaping** from the laboratory and causing an epidemic; possible misuse in **bioterrorism** or biological weapons.

### GM animals: pharming
**Pharming** is using **genetically modified animals** to produce **pharmaceuticals**: human genes are inserted into animals (often into fertilised eggs) so that they make a human protein, usually in their **milk**. E.g. goats producing **antithrombin** (an anticoagulant), rabbits producing C1 inhibitor (for hereditary angioedema), chickens producing proteins in their eggs. GM animals are also made as **models** of human diseases (e.g. mice with cancer genes) for research, and to produce organs for **xenotransplantation**.
- For: large amounts of human proteins can be produced cheaply; helps patients with rare diseases; research on disease models.
- Against: **animal welfare** (the process causes suffering; many embryos fail; animals may develop health problems); seen as treating animals as **objects**; long-term effects unknown; ethical objections to mixing human and animal genes.

### Patenting and technology transfer
- **Patenting**: companies that develop GM crops or organisms can **patent** them, so they control who uses them and can charge for them. They argue this pays for the expensive research. But it can stop **poor farmers** in developing countries from using GM seed (they cannot afford it, and are not allowed to keep seed from one harvest to plant the next, so must buy new seed each year), increasing inequality. Some see patenting living things as wrong.
- **Technology transfer**: sharing GM technology (or giving seeds) with developing countries, so poorer farmers can benefit (e.g. drought-resistant or more nutritious crops). There are debates about whether this makes farmers dependent on large companies.

## Gene therapy
**Gene therapy** is treating a **genetic disorder** by inserting a **functional (normal) allele** of a gene into the patient’s cells, to replace the effect of a faulty allele. It works best for disorders caused by a **single recessive allele** (e.g. **cystic fibrosis**, **SCID**: severe combined immunodeficiency, haemophilia).

Vectors are used to deliver the allele: **modified viruses** (with their disease-causing genes removed), **liposomes** (lipid spheres that fuse with cell membranes), or plasmids.

### Somatic cell gene therapy
The normal allele is inserted into **body (somatic) cells** of the affected tissue only (e.g. lung epithelial cells for cystic fibrosis, using an inhaler with liposomes or viruses; or bone marrow stem cells for SCID).
- It affects **only that individual**; the allele is **not passed on** to offspring, who can still inherit the disorder.
- The effect is often **short-lived**, because the modified cells die and are replaced, so treatment must be **repeated**.
- It is **allowed** in many countries for some conditions.
- Problems: the immune system may attack the viral vector; the allele may be inserted in the wrong place in the genome, disrupting another gene and possibly causing **cancer**; difficult to get the allele into enough cells; expensive.

### Germ line gene therapy
The normal allele is inserted into **gametes** or an early **embryo**, so **all** the cells of the person contain the allele.
- The person will not develop the disorder, and their **offspring** will also inherit the normal allele: the change is **permanent and heritable**.
- It is currently **illegal** in humans in most countries (including the UK) because of **ethical concerns**: the long-term effects are unknown and would affect future generations who cannot give consent; it could be used to choose non-medical characteristics (“designer babies”); risks to the embryo.

| | Somatic | Germ line |
| Cells modified | Body cells | Gametes or embryo |
| Inherited by offspring? | No | Yes |
| Duration | Short-term; needs repeating | Permanent |
| Legal in humans (UK)? | Yes (some cases) | No |

! In genetic engineering answers, name the enzymes and their roles precisely: restriction enzymes cut at specific recognition sequences producing sticky ends; the same enzyme cuts the plasmid; DNA ligase forms phosphodiester bonds; reverse transcriptase makes cDNA from mRNA.

? Why are terminator bases used in Sanger sequencing? :: They stop DNA synthesis when added, producing fragments of every length, each ending with a labelled base; separating these by size gives the base sequence.
? Why is Taq polymerase used in PCR? :: It is thermostable, so it does not denature at the high temperatures used to separate DNA strands.
? Why does DNA move towards the anode in electrophoresis? :: DNA is negatively charged because of its phosphate groups.
? Why are short tandem repeats used for DNA profiling? :: The number of repeats varies greatly between individuals, so the lengths of these regions differ, giving a unique pattern.
? Why must the same restriction enzyme cut the gene and the plasmid? :: So they have complementary sticky ends that can pair up.
? Why is somatic gene therapy not a permanent cure? :: The modified cells have a limited life and are replaced; the allele is not in the gametes so it is not passed on.
`,
mnem:[['PCR temperatures: “95, 55, 72: Denature, Anneal, Extend”','“Dancing At Eight”: Denaturation (95 °C), Annealing (55–65 °C), Extension (72 °C).'],['Electrophoresis: “DNA is Negative, so it Runs to Red (positive)”','Small fragments travel furthest.'],['Genetic engineering: “Cut, Paste, Deliver, Check”','Restriction enzyme cuts (sticky ends) → ligase pastes into plasmid → electroporation delivers → marker genes check.'],['Enzymes: “Restriction Ruins, Ligase Links, Reverse Transcriptase Rewrites RNA”','Restriction enzymes cut; DNA ligase joins; reverse transcriptase makes cDNA from mRNA.'],['Sanger: “Stop at random, then sort by size”','Terminator bases stop synthesis; capillary electrophoresis sorts the fragments.'],['Gene therapy: “Somatic = Self only, Germ line = Generations”','Somatic changes are not inherited; germ line changes are (illegal in humans).'],['Ethics trio: “Soya, Superbugs, Sheep-milk”','Insect-resistant Bt soya; GM pathogens for research; pharming in animals.']]
});

S.addCards({
'6.1.1':{t:[['Gene mutation','A change in the base sequence of DNA.'],['Substitution','A mutation in which one base is replaced by another.'],['Frameshift','A shift in the reading frame caused by insertion or deletion of bases (not in multiples of three), changing every codon after it.'],['Silent mutation','A mutation that does not change the amino acid coded for, because the code is degenerate.'],['Nonsense mutation','A mutation that produces a stop codon, shortening the polypeptide.'],['Missense mutation','A mutation that changes one amino acid in the polypeptide.'],['Mutagen','A factor that increases the rate of mutation, e.g. UV light, X-rays, some chemicals.'],['Transcription factor','A protein that binds to DNA and switches genes on or off by helping or blocking RNA polymerase.'],['Operon','A group of genes controlled by the same promoter and transcribed together.'],['Repressor protein','A protein that binds to the operator of the lac operon, blocking transcription.'],['Operator','The DNA region of an operon where the repressor binds.'],['Promoter','The DNA region where RNA polymerase binds to start transcription.'],['Introns','Non-coding sections of a gene, removed from primary mRNA during splicing.'],['Exons','Coding sections of a gene, joined together in mature mRNA.'],['Splicing','The removal of introns and joining of exons to form mature mRNA.'],['Homeobox','A 180 base-pair sequence in genes that control body plans, coding for a DNA-binding homeodomain.'],['Hox genes','A subset of homeobox genes in animals that control the development of body parts along the head–tail axis.'],['Apoptosis','Programmed cell death.']],
 q:[['Why might a mutation have no effect?','Silent (degenerate code), in non-coding DNA, or the amino acid change does not affect tertiary structure.'],['Explain why frameshifts are usually harmful.','Every codon after the mutation changes, so many amino acids change and a premature stop codon may form.'],['Describe the lac operon when lactose is absent.','Repressor protein binds to operator; RNA polymerase cannot bind to promoter; structural genes not transcribed.'],['Describe the lac operon when lactose is present.','Lactose binds to repressor, changing its shape; repressor leaves operator; RNA polymerase binds promoter; lacZ and lacY transcribed.'],['What do lacZ and lacY code for?','β-galactosidase and lactose permease.'],['Describe post-transcriptional control.','Introns removed and exons spliced; cap and tail added; RNA editing.'],['How does cAMP activate proteins?','cAMP activates protein kinase A, which phosphorylates proteins, changing their shape and activating them.'],['Why are homeobox genes similar in plants, animals and fungi?','They are highly conserved because mutations would be lethal; suggests a common ancestor.'],['What happens if a Hox gene mutates in a fruit fly?','Body parts develop in the wrong place, e.g. legs instead of antennae.'],['Describe apoptosis.','Enzymes break down cytoskeleton; blebs form; chromatin condenses and DNA fragments; cell breaks into vesicles engulfed by phagocytes.'],['Give two roles of apoptosis.','Separating fingers and toes; removing tadpole tail; removing harmful T cells; removing damaged cells.']],
 m:[{q:'A substitution changes a codon to a stop codon. This is:',o:['a silent mutation','a missense mutation','a nonsense mutation','a frameshift'],a:2,e:'Translation stops early.'},
  {q:'In the lac operon, where does RNA polymerase bind?',o:['Operator','Promoter','lacZ','Regulatory gene'],a:1,e:'The promoter.'},
  {q:'Lactose activates transcription of the lac operon by:',o:['binding to RNA polymerase','binding to the operator','binding to the repressor and changing its shape','binding to β-galactosidase'],a:2,e:'The repressor can no longer bind to the operator.'},
  {q:'Which are removed from primary mRNA?',o:['Exons','Introns','Codons','Anticodons'],a:1,e:'Introns are spliced out.'},
  {q:'The homeodomain is about how many amino acids long?',o:['20','60','180','300'],a:1,e:'The 180 bp homeobox codes for a 60 amino acid homeodomain.'},
  {q:'Which mutation is least likely to change the protein?',o:['Deletion of one base','Insertion of one base','Substitution of one base','Deletion of two bases'],a:2,e:'Substitutions affect only one codon and may be silent.'},
  {q:'Apoptosis differs from necrosis because apoptosis:',o:['causes inflammation','is uncontrolled','is programmed and the cell contents are engulfed by phagocytes','happens only in plants'],a:2,e:'Apoptosis is orderly.'},
  {q:'cAMP controls gene expression at which level?',o:['Transcriptional','Post-transcriptional','Post-translational','Replication'],a:2,e:'It activates proteins via protein kinases.'}]},
'6.1.2':{t:[['Genotype','The alleles an organism has for a characteristic.'],['Phenotype','The observable characteristics of an organism, from its genotype and environment.'],['Allele','A different version of the same gene.'],['Codominance','Both alleles are expressed in the phenotype of a heterozygote.'],['Multiple alleles','A gene with more than two alleles, e.g. ABO blood groups.'],['Sex linkage','A gene located on a sex chromosome (usually X).'],['Carrier','A heterozygous individual with a recessive allele that is not expressed.'],['Autosomal linkage','Genes on the same autosome that tend to be inherited together.'],['Epistasis','The interaction of genes at different loci, where one gene masks or affects the expression of another.'],['Etiolation','Plants grown in darkness becoming tall, thin and pale.'],['Chlorosis','Yellowing of leaves due to lack of chlorophyll (e.g. lack of light, Mg or Fe).'],['Chi-squared test','A statistical test to see whether the difference between observed and expected categorical results is significant.'],['Gene pool','All the alleles of all the genes in a population.'],['Allele frequency','How often an allele occurs in a population.'],['Stabilising selection','Selection favouring the average phenotype, reducing the range.'],['Directional selection','Selection favouring one extreme phenotype, shifting the mean.'],['Genetic drift','A random change in allele frequency, greatest in small populations.'],['Genetic bottleneck','A sudden fall in population size that reduces genetic diversity.'],['Founder effect','Reduced genetic diversity when a small group starts a new population.'],['Allopatric speciation','Speciation after populations are separated by a geographical barrier.'],['Sympatric speciation','Speciation in populations living in the same area, due to reproductive isolation.'],['Artificial selection','Humans selecting individuals with desirable traits to breed.']],
 q:[['What phenotypic ratio results from a cross of two heterozygotes for one gene?','3:1 (or 1:2:1 if codominant).'],['What ratio comes from AaBb × AaBb (unlinked)?','9:3:3:1.'],['What does a large excess of parental phenotypes in a dihybrid cross show?','Autosomal linkage.'],['Why do recombinants appear with linked genes?','Crossing over in prophase I separates the linked alleles.'],['What ratios indicate epistasis?','9:3:4 (recessive); 12:3:1 or 13:3 (dominant).'],['How do you calculate degrees of freedom for χ²?','Number of categories − 1.'],['What are the Hardy–Weinberg equations?','p + q = 1; p² + 2pq + q² = 1.'],['What does 2pq represent?','The frequency of heterozygotes (carriers).'],['Give an example of stabilising selection.','Human birth mass.'],['Give an example of the founder effect.','Ellis–van Creveld syndrome in the Amish.'],['Give two isolating mechanisms in sympatric speciation.','Different breeding seasons; behavioural (courtship); mechanical; polyploidy.'],['Give two problems with artificial selection.','Reduced genetic diversity and inbreeding (genetic disorders); welfare issues (e.g. breathing problems in pugs).'],['Why keep wild types and seed banks?','To preserve alleles that may be useful for future breeding, e.g. disease resistance.']],
 m:[{q:'Which ratio shows recessive epistasis?',o:['9:3:3:1','9:3:4','12:3:1','1:1:1:1'],a:1,e:'The homozygous recessive masks the other gene.'},
  {q:'A colour-blind man and a homozygous normal woman have a son. The probability that the son is colour-blind is:',o:['0%','25%','50%','100%'],a:0,e:'The son gets his X from his mother, who has only normal alleles.'},
  {q:'If q² = 0.09, what is p?',o:['0.3','0.7','0.91','0.49'],a:1,e:'q = 0.3; p = 1 − 0.3 = 0.7.'},
  {q:'A χ² value is less than the critical value at p = 0.05. You should:',o:['reject the null hypothesis','accept the null hypothesis','repeat the test','change the degrees of freedom'],a:1,e:'The difference is not significant.'},
  {q:'Which is NOT a Hardy–Weinberg condition?',o:['Large population','Random mating','Natural selection','No migration'],a:2,e:'There must be no selection.'},
  {q:'Speciation following separation by a mountain range is:',o:['sympatric','allopatric','artificial','stabilising'],a:1,e:'Allopatric = geographical isolation.'},
  {q:'Directional selection results in:',o:['narrowing of the range around the same mean','a shift in the mean','two peaks','no change'],a:1,e:'One extreme is favoured.'},
  {q:'A dog with genotype eeBB in a recessive epistasis system for coat colour would be:',o:['black','brown','yellow','white'],a:2,e:'ee masks the B gene.'},
  {q:'Blood groups are an example of:',o:['polygenic inheritance','multiple alleles with codominance','sex linkage','epistasis'],a:1,e:'Iᴬ, Iᴮ, Iᴼ; Iᴬ and Iᴮ codominant.'},
  {q:'Etiolation is caused by:',o:['lack of magnesium','lack of light','a mutation','too much water'],a:1,e:'Plants in darkness grow tall, thin and pale.'}]},
'6.1.3':{t:[['DNA sequencing','Determining the order of bases in a section of DNA.'],['Sanger sequencing','A chain termination method of DNA sequencing using fluorescently labelled terminator bases.'],['High-throughput sequencing','Sequencing many DNA fragments in parallel, making sequencing fast and cheap.'],['Bioinformatics','The development of software and computing tools to store and analyse biological data.'],['Computational biology','Using biological data to build models and theories.'],['Synthetic biology','Designing and building new biological parts, systems or organisms.'],['PCR','Polymerase chain reaction: a method to make many copies of a section of DNA.'],['Primer','A short single-stranded DNA sequence that binds to the start of the target sequence.'],['Taq polymerase','A thermostable DNA polymerase used in PCR.'],['Electrophoresis','Separating DNA fragments or proteins by size using an electric current in a gel.'],['DNA profiling','Producing a pattern of DNA bands, unique to an individual, from non-coding repeat regions.'],['Short tandem repeats','Short base sequences repeated many times in non-coding DNA; the number varies between individuals.'],['Restriction enzyme','An enzyme that cuts DNA at a specific recognition sequence.'],['Sticky ends','Short single-stranded overhangs left by some restriction enzymes.'],['DNA ligase','An enzyme that joins DNA fragments by forming phosphodiester bonds.'],['Reverse transcriptase','An enzyme that makes cDNA from an mRNA template.'],['Vector','A carrier, such as a plasmid or virus, that transfers DNA into a cell.'],['Recombinant DNA','DNA that combines DNA from two different sources.'],['Electroporation','Using an electric current to make cell membranes porous so DNA can enter.'],['Marker gene','A gene used to identify cells that have taken up recombinant DNA.'],['Pharming','Using GM animals to produce pharmaceuticals, e.g. in their milk.'],['Somatic gene therapy','Inserting a functional allele into body cells; not inherited.'],['Germ line gene therapy','Inserting a functional allele into gametes or embryos; inherited.']],
 q:[['Describe Sanger sequencing.','Single-stranded template, primer, DNA polymerase, nucleotides and labelled terminator bases; fragments of every length; capillary electrophoresis; laser reads labels.'],['How has high-throughput sequencing changed research?','Whole genomes sequenced quickly and cheaply, enabling genome-wide comparisons.'],['Give three uses of genome comparisons.','Genotype–phenotype relationships; epidemiology (tracking pathogens); evolutionary relationships.'],['Describe the three stages of PCR.','Denaturation at 95 °C; annealing of primers at 55–65 °C; extension by Taq polymerase at 72 °C.'],['How many copies after 10 PCR cycles?','2¹⁰ = 1024 copies of each original molecule.'],['Describe gel electrophoresis.','DNA loaded into wells at cathode; current applied; negative DNA moves to anode; smaller fragments move further.'],['Give two uses of DNA profiling.','Forensics; paternity testing; analysis of disease risk.'],['How is a gene inserted into a plasmid?','Same restriction enzyme cuts gene and plasmid giving complementary sticky ends; DNA ligase joins them.'],['Why use cDNA for genes put into bacteria?','cDNA has no introns, which bacteria cannot remove.'],['How are transformed bacteria identified?','Marker genes such as antibiotic resistance or fluorescence.'],['Give an argument for and against Bt soya.','For: higher yields, less pesticide. Against: resistance in insects, harm to non-target species, gene spread.'],['What is the problem with patenting GM seed?','Poor farmers cannot afford it or keep seed to replant.'],['Compare somatic and germ line gene therapy.','Somatic: body cells, not inherited, short-term, allowed. Germ line: gametes/embryos, inherited, permanent, illegal in humans.']],
 m:[{q:'In PCR, the purpose of heating to 95 °C is to:',o:['activate Taq polymerase','break hydrogen bonds to separate strands','join primers','denature Taq polymerase'],a:1,e:'Denaturation separates the strands.'},
  {q:'In electrophoresis, DNA moves towards the:',o:['cathode because it is positive','anode because it is negative','anode because it is positive','cathode because it is negative'],a:1,e:'Phosphate groups make DNA negative.'},
  {q:'Which enzyme joins sticky ends?',o:['Restriction enzyme','DNA polymerase','DNA ligase','Reverse transcriptase'],a:2,e:'Ligase forms phosphodiester bonds.'},
  {q:'DNA profiling uses:',o:['exons','short tandem repeats in non-coding DNA','mRNA','proteins only'],a:1,e:'The number of repeats varies between people.'},
  {q:'Electroporation is used to:',o:['cut DNA','make cell membranes porous so DNA enters','separate fragments','copy DNA'],a:1,e:'An electric pulse opens the membrane temporarily.'},
  {q:'Terminator bases in Sanger sequencing:',o:['start DNA synthesis','stop DNA synthesis when added','cut DNA','bind to primers'],a:1,e:'They lack the OH group needed to add the next nucleotide.'},
  {q:'Germ line gene therapy is illegal in humans mainly because:',o:['it is too cheap','changes would be inherited by future generations','it only works in plants','it is temporary'],a:1,e:'Ethical concerns about heritable changes.'},
  {q:'Pharming involves:',o:['GM bacteria making insulin','GM animals producing pharmaceuticals','GM crops resistant to insects','sequencing genomes'],a:1,e:'E.g. goats producing antithrombin in milk.'},
  {q:'After 5 cycles of PCR starting with one DNA molecule there are:',o:['5','10','25','32'],a:3,e:'2⁵ = 32.'}]}
});

S.addMemo({
 cloze:[{id:'cz-lac',t:'6.1.1',title:'The lac operon',text:'When lactose is absent, the [[regulatory]] gene produces a [[repressor]] protein, which binds to the [[operator]]. This stops [[RNA polymerase]] binding to the [[promoter]], so the structural genes are not transcribed. When lactose is present, it binds to the repressor, changing its [[shape]], so it cannot bind to the operator. The structural genes are transcribed and the enzymes [[β-galactosidase|beta-galactosidase]] and lactose [[permease]] are made.'},
  {id:'cz-splice',t:'6.1.1',title:'Post-transcriptional control',text:'Transcription produces [[primary]] mRNA, which contains coding regions called [[exons]] and non-coding regions called [[introns]]. During [[splicing]], the introns are removed and the exons are joined to form [[mature]] mRNA. Exons may be joined in different combinations, so one gene can code for more than one [[protein|polypeptide]].'},
  {id:'cz-hw',t:'6.1.2',title:'Hardy–Weinberg',text:'In the Hardy–Weinberg equations, p is the frequency of the [[dominant]] allele and q is the frequency of the [[recessive]] allele, so p + q = [[1]]. The frequency of heterozygotes is [[2pq]]. The principle only applies if the population is [[large]], mating is [[random]], and there is no mutation, [[migration]] or [[selection]].'},
  {id:'cz-chi',t:'6.1.2',title:'Chi-squared test',text:'The null hypothesis states there is [[no significant difference]] between the observed and expected results. The degrees of freedom equal the number of [[categories]] minus one. If χ² is [[less|smaller]] than the critical value at p = [[0.05]], the null hypothesis is [[accepted]]: the difference is due to [[chance]].'},
  {id:'cz-pcr',t:'6.1.3',title:'PCR',text:'The DNA is heated to about [[95]] °C to break the [[hydrogen]] bonds and separate the strands. It is cooled to about 55 °C so that [[primers]] can bind to the strands: this is called [[annealing]]. At 72 °C, [[Taq]] polymerase adds free [[nucleotides]] to build new strands. Each cycle [[doubles]] the amount of DNA.'},
  {id:'cz-ge',t:'6.1.3',title:'Genetic engineering',text:'The gene is cut out using a [[restriction]] enzyme, which leaves [[sticky ends]]. A [[plasmid]] is cut with the same enzyme so it has [[complementary]] sticky ends. The gene and plasmid are joined by DNA [[ligase]], forming [[recombinant]] DNA. The plasmid is put into bacteria by [[electroporation]], and transformed bacteria are identified with [[marker]] genes.'}],
 order:[{id:'ord-pcr',t:'6.1.3',title:'One cycle of PCR',steps:['Mix DNA, primers, nucleotides and Taq polymerase','Heat to 95 °C','Hydrogen bonds break and strands separate','Cool to 55–65 °C','Primers anneal to the strands','Heat to 72 °C','Taq polymerase adds nucleotides to the primers','Two copies of the DNA are formed']},
  {id:'ord-profile',t:'6.1.3',title:'Producing a DNA profile',steps:['Extract DNA from the sample','Amplify it by PCR','Cut it with restriction enzymes','Load fragments into wells in agarose gel','Apply an electric current','Fragments separate by size','Visualise bands with probes or stain','Compare band patterns']},
  {id:'ord-ge',t:'6.1.3',title:'Making insulin using GM bacteria',steps:['Extract mRNA for insulin from β cells','Use reverse transcriptase to make cDNA','Cut a plasmid with a restriction enzyme','Insert the gene using DNA ligase','Put the plasmid into bacteria by electroporation','Grow on agar with antibiotic to select transformed bacteria','Grow transformed bacteria in a fermenter','Extract and purify the insulin']},
  {id:'ord-sanger',t:'6.1.3',title:'Sanger sequencing',steps:['Separate the DNA into single strands','Add primer, DNA polymerase, nucleotides and labelled terminator bases','DNA polymerase builds complementary strands','A terminator base stops each strand at random','Fragments of every length are made','Separate fragments by capillary electrophoresis','A laser reads the fluorescent label on each fragment','The computer builds the base sequence']},
  {id:'ord-apoptosis',t:'6.1.1',title:'Stages of apoptosis',steps:['Enzymes break down the cytoskeleton','Cytoplasm becomes dense','Cell membrane forms blebs','Chromatin condenses and DNA fragments','Cell breaks into vesicles','Phagocytes engulf the vesicles']},
  {id:'ord-speciation',t:'6.1.2',title:'Allopatric speciation',steps:['A population is split by a geographical barrier','No gene flow between the two populations','Different mutations occur in each','Different selection pressures act on each','Allele frequencies change differently','The populations can no longer interbreed to produce fertile offspring']}],
 sort:[{id:'srt-mutation',t:'6.1.1',title:'What is the effect of the mutation?',bins:['No change to the protein','One amino acid changes','Many amino acids change','Polypeptide is shortened'],items:[['Substitution giving a codon for the same amino acid',0],['Substitution giving a different amino acid',1],['Deletion of one base',2],['Insertion of one base',2],['Substitution giving a stop codon',3],['Mutation in an intron',0]]},
  {id:'srt-ratio',t:'6.1.2',title:'Which pattern of inheritance?',bins:['Independent dihybrid','Autosomal linkage','Recessive epistasis','Dominant epistasis'],items:[['9:3:3:1',0],['9:3:4',2],['12:3:1',3],['13:3',3],['Many more parental phenotypes than expected',1],['Recombination frequency of 8%',1]]},
  {id:'srt-selection',t:'6.1.2',title:'Stabilising or directional selection?',bins:['Stabilising','Directional'],items:[['Human birth mass',0],['Antibiotic resistance in bacteria',1],['Peppered moths during the industrial revolution',1],['Stable environment',0],['The mean shifts',1],['The range narrows around the mean',0]]},
  {id:'srt-speciation',t:'6.1.2',title:'Allopatric or sympatric?',bins:['Allopatric','Sympatric'],items:[['Populations separated by a river',0],['Different breeding seasons',1],['Polyploidy in plants',1],['Finches on different islands',0],['Different courtship behaviour',1],['A mountain range forms',0]]},
  {id:'srt-therapy',t:'6.1.3',title:'Somatic or germ line gene therapy?',bins:['Somatic','Germ line'],items:[['Changes body cells only',0],['Passed on to offspring',1],['Must be repeated',0],['Illegal in humans in the UK',1],['Changes gametes or embryos',1],['Used in trials for cystic fibrosis',0]]},
  {id:'srt-tools',t:'6.1.3',title:'Which enzyme?',bins:['Restriction enzyme','DNA ligase','Reverse transcriptase','Taq polymerase'],items:[['Cuts DNA at a recognition site',0],['Forms phosphodiester bonds between fragments',1],['Makes cDNA from mRNA',2],['Copies DNA in PCR at 72 °C',3],['Produces sticky ends',0],['Thermostable',3]]}]
});
})();
