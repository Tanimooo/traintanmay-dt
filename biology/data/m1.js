/* Module 1: Development of practical skills in biology */
(function(){
const S=window.SPEC;
S.addTopic({id:'1.1',mod:1,as:true,title:'Practical skills assessed in the written papers',short:'Planning, implementing, analysing and evaluating experiments, plus the statistics you need.',
spec:['1.1.1 Planning: designing experiments, identifying variables (independent, dependent, control), choosing apparatus and techniques, risk assessment','1.1.2 Implementing: using apparatus, recording results in tables with units, appropriate precision','1.1.3 Analysis: processing data, graphs, gradients and tangents, means, standard deviation, statistical tests (Student’s t-test, chi-squared, Spearman’s rank), significant figures','1.1.4 Evaluation: anomalies, accuracy, precision, repeatability, reproducibility, uncertainty and percentage error, limitations and improvements, validity of conclusions'],
pags:['pag12-1','pag4-1','pag3-1'],
pmt:[],
keys:['independent variable','dependent variable','control variable','control experiment|negative control','hypothesis','null hypothesis','risk assessment','accuracy|accurate','precision|precise','repeatable|repeatability','reproducible|reproducibility','valid|validity','anomalous|anomaly','random error','systematic error','uncertainty','percentage error','mean','standard deviation','t-test','chi-squared','Spearman','correlation','causation|causal','significance level|p = 0.05|0.05','degrees of freedom','critical value','tangent','gradient','line of best fit'],
notes:String.raw`
## Why practical skills matter
About 15% of the marks in every OCR Biology A paper test practical skills, and Paper 3 (Unified biology) is full of them. You will not be asked to do an experiment in the exam, but you will be asked to **plan** one, **spot** what is wrong with one, **process** its data and **judge** its conclusions. The ideas on this page apply to every topic, so come back to them whenever a question starts with “Suggest how…” or “Evaluate…”.

## 1. Planning an investigation
### Variables
Every experiment tests how one thing affects another.
- The **independent variable** is the one you change on purpose (e.g. temperature).
- The **dependent variable** is the one you measure (e.g. volume of oxygen per minute).
- **Control variables** are everything else that could affect the dependent variable. You keep them the same so that any change in the dependent variable is caused only by the independent variable.

In biology there are always many control variables, because living material varies. For an enzyme practical they include pH (use a **buffer**), enzyme concentration and volume, substrate concentration and volume, and time. For a plant practical they include light intensity, temperature, carbon dioxide concentration, the age and species of plant.

! When asked to “name a variable that should be controlled”, give one that would actually change the result, and say **how** you would control it: “keep the temperature at 30 °C using a thermostatically controlled water bath”.

### Controls
A **control experiment** shows that the result is caused by the independent variable and nothing else.
- A **negative control** is the same set-up without the key factor, where no effect is expected: boiled (denatured) enzyme instead of active enzyme, or glass beads instead of seeds in a respirometer.
- A **positive control** uses something known to give a result, to check the method works.

### Hypotheses and predictions
A **hypothesis** is a testable explanation, often written as a prediction: “as temperature increases up to 40 °C, the rate of reaction will increase, because molecules have more kinetic energy”. For statistics you also write a **null hypothesis**: “there is no significant difference (or correlation) between…”. Statistical tests always test the null hypothesis.

### Choosing apparatus and techniques
Pick apparatus with a suitable **resolution** (the smallest change it can detect) for the size of the measurement:
- a 10 cm³ measuring cylinder (±0.1 cm³) rather than a 100 cm³ one for small volumes, or a graduated pipette or syringe for even smaller volumes
- a colorimeter rather than judging colour by eye
- a data logger or gas syringe rather than counting bubbles
- a thermostatically controlled water bath rather than a beaker of warm water.

Also choose a **sensible range** of the independent variable (at least five values, e.g. 20, 30, 40, 50, 60 °C) and do **at least three repeats** at each value so you can spot anomalies and calculate a mean.

### Risk assessment
Identify each **hazard** (something that could cause harm), the **risk** (how likely and how serious) and a **precaution**. In biology this includes: microorganisms (aseptic technique, incubate at 25 °C), chemicals (eye protection for hydrogen peroxide, gloves for stains), sharp instruments (cut away from yourself onto a tile), hot water, electrical equipment near water, and the ethics of using living organisms (handle animals carefully, return them to their habitat, use the smallest number needed).

## 2. Implementing: recording results
- Draw the results table **before** you start. Independent variable in the first column, then the repeats, then the mean.
- Each column heading has the **quantity and unit** separated by a slash: “Temperature / °C”, “Time / s”. Units go in the heading only, never in the body of the table.
- Record every raw reading to the **same number of decimal places**, matching the resolution of the apparatus (a stopwatch read to 0.1 s gives 12.3, 15.0, not 15).
- Means are given to the same number of decimal places as the raw data (or one more).

## 3. Analysis: processing and presenting data
### Graphs
- **Line graph**: both variables continuous (e.g. rate against temperature). Independent on the x-axis.
- **Bar chart**: independent variable is categorical (e.g. species, type of sugar).
- **Histogram**: continuous data grouped into classes (e.g. frequency of leaf lengths), bars touching.
- **Scatter graph**: looking for a correlation between two variables.

A good graph uses more than half the grid, has labelled axes with units, plots points accurately as small crosses and has a smooth curve or straight line of best fit (do not join the dots point to point unless told). Range bars or standard deviation error bars show the spread of the repeats.

### Rates, gradients and tangents
A **rate** is a change per unit time, e.g. cm³ of O₂ per minute. From a straight line, rate = gradient = change in y ÷ change in x. From a curve, draw a **tangent** at the point you want and find its gradient. The **initial rate** is the tangent at time = 0, which is useful because conditions (substrate concentration) have not changed yet.

> Worked example: initial rate from a tangent
> A tangent drawn at t = 0 on a graph of oxygen volume against time passes through (0 s, 0 cm³) and (40 s, 12 cm³).
> Initial rate = 12 ÷ 40 = 0.30 cm³ s⁻¹.
> If a question uses rate = 1 ÷ time, a reaction taking 25 s has a rate of 1 ÷ 25 = 0.040 s⁻¹.

### Percentage change
$\%\text{ change} = \dfrac{\text{final}-\text{initial}}{\text{initial}}\times100$. This lets you compare samples that started at different sizes, such as potato cylinders in osmosis practicals.

### Mean and standard deviation
The **mean** is the sum of values divided by the number of values. The **range** is the highest minus the lowest. **Standard deviation** (SD) measures how spread out the data are around the mean:
$$s=\sqrt{\dfrac{\sum(x-\bar{x})^2}{n-1}}$$
A small SD means the repeats are close together (precise). About 68% of values in normally distributed data lie within one SD of the mean, and about 95% within two SDs. If the error bars (mean ± SD) of two groups overlap a lot, the difference between them is probably not significant; use a t-test to be sure.

> Worked example: standard deviation
> Heart rates: 70, 72, 74, 76, 78 bpm. Mean = 370 ÷ 5 = 74.
> Squared differences: 16, 4, 0, 4, 16. Sum = 40.
> s = √(40 ÷ 4) = √10 = 3.2 bpm.

### Choosing a statistical test
| Question you are asking | Data | Test |
| Is there a significant difference between two means? | Continuous data, two groups, roughly normal | Student’s t-test |
| Is there a significant correlation between two variables? | Paired measurements, at least 5 pairs (ideally 10+) | Spearman’s rank correlation |
| Do observed numbers differ significantly from expected? | Counts in categories (e.g. phenotypes) | Chi-squared |

All three work the same way:
1. Write the **null hypothesis** (no difference, no correlation, or no difference between observed and expected).
2. Calculate the test statistic.
3. Work out the **degrees of freedom**: t-test n₁ + n₂ − 2; chi-squared (number of categories − 1); Spearman’s uses n, the number of pairs.
4. Compare with the **critical value** at p = 0.05 (a 5% probability that the result is due to chance).
5. Conclude. For the t-test and Spearman’s, a value **greater than** the critical value means you **reject** the null hypothesis: the difference or correlation is significant. For chi-squared, a value **greater than** the critical value also means reject the null hypothesis: the observed results differ significantly from expected (e.g. the genes may be linked). If the value is smaller, accept the null hypothesis: any difference is due to chance.

$$t=\dfrac{|\bar{x}_1-\bar{x}_2|}{\sqrt{\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}}}\qquad r_s=1-\dfrac{6\sum d^2}{n(n^2-1)}\qquad \chi^2=\sum\dfrac{(O-E)^2}{E}$$

You are given these formulae and the critical value tables in the exam, but you must know when to use each test and how to state the conclusion.

> Worked example: Spearman’s rank
> 8 quadrats: light intensity and number of daisies. After ranking each variable (tied values share the mean rank), Σd² = 12.
> rₛ = 1 − (6 × 12) ÷ (8 × 63) = 1 − 72 ÷ 504 = 0.857.
> The critical value for n = 8 at p = 0.05 is 0.738. 0.857 > 0.738, so reject the null hypothesis: there is a significant positive correlation between light intensity and the number of daisies. It does not prove that light causes the change.

! **Correlation is not causation.** A significant correlation shows two things change together; it does not show that one causes the other. A third factor might cause both.

### Significant figures
Give a calculated answer to the same number of significant figures as the **least precise** data you used, and never round in the middle of a calculation. If the question says “give your answer to 2 significant figures”, you lose the mark if you do not.

## 4. Evaluation
### Key words (learn these exact meanings)
- **Accurate**: close to the true value.
- **Precise**: repeat readings are close to each other (small spread, small SD).
- **Repeatable**: the same person, using the same method and equipment, gets similar results.
- **Reproducible**: a different person, or a different method or equipment, gets similar results.
- **Valid**: the experiment measures what it claims to, because the control variables were controlled and a suitable method was used. A conclusion is valid if it is supported by the data.
- **Anomalous result**: a reading that does not fit the pattern. Identify it, suggest a reason (e.g. air bubble, timing error) and leave it out when calculating the mean.

### Errors
- **Random errors** cause readings to be spread around the true value in an unpredictable way: reaction time when starting a stopwatch, judging a colour change by eye, natural variation in living material. Reduce their effect by repeating and taking a mean.
- **Systematic errors** shift every reading the same way: a balance that reads 0.2 g too high (zero error), a thermometer that is miscalibrated, always reading the meniscus from above. Repeating does not help; recalibrate or change the method.

### Uncertainty and percentage error
The **uncertainty** of a reading is usually half the smallest division on the scale (for an analogue instrument) or the smallest division (for a digital one). When a measurement is the difference between two readings (e.g. a burette or a ruler measured from both ends) the uncertainty doubles.
$$\text{percentage error}=\dfrac{\text{uncertainty}}{\text{reading}}\times100$$

> Worked example: percentage error
> A 25 cm³ measuring cylinder has divisions of 0.5 cm³, so the uncertainty is ±0.25 cm³. Measuring 5.0 cm³ gives a percentage error of 0.25 ÷ 5.0 × 100 = 5%. Measuring 20.0 cm³ gives 1.25%. Larger measurements, or apparatus with smaller divisions (a pipette), reduce the percentage error.

### Improvements
Always be specific, and say **why** it is better:
- “Use a colorimeter to measure the colour, because judging by eye is subjective.”
- “Use a water bath to keep the temperature constant, because temperature affects enzyme activity.”
- “Use more temperatures between 30 and 50 °C to find the optimum more precisely.”
- “Repeat each concentration at least three times to identify anomalies and calculate a mean.”

? What is the difference between a repeatable and a reproducible result? :: Repeatable: the same person with the same method and equipment gets similar results. Reproducible: a different person, method or equipment gets similar results.
? Which statistical test would you use to see if the mean leaf length differs between two woodland sites? :: Student’s t-test, because you are comparing two means of continuous data.
? A t value of 1.6 is calculated; the critical value at p = 0.05 is 2.10. What do you conclude? :: 1.6 is less than 2.10, so accept the null hypothesis: there is no significant difference between the means; any difference is due to chance.
? Why is a negative control used in an enzyme experiment? :: Boiled enzyme shows that the reaction only happens with active enzyme, so the change is caused by the enzyme and not by something else in the set-up.
`,
mnem:[['I-D-C: “I Do Change” the independent variable','The <b>I</b>ndependent variable is the one <b>I</b> change; the <b>D</b>ependent variable is the <b>D</b>ata I collect; <b>C</b>ontrol variables are kept <b>C</b>onstant.'],['Pick the stats test: “Diff, Corr, Count”','Difference between two means → t-test. Correlation between two variables → Spearman’s rank. Counts compared with expected numbers → chi-squared.'],['Accurate = on target, precise = tight group','Picture darts: accurate darts cluster round the bullseye; precise darts cluster tightly together, even if they miss the bullseye.']]
});
S.addTopic({id:'1.2',mod:1,as:true,title:'Practical skills in the practical endorsement',short:'The 12 PAGs, CPAC competencies, and the techniques and apparatus you must be able to use.',
spec:['1.2.1 Practical skills: using apparatus and techniques safely (microscopy, dissection, sampling, aseptic technique, chromatography or electrophoresis, colorimetry or potometry, data loggers, qualitative tests)','1.2.1 Recording observations and using software to process data, researching and referencing sources','1.2.2 The practical endorsement: 12 practical activity groups (PAGs) assessed by the Common Practical Assessment Criteria (CPAC)'],
pags:['pag1-1','pag1-2','pag2-1','pag3-1','pag4-1','pag5-1','pag6-1','pag7-1','pag8-1','pag9-1','pag10-1','pag11-1','pag12-1'],
pmt:[['PMT PAG notes: microscopy','Notes/OCR-A/1-Practical-Skills-in-Biology/PAG 01 - Microscopy.pdf'],['PMT PAG notes: qualitative testing','Notes/OCR-A/1-Practical-Skills-in-Biology/PAG 09 - Qualitative Testing.pdf'],['PMT PAG notes: microbial techniques','Notes/OCR-A/1-Practical-Skills-in-Biology/PAG 07 - Microbial Techniques.pdf']],
keys:['practical endorsement','CPAC','PAG','aseptic technique','serial dilution','calibration|calibrate','graticule','stage micrometer','colorimeter','potometer','chromatography','Rf','electrophoresis','data logger','quadrat','transect','biological drawing','reference|referencing','risk assessment'],
notes:String.raw`
## What the practical endorsement is
Alongside your A level grade you receive a separate **Pass** or **Not classified** for the **practical endorsement**. Your teacher awards it after watching you carry out practical work across the two years. It is not part of the written exams, but the same practicals turn up in exam questions, and universities often ask for a Pass.

To pass you must show you meet the **Common Practical Assessment Criteria (CPAC)** across a minimum of 12 practicals that cover all 12 **practical activity groups (PAGs)**.

## The five CPAC competencies
1. **Follows written procedures**: carries out a method correctly.
2. **Applies investigative approaches and methods when using instruments and equipment**: chooses and uses apparatus correctly, identifies variables, adapts methods when needed.
3. **Safely uses a range of practical equipment and materials**: identifies hazards and takes precautions without being told.
4. **Makes and records observations**: records data accurately, to the right precision, in suitable tables.
5. **Researches, references and reports**: uses software to process data, cites sources, writes up findings.

## The 12 practical activity groups
| PAG | Activity | Typical practical in this app |
| 1 | Microscopy | Graticule calibration; root tip squash and mitotic index |
| 2 | Dissection | Heart; fish gills or insect tracheae |
| 3 | Sampling techniques | Quadrats and Simpson’s index; belt transects |
| 4 | Rates of enzyme-controlled reactions | Trypsin and temperature; catalase and substrate concentration |
| 5 | Colorimeter or potometer | Glucose calibration curve; transpiration rate |
| 6 | Chromatography or electrophoresis | TLC of leaf pigments; gel electrophoresis of DNA |
| 7 | Microbiological techniques | Aseptic technique, serial dilution and plate counts |
| 8 | Transport in and out of cells | Beetroot membrane permeability; water potential of potato |
| 9 | Qualitative testing | Benedict’s, iodine, biuret and emulsion tests |
| 10 | Investigation using a data logger or computer modelling | Respirometer; photosynthesis with an oxygen sensor |
| 11 | Investigation into the measurement of plant or animal responses | Heart rate and exercise; phototropism |
| 12 | Research skills | Planning from sources and referencing them |

Open the **Practicals** page for the full method, variables, safety, results and evaluation of each one.

## Techniques you must be able to describe
### Microscopy (PAG 1)
- Use a light microscope at low then high power; focus with coarse then fine focus; never use coarse focus at high power (you could crack the slide).
- Prepare temporary mounts: thin specimen, drop of water or stain, lower a coverslip at an angle to avoid air bubbles.
- Calibrate an **eyepiece graticule** with a **stage micrometer** at each magnification, then measure cells.
- Produce **biological drawings**: sharp pencil, clear single lines, no shading, proportions correct, labels with ruled lines that do not cross, a title and magnification.

### Serial dilution
Used for enzyme concentrations, glucose standards and bacterial counts. A **tenfold serial dilution**: transfer 1 cm³ of stock into 9 cm³ of water and mix (10⁻¹), then 1 cm³ of that into 9 cm³ of water (10⁻²), and so on. Each solution is one-tenth the concentration of the one before. A **linear dilution** (e.g. 2 cm³ stock + 8 cm³ water for 20%) gives evenly spaced concentrations.

> Worked example: making a dilution
> You need 20 cm³ of 0.25 mol dm⁻³ sucrose from a 1.00 mol dm⁻³ stock.
> Volume of stock = 0.25 ÷ 1.00 × 20 = 5.0 cm³. Add 15.0 cm³ of distilled water.

### Aseptic technique (PAG 7)
The aim is to stop unwanted microbes contaminating your culture and to stop the culture escaping. Disinfect the bench, work near a lit Bunsen (rising air carries microbes away), flame the loop and the necks of bottles, lift lids only slightly, tape lids with two strips (not sealed all round), incubate at 25 °C, and autoclave everything afterwards.

### Colorimetry (PAG 5)
A colorimeter shines light of one colour through a solution and measures how much is **absorbed** (absorbance) or **transmitted**. Choose a filter of the **complementary** colour to the solution (red filter for blue Benedict’s). Zero it with a blank (distilled water or reagent), then make a **calibration curve** from known concentrations and read unknowns from it.

### Chromatography (PAG 6)
Spot the sample on a pencil origin line, stand the paper or TLC plate in solvent below the line, cover, and remove when the solvent front nears the top. $R_f=\dfrac{\text{distance moved by solute}}{\text{distance moved by solvent}}$. Identify substances by comparing Rf values with known standards run in the same conditions.

### Sampling (PAG 3)
**Random sampling** (coordinates from random numbers) avoids bias when the habitat is uniform. **Systematic sampling** (line or belt transect) is used where there is a gradient, such as from a hedge into a field.

### Data loggers (PAG 10)
Sensors (temperature, oxygen, carbon dioxide, light, pH, heart rate) connected to a data logger take readings automatically at set intervals. Advantages: readings can be taken over long periods or very short intervals, there is no human reading error, and the data go straight into software to be graphed.

### Research skills (PAG 12)
Use more than one source, prefer peer-reviewed or reputable sources, check for bias and how recent they are, and reference each one consistently (author, year, title, publisher or journal, and the URL with the date accessed for websites).

? Why is an air bubble a problem under a coverslip, and how do you avoid it? :: It can be mistaken for a cell structure and blocks the view. Lower the coverslip at an angle with a mounted needle.
? Why must you recalibrate the graticule when you change objective? :: The graticule stays the same size in the eyepiece, but the specimen is magnified more, so each eyepiece division represents a different real length.
? Why are bacterial cultures incubated at 25 °C in school labs? :: To avoid growing human pathogens, which grow best near body temperature (37 °C).
`,
mnem:[['CPAC: “Follow, Apply, Safe, Record, Research”','The five competencies in order: Follows procedures, Applies investigative methods, Safely uses equipment, Records observations, Researches and references.'],['PAG 1–12: “My Dad Sells Rare Coloured Chalk; Many Teachers Quickly Draw Really Rarely”','Microscopy, Dissection, Sampling, Rates of enzymes, Colorimeter/potometer, Chromatography/electrophoresis, Microbiology, Transport in/out of cells, Qualitative tests, Data logger, Responses, Research.']]
});
S.addCards({
'1.1':{t:[['Independent variable','The variable that is deliberately changed by the experimenter.'],['Dependent variable','The variable that is measured; it changes in response to the independent variable.'],['Control variable','A variable kept constant so that it cannot affect the dependent variable.'],['Hypothesis','A testable explanation or prediction about the relationship between two variables.'],['Null hypothesis','A statement that there is no significant difference or correlation between the things being compared.'],['Accuracy','How close a measurement is to the true value.'],['Precision','How close repeated measurements are to each other (small spread).'],['Repeatable','The same experimenter using the same method and equipment gets similar results.'],['Reproducible','Similar results are obtained by a different experimenter or with a different method or equipment.'],['Validity','The extent to which an investigation measures what it is supposed to, with all other variables controlled.'],['Anomalous result','A result that does not fit the pattern of the rest of the data.'],['Random error','An unpredictable error that causes readings to vary around the true value; reduced by repeating and taking a mean.'],['Systematic error','An error that shifts every reading by the same amount in the same direction, such as a zero error.'],['Uncertainty','The range within which the true value is likely to lie; usually half the smallest division on an analogue scale.'],['Standard deviation','A measure of the spread of data about the mean.'],['Critical value','The value of a statistic that must be exceeded (at a chosen probability, usually p = 0.05) for a result to be significant.'],['Degrees of freedom','The number of values free to vary; used to choose the critical value (e.g. n − 1 categories for chi-squared, n₁ + n₂ − 2 for a t-test).'],['Correlation','A relationship in which two variables change together; it does not prove one causes the other.']],
 q:[['Which axis does the independent variable go on?','The x-axis (horizontal).'],['How do you find the initial rate from a curve?','Draw a tangent to the curve at time zero and calculate its gradient.'],['When do you use a bar chart rather than a line graph?','When the independent variable is categorical (discrete categories) rather than continuous.'],['What does p = 0.05 mean?','There is a 5% probability that the result happened by chance.'],['How do you reduce the effect of random errors?','Repeat the readings and calculate a mean (and use more precise apparatus).'],['How do you correct a systematic error?','Recalibrate the apparatus or change the method; repeating does not help.'],['State the formula for percentage error.','Percentage error = uncertainty ÷ reading × 100.'],['What test compares observed and expected numbers in categories?','The chi-squared test.'],['What test looks for a correlation between two variables?','Spearman’s rank correlation coefficient.'],['What test compares the means of two sets of data?','Student’s t-test.'],['How should column headings in a results table be written?','Quantity / unit, e.g. Temperature / °C, with no units in the body of the table.'],['What is a negative control?','A version of the experiment without the key factor (e.g. boiled enzyme), showing that the result is due to that factor.']],
 m:[{q:'A student measures 5.0 cm³ with a measuring cylinder that has an uncertainty of ±0.5 cm³. What is the percentage error?',o:['1%','5%','10%','20%'],a:2,e:'0.5 ÷ 5.0 × 100 = 10%.'},
  {q:'Which statistical test should be used to find out whether there is a correlation between soil pH and the number of plants of a species in a quadrat?',o:['Chi-squared test','Student’s t-test','Spearman’s rank correlation','Standard deviation'],a:2,e:'Spearman’s rank tests for a correlation between two variables measured in pairs.'},
  {q:'Repeat readings of 12.1, 12.2 and 12.1 s are obtained but the true value is 15.0 s. The readings are:',o:['accurate and precise','precise but not accurate','accurate but not precise','neither accurate nor precise'],a:1,e:'They are close together (precise) but far from the true value (not accurate): a sign of systematic error.'},
  {q:'A calculated t value is 3.4. The critical value at p = 0.05 is 2.1. Which conclusion is correct?',o:['Accept the null hypothesis: the difference is due to chance','Reject the null hypothesis: the difference between the means is significant','The two variables are correlated','The results are not valid'],a:1,e:'t is greater than the critical value, so the probability that the difference is due to chance is less than 5%.'},
  {q:'What are the degrees of freedom for a chi-squared test with four phenotype categories?',o:['2','3','4','5'],a:1,e:'Degrees of freedom = number of categories − 1 = 3.'},
  {q:'Which change would reduce the percentage error when measuring a volume of gas?',o:['Measure a smaller volume','Use apparatus with larger scale divisions','Collect gas for longer so a larger volume is measured','Repeat once more'],a:2,e:'A larger reading with the same uncertainty gives a smaller percentage error.'},
  {q:'Five values have a mean of 20 and the sum of (x − mean)² is 36. What is the standard deviation?',o:['1.8','2.7','3.0','9.0'],a:2,e:'s = √(36 ÷ (5 − 1)) = √9 = 3.0.'},
  {q:'Which is the best way to control temperature in an enzyme experiment?',o:['Do the experiment on the same day','Use a thermostatically controlled water bath','Use a thermometer','Use a buffer solution'],a:1,e:'A water bath keeps the temperature constant; a thermometer only measures it; a buffer controls pH.'}]},
'1.2':{t:[['Practical endorsement','A separate Pass or Not classified grade awarded by the teacher for competence in practical work across the course.'],['CPAC','Common Practical Assessment Criteria: the five competencies assessed for the practical endorsement.'],['Aseptic technique','Methods used to prevent contamination of cultures by unwanted microorganisms and to stop the culture escaping.'],['Serial dilution','A series of dilutions in which each solution is diluted by the same factor (e.g. tenfold) from the one before.'],['Calibration curve','A graph made from solutions of known concentration, used to find the concentration of an unknown.'],['Eyepiece graticule','A scale in the eyepiece of a microscope, with arbitrary units, which must be calibrated with a stage micrometer.'],['Stage micrometer','A slide with a scale of known divisions (usually 10 µm), used to calibrate an eyepiece graticule.'],['Rf value','Distance moved by a solute ÷ distance moved by the solvent front, in chromatography.'],['Random sampling','Choosing sample positions using random numbers so that every point has an equal chance of being chosen, avoiding bias.'],['Systematic sampling','Taking samples at regular intervals, e.g. along a transect, used where conditions change across a habitat.']],
 q:[['How many PAGs are there in OCR Biology A?','Twelve.'],['Why is a coverslip lowered at an angle?','To avoid trapping air bubbles.'],['What is the rule for labelling a biological drawing?','Ruled label lines that touch the structure, do not cross, and have labels outside the drawing.'],['Why work near a lit Bunsen burner when culturing microbes?','The rising hot air carries airborne microbes away from the culture.'],['Why should a Petri dish lid not be sealed all round with tape?','Sealing creates anaerobic conditions that could allow harmful anaerobic bacteria to grow.'],['Why is the origin line in chromatography drawn in pencil?','Ink would dissolve in the solvent and move up the paper.'],['What colour filter would you use in a colorimeter for a blue solution?','Red (the complementary colour), because a blue solution absorbs red light.'],['Give two advantages of a data logger.','Readings can be taken continuously or at very short or long intervals; no human reading error; data go straight into software.']],
 m:[{q:'A stage micrometer division is 10 µm. 25 eyepiece units line up with 5 micrometer divisions. What is one eyepiece unit worth?',o:['0.5 µm','2 µm','5 µm','50 µm'],a:1,e:'5 divisions × 10 µm = 50 µm. 50 ÷ 25 = 2 µm per eyepiece unit.'},
  {q:'1 cm³ of a culture is added to 9 cm³ of sterile water, mixed, and then 1 cm³ of this is added to another 9 cm³. What is the dilution of the second tube?',o:['10⁻¹','10⁻²','1 in 18','1 in 20'],a:1,e:'Each step is a tenfold dilution, so two steps give 10⁻².'},
  {q:'Which sampling method should be used to investigate how plant species change from the edge of a wood into a field?',o:['Random quadrats','A belt transect','Mark–release–recapture','A pitfall trap'],a:1,e:'A gradient in conditions needs systematic sampling along a transect.'},
  {q:'A pigment moved 3.6 cm while the solvent front moved 8.0 cm. What is its Rf value?',o:['0.22','0.45','2.2','4.4'],a:1,e:'3.6 ÷ 8.0 = 0.45.'}]}
});
S.addMemo({
 order:[{id:'ord-ttest',t:'1.1',title:'Carrying out a statistical test',steps:['Write a null hypothesis (no difference or no correlation)','Calculate the test statistic using the formula','Work out the degrees of freedom','Find the critical value at p = 0.05','Compare the calculated value with the critical value','Accept or reject the null hypothesis and state what that means for the biology']},
  {id:'ord-serial',t:'1.2',title:'Making a tenfold serial dilution',steps:['Label tubes 10⁻¹ to 10⁻⁵ and add 9 cm³ of distilled water to each','Transfer 1 cm³ of the stock solution into the first tube','Mix thoroughly','Using a clean pipette, transfer 1 cm³ from the first tube into the second','Repeat for each tube in turn','Each tube is now one-tenth the concentration of the one before']}],
 sort:[{id:'srt-error',t:'1.1',title:'Random or systematic error?',bins:['Random error','Systematic error'],items:[['Reaction time when starting a stopwatch',0],['Balance that reads 0.2 g with nothing on it',1],['Judging the end point of a colour change by eye',0],['Natural variation between leaves',0],['Thermometer that always reads 1 °C too high',1],['Always reading the meniscus from above',1],['Seeds of slightly different sizes',0],['Ruler with a worn end used from the 0 mark',1]]},
  {id:'srt-stats',t:'1.1',title:'Which statistical test?',bins:['Student’s t-test','Spearman’s rank','Chi-squared'],items:[['Is mean leaf area different in sun and shade?',0],['Is the number of limpets related to distance from the sea?',1],['Do the offspring phenotypes fit a 9:3:3:1 ratio?',2],['Do men and women have different mean reaction times?',0],['Is there a correlation between light intensity and the number of daisies?',1],['Are the observed numbers of red and white flowers what we expected?',2]]}],
 cloze:[{id:'cz-eval',t:'1.1',title:'Evaluation vocabulary',text:'A measurement close to the true value is [[accurate]]. Repeat readings that are close together are [[precise]]. If the same person gets similar results using the same method, the results are [[repeatable]]; if someone else gets similar results using a different method, they are [[reproducible]]. A result that does not fit the pattern is [[anomalous|an anomaly]]. Errors that make readings vary unpredictably are [[random]] errors and their effect is reduced by repeating and calculating a [[mean]]. Errors that shift every reading in the same direction are [[systematic]] errors. Percentage error equals the [[uncertainty]] divided by the reading, multiplied by 100.'}]
});
})();
