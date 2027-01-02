/* كل مادة تعرض ما أُرسل لها فقط، بدون أي إضافة.
   محاضرة: {id:'المادة-اسم', t:'العنوان', dir:'lectures/المجلد', n:عدد الصفحات, h:ارتفاع الصورة لعرض 1600, no:رقمها في جدول المقرر} والترتيب يكون تلقائيًا حسب no، والصور p-01.jpg وهكذا
   groups: أزرار الأجهزة بترتيب الجدول، و nos أرقام محاضراتها. المحاضرة تدخل جهازها تلقائيًا حسب no.
   رابط أو نص: {t:'العنوان', url:'اختياري', p:'اختياري'} */
window.SITE = [
{ id:'anatomy', name:'Anatomy', groups:[
  {id:'anatomy-general', t:'General Anatomy', nos:[1,2,3,4]},
  {id:'anatomy-nervous', t:'Body fluid and Nervous system', nos:[5,6,7,8,9,10,11,12,13,14,15,16,17]},
  {id:'anatomy-muscle', t:'Muscle Physiology', nos:[18,19,20]},
  {id:'anatomy-endocrine', t:'Endocrine system', nos:[21,22,23,24]},
  {id:'anatomy-reproductive', t:'Reproductive system', nos:[25,26,27,28]},
  {id:'anatomy-cardiovascular', t:'Cardiovascular system', nos:[29,30,31,32,33]},
  {id:'anatomy-digestive', t:'Digestive system', nos:[34,35,36,42,43,44,45]},
  {id:'anatomy-respiratory', t:'Respiratory system', nos:[37,38,39,40,41]},
  {id:'anatomy-renal', t:'Renal System and Acid/Base', nos:[46,47,48,49,50,51,52]}
], items:[
  {id:'anatomy-l44', t:"GI Lecture 3", dir:'lectures/l44', n:15, h:1200, no:44},
  {id:'anatomy-l43', t:"GI Lecture 2", dir:'lectures/l43', n:23, h:1200, no:43},
  {id:'anatomy-l28', t:"Fertilization, pregnancy, parturition and lactation", dir:'lectures/l28', n:10, h:1200, no:28},
  {id:'anatomy-l26', t:"Reproductive Physiology: Male and Female", dir:'lectures/l26', n:28, h:1200, no:26},
  {id:'anatomy-l24', t:"Plasma Calcium & Phosphate Regulation", dir:'lectures/l24', n:6, h:1200, no:24},
  {id:'anatomy-l21', t:"Endocrine Physiology", dir:'lectures/l21', n:69, h:1200, no:21},
  {id:'anatomy-l20', t:"Contraction and Relaxation of Smooth Muscle Cells", dir:'lectures/l20', n:18, h:1200, no:20},
  {id:'anatomy-l19', t:"Contraction and Relaxation of Cardiac Muscle Cells", dir:'lectures/l19', n:18, h:1200, no:19},
  {id:'anatomy-l18', t:"Contraction of skeletal muscle cells", dir:'lectures/l18', n:19, h:1200, no:18},
  {id:'anatomy-l17', t:"Barriers of CNS", dir:'lectures/l17', n:22, h:1200, no:17},
  {id:'anatomy-l16', t:"Thermoregulation", dir:'lectures/l16', n:18, h:1200, no:16},
  {id:'anatomy-l15', t:"Voluntary Movement", dir:'lectures/l15', n:13, h:1200, no:15},
  {id:'anatomy-l11', t:"Synaptic transmission", dir:'lectures/l11', n:19, h:1200, no:11},
  {id:'anatomy-l10', t:"Nerve conduction", dir:'lectures/l10', n:33, h:1200, no:10},
  {id:'anatomy-body-fluids', t:"Body Fluids", dir:'lectures/body-fluids', n:18, h:900, no:5},
  {id:'anatomy-l46', t:"Anatomy of the urinary system", dir:'lectures/l46', n:20, h:900, no:46},
  {id:'anatomy-l37', t:"Anatomy of the respiratory system", dir:'lectures/l37', n:16, h:900, no:37},
  {id:'anatomy-l25', t:"Male and female reproductive system", dir:'lectures/l25', n:43, h:900, no:25},
  {id:'anatomy-l09', t:"Autonomic nervous system", dir:'lectures/l09', n:21, h:1200, no:9},
  {id:'anatomy-l07', t:"Meninges and ventricles", dir:'lectures/l07', n:26, h:900, no:7},
  {id:'anatomy-l02', t:"Connective tissue and microscopic structure of muscle tissues", dir:'lectures/l02', n:40, h:900, no:2},
  {id:'anatomy-l51', t:"Acid base balance and disorders", dir:'lectures/l51', n:21, h:1200, no:51},
  {id:'anatomy-l50', t:"Regulation of Body Water", dir:'lectures/l50', n:16, h:1200, no:50},
  {id:'anatomy-l49', t:"Renal Tubular Transport Mechanisms", dir:'lectures/l49', n:14, h:1200, no:49},
  {id:'anatomy-l48', t:"Glomerular Filtration", dir:'lectures/l48', n:14, h:1200, no:48},
  {id:'anatomy-l47', t:"Introduction to Renal Physiology", dir:'lectures/l47', n:12, h:1200, no:47},
  {id:'anatomy-l42', t:"GI Lecture 1", dir:'lectures/l42', n:5, h:1132, no:42},
  {id:'anatomy-l29', t:"Anatomy of the Heart", dir:'lectures/l29', n:26, h:900, no:29},
  {id:'anatomy-l03', t:"Histology of bone and skin", dir:'lectures/l03', n:8, h:2263, no:3},
  {id:'anatomy-l36', t:"Histology of the Pancreas, Liver and Gallbladder", dir:'lectures/l36', n:23, h:1132, no:36},
  {id:'anatomy-l35', t:"Histology of Salivary glands, Stomach, Intestine", dir:'lectures/l35', n:8, h:1132, no:35},
  {id:'anatomy-l06', t:"Organization of nervous system and structure of nervous tissue", dir:'lectures/l06', n:10, h:2263, no:6},
  {id:'anatomy-l41', t:"Tissue hypoxia and control of breathing", dir:'lectures/l41', n:16, h:1200, no:41},
  {id:'anatomy-l40', t:"Pulmonary circulation and blood gas transport", dir:'lectures/l40', n:15, h:1200, no:40},
  {id:'anatomy-l39', t:"Pulmonary function tests, ventilation and alveolar gas exchange", dir:'lectures/l39', n:19, h:1200, no:39},
  {id:'anatomy-l33', t:"Arterial blood pressure", dir:'lectures/l33', n:15, h:1200, no:33},
  {id:'anatomy-l32', t:"Blood flow", dir:'lectures/l32', n:27, h:1200, no:32},
  {id:'anatomy-l31', t:"Excitation of the heart and Electrocardiography", dir:'lectures/l31', n:23, h:1200, no:31},
  {id:'anatomy-l30', t:"The cardiac pump", dir:'lectures/l30', n:20, h:1200, no:30},
  {id:'anatomy-lymphatic-system', t:"Anatomy of the Lymphatic System", dir:'lectures/lymphatic-system', n:14, h:2263, no:4},
  {id:'anatomy-mechanics-of-breathing', t:'Mechanics of breathing', dir:'lectures/mechanics-of-breathing', n:21, h:1200, no:38, org:'organized/mechanics-of-breathing/'},
  {id:'anatomy-planes-terminologies', t:'Anatomical planes and terminologies', dir:'lectures/anatomical-planes', n:24, h:900, no:1, org:'organized/anatomical-planes/'}
] },
/* FF2 = Formulation Fundamentals II (1130-107). الجدول الأحدث عندنا 2022-2023: 26 محاضرة بالترتيب:
   intro 1 -> Colloids 2 -> Suspensions 3 -> Suppositories 3 -> Semisolid 3 -> Powders 2 -> Granules 2 -> Tablets 4 -> Capsules 4 -> Sterile products 2.
   (جدول 2021-2022 كان فيه Emulsions بدل Colloids و Sterile بعد Suspensions؛ انشالت Emulsions.)
   أرقام no فيها فراغات مقصودة لمكان الناقص: 0 intro، 18-19 Granules، 24-27 Capsules، 28-29 Sterile. الترتيب يتعدل مع كل محاضرة جديدة.
   Powders (Maitham Bahman, ملفات May 2022): Micromeritics 6 May -> Powders I 8 May -> Powders II 12 May؛ Micromeritics مو مذكورة بالجدول كمحاضرة (بس كلاب) والاستنتاج إنها أول جزء Powders. */
{ id:'ff2', name:'FF2', items:[
  {id:'ff2-colloids-1', t:'Disperse Systems: Colloids (Part 1)', dir:'lectures/ff2-colloids-1', n:37, h:1200, no:1, org:'organized/ff2-colloids-1/'},
  {id:'ff2-colloids-2', t:'Disperse Systems: Colloids (Part 2)', dir:'lectures/ff2-colloids-2', n:16, h:1200, no:2},
  {id:'ff2-suspensions-1', t:'Pharmaceutical Suspensions (Part 1)', dir:'lectures/ff2-suspensions-1', n:23, h:1200, no:6},
  {id:'ff2-suspensions-2', t:'Pharmaceutical Suspensions (Part 2)', dir:'lectures/ff2-suspensions-2', n:28, h:1200, no:7},
  {id:'ff2-suppositories', t:'Suppository Dosage Form', dir:'lectures/ff2-suppositories', n:46, h:1200, no:11},
  {id:'ff2-topical', t:'Topical Dosage Forms', dir:'lectures/ff2-topical', n:52, h:1200, no:14},
  {id:'ff2-micromeritics', t:'Micromeritics', dir:'lectures/ff2-micromeritics', n:76, h:900, no:15},
  {id:'ff2-powders-1', t:'Powders I', dir:'lectures/ff2-powders-1', n:61, h:900, no:16},
  {id:'ff2-powders-2', t:'Powders II', dir:'lectures/ff2-powders-2', n:56, h:900, no:17},
  {id:'ff2-tablets-1', t:'Tablets: Manufacture & Quality Control (Part I)', dir:'lectures/ff2-tablets-1', n:23, h:1200, no:20},
  {id:'ff2-tablets-qc', t:'Types and Quality Control of Tablets', dir:'lectures/ff2-tablets-qc', n:30, h:1200, no:21}
] },
/* Pharmaceutical Chemistry = Pharmaceutical Chemistry Fundamentals (1120-105), 4 credit (3+1)، المنسق Prof. Oludotun Phillips.
   الترتيب (no) حسب جدول 2025-2026 (المعدل 13 April 2026)، 10 Sessions:
   Intro (2 Feb) -> S1 Enzymes involved in drug metabolism (Al-Hasawi) -> S2 Physicochemical properties & drug receptor interactions + stereochemistry (Al-Hasawi)
   -> S3 Functional groups: hydrocarbons/alkyl halides 23 Feb، alcohols/phenols/ethers/thioethers 2 Mar، amines/nitro 4 Mar، aldehydes/ketones/carboxylic acids 9 Mar (Al-Rushaid)
   -> S4 Partition coefficient, solubility, stability 11+16 Mar (Al-Rushaid) -> S5 Carboxylic acid derivatives, amino acids & peptides (Phillips) -> S6 Heterocycles (Phillips)
   -> S7 Drug latentiation and prodrugs (Phillips) -> S8 Separation techniques -> S9 Chromatographic techniques -> S10 Instrumental Analysis UV/Vis-IR (Hemdan).
   عندنا: intro + S1 + S2 (slides) و S3 + S4 (study guide solutions). الناقص: S5 إلى S10 (أرقام no من 9 وفوق محجوزة لهم). Midterm 9 Apr، Lab final 14 May 2026. */
{ id:'chemistry', name:'Pharmaceutical Chemistry', items:[
  {id:'chem-intro', t:'Introduction', dir:'lectures/chem-intro', n:19, h:1066, no:1, org:'organized/chem-intro/'},
  {id:'chem-sg-hydrocarbons', t:'Hydrocarbons & Alkyl Halides (Study Guide)', dir:'lectures/chem-sg-hydrocarbons', n:12, h:2071, no:4},
  {id:'chem-sg-phenols-alcohols', t:'Phenols, Alcohols, Thiols, Thioethers (Study Guide)', dir:'lectures/chem-sg-phenols-alcohols', n:18, h:2071, no:5},
  {id:'chem-sg-nitrogen', t:'Nitrogen Containing Functional Groups (Study Guide)', dir:'lectures/chem-sg-nitrogen', n:10, h:2071, no:6},
  {id:'chem-sg-carbonyl', t:'Carbonyl Containing Functional Groups (Study Guide)', dir:'lectures/chem-sg-carbonyl', n:16, h:2071, no:7},
  {id:'chem-sg-partition-coefficient', t:'Partition Coefficient & Predicting Water Solubility (Study Guide)', dir:'lectures/chem-sg-partition-coefficient', n:16, h:2071, no:8},
  {id:'chem-physicochemical', t:'Physicochemical Properties of Drugs in Relation to Biological Effects', dir:'lectures/chem-physicochemical', n:92, h:1200, no:3},
  {id:'chem-enzymes-metabolism', t:'Enzymes Involved in Drug Metabolism', dir:'lectures/chem-enzymes-metabolism', n:50, h:900, no:2, org:'organized/chem-enzymes-metabolism/'}
] },
/* Microbiology (كود المقرر على السلايدات: 108، الدكتوره Dr. Omamah Alfarisi): ما عندنا جدول المقرر، فالترتيب (no) مستنتج من تاريخ كل ملف وتسلسل المواضيع، ويتعدل إذا وصل الجدول أو محاضرات جديدة.
   24 Mar 2026 Intro -> 30 Mar Gram+ ثم Gram- -> 6 Apr Anaerobic/Atypical -> 20 Apr Viruses I -> 27 Apr Viruses II -> 4 May Fungi -> 11 May Protozoa & Helminths */
{ id:'microbiology', name:'Microbiology', items:[
  {id:'micro-intro-microbiology', t:'Introduction to Microbiology', dir:'lectures/micro-intro-microbiology', n:32, h:900, no:1, org:'organized/micro-intro-microbiology/'},
  {id:'micro-gram-positive', t:'Gram Positive Bacteria', dir:'lectures/micro-gram-positive', n:19, h:900, no:2},
  {id:'micro-gram-negative', t:'Gram Negative Bacteria', dir:'lectures/micro-gram-negative', n:18, h:900, no:3},
  {id:'micro-anaerobic-atypical', t:'Anaerobic Bacteria & Atypical Bacteria', dir:'lectures/micro-anaerobic-atypical', n:27, h:900, no:4},
  {id:'micro-viruses-1', t:'Viruses I', dir:'lectures/micro-viruses-1', n:30, h:900, no:5},
  {id:'micro-viruses-2', t:'Viruses II', dir:'lectures/micro-viruses-2', n:27, h:900, no:6},
  {id:'micro-fungi', t:'Fungi', dir:'lectures/micro-fungi', n:22, h:900, no:7},
  {id:'micro-protozoa-helminths', t:'Clinical Parasitology: Protozoa & Helminths', dir:'lectures/micro-protozoa-helminths', n:30, h:900, no:8}
] }
];
window.EXT='webp';
