/* Full past papers hosted by Physics & Maths Tutor (PMT), and the course formulae.
   File names copied from PMT's OCR A Biology pages (Dec 2026). Some papers have an insert (figures or a resource). */
(function(){
const S=window.SPEC, u=S.u;
const sess=['June 2025','June 2024','June 2023','June 2022','Nov 2021','Nov 2020','June 2019','June 2018','June 2017','Specimen'];
const INS={'Paper-1':{'June 2017':'June 2017 IN.pdf','June 2018':'June 2018 IN .pdf','June 2022':'June 2022 IN.pdf','Nov 2021':'Nov 2021 IN.pdf'},'Paper-2':{'June 2018':'June 2018 IN.pdf'},'Paper-3':{'June 2017':'June 2017 IN.pdf','Specimen':'Specimen IN.pdf'}};
const A=p=>sess.map(s=>({s,qp:u(`Past-Papers/OCR-A/${p}/QP/${s} QP.pdf`),ms:u(`Past-Papers/OCR-A/${p}/MS/${s} MS.pdf`),ins:INS[p][s]?u(`Past-Papers/OCR-A/${p}/IN/${INS[p][s]}`):''}));
const asSess=['June 2025','June 2024','June 2023','June 2022','November 2021','November 2020','June 2019','June 2018','June 2017','June 2016','Specimen'];
const asIns=['June 2016','June 2018','June 2019','November 2020'];
const lv=s=>/^(June 201[678]|Specimen)$/.test(s)?'AS-Level':'AS-level';
const AS=n=>asSess.map(s=>({s,qp:u(`Past-Papers/OCR-A/AS-Paper-${n}/${s} QP - Paper ${n} OCR (A) Biology ${lv(s)}.pdf`),ms:u(`Past-Papers/OCR-A/AS-Paper-${n}/${s} MS - Paper ${n} OCR (A) Biology ${lv(s)}.pdf`),ins:n===2&&asIns.includes(s)?u(`Past-Papers/OCR-A/AS-Paper-2/${s} INS - Paper 2 OCR (A) Biology ${lv(s)}.pdf`):''}));
const PP='https://www.physicsandmathstutor.com/past-papers/a-level-biology/';
S.papers=[
 {id:'h420-1',code:'H420/01',name:'Biological processes',level:'A level',time:'2 h 15 min',marks:100,weight:'37%',mods:'Modules 1, 2, 3 and 5',fmt:'Section A: 15 multiple-choice questions (15 marks). Section B: structured and extended-response questions (85 marks).',page:PP+'ocr-a-paper-1/',items:A('Paper-1')},
 {id:'h420-2',code:'H420/02',name:'Biological diversity',level:'A level',time:'2 h 15 min',marks:100,weight:'37%',mods:'Modules 1, 2, 4 and 6',fmt:'Section A: 15 multiple-choice questions (15 marks). Section B: structured and extended-response questions (85 marks).',page:PP+'ocr-a-paper-2/',items:A('Paper-2')},
 {id:'h420-3',code:'H420/03',name:'Unified biology',level:'A level',time:'1 h 30 min',marks:70,weight:'26%',mods:'Modules 1 to 6',fmt:'Structured and extended-response questions that draw on the whole course, with lots of practical and data analysis.',page:PP+'ocr-a-paper-3/',items:A('Paper-3')},
 {id:'h020-1',code:'H020/01',name:'Breadth in biology',level:'AS',time:'1 h 30 min',marks:70,weight:'50% of AS',mods:'Modules 1 to 4',fmt:'Section A: 20 multiple-choice questions (20 marks). Section B: structured questions (50 marks).',page:PP+'ocr-a-paper-1-as/',items:AS(1)},
 {id:'h020-2',code:'H020/02',name:'Depth in biology',level:'AS',time:'1 h 30 min',marks:70,weight:'50% of AS',mods:'Modules 1 to 4',fmt:'Structured and extended-response questions, including practical skills.',page:PP+'ocr-a-paper-2-as/',items:AS(2)}
];
/* every equation in the course. given: printed in the exam when needed (otherwise learn it). */
S.formulae=[
 {t:'Microscopy',tex:'\\text{magnification}=\\dfrac{\\text{size of image}}{\\text{actual size}}',d:'Rearrange as I = A × M. Convert to the same units first: 1 mm = 1000 µm, 1 µm = 1000 nm.',topic:'2.1.1'},
 {t:'Eyepiece graticule',tex:'\\text{1 epu}=\\dfrac{\\text{stage micrometer length}}{\\text{number of eyepiece units}}',d:'Calibrate the graticule against a stage micrometer at each objective lens.',topic:'2.1.1'},
 {t:'Chromatography',tex:'R_f=\\dfrac{\\text{distance moved by solute}}{\\text{distance moved by solvent}}',d:'Measure both from the origin line. Rf has no unit and is always less than 1.',topic:'2.1.2'},
 {t:'Temperature coefficient',tex:'Q_{10}=\\dfrac{R_2}{R_1}',d:'R₂ = rate at (T + 10) °C, R₁ = rate at T °C. About 2 for enzyme reactions below the optimum.',topic:'2.1.4'},
 {t:'Rates',tex:'\\text{rate}=\\dfrac{\\text{change}}{\\text{time}}',d:'From a curve, the rate at a point is the gradient of the tangent there; the initial rate is the tangent at t = 0. Rate is also 1 ÷ time taken.',topic:'1.1'},
 {t:'Percentage change',tex:'\\%\\text{ change}=\\dfrac{\\text{new}-\\text{original}}{\\text{original}}\\times100',d:'Negative for a decrease. Used for mass change in osmosis practicals.',topic:'1.1'},
 {t:'Surface area to volume',tex:'\\text{SA:V}=\\dfrac{\\text{surface area}}{\\text{volume}}',d:'For a cube of side L: 6L² ÷ L³ = 6 ÷ L, so SA:V falls as size rises. For a sphere: 4πr² ÷ (4/3)πr³ = 3 ÷ r.',topic:'3.1.1'},
 {t:'Cardiac output',tex:'\\text{cardiac output}=\\text{heart rate}\\times\\text{stroke volume}',d:'Units: cm³ min⁻¹ = beats min⁻¹ × cm³ beat⁻¹.',topic:'3.1.2'},
 {t:'Heart rate from an ECG',tex:'\\text{heart rate}=\\dfrac{60}{\\text{time for one cardiac cycle (s)}}',d:'Measure R-wave to R-wave.',topic:'3.1.2'},
 {t:'Simpson’s index of diversity',tex:'D=1-\\sum\\left(\\dfrac{n}{N}\\right)^2',given:true,d:'n = number of one species, N = total of all species. D near 1: diverse, stable habitat. D near 0: dominated by a few species.',topic:'4.2.1'},
 {t:'Genetic diversity',tex:'\\text{proportion of polymorphic loci}=\\dfrac{\\text{number of polymorphic loci}}{\\text{total number of loci}}',d:'A polymorphic locus has two or more alleles.',topic:'4.2.1'},
 {t:'Respiratory quotient',tex:'RQ=\\dfrac{\\text{CO}_2\\text{ produced}}{\\text{O}_2\\text{ consumed}}',d:'Carbohydrate 1.0, protein about 0.9, lipid about 0.7. Above 1 means some anaerobic respiration.',topic:'5.2.2'},
 {t:'Chi-squared test',tex:'\\chi^2=\\sum\\dfrac{(O-E)^2}{E}',given:true,d:'Degrees of freedom = number of categories − 1. If χ² is below the critical value at p = 0.05, the difference is due to chance: accept the null hypothesis.',topic:'6.1.2'},
 {t:'Hardy–Weinberg',tex:'p+q=1\\qquad p^2+2pq+q^2=1',given:true,d:'p = frequency of the dominant allele, q = recessive allele. q² = frequency of homozygous recessive phenotype, so start from q² = √ of that.',topic:'6.1.2'},
 {t:'Bacterial growth',tex:'N=N_0\\times2^n',d:'N₀ = starting number, n = number of generations (divisions) = time ÷ generation time.',topic:'6.2.1'},
 {t:'Ecological efficiency',tex:'\\text{efficiency}=\\dfrac{\\text{biomass transferred}}{\\text{biomass intake}}\\times100',d:'Usually about 10% between trophic levels.',topic:'6.3.1'},
 {t:'Mark–release–recapture',tex:'N=\\dfrac{n_1\\times n_2}{m_2}',d:'n₁ = number marked first time, n₂ = number caught second time, m₂ = marked individuals recaught.',topic:'6.3.1'},
 {t:'Mean and standard deviation',tex:'s=\\sqrt{\\dfrac{\\sum(x-\\bar{x})^2}{n-1}}',given:true,d:'Standard deviation measures the spread of data about the mean. Overlapping mean ± SD bars suggest the difference may not be significant.',topic:'1.1'},
 {t:'Student’s t-test',tex:'t=\\dfrac{\\left|\\bar{x}_1-\\bar{x}_2\\right|}{\\sqrt{\\dfrac{s_1^2}{n_1}+\\dfrac{s_2^2}{n_2}}}',given:true,d:'Compares two means. Degrees of freedom = n₁ + n₂ − 2. t above the critical value at p = 0.05: the difference is significant.',topic:'1.1'},
 {t:'Spearman’s rank correlation',tex:'r_s=1-\\dfrac{6\\sum d^2}{n(n^2-1)}',given:true,d:'d = difference in ranks. rₛ runs from −1 to +1. Compare |rₛ| with the critical value for n pairs at p = 0.05.',topic:'1.1'}
];
S.units=['Length: 1 m = 1000 mm; 1 mm = 1000 µm; 1 µm = 1000 nm. Cells are measured in µm, organelles and viruses in nm.','Volume: 1 dm³ = 1000 cm³; concentration in mol dm⁻³ or g dm⁻³; a 1% solution is 1 g per 100 cm³.','Rate units: something per unit time, such as cm³ min⁻¹ or mm s⁻¹. Always give a unit with a rate.','Energy: kJ; productivity in kJ m⁻² year⁻¹ or g m⁻² year⁻¹.','Water potential: kPa, with pure water at 0 kPa and every solution negative.','Significant figures: give answers to the same number of s.f. as the least precise data; never round in the middle of a calculation.'];
})();
