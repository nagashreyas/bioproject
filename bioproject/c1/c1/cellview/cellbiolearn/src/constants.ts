import { CellData, Note, QuizQuestion, FailureEffect } from './types';

export const ANIMAL_CELL: CellData = {
  type: 'animal',
  organelles: [
    {
      id: 'nucleus',
      name: 'Nucleus',
      description: 'The control center of the cell, containing genetic material (DNA). It controls all cell activities.',
      position: [0, 0, 0],
      color: '#7c5fff'
    },
    {
      id: 'mitochondria',
      name: 'Mitochondria',
      description: 'The powerhouse of the cell, where ATP (energy) is produced through cellular respiration.',
      position: [1.8, -0.5, 1.2],
      color: '#ff6b6b'
    },
    {
      id: 'golgi',
      name: 'Golgi Apparatus',
      description: 'Modifies, sorts, and packages proteins and lipids for secretion or delivery to other organelles.',
      position: [-1.5, -1.2, 0.8],
      color: '#ffa94d'
    },
    {
      id: 'er',
      name: 'Rough Endoplasmic Reticulum',
      description: 'A membrane network studded with ribosomes that synthesises and folds proteins.',
      position: [0.5, -1.8, -0.5],
      color: '#ffd166'
    },
    {
      id: 'smoothEr',
      name: 'Smooth Endoplasmic Reticulum',
      description: 'A tubular membrane network without ribosomes; makes lipids and detoxifies chemicals.',
      position: [-0.6, -1.4, 1.5],
      color: '#ffb86b'
    },
    {
      id: 'ribosome',
      name: 'Ribosomes',
      description: 'Tiny particles of RNA and protein that assemble amino acids into proteins.',
      position: [1.4, 1.0, -1.4],
      color: '#ffe066'
    },
    {
      id: 'peroxisome',
      name: 'Peroxisome',
      description: 'Breaks down fatty acids and detoxifies hydrogen peroxide using oxidative enzymes.',
      position: [-1.7, -0.2, 1.4],
      color: '#fcc419'
    },
    {
      id: 'centrosome',
      name: 'Centrosome',
      description: 'A pair of perpendicular centrioles that organise microtubules during cell division.',
      position: [0.1, 1.9, 1.3],
      color: '#a5d8ff'
    },
    {
      id: 'cytoskeleton',
      name: 'Cytoskeleton',
      description: 'A network of microtubules and filaments that gives the cell shape and enables transport.',
      position: [1.7, -1.3, -1.0],
      color: '#74c0fc'
    },
    {
      id: 'lysosome',
      name: 'Lysosome',
      description: 'Contains digestive enzymes to break down waste materials and cellular debris.',
      position: [-1.8, 1.5, -0.5],
      color: '#e056fd'
    },
    {
      id: 'vesicle-1',
      name: 'Vesicle',
      description: 'Small membrane-bound sacs that move products into, out of, and within a cell.',
      position: [1.2, 1.8, 0.5],
      color: '#dfe6e9'
    },
    {
      id: 'vesicle-2',
      name: 'Vesicle',
      description: 'Small membrane-bound sacs that move products into, out of, and within a cell.',
      position: [-0.8, -1.5, -1.5],
      color: '#b2bec3'
    },
    {
      id: 'vesicle-3',
      name: 'Vesicle',
      description: 'Small membrane-bound sacs that move products into, out of, and within a cell.',
      position: [2.2, 0.2, -0.8],
      color: '#dfe6e9'
    }
  ]
};

export const PLANT_CELL: CellData = {
  type: 'plant',
  organelles: [
    // Plants typically lack centrosomes — filter that out from the shared list
    ...ANIMAL_CELL.organelles.filter((o) => o.id !== 'centrosome'),
    {
      id: 'plasmodesmata',
      name: 'Plasmodesmata',
      description: 'Tiny channels through the cell wall that connect neighbouring plant cells.',
      position: [0, 2.6, 0],
      color: '#a9e34b'
    },
    {
      id: 'chloroplast',
      name: 'Chloroplast',
      description: 'The site of photosynthesis, converting light energy into chemical energy (glucose).',
      position: [1.8, 1.2, 0],
      color: '#51cf66'
    },
    {
      id: 'vacuole',
      name: 'Large Central Vacuole',
      description: 'Stores water, nutrients, and waste products; maintains turgor pressure in plant cells.',
      position: [-1, 0.5, -1.5],
      color: '#74c0fc'
    },
    {
      id: 'cellwall',
      name: 'Cell Wall',
      description: 'A rigid outer layer made of cellulose that provides structural support and protection.',
      position: [0, 0, -2.5],
      color: '#69db7c'
    }
  ]
};

/* ============================================================
   NEURON — soma, dendrites, axon, myelin, nodes, terminals
   ============================================================ */
export const NEURON_CELL: CellData = {
  type: 'neuron',
  organelles: [
    {
      id: 'neuron-soma',
      name: 'Soma (Cell Body)',
      description: 'The main body of the neuron. Houses the nucleus and most organelles, and integrates incoming electrical signals from the dendrites.',
      position: [-3.0, 0, 0],
      color: '#7fe8ff'
    },
    {
      id: 'neuron-dendrites',
      name: 'Dendrites',
      description: 'Branching extensions that receive electrical signals from other neurons and pass them toward the cell body.',
      position: [-4.6, 0.7, 0],
      color: '#a06cff'
    },
    {
      id: 'neuron-axon',
      name: 'Axon',
      description: 'A long, slender projection that carries electrical impulses (action potentials) away from the soma to other cells.',
      position: [-1.0, 0, 0],
      color: '#9adfff'
    },
    {
      id: 'neuron-myelin',
      name: 'Myelin Sheath',
      description: 'A fatty insulating layer wrapped around the axon by glial cells. Dramatically speeds up signal conduction.',
      position: [1.0, 0, 0],
      color: '#fff4d6'
    },
    {
      id: 'neuron-node',
      name: 'Node of Ranvier',
      description: 'Small unmyelinated gaps between myelin segments where the action potential is regenerated — enables fast saltatory conduction.',
      position: [2.3, 0, 0],
      color: '#ffd166'
    },
    {
      id: 'neuron-terminal',
      name: 'Axon Terminals',
      description: 'Bulb-shaped endings that release neurotransmitters into the synapse to communicate with the next cell.',
      position: [3.7, 0, 0],
      color: '#ffa94d'
    }
  ]
};

/* ============================================================
   RED BLOOD CELL — biconcave, no nucleus, full of hemoglobin
   ============================================================ */
export const RBC_CELL: CellData = {
  type: 'rbc',
  organelles: [
    {
      id: 'rbc-hemoglobin',
      name: 'Hemoglobin',
      description: 'Iron-containing protein that fills the cytoplasm — binds oxygen in the lungs and releases it in tissues. Gives blood its red colour.',
      position: [0, 0, 0],
      color: '#ff4d4d'
    },
    {
      id: 'rbc-membrane',
      name: 'Plasma Membrane',
      description: 'Highly flexible lipid bilayer that lets the RBC squeeze through tiny capillaries without breaking.',
      position: [1.7, 0.2, 0],
      color: '#ffa8a8'
    },
    {
      id: 'rbc-spectrin',
      name: 'Spectrin Cytoskeleton',
      description: 'A protein mesh just under the membrane that gives the red cell its biconcave shape and elasticity.',
      position: [-1.7, 0.2, 0],
      color: '#ffc9c9'
    }
  ]
};

/* ============================================================
   WHITE BLOOD CELL — multi-lobed nucleus, granules, pseudopodia
   ============================================================ */
export const WBC_CELL: CellData = {
  type: 'wbc',
  organelles: [
    {
      id: 'wbc-nucleus',
      name: 'Multi-lobed Nucleus',
      description: 'A nucleus split into 3–5 connected lobes — characteristic of neutrophils. The flexible shape lets the cell squeeze through tissues.',
      position: [0, 0, 0],
      color: '#7c5fff'
    },
    {
      id: 'wbc-granules',
      name: 'Granules',
      description: 'Membrane-bound packets full of antimicrobial enzymes and proteins, released to attack invading microbes.',
      position: [1.5, -0.6, 0.3],
      color: '#e056fd'
    },
    {
      id: 'wbc-pseudopod',
      name: 'Pseudopodia',
      description: 'Temporary arm-like extensions of the cell membrane used for crawling and engulfing pathogens (phagocytosis).',
      position: [-2.1, 1.6, 0.4],
      color: '#74c0fc'
    },
    {
      id: 'wbc-mitochondria',
      name: 'Mitochondria',
      description: 'Energy generators that fuel the WBC during chasing, engulfing and killing pathogens.',
      position: [-1.6, -0.9, 1.0],
      color: '#ff6b6b'
    }
  ]
};

/* ============================================================
   STEM CELL — large nucleus, few mitochondria, undifferentiated
   ============================================================ */
export const STEM_CELL: CellData = {
  type: 'stem',
  organelles: [
    {
      id: 'stem-nucleus',
      name: 'Large Nucleus',
      description: 'A prominent nucleus packed with active chromatin and large nucleoli — reflects the high gene activity needed to keep all options open.',
      position: [0, 0.2, 0],
      color: '#7c5fff'
    },
    {
      id: 'stem-mitochondria',
      name: 'Mitochondria',
      description: 'Few and small in undifferentiated stem cells; they rely more on glycolysis than mature cells do.',
      position: [1.2, -0.7, 0.4],
      color: '#ff6b6b'
    },
    {
      id: 'stem-membrane',
      name: 'Plasma Membrane',
      description: 'Carries surface markers (e.g. CD34, OCT4) that identify the cell as pluripotent or multipotent.',
      position: [0, -1.6, 1.0],
      color: '#ffa8a8'
    }
  ]
};

/* ============================================================
   CANCER CELL — atypical nucleus, blebs, disorganised cytoskeleton
   ============================================================ */
export const CANCER_CELL: CellData = {
  type: 'cancer',
  organelles: [
    {
      id: 'cancer-nucleus',
      name: 'Atypical Nucleus',
      description: 'Enlarged, irregular and packed with multiple nucleoli — a hallmark of cancer seen on biopsy slides.',
      position: [0, 0.4, 0],
      color: '#9b6bff'
    },
    {
      id: 'cancer-mitochondria',
      name: 'Excess Mitochondria',
      description: 'Cancer cells often have more (and hyperactive) mitochondria to fuel rapid, uncontrolled growth.',
      position: [1.5, -0.8, 0.5],
      color: '#ff6b6b'
    },
    {
      id: 'cancer-bleb',
      name: 'Membrane Blebs',
      description: 'Bubble-like protrusions caused by a disorganised cytoskeleton — help the cell migrate and invade tissue.',
      position: [-2.1, 1.6, 0.4],
      color: '#ffa8a8'
    },
    {
      id: 'cancer-cytoskeleton',
      name: 'Disorganised Cytoskeleton',
      description: 'Cancer cells lose their orderly internal scaffold, allowing them to change shape and metastasise.',
      position: [-1.5, -1.0, 0.8],
      color: '#74c0fc'
    }
  ]
};

/* ============================================================
   FAILURE EFFECTS — what happens if this part dies / is destroyed
   ============================================================ */
export const FAILURE_EFFECTS: Record<string, FailureEffect> = {
  // ---- Animal / Plant shared ----
  nucleus: {
    title: 'Loss of the Nucleus',
    cell: 'Without DNA instructions the cell can no longer make new proteins. It stops dividing, ages quickly and dies within hours.',
    tissue: 'Tissues that depend on constant cell renewal (skin, gut lining) start to thin and break down.',
    organ: 'Organs lose their working population of cells; function drops sharply.',
    organism: 'Equivalent to widespread cell death — fatal if it affects vital organs.',
    example: 'Mature red blood cells lack a nucleus, which is why they only live ~120 days.',
  },
  mitochondria: {
    title: 'Loss of Mitochondria',
    cell: 'ATP production crashes. The cell switches to inefficient anaerobic glycolysis and quickly runs out of energy.',
    tissue: 'High-energy tissues (muscle, brain) weaken first as cells stop contracting and firing.',
    organ: 'Heart, brain and skeletal muscles fail to perform — fatigue, weakness, organ failure.',
    organism: 'Mitochondrial diseases (e.g. Leigh syndrome) cause severe muscle and neurological problems and can be fatal.',
  },
  golgi: {
    title: 'Loss of the Golgi Apparatus',
    cell: 'Proteins are no longer modified, sorted or shipped. They pile up inside the ER.',
    tissue: 'Secretory tissues (mucus, hormones, enzymes) stop releasing their products.',
    organ: 'Glands such as the pancreas and salivary glands become non-functional.',
    organism: 'Loss of digestive enzymes, hormones and immune secretions — the body cannot communicate or digest properly.',
  },
  er: {
    title: 'Loss of the Rough ER',
    cell: 'No new membrane or secretory proteins are made. Misfolded proteins accumulate and trigger cell death.',
    tissue: 'Tissues that secrete a lot (liver, pancreas, plasma cells) fail.',
    organ: 'Liver detoxification, pancreatic insulin and antibody production all collapse.',
    organism: 'Severe metabolic, immune and digestive problems — diabetes-like and immune-deficient symptoms.',
  },
  smoothEr: {
    title: 'Loss of the Smooth ER',
    cell: 'Lipid synthesis stops, calcium is no longer stored, and toxins are no longer broken down.',
    tissue: 'Liver tissue cannot detoxify drugs; muscle tissue cannot release calcium for contraction.',
    organ: 'Liver and muscles malfunction — drug toxicity rises and muscles cannot contract properly.',
    organism: 'Impaired detoxification, weakened muscles and reduced steroid hormone production.',
  },
  ribosome: {
    title: 'Loss of Ribosomes',
    cell: 'No proteins can be built — the cell quickly runs out of every enzyme and structural protein and dies.',
    tissue: 'All tissues collapse since every cell type needs constant protein production.',
    organ: 'Universal organ failure.',
    organism: 'Antibiotics like tetracycline kill bacteria by blocking their ribosomes — losing yours would be lethal within hours.',
  },
  peroxisome: {
    title: 'Loss of Peroxisomes',
    cell: 'Toxic hydrogen peroxide and very-long-chain fatty acids build up inside the cell.',
    tissue: 'Brain and liver tissues — which depend on these reactions — start to fail first.',
    organ: 'Brain and liver suffer the most damage; nerves lose their myelin coating.',
    organism: 'Causes Zellweger syndrome — severe neurological and liver disease, usually fatal in infancy.',
  },
  centrosome: {
    title: 'Loss of the Centrosome',
    cell: 'The cell cannot organise its mitotic spindle and divides incorrectly. Daughter cells get the wrong number of chromosomes.',
    tissue: 'Tissues that rely on rapid renewal (skin, blood, gut) shrink as cells fail to divide.',
    organ: 'Bone marrow, gut lining and skin slow to regenerate.',
    organism: 'Birth defects, infertility and increased cancer risk from chromosome instability.',
  },
  cytoskeleton: {
    title: 'Loss of the Cytoskeleton',
    cell: 'The cell loses its shape, cannot move organelles, and cannot divide. It collapses into a blob.',
    tissue: 'Tissue structure breaks down; cells can no longer migrate or hold their shape.',
    organ: 'Muscle organs cannot contract; immune cells cannot crawl to infection sites.',
    organism: 'Severe muscle weakness, immunodeficiency and impaired wound healing.',
  },
  lysosome: {
    title: 'Loss of Lysosomes',
    cell: 'Cellular waste piles up because nothing can be digested. The cell becomes bloated and dies.',
    tissue: 'Tissues fill with undigested debris and lose function.',
    organ: 'Brain, liver and spleen accumulate the most damage.',
    organism: 'Causes lysosomal storage diseases (e.g. Tay-Sachs, Gaucher\u2019s) — often progressive and fatal.',
  },
  'vesicle-1': {
    title: 'Loss of Transport Vesicles',
    cell: 'Materials cannot be moved between organelles — secretion and import grind to a halt.',
    tissue: 'Both secretory and absorptive tissues fail.',
    organ: 'Glands stop releasing hormones; the gut stops absorbing nutrients.',
    organism: 'Hormonal imbalance, malnutrition and metabolic chaos.',
  },
  'vesicle-2': {
    title: 'Loss of Transport Vesicles',
    cell: 'Materials cannot be moved between organelles — secretion and import grind to a halt.',
    tissue: 'Both secretory and absorptive tissues fail.',
    organ: 'Glands stop releasing hormones; the gut stops absorbing nutrients.',
    organism: 'Hormonal imbalance, malnutrition and metabolic chaos.',
  },
  'vesicle-3': {
    title: 'Loss of Transport Vesicles',
    cell: 'Materials cannot be moved between organelles — secretion and import grind to a halt.',
    tissue: 'Both secretory and absorptive tissues fail.',
    organ: 'Glands stop releasing hormones; the gut stops absorbing nutrients.',
    organism: 'Hormonal imbalance, malnutrition and metabolic chaos.',
  },
  // ---- Plant only ----
  chloroplast: {
    title: 'Loss of Chloroplasts',
    cell: 'Photosynthesis stops — no glucose, no oxygen and no green colour. The cell starves.',
    tissue: 'Leaf mesophyll turns yellow then brown (chlorosis).',
    organ: 'Leaves wilt and die; fruits do not form because no sugar is being made.',
    organism: 'The whole plant dies. Without plant photosynthesis, animals also lose their oxygen and food source.',
  },
  vacuole: {
    title: 'Loss of the Central Vacuole',
    cell: 'Loss of turgor pressure — the cell collapses inward (plasmolysis).',
    tissue: 'Plant tissues go limp and lose rigidity.',
    organ: 'Stems droop, leaves wilt, flowers wilt.',
    organism: 'The plant cannot stand upright and quickly dies, especially without water support.',
  },
  cellwall: {
    title: 'Loss of the Cell Wall',
    cell: 'Without rigid support the cell bursts under its own internal water pressure (lysis).',
    tissue: 'Plant tissues lose all structural strength.',
    organ: 'Roots, stems and leaves cannot hold their shape.',
    organism: 'The plant collapses into a soft mass — fatal.',
  },
  plasmodesmata: {
    title: 'Loss of Plasmodesmata',
    cell: 'The cell becomes isolated — no nutrient or signal sharing with neighbours.',
    tissue: 'Plant tissues cannot coordinate growth or defence responses.',
    organ: 'Wound healing and nutrient distribution stop.',
    organism: 'The plant grows poorly, cannot respond to attacks (insects, infections) and dies of stress.',
  },
  // ---- Neuron ----
  'neuron-soma': {
    title: 'Soma Death',
    cell: 'The whole neuron dies — without the cell body, the dendrites and axon also degenerate.',
    tissue: 'Neighbouring neurons lose their input/output partner; brain circuits break.',
    organ: 'Brain, spinal cord or peripheral nerves lose function in that area.',
    organism: 'Symptoms depend on location — paralysis, memory loss, sensory loss. Neurons rarely regenerate.',
    example: 'Stroke and ALS both kill neuron cell bodies, causing permanent loss of function.',
  },
  'neuron-dendrites': {
    title: 'Loss of Dendrites',
    cell: 'The neuron can no longer receive signals from other cells. It becomes electrically silent.',
    tissue: 'The local circuit breaks — upstream neurons have nowhere to send their messages.',
    organ: 'Brain regions lose their integrative ability — learning and memory suffer.',
    organism: 'Cognitive decline similar to early Alzheimer\u2019s disease, where dendritic loss is one of the first signs.',
  },
  'neuron-axon': {
    title: 'Axon Degeneration',
    cell: 'The neuron survives, but it can no longer send signals out.',
    tissue: 'The downstream target tissue (muscle, gland, other neuron) loses its input.',
    organ: 'Muscles supplied by that nerve become paralysed; sensory organs go numb.',
    organism: 'Conditions like peripheral neuropathy or spinal cord injury — paralysis or loss of sensation.',
  },
  'neuron-myelin': {
    title: 'Loss of the Myelin Sheath',
    cell: 'Signal speed drops 10–100×. The axon often misfires or fails entirely.',
    tissue: 'Nerve tracts become slow and unreliable.',
    organ: 'Brain and spinal cord function poorly — vision, balance and movement all suffer.',
    organism: 'Exactly what happens in Multiple Sclerosis — weakness, vision loss, fatigue and coordination problems.',
  },
  'neuron-node': {
    title: 'Loss of Nodes of Ranvier',
    cell: 'Saltatory conduction fails. Action potentials peter out before reaching the terminal.',
    tissue: 'Nerve impulses do not reach their target tissue.',
    organ: 'Reflexes slow, muscles weaken and sensation fades.',
    organism: 'Similar to demyelinating disease — slow reflexes, weakness and numbness.',
  },
  'neuron-terminal': {
    title: 'Loss of Axon Terminals',
    cell: 'Action potentials arrive but no neurotransmitter is released — no message passes to the next cell.',
    tissue: 'The synapse is silent; downstream neurons or muscles get no signal.',
    organ: 'Muscles cannot contract; brain circuits cannot fire.',
    organism: 'Mimics myasthenia gravis or botulism — severe muscle weakness and paralysis.',
  },
  // ---- RBC ----
  'rbc-hemoglobin': {
    title: 'Loss of Hemoglobin',
    cell: 'The RBC can no longer bind or transport oxygen — it becomes a useless empty bag.',
    tissue: 'All body tissues become starved of oxygen.',
    organ: 'Brain, heart and muscles fail first because they need the most oxygen.',
    organism: 'Severe anaemia — fatigue, breathlessness and organ failure. Sickle cell and thalassaemia are hemoglobin disorders.',
  },
  'rbc-membrane': {
    title: 'Membrane Rupture (Hemolysis)',
    cell: 'The RBC bursts and spills its hemoglobin into the blood.',
    tissue: 'Free hemoglobin damages blood vessels and is filtered by the kidneys.',
    organ: 'Kidneys can be damaged; the spleen swells from clearing debris; jaundice from bilirubin.',
    organism: 'Hemolytic anaemia — pallor, dark urine, jaundice and weakness. Severe cases need transfusions.',
  },
  'rbc-spectrin': {
    title: 'Loss of Spectrin Cytoskeleton',
    cell: 'The RBC loses its biconcave shape, becoming round and fragile.',
    tissue: 'Misshapen cells get trapped in the spleen and destroyed early.',
    organ: 'The spleen enlarges (splenomegaly); bone marrow works overtime to replace lost RBCs.',
    organism: 'Hereditary spherocytosis — chronic anaemia, jaundice and gallstones.',
  },
  // ---- WBC ----
  'wbc-nucleus': {
    title: 'Loss of the WBC Nucleus',
    cell: 'The WBC dies — it can no longer regulate gene expression for the immune response.',
    tissue: 'Local infection sites are not cleared; bacteria multiply unchecked.',
    organ: 'Lungs, gut and skin become easily infected.',
    organism: 'Severe immunodeficiency (similar to neutropenia) — even minor infections become life-threatening.',
  },
  'wbc-granules': {
    title: 'Loss of Granules',
    cell: 'The WBC can engulf bacteria but has no enzymes to kill them.',
    tissue: 'Infected tissues fester — bacteria survive inside the WBCs.',
    organ: 'Repeated abscesses in skin, lungs and lymph nodes.',
    organism: 'Chronic Granulomatous Disease — severe recurring infections from childhood.',
  },
  'wbc-pseudopod': {
    title: 'Loss of Pseudopodia',
    cell: 'The WBC cannot crawl out of blood vessels or engulf pathogens.',
    tissue: 'Pathogens spread freely through tissues.',
    organ: 'Infections are not contained — sepsis can develop.',
    organism: 'Leukocyte Adhesion Deficiency — life-threatening infections from infancy.',
  },
  'wbc-mitochondria': {
    title: 'Loss of WBC Mitochondria',
    cell: 'The WBC loses its energy supply mid-chase and cannot kill pathogens.',
    tissue: 'Infections persist because the immune response runs out of fuel.',
    organ: 'Recurring infections in the skin, gut and respiratory tract.',
    organism: 'Greatly increased susceptibility to all kinds of infections.',
  },
  // ---- Stem cell ----
  'stem-nucleus': {
    title: 'Loss of the Stem Cell Nucleus',
    cell: 'The stem cell dies, taking with it the ability to make any future daughter cells.',
    tissue: 'No new cells are produced to replace lost ones — tissue ages and shrinks.',
    organ: 'Bone marrow stops making blood cells, gut lining stops renewing, skin cannot heal.',
    organism: 'Bone marrow failure (e.g. aplastic anaemia) — anaemia, bleeding and infections.',
  },
  'stem-mitochondria': {
    title: 'Loss of Stem Cell Mitochondria',
    cell: 'The stem cell loses its rare energy source and stops dividing properly.',
    tissue: 'New cells are no longer produced; old cells are not replaced.',
    organ: 'Tissue regeneration slows — skin, gut and blood take much longer to recover.',
    organism: 'Premature ageing, slow wound healing and anaemia.',
  },
  'stem-membrane': {
    title: 'Loss of the Stem Cell Membrane',
    cell: 'The cell ruptures and dies — pluripotency markers (CD34, OCT4) are lost.',
    tissue: 'The stem cell pool shrinks and tissue renewal slows.',
    organ: 'Less efficient repair in bone marrow, skin and gut.',
    organism: 'Reduced healing capacity and earlier signs of ageing.',
  },
  // ---- Cancer cell (its death is GOOD) ----
  'cancer-nucleus': {
    title: 'Cancer Cell Nucleus Destroyed',
    cell: 'The cancer cell cannot replicate its abnormal DNA. It stops dividing and dies — exactly what we want!',
    tissue: 'The tumour stops growing locally and starts to shrink.',
    organ: 'The affected organ recovers function as cancer cells die off.',
    organism: 'Successful chemotherapy and radiation work this way — by attacking cancer DNA.',
  },
  'cancer-mitochondria': {
    title: 'Cancer Cell Mitochondria Destroyed',
    cell: 'The cancer cell loses its high energy supply and triggers apoptosis (programmed cell death).',
    tissue: 'The tumour stops expanding aggressively.',
    organ: 'The organ recovers as cancer cells die.',
    organism: 'Some new cancer drugs specifically target mitochondria to kill cancer cells selectively.',
  },
  'cancer-bleb': {
    title: 'Membrane Blebs Removed',
    cell: 'The cancer cell loses the bubble-like protrusions it uses to migrate.',
    tissue: 'The tumour stays put — no metastasis.',
    organ: 'Distant organs are protected from cancer spread.',
    organism: 'Hugely improves prognosis — most cancer deaths come from metastasis, not the original tumour.',
  },
  'cancer-cytoskeleton': {
    title: 'Cancer Cytoskeleton Disrupted',
    cell: 'The cancer cell cannot change shape or migrate — it cannot invade nearby tissue.',
    tissue: 'The tumour stops spreading into surrounding tissue.',
    organ: 'Healthy organ tissue is protected from invasion.',
    organism: 'Drugs like Taxol attack the cancer cytoskeleton to stop division and spread.',
  },
};

export const STUDY_NOTES: Note[] = [
  /* ============================================================
     CELL BIOLOGY & BIOMOLECULES
     ============================================================ */
  {
    id: 'm1-1',
    title: 'The Cell — Structure & Functions',
    category: 'Cell Biology',
    content: `🔹 Definition
• The cell is the basic structural and functional unit of all living organisms.

🔹 Cell Theory (Schleiden, Schwann, Virchow)
1. All living organisms are composed of cells.
2. The cell is the basic unit of structure and function.
3. All cells arise from pre-existing cells.

⸻

🔹 Major Parts of a Cell

1. Cell / Plasma Membrane
• Phospholipid bilayer with proteins (Fluid Mosaic Model).
• Selectively permeable — controls entry & exit of substances.

2. Cytoplasm
• Jelly-like fluid containing organelles; site of most metabolic reactions.

3. Nucleus
• Contains DNA; controls all cell activities.

4. Organelles (eukaryotic cells)
• Mitochondria — ATP production.
• Ribosomes — protein synthesis.
• Endoplasmic Reticulum — protein/lipid synthesis & transport.
• Golgi Apparatus — modification, sorting & packaging.
• Lysosomes — intracellular digestion.
• Peroxisomes — detoxification, fatty-acid oxidation.
• Cytoskeleton — shape, movement, division.

⸻

🔹 Functions of a Cell
• Nutrition, respiration, excretion, growth, reproduction, response to stimuli.

🔹 Quick Recap (Exam-ready)
• Cells are the smallest unit of life.
• Eukaryotic cells have a nucleus + membrane-bound organelles.
• Mitochondria → energy, Ribosomes → protein, Nucleus → control.`
  },
  {
    id: 'm1-2',
    title: 'Plant vs Animal · Prokaryotic vs Eukaryotic',
    category: 'Cell Biology',
    content: `🔹 Prokaryotic vs Eukaryotic Cells

| Feature | Prokaryotic | Eukaryotic |
|---|---|---|
| Nucleus | Absent (nucleoid) | Present, membrane-bound |
| Membrane organelles | Absent | Present |
| DNA | Circular, single | Linear, multiple chromosomes |
| Size | 1–10 μm | 10–100 μm |
| Examples | Bacteria, Archaea | Plants, Animals, Fungi, Protists |

⸻

🔹 Plant vs Animal Cells

| Feature | Plant Cell | Animal Cell |
|---|---|---|
| Cell wall | Present (cellulose) | Absent |
| Chloroplasts | Present | Absent |
| Vacuole | One large central | Small, many |
| Shape | Fixed, rectangular | Irregular, rounded |
| Centrosome | Usually absent | Present |
| Plasmodesmata | Present | Absent |

⸻

🔹 Why It Matters in Engineering
• Bacterial (prokaryotic) cells are used as factories in recombinant DNA technology.
• Plant cell walls inspire biodegradable plastics & filters.
• Animal cells used in vaccine production & tissue engineering.

🔹 High-Yield Points
• Cellulose cell wall = plant identifier.
• Bacteria = prokaryote = no nucleus.
• Centriole = animal cell.`
  },
  {
    id: 'm1-3',
    title: 'Stem Cells & Their Applications',
    category: 'Cell Biology',
    content: `🔹 What are Stem Cells?
• Unspecialised cells with two unique properties:
  1. Self-renewal — divide repeatedly.
  2. Potency — differentiate into specialised cell types.

⸻

🔹 Classification by Potency
• Totipotent: form all cell types + extra-embryonic tissues (zygote).
• Pluripotent: form any body cell (embryonic stem cells).
• Multipotent: form a limited range (hematopoietic stem cells).
• Unipotent: produce only one cell type (skin stem cells).

⸻

🔹 Sources
• Embryonic Stem Cells (ESCs) — from blastocyst's inner cell mass.
• Adult/Somatic Stem Cells — bone marrow, skin, intestine.
• Induced Pluripotent Stem Cells (iPSCs) — adult cells reprogrammed using Yamanaka factors (Oct4, Sox2, Klf4, c-Myc).

⸻

🔹 Applications
• Regenerative medicine — repairing tissues, organs.
• Bone-marrow transplants — leukaemia, lymphoma.
• Drug testing on patient-derived iPSCs.
• Disease modelling — Parkinson's, diabetes, cardiac disease.
• Tissue engineering — artificial skin, cartilage.
• Spinal cord injury research.

⸻

🔹 Ethical Considerations
• Use of human embryos for ESCs raises ethical concerns.
• iPSCs avoid these issues by reprogramming adult cells.

🔹 Key Insight
• All body cells share the same DNA — different cells just express different genes.`
  },
  {
    id: 'm1-4',
    title: 'Carbohydrates — Properties & Functions',
    category: 'Cell Biology',
    content: `🔹 Definition
• Polyhydroxy aldehydes/ketones with general formula (CH₂O)ₙ.
• Primary source of biological energy.

⸻

🔹 Classification
1. Monosaccharides — simplest sugars (Glucose, Fructose, Galactose).
2. Disaccharides — two monosaccharides (Sucrose = G + F, Lactose = G + Gal, Maltose = G + G).
3. Oligosaccharides — 3–10 sugar units.
4. Polysaccharides — many sugar units (Starch, Glycogen, Cellulose, Chitin).

⸻

🔹 Properties
• Sweet to taste (most), water-soluble (small ones).
• Reducing vs non-reducing sugars.
• Form glycosidic bonds (α or β).

⸻

🔹 Biological Functions
• Energy: glucose → ATP via cellular respiration.
• Storage: starch (plants), glycogen (animals — liver/muscle).
• Structure: cellulose (plant cell wall), chitin (insect/fungal cell wall).
• Recognition: glycoproteins on cell surfaces (blood groups).

⸻

🔹 Engineering Relevance
• Cellulose used in paper, water filters, biodegradable packaging.
• Starch & sugars fermented into bioethanol.
• Polylactic acid (PLA) bioplastic from corn starch.

🔹 Quick Recap
• Carbs = energy + structure.
• Glucose = body's preferred fuel.
• Cellulose & chitin = structural carbs.`
  },
  {
    id: 'm1-5',
    title: 'Nucleic Acids — DNA & RNA',
    category: 'Cell Biology',
    content: `🔹 Building Blocks
• Nucleotide = nitrogenous base + pentose sugar + phosphate group.
• Bases:
  – Purines: Adenine (A), Guanine (G).
  – Pyrimidines: Cytosine (C), Thymine (T in DNA), Uracil (U in RNA).

⸻

🔹 DNA (Deoxyribonucleic Acid)
• Double helix — Watson & Crick, 1953.
• Sugar = deoxyribose; antiparallel strands.
• Base pairing: A–T (2 H-bonds), G–C (3 H-bonds).
• Function: stores hereditary information.

🔹 DNA Replication (Semi-conservative)
• Helicase unwinds → DNA polymerase synthesises new strands → ligase joins.
• Each daughter DNA = one old + one new strand.

⸻

🔹 RNA (Ribonucleic Acid)
• Single-stranded; sugar = ribose; U replaces T.
• Types:
  1. mRNA — carries genetic message.
  2. tRNA — delivers amino acids during translation.
  3. rRNA — structural part of ribosomes.

⸻

🔹 Central Dogma
DNA → RNA → Protein
(Transcription)   (Translation)

⸻

🔹 Functions / Importance
• Heredity, protein synthesis, gene regulation.
• Foundation of biotechnology (PCR, sequencing, gene editing).

🔹 Exam-ready Points
• A–T, G–C base pairing.
• DNA = storage; RNA = working copy.
• Always remember: helicase opens, polymerase copies, ligase seals.`
  },
  {
    id: 'm1-6',
    title: 'Proteins — Structure & Function',
    category: 'Cell Biology',
    content: `🔹 Building Blocks
• 20 standard amino acids linked by peptide bonds.
• Each amino acid = central carbon + amino (-NH₂) + carboxyl (-COOH) + side chain (R).

⸻

🔹 Levels of Protein Structure
1. Primary — sequence of amino acids.
2. Secondary — local folding (α-helix, β-sheet) via H-bonds.
3. Tertiary — overall 3-D shape (hydrogen, ionic, disulfide bonds).
4. Quaternary — multiple polypeptide chains together (e.g., haemoglobin).

⸻

🔹 Properties
• Denaturation by heat, pH, chemicals → loss of function.
• Highly specific function based on shape.

⸻

🔹 Functions of Proteins
• Structural — collagen, keratin.
• Transport — haemoglobin (O₂), albumin (lipids).
• Defence — antibodies (immunoglobulins).
• Enzymes — biological catalysts.
• Hormonal — insulin, growth hormone.
• Movement — actin, myosin in muscles.
• Storage — ferritin (iron).

⸻

🔹 Engineering & Health Importance
• Whey & soy protein — sports/food supplements.
• Antibodies as biomarkers in disease diagnosis.
• Recombinant insulin manufactured in bacteria.

🔹 Quick Recap
• Proteins = workhorses of the cell.
• Shape decides function — denaturation = lost function.`
  },
  {
    id: 'm1-7',
    title: 'Lipids — Glycerides, Phospholipids, Steroids',
    category: 'Cell Biology',
    content: `🔹 What are Lipids?
• Heterogeneous group of biomolecules — insoluble in water, soluble in organic solvents.

⸻

🔹 Major Classes

1. Triglycerides (Fats & Oils)
• Glycerol + 3 fatty acids.
• Long-term energy storage (adipose tissue).
• Saturated (no double bonds, solid) vs Unsaturated (double bonds, liquid).

2. Phospholipids
• Glycerol + 2 fatty acids + phosphate group.
• Amphipathic: hydrophilic head, hydrophobic tails.
• Form the cell membrane bilayer.

3. Steroids
• Four fused carbon rings (e.g., cholesterol, testosterone, oestrogen).
• Cell membrane fluidity, hormone synthesis.

4. Waxes
• Long-chain fatty acid + alcohol.
• Waterproofing — plant cuticle, beeswax.

⸻

🔹 Functions of Lipids
• Energy storage (more than 2× per gram vs carbs).
• Structural component of membranes.
• Hormone precursors.
• Insulation & cushioning of organs.

⸻

🔹 Engineering Applications
• Biodiesel from plant oils & algae.
• Liposomes for drug delivery (cosmetics, mRNA vaccines).
• Phospholipids used in food emulsifiers (lecithin).

🔹 Key Points
• Phospholipid bilayer = membrane core.
• Cholesterol stabilises membrane fluidity.
• Lipids = energy + structure + signalling.`
  },
  {
    id: 'm1-8',
    title: 'Enzymes, Vitamins & Hormones',
    category: 'Cell Biology',
    content: `🔹 Enzymes
• Biological catalysts (mostly proteins) that speed up chemical reactions.
• Properties: highly specific, reusable, sensitive to temperature & pH.

🔹 Classification (IUBMB — 6 classes)
1. Oxidoreductases — redox reactions (e.g., dehydrogenase).
2. Transferases — group transfer (e.g., kinase).
3. Hydrolases — hydrolysis (e.g., amylase, lipase).
4. Lyases — bond cleavage without water (e.g., decarboxylase).
5. Isomerases — rearrangement (e.g., phosphoglucose isomerase).
6. Ligases — bond formation with ATP (e.g., DNA ligase).

🔹 Mechanism
• Lock-and-Key Model & Induced-Fit Model.
• Affected by temperature, pH, substrate concentration, inhibitors.

⸻

🔹 Vitamins
• Organic micronutrients required in small amounts.
• Fat-soluble: A, D, E, K — stored in body fat.
• Water-soluble: B-complex, C — excreted in urine, needed daily.
• Function: enzyme cofactors, antioxidants.
• Deficiency examples: Vit A → night blindness; Vit C → scurvy; Vit D → rickets.

⸻

🔹 Hormones
• Chemical messengers from endocrine glands → travel via blood → target cells.
• Types:
  – Peptide/Protein: insulin, growth hormone.
  – Steroid: testosterone, cortisol.
  – Amino-acid derived: adrenaline, thyroxine.
• Function: regulate metabolism, growth, reproduction, mood.

⸻

🔹 Engineering Relevance
• Industrial enzymes (proteases, amylases) in detergents & food processing.
• Recombinant insulin & growth hormone.
• Vitamin enrichment of foods (fortification).

🔹 Quick Recap
• Enzymes lower activation energy → faster reactions.
• Vitamins help enzymes work (cofactors).
• Hormones coordinate distant cells.`
  },

  /* ============================================================
     BIOTECHNOLOGY & APPLICATIONS
     ============================================================ */
  {
    id: 'm2-1',
    title: 'Carbohydrate Engineering — Filters & Bioplastics',
    category: 'Biotechnology',
    content: `🔹 Why Carbohydrates Matter to Engineers
• Most abundant biomass on Earth (cellulose).
• Renewable, biodegradable, low-cost feedstock.

⸻

🔹 Cellulose-Based Water Filters
• Cellulose nanofibres form porous mats → trap bacteria, viruses, heavy metals.
• Modified with silver nanoparticles for antibacterial action.
• Used in low-cost rural water purifiers.
• Advantages: cheap, biodegradable, scalable.

⸻

🔹 Bioplastics from Carbohydrates

1. PLA (Polylactic Acid)
• Made from corn starch / sugarcane.
• Lactic acid (fermented) → polymerised into PLA.
• Used in 3-D printing filament, food packaging, surgical sutures.
• Compostable, lower carbon footprint than PET.

2. PHA (Polyhydroxyalkanoates)
• Naturally produced by bacteria from sugars/lipids.
• Fully biodegradable in soil & marine environments.
• Used in medical implants, agricultural mulch films.

⸻

🔹 Comparison: Conventional vs Bioplastic
• Petroleum plastic — cheap, non-biodegradable, fossil-derived.
• PLA / PHA — slightly costlier, biodegradable, plant/microbe-derived.

🔹 Engineering Importance
• Reduces plastic waste & ocean pollution.
• Aligns with circular bioeconomy goals.
• Active research area in sustainable computing & green tech.`
  },
  {
    id: 'm2-2',
    title: 'Nucleic Acid Applications — Vaccines & Forensics',
    category: 'Biotechnology',
    content: `🔹 DNA Vaccines (e.g., Rabies)
• Plasmid DNA encoding the viral antigen is injected into the body.
• Cells take up the DNA → produce the antigen → trigger immune response.
• Advantages: stable at room temp, easy to manufacture, safer than live vaccines.
• Used for veterinary rabies, certain cancers (under research).

⸻

🔹 RNA Vaccines (e.g., COVID-19)
• mRNA encoding spike protein delivered inside lipid nanoparticles.
• Cells translate mRNA → spike protein → immune system makes antibodies.
• Examples: Pfizer-BioNTech, Moderna COVID-19 vaccines.
• Pros: rapid design (weeks), no live virus.
• Cons: requires cold storage (-20 to -70 °C).

⸻

🔹 DNA Fingerprinting (Forensics)
• Each person (except identical twins) has a unique DNA pattern.
• Steps:
  1. Extract DNA from sample (blood, hair, skin).
  2. Amplify by PCR.
  3. Cut with restriction enzymes / analyse STRs (Short Tandem Repeats).
  4. Run on gel electrophoresis → unique band pattern.
• Applications: criminal investigation, paternity testing, identifying victims, archaeology.

⸻

🔹 PCR (Polymerase Chain Reaction)
• Amplifies DNA from tiny samples in vitro.
• Steps per cycle:
  1. Denaturation (~95 °C).
  2. Annealing (~55 °C) — primers bind.
  3. Extension (~72 °C) — Taq polymerase synthesises new strands.
• 30 cycles → ~1 billion copies.

🔹 Real-World Relevance
• Bioinformatics pipelines analyse DNA sequence data.
• Machine learning predicts vaccine antigens & disease genes.
• Deep learning identifies forensic patterns in mixed-DNA samples.`
  },
  {
    id: 'm2-3',
    title: 'Proteins as Food, Biomarkers & Therapeutics',
    category: 'Biotechnology',
    content: `🔹 Proteins as Food

1. Whey Protein
• By-product of cheese making.
• Rich in essential amino acids (BCAAs).
• Used in sports supplements, infant formula, medical nutrition.

2. Soy & Plant Proteins
• Alternative to animal protein (vegetarian / vegan).
• Used in meat analogues, protein bars.

3. Single-Cell Protein (SCP)
• Microbial biomass (algae, fungi) grown industrially.
• Sustainable protein source for animal feed.

⸻

🔹 Proteins as Biomarkers
• Biomarker = measurable indicator of biological state or disease.
• Examples:
  – Troponin → heart attack.
  – PSA (Prostate-Specific Antigen) → prostate cancer.
  – CRP (C-Reactive Protein) → inflammation.
  – HbA1c → long-term blood sugar.
• Detected by ELISA, immunoassays, lateral flow tests (e.g., COVID rapid test).

⸻

🔹 Therapeutic Proteins
• Recombinant insulin — produced by genetically engineered E. coli.
• Monoclonal antibodies (mAbs) — cancer immunotherapy (Trastuzumab, Rituximab).
• Erythropoietin — for anaemia in kidney patients.
• Clotting factors — for haemophilia.

⸻

🔹 Real-World Angle
• Protein structure prediction by AlphaFold (DeepMind) — game-changer for drug design.
• ML-based biomarker discovery from large clinical datasets.
• Computer-aided design of synthetic proteins (Rosetta, ProteinMPNN).

🔹 Quick Recap
• Whey → food.
• Troponin → diagnosis.
• mAbs → therapy.
• AI → designing new proteins.`
  },

  /* ============================================================
     HUMAN BODY SYSTEMS
     ============================================================ */
  {
    id: 'm3-1',
    title: 'Eye as a Camera System',
    category: 'Human Body Systems',
    content: `🔹 Engineering Analogy
• Eye ≈ camera: lens focuses light, retina = sensor, optic nerve = data cable to brain.

⸻

🔹 Architecture of the Eye
• Cornea — transparent front, primary refraction.
• Iris & Pupil — control light intake (aperture).
• Lens — fine-focuses light onto retina (auto-focus by ciliary muscles).
• Retina — light-sensitive layer with photoreceptor cells.
• Optic nerve — transmits signals to brain.

⸻

🔹 Photoreceptors
• Rod cells (~120 million): low-light, monochrome, peripheral vision.
• Cone cells (~6–7 million): bright light, colour (3 types — Red, Green, Blue), central vision.
• Together they enable trichromatic, high-resolution vision.

⸻

🔹 Common Optical Defects & Corrections
• Myopia (short-sight) → concave lens.
• Hyperopia (long-sight) → convex lens.
• Astigmatism → cylindrical lens.
• Presbyopia → bifocal/progressive lenses.

⸻

🔹 Cataract & Lens Materials
• Cataract = clouding of natural lens (often age-related).
• Treatment: surgical replacement with Intra-Ocular Lens (IOL).
• Materials: PMMA (rigid), silicone (foldable), hydrophobic acrylic (modern, flexible).

⸻

🔹 Bionic Eye (Visual Prosthesis)
• For retinitis pigmentosa & end-stage macular degeneration.
• Camera in glasses → wireless signal → microelectrode array implanted in retina.
• Stimulates remaining retinal cells → low-resolution but functional sight restored.
• Examples: Argus II, PRIMA system.

🔹 Real-World Relevance
• Computer vision (CNNs) inspired by retinal processing.
• Image sensors (CMOS, CCD) parallel rod/cone arrays.
• AI improves bionic eye image processing & object recognition.`
  },
  {
    id: 'm3-2',
    title: 'Heart as a Pump System',
    category: 'Human Body Systems',
    content: `🔹 Engineering Analogy
• Heart ≈ a dual positive-displacement pump.
• Two pumps in parallel: right side (pulmonary), left side (systemic).

⸻

🔹 Architecture of the Heart
• Four chambers: 2 atria + 2 ventricles.
• Valves: tricuspid, mitral, pulmonary, aortic — prevent backflow.
• Cardiac muscle (myocardium) — auto-contracting, fatigue-resistant.

🔹 Pump Cycle
• Diastole — chambers relax & fill.
• Systole — chambers contract & eject blood.
• Stroke volume × heart rate = cardiac output (~5 L/min at rest).

⸻

🔹 Electrical Signalling
• SA node (natural pacemaker) → AV node → Bundle of His → Purkinje fibres.
• Generates rhythmic action potentials.

🔹 Electrocardiogram (ECG / EKG)
• Records electrical activity of the heart.
• Waves: P (atrial depolarisation), QRS (ventricular depolarisation), T (ventricular repolarisation).
• Used to diagnose arrhythmias, MI, blockages.

⸻

🔹 Blood Vessel Blockage
• Atherosclerosis: cholesterol plaque build-up narrows arteries.
• Causes: high LDL, smoking, diabetes, hypertension.
• Result: angina, heart attack, stroke.

⸻

🔹 Biomedical Devices

1. Stents
• Mesh tubes (stainless steel, cobalt-chromium, drug-eluting polymer-coated) inserted to keep arteries open.

2. Pacemakers
• Battery-powered implants generate electrical pulses to maintain heart rhythm in bradycardia.

3. Defibrillators
• Deliver controlled shocks to restore normal rhythm during cardiac arrest.
• Implantable Cardioverter Defibrillator (ICD) for high-risk patients.

🔹 Real-World Relevance
• ML-based ECG analysis detects arrhythmias automatically.
• Deep learning predicts heart-attack risk from imaging (echo, CT angiography).`
  },
  {
    id: 'm3-3',
    title: 'Lungs as a Purification System',
    category: 'Human Body Systems',
    content: `🔹 Engineering Analogy
• Lungs ≈ gas-exchange membrane reactor — bring O₂ in, expel CO₂.

⸻

🔹 Architecture
• Trachea → Bronchi → Bronchioles → Alveoli (~300 million tiny air sacs).
• Alveoli wrapped by capillaries — site of gas exchange.
• Surface area ≈ 70 m² (about a tennis court!).

⸻

🔹 Gas Exchange Mechanism
• Inhaled air rich in O₂ diffuses across alveolar membrane → blood.
• CO₂ diffuses from blood → alveoli → exhaled.
• Driven by partial pressure gradients (Fick's law of diffusion).
• Haemoglobin transports O₂; CO₂ travels mainly as bicarbonate.

⸻

🔹 Spirometry
• Measures lung function — volumes & flow rates.
• Key parameters:
  – Tidal Volume (TV): air per normal breath.
  – Vital Capacity (VC): max air exhaled after max inhalation.
  – FEV1: forced expiratory volume in 1 sec.
  – FEV1 / FVC ratio — diagnoses obstructive vs restrictive disease.

⸻

🔹 Abnormal Physiology — COPD
• Chronic Obstructive Pulmonary Disease.
• Includes chronic bronchitis & emphysema.
• Causes: smoking, air pollution.
• Symptoms: breathlessness, wheezing, chronic cough.

⸻

🔹 Biomedical Devices

1. Ventilators
• Mechanical pumps that deliver pressurised air to lungs.
• Modes: volume-controlled, pressure-controlled.
• Critical in ICU & during COVID-19 pandemic.

2. Heart-Lung Machine (Cardiopulmonary Bypass)
• Temporarily takes over heart & lung function during open-heart surgery.
• Oxygenator + pump replaces lung gas exchange & cardiac pumping.

🔹 Real-World Relevance
• Deep learning interprets chest X-rays & CT scans (TB, COVID, pneumonia).
• AI optimises ventilator settings for each patient.`
  },
  {
    id: 'm3-4',
    title: 'Kidney as a Filtration System',
    category: 'Human Body Systems',
    content: `🔹 Engineering Analogy
• Kidney ≈ ultrafiltration + reabsorption plant.
• Filters ~180 L of plasma per day → 1.5 L of urine.

⸻

🔹 Architecture
• Two bean-shaped organs in the abdomen.
• Functional unit: nephron (~1 million per kidney).
• Each nephron = Glomerulus + Bowman's capsule + Proximal tubule + Loop of Henle + Distal tubule + Collecting duct.

⸻

🔹 Mechanism of Filtration
1. Glomerular filtration — pressure-driven filtration of blood plasma.
2. Tubular reabsorption — useful solutes (glucose, amino acids, ions, water) reabsorbed.
3. Tubular secretion — wastes (H⁺, K⁺, drugs) added to filtrate.
4. Concentration & excretion — final urine sent to bladder.

🔹 Functions
• Excretion of metabolic waste (urea, creatinine).
• Regulation of fluid balance, electrolytes, blood pH.
• Hormone secretion: erythropoietin (RBC production), renin (BP control), calcitriol (Vit D).

⸻

🔹 Chronic Kidney Disease (CKD)
• Gradual loss of kidney function.
• Causes: diabetes, hypertension, glomerulonephritis.
• Stages 1–5 based on GFR (Glomerular Filtration Rate).

⸻

🔹 Dialysis (Engineering Marvel)

1. Haemodialysis
• Blood is pumped through an external dialyser containing a semi-permeable membrane.
• Diffusion + ultrafiltration remove wastes & excess fluid.
• Done 3× weekly, ~4 hrs per session.

2. Peritoneal Dialysis
• Dialysis fluid placed in abdominal cavity uses peritoneum as natural membrane.
• Performed at home, daily.

🔹 Real-World Relevance
• ML predicts CKD progression from clinical data.
• AI personalises dialysis prescriptions & predicts complications.

🔹 Quick Recap
• Nephron = filter unit.
• GFR = kidney report card.
• Dialysis = artificial kidney.`
  },

  /* ============================================================
     NERVOUS & MUSCULOSKELETAL SYSTEMS
     ============================================================ */
  {
    id: 'm4-1',
    title: 'Nervous System & Brain–Computer Interfaces',
    category: 'Nervous & Muscular System',
    content: `🔹 Engineering Analogy
• Nervous system ≈ biological information & control network.
• Neurons = wires; synapses = switches; brain = CPU.

⸻

🔹 Structure of a Neuron
• Dendrites — receive signals.
• Cell body (soma) — integrates inputs.
• Axon — transmits action potential.
• Myelin sheath — insulates axon, speeds up conduction.
• Synapse — junction where signal passes to next neuron via neurotransmitters.

⸻

🔹 Signal Transmission
1. Resting potential (~ −70 mV) maintained by Na⁺/K⁺ pump.
2. Stimulus opens Na⁺ channels → depolarisation → action potential (~ +40 mV).
3. Repolarisation by K⁺ efflux.
4. Signal travels along axon (saltatory conduction in myelinated fibres).
5. At synapse → neurotransmitter release → next neuron fires.

⸻

🔹 Divisions of the Nervous System
• Central NS: brain + spinal cord.
• Peripheral NS: somatic (voluntary) + autonomic (involuntary: sympathetic & parasympathetic).

⸻

🔹 Brain–Computer Interfaces (BCI)
• Direct communication between brain and external device.
• Types:
  – Invasive: electrode arrays implanted in cortex (Utah array, Neuralink).
  – Non-invasive: EEG, fNIRS.
• Applications:
  – Restoring movement in paralysed patients (robotic arms, exoskeletons).
  – Cursor / typing control by thought.
  – Speech synthesis from brain signals.
  – Cochlear implants (auditory BCI).

⸻

🔹 Real-World Relevance
• Deep learning decodes neural signals into movement / speech intent.
• Spiking neural networks model biological neurons for neuromorphic chips.

🔹 Quick Recap
• Neuron = electrochemical wire.
• Synapse = chemical junction.
• BCI = brain ↔ machine link.`
  },
  {
    id: 'm4-2',
    title: 'Musculoskeletal System & Prosthetics',
    category: 'Nervous & Muscular System',
    content: `🔹 Engineering Analogy
• Bones ≈ structural beams; joints ≈ hinges/ball-sockets; muscles ≈ actuators.
• Together: the body's biomechanical chassis.

⸻

🔹 Components

1. Bones
• ~206 in adult human body.
• Composition: collagen (flex) + hydroxyapatite (rigidity).
• Functions: support, protection, movement, blood-cell production (marrow), mineral storage.

2. Joints
• Synovial (knee, shoulder), Cartilaginous (vertebrae), Fibrous (skull sutures).

3. Muscles
• Skeletal — voluntary, striated.
• Cardiac — involuntary, found only in heart.
• Smooth — involuntary, in walls of organs.
• Contraction by sliding-filament mechanism (actin & myosin) powered by ATP.

⸻

🔹 Robotic Arm Prosthetics
• Replace lost limb function — controlled by:
  – Myoelectric signals (EMG) from residual muscles.
  – BCI signals from brain (advanced).
• Use lightweight materials (carbon fibre, titanium).
• Multiple degrees of freedom (DoF) for natural motion.
• Sensory feedback prosthetics return touch/pressure sensation.

⸻

🔹 Engineering Solutions for Parkinson's Disease
• Parkinson's = loss of dopamine-producing neurons → tremor, rigidity, slow movement.
• Deep Brain Stimulation (DBS):
  – Electrode implanted in subthalamic nucleus.
  – Pulse generator delivers controlled stimulation.
  – Reduces motor symptoms dramatically.
• Wearable sensors + AI monitor symptoms & medication response.
• Anti-tremor utensils, exoskeletons aid daily living.

⸻

🔹 Real-World Relevance
• ML decodes EMG & EEG signals to control prosthetics naturally.
• Computer vision tracks gait for early Parkinson's diagnosis.
• Reinforcement learning trains exoskeletons for adaptive walking.`
  },

  /* ============================================================
     BIOMIMETICS & BIO-INSPIRED SYSTEMS
     ============================================================ */
  {
    id: 'm5-1',
    title: 'Biomimetics — Echolocation & Photosynthesis',
    category: 'Biomimetics',
    content: `🔹 What is Biomimetics?
• Engineering design inspired by nature's solutions evolved over millions of years.
• Biomimicry / Bionics — same idea.

⸻

🔹 Echolocation → Sonar & Ultrasonography
• Bats & dolphins emit high-frequency sound → analyse echoes to "see" surroundings.

🔹 Engineering Adaptations
1. SONAR (Sound Navigation And Ranging)
• Used in submarines, fish-finding, ocean mapping.
• Active sonar emits pings; passive sonar listens.

2. Ultrasonography (Medical Ultrasound)
• Probe emits high-frequency sound (1–15 MHz).
• Reflected echoes from tissues form images.
• Used in pregnancy scans, cardiac imaging, abdominal scans.
• Safe — no ionising radiation.

⸻

🔹 Photosynthesis → Solar Energy & Bionic Leaf

🔹 Natural Photosynthesis
• Plants convert sunlight + CO₂ + H₂O → glucose + O₂.
• Light reactions (in thylakoids) + Calvin cycle (in stroma).

🔹 Photovoltaic (Solar) Cells
• Inspired by chlorophyll absorbing light → electron flow.
• Silicon PV cells convert sunlight directly to electricity.
• Dye-sensitised solar cells (DSSCs) literally use plant-like dye molecules.

🔹 Bionic Leaf (Artificial Photosynthesis)
• Daniel Nocera's "Bionic Leaf" — uses sunlight + water + CO₂ + bacteria → liquid fuels & fertiliser.
• Goal: store solar energy as chemical fuel (more efficient than batteries).
• Could enable carbon-neutral fuel & decentralised farming.

⸻

🔹 Real-World Relevance
• ML optimises ultrasound image quality & auto-diagnoses tumours.
• AI improves solar-cell materials discovery (data-driven materials science).

🔹 Quick Recap
• Bats → sonar / ultrasound.
• Plants → photovoltaics / bionic leaf.
• Nature is the world's oldest R&D lab.`
  },
  {
    id: 'm5-2',
    title: 'Bird Flight, Lotus Effect, Velcro & Shark Skin',
    category: 'Biomimetics',
    content: `🔹 Bird Flight → Aircraft & GPS

🔹 Inspiration
• Wing aerodynamics: cambered (curved) shape generates lift.
• Adjustable feathers control roll & yaw.
• Birds navigate using Earth's magnetic field & visual landmarks.

🔹 Engineering Outcomes
• Aircraft wings (aerofoil shape) directly inspired by birds.
• Wright brothers studied pigeon flight for control surfaces.
• GPS navigation systems borrow from biological navigation principles.
• Drones mimic bird flight for agile manoeuvring.

⸻

🔹 Lotus Leaf Effect → Self-Cleaning Surfaces

🔹 Natural Phenomenon
• Lotus leaves are super-hydrophobic — water rolls off, taking dirt with it.
• Caused by microscopic wax-coated bumps (nano + micro roughness).

🔹 Engineering Applications
• Self-cleaning paints (Lotusan™) for buildings.
• Stain-resistant fabrics & glass.
• Anti-icing aircraft surfaces.
• Anti-fouling marine coatings.

⸻

🔹 Plant Burrs → Velcro

🔹 Inspiration
• Swiss engineer George de Mestral (1941) noticed cocklebur seeds clinging to his dog's fur.
• Tiny hooks on burrs caught loops of fur.

🔹 Outcome
• Invented Velcro: hook-and-loop fastener.
• Used in clothing, footwear, medical braces, even spacesuits.

⸻

🔹 Shark Skin → Drag Reduction

🔹 Natural Structure
• Shark skin has microscopic scales called dermal denticles, aligned in ribbed grooves.
• Reduces turbulence & drag → faster, more efficient swimming.
• Also resists bacterial growth (used in hospital surfaces).

🔹 Engineering Applications
• Speedo Fastskin swimsuits (banned in Olympics for being too good!).
• Drag-reducing coatings on aircraft & wind-turbine blades.
• Antibacterial surfaces (Sharklet™) in hospitals to prevent infections.

⸻

🔹 Real-World Relevance
• Bio-inspired algorithms: genetic algorithms, ant-colony optimisation, particle swarm — all rooted in biomimetics.
• Reinforcement-learning drones imitate bird flight.

🔹 Quick Recap
• Birds → aircraft, drones, GPS.
• Lotus → self-cleaning paint.
• Burrs → Velcro.
• Shark skin → drag reduction & antibacterial surfaces.

🔹 Big Idea
• 3.8 billion years of evolution = nature's R&D budget engineers can leverage.`
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ──────────────────────────────────────────────────────────────
  // CELL BIOLOGY & BIOMOLECULES
  // ──────────────────────────────────────────────────────────────
  {
    id: 'm1q1',
    category: 'Cell Biology',
    question: 'Which organelle is known as the "Powerhouse of the Cell"?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'],
    correctAnswer: 1,
    explanation: 'Mitochondria produce ATP through cellular respiration, providing energy for the cell.'
  },
  {
    id: 'm1q2',
    category: 'Cell Biology',
    question: 'What is the primary function of the Chloroplast in plant cells?',
    options: ['Protein Synthesis', 'Waste Disposal', 'Photosynthesis', 'DNA Storage'],
    correctAnswer: 2,
    explanation: 'Chloroplasts capture light energy to produce glucose through photosynthesis.'
  },
  {
    id: 'm1q3',
    category: 'Cell Biology',
    question: 'Which of the following is a characteristic of Prokaryotic cells?',
    options: ['Presence of a Nucleus', 'Membrane-bound organelles', 'Circular DNA', 'Large size'],
    correctAnswer: 2,
    explanation: 'Prokaryotes have circular DNA and lack a membrane-bound nucleus.'
  },
  {
    id: 'm1q4',
    category: 'Cell Biology',
    question: 'Which biomolecule serves as the primary information-storage polymer in cells?',
    options: ['Lipid', 'Carbohydrate', 'Protein', 'Nucleic acid (DNA)'],
    correctAnswer: 3,
    explanation: 'DNA stores hereditary information in the sequence of its nitrogenous bases — essentially the cell\'s "source code".'
  },
  {
    id: 'm1q5',
    category: 'Cell Biology',
    question: 'Which structure regulates what enters and leaves an animal cell?',
    options: ['Cell wall', 'Plasma membrane', 'Nuclear envelope', 'Cytoskeleton'],
    correctAnswer: 1,
    explanation: 'The phospholipid bilayer plasma membrane is selectively permeable, acting as the cell\'s firewall.'
  },
  {
    id: 'm1q6',
    category: 'Cell Biology',
    question: 'Ribosomes are responsible for:',
    options: ['Lipid synthesis', 'Protein synthesis', 'ATP synthesis', 'DNA replication'],
    correctAnswer: 1,
    explanation: 'Ribosomes translate mRNA into proteins, linking amino acids in the order specified by the gene.'
  },
  {
    id: 'm1q7',
    category: 'Cell Biology',
    question: 'Which monomers make up proteins?',
    options: ['Nucleotides', 'Monosaccharides', 'Amino acids', 'Fatty acids'],
    correctAnswer: 2,
    explanation: 'Proteins are polymers of 20 standard amino acids joined by peptide bonds.'
  },
  {
    id: 'm1q8',
    category: 'Cell Biology',
    question: 'Which base pairs with Adenine in DNA?',
    options: ['Cytosine', 'Guanine', 'Thymine', 'Uracil'],
    correctAnswer: 2,
    explanation: 'A pairs with T in DNA via two hydrogen bonds. (In RNA, A pairs with Uracil.)'
  },
  {
    id: 'm1q9',
    category: 'Cell Biology',
    question: 'The fluid-mosaic model describes the structure of:',
    options: ['Cytoplasm', 'Cell membrane', 'Nucleolus', 'Mitochondrial matrix'],
    correctAnswer: 1,
    explanation: 'Singer & Nicolson\'s fluid-mosaic model depicts the membrane as a fluid lipid bilayer with embedded mobile proteins.'
  },
  {
    id: 'm1q10',
    category: 'Cell Biology',
    question: 'Cellular respiration in eukaryotes mainly occurs in the:',
    options: ['Lysosome', 'Cytoplasm only', 'Mitochondria', 'Smooth ER'],
    correctAnswer: 2,
    explanation: 'Glycolysis happens in the cytoplasm, but the Krebs cycle and oxidative phosphorylation occur in mitochondria.'
  },

  // ──────────────────────────────────────────────────────────────
  // BIOTECHNOLOGY & APPLICATIONS
  // ──────────────────────────────────────────────────────────────
  {
    id: 'm2q1',
    category: 'Biotechnology',
    question: 'Enzymes act as biological:',
    options: ['Inhibitors', 'Catalysts', 'Substrates', 'Receptors'],
    correctAnswer: 1,
    explanation: 'Enzymes are protein catalysts that lower activation energy without being consumed in the reaction.'
  },
  {
    id: 'm2q2',
    category: 'Biotechnology',
    question: 'Which property of enzymes makes them attractive for industrial bioprocessing?',
    options: ['High operating temperature', 'High substrate specificity', 'Random product output', 'Need for organic solvents'],
    correctAnswer: 1,
    explanation: 'High specificity gives clean, high-yield reactions — like a function with strong type-checking.'
  },
  {
    id: 'm2q3',
    category: 'Biotechnology',
    question: 'PCR (Polymerase Chain Reaction) is primarily used to:',
    options: ['Sequence proteins', 'Amplify DNA', 'Generate ATP', 'Synthesise lipids'],
    correctAnswer: 1,
    explanation: 'PCR exponentially amplifies a target DNA region using a thermostable DNA polymerase (e.g., Taq).'
  },
  {
    id: 'm2q4',
    category: 'Biotechnology',
    question: 'Which biomolecule is used as a long-term energy store in animals?',
    options: ['Starch', 'Glycogen', 'Cellulose', 'Chitin'],
    correctAnswer: 1,
    explanation: 'Glycogen is the branched glucose polymer stored in liver and muscle tissue.'
  },
  {
    id: 'm2q5',
    category: 'Biotechnology',
    question: 'Bioplastics like PHA are typically produced by:',
    options: ['Petrochemical cracking', 'Microbial fermentation', 'Electrolysis', 'Cold rolling'],
    correctAnswer: 1,
    explanation: 'Polyhydroxyalkanoates (PHAs) are biodegradable polymers synthesised by bacteria during fermentation of sugars.'
  },
  {
    id: 'm2q6',
    category: 'Biotechnology',
    question: 'Which molecule is the universal energy currency of the cell?',
    options: ['NADH', 'ATP', 'Glucose', 'cAMP'],
    correctAnswer: 1,
    explanation: 'ATP releases usable energy when its high-energy phosphate bonds are hydrolysed to ADP + Pi.'
  },
  {
    id: 'm2q7',
    category: 'Biotechnology',
    question: 'Which technique is used to separate DNA fragments by size?',
    options: ['Mass spectrometry', 'Gel electrophoresis', 'Centrifugation only', 'X-ray diffraction'],
    correctAnswer: 1,
    explanation: 'Negatively charged DNA migrates through agarose gel under an electric field — smaller fragments travel further.'
  },
  {
    id: 'm2q8',
    category: 'Biotechnology',
    question: 'CRISPR-Cas9 is best described as a tool for:',
    options: ['Imaging cells', 'Editing genomes', 'Measuring pH', 'Sequencing proteins'],
    correctAnswer: 1,
    explanation: 'CRISPR-Cas9 uses a guide RNA + Cas9 nuclease to make precise cuts in DNA, enabling targeted edits.'
  },

  // ──────────────────────────────────────────────────────────────
  // HUMAN BODY SYSTEMS
  // ──────────────────────────────────────────────────────────────
  {
    id: 'm3q1',
    category: 'Human Body Systems',
    question: 'The human eye works most like which optical device?',
    options: ['Microscope', 'Camera', 'Telescope', 'Spectrometer'],
    correctAnswer: 1,
    explanation: 'A focusable lens projects an inverted image onto a light-sensitive retina — the same architecture as a camera.'
  },
  {
    id: 'm3q2',
    category: 'Human Body Systems',
    question: 'Which heart chamber pumps oxygen-rich blood to the entire body?',
    options: ['Right atrium', 'Right ventricle', 'Left atrium', 'Left ventricle'],
    correctAnswer: 3,
    explanation: 'The thick-walled left ventricle generates the high pressure needed to drive systemic circulation.'
  },
  {
    id: 'm3q3',
    category: 'Human Body Systems',
    question: 'Gas exchange in the lungs occurs primarily in the:',
    options: ['Trachea', 'Bronchi', 'Alveoli', 'Pleura'],
    correctAnswer: 2,
    explanation: 'Alveoli are tiny sacs with a huge surface area where O₂ and CO₂ diffuse across a one-cell-thick wall.'
  },
  {
    id: 'm3q4',
    category: 'Human Body Systems',
    question: 'The functional filtering unit of the kidney is the:',
    options: ['Alveolus', 'Nephron', 'Neuron', 'Sarcomere'],
    correctAnswer: 1,
    explanation: 'Each kidney has ~1 million nephrons that filter blood, reabsorb essentials, and excrete waste as urine.'
  },
  {
    id: 'm3q5',
    category: 'Human Body Systems',
    question: 'Which part of the eye contains photoreceptor cells (rods and cones)?',
    options: ['Cornea', 'Lens', 'Retina', 'Sclera'],
    correctAnswer: 2,
    explanation: 'The retina is the sensor array — rods handle low-light vision, cones handle colour and sharp detail.'
  },
  {
    id: 'm3q6',
    category: 'Human Body Systems',
    question: 'The natural pacemaker of the heart is the:',
    options: ['AV node', 'Bundle of His', 'SA node', 'Purkinje fibres'],
    correctAnswer: 2,
    explanation: 'The Sino-Atrial (SA) node spontaneously fires the electrical impulse that sets heart rhythm — like a system clock.'
  },
  {
    id: 'm3q7',
    category: 'Human Body Systems',
    question: 'Hemodialysis primarily replaces the function of which organ?',
    options: ['Heart', 'Liver', 'Lungs', 'Kidneys'],
    correctAnswer: 3,
    explanation: 'Dialysis machines clean waste and excess water from blood when kidneys fail — an engineered nephron.'
  },
  {
    id: 'm3q8',
    category: 'Human Body Systems',
    question: 'Inhalation in humans is driven mainly by contraction of the:',
    options: ['Heart', 'Diaphragm', 'Stomach', 'Larynx'],
    correctAnswer: 1,
    explanation: 'When the diaphragm contracts and flattens, thoracic volume increases and air rushes in — a piston-like pump.'
  },

  // ──────────────────────────────────────────────────────────────
  // NERVOUS & MUSCULOSKELETAL SYSTEMS
  // ──────────────────────────────────────────────────────────────
  {
    id: 'm4q1',
    category: 'Nervous & Muscular System',
    question: 'The basic structural and functional unit of the nervous system is the:',
    options: ['Neuron', 'Nephron', 'Sarcomere', 'Osteon'],
    correctAnswer: 0,
    explanation: 'Neurons transmit electrochemical signals — analogous to wires + transistors in a computer.'
  },
  {
    id: 'm4q2',
    category: 'Nervous & Muscular System',
    question: 'Signals jump between neurons across a:',
    options: ['Sarcomere', 'Synapse', 'Dendrite cluster', 'Node of Ranvier'],
    correctAnswer: 1,
    explanation: 'A synapse uses neurotransmitters to convert an electrical impulse into a chemical signal between neurons.'
  },
  {
    id: 'm4q3',
    category: 'Nervous & Muscular System',
    question: 'Which neurotransmitter triggers skeletal muscle contraction at the neuromuscular junction?',
    options: ['Dopamine', 'Acetylcholine', 'Serotonin', 'GABA'],
    correctAnswer: 1,
    explanation: 'Acetylcholine binds nicotinic receptors on muscle fibres, opening ion channels that initiate contraction.'
  },
  {
    id: 'm4q4',
    category: 'Nervous & Muscular System',
    question: 'Skeletal muscle contracts when filaments of actin and myosin:',
    options: ['Break apart', 'Slide past each other', 'Polymerise', 'Depolymerise'],
    correctAnswer: 1,
    explanation: 'The sliding filament model: myosin heads "walk" along actin, shortening the sarcomere using ATP.'
  },
  {
    id: 'm4q5',
    category: 'Nervous & Muscular System',
    question: 'Which part of the brain coordinates balance and fine motor control?',
    options: ['Cerebrum', 'Cerebellum', 'Medulla', 'Hypothalamus'],
    correctAnswer: 1,
    explanation: 'The cerebellum acts like a real-time motion-controller, smoothing out movement and posture.'
  },
  {
    id: 'm4q6',
    category: 'Nervous & Muscular System',
    question: 'Bones are connected to other bones by:',
    options: ['Tendons', 'Ligaments', 'Cartilage discs', 'Fascia'],
    correctAnswer: 1,
    explanation: 'Ligaments tether bone-to-bone at joints. Tendons attach muscle to bone.'
  },
  {
    id: 'm4q7',
    category: 'Nervous & Muscular System',
    question: 'Which cell type produces new bone matrix?',
    options: ['Osteoclasts', 'Osteoblasts', 'Chondrocytes', 'Adipocytes'],
    correctAnswer: 1,
    explanation: 'Osteoblasts build bone; osteoclasts resorb it. Together they continuously remodel the skeleton.'
  },
  {
    id: 'm4q8',
    category: 'Nervous & Muscular System',
    question: 'A myelinated axon conducts impulses faster because of:',
    options: ['Larger diameter only', 'Saltatory conduction', 'Higher ATP supply', 'Slower ion channels'],
    correctAnswer: 1,
    explanation: 'Action potentials jump between Nodes of Ranvier — saltatory conduction dramatically increases speed.'
  },

  // ──────────────────────────────────────────────────────────────
  // BIOMIMETICS & BIO-INSPIRED SYSTEMS
  // ──────────────────────────────────────────────────────────────
  {
    id: 'm5q1',
    category: 'Biomimetics',
    question: 'Biomimetics is the practice of:',
    options: [
      'Cloning animals',
      'Imitating biological designs to solve engineering problems',
      'Replacing organs with machines',
      'Studying fossils only'
    ],
    correctAnswer: 1,
    explanation: 'Biomimetics borrows nature\'s 3.8-billion-year-tested designs — Velcro from burrs, sonar from bats, etc.'
  },
  {
    id: 'm5q2',
    category: 'Biomimetics',
    question: 'Velcro was inspired by:',
    options: ['Spider silk', 'Burdock burrs', 'Lotus leaves', 'Shark skin'],
    correctAnswer: 1,
    explanation: 'George de Mestral observed how burdock burrs hooked into his dog\'s fur and engineered the hook-and-loop fastener.'
  },
  {
    id: 'm5q3',
    category: 'Biomimetics',
    question: 'The "lotus effect" is used in industry to design surfaces that are:',
    options: ['Magnetic', 'Self-cleaning / superhydrophobic', 'Conductive', 'Bioluminescent'],
    correctAnswer: 1,
    explanation: 'Microscopic bumps on lotus leaves repel water, which carries dirt away — copied in self-cleaning paints and glass.'
  },
  {
    id: 'm5q4',
    category: 'Biomimetics',
    question: 'The Shinkansen bullet train\'s nose was redesigned based on the beak of which bird, to reduce tunnel boom?',
    options: ['Eagle', 'Kingfisher', 'Owl', 'Penguin'],
    correctAnswer: 1,
    explanation: 'Engineer Eiji Nakatsu modelled the train\'s nose on a kingfisher\'s beak, cutting noise and improving efficiency.'
  },
  {
    id: 'm5q5',
    category: 'Biomimetics',
    question: 'Geckos can climb smooth walls thanks to:',
    options: ['Suction cups', 'Sticky glue secretion', 'Van der Waals forces from foot setae', 'Static electricity'],
    correctAnswer: 2,
    explanation: 'Millions of nano-hairs (setae) on gecko feet exploit van der Waals forces — inspiring dry-adhesive tapes.'
  },
  {
    id: 'm5q6',
    category: 'Biomimetics',
    question: 'Bio-inspired sonar (echolocation) used by submarines was originally observed in:',
    options: ['Sharks', 'Bats and dolphins', 'Honeybees', 'Octopuses'],
    correctAnswer: 1,
    explanation: 'Bats and dolphins emit ultrasound and interpret echoes to "see" — the principle behind active sonar and ultrasound imaging.'
  },
  {
    id: 'm5q7',
    category: 'Biomimetics',
    question: 'Artificial neural networks in machine learning are loosely inspired by:',
    options: ['DNA replication', 'Kidney filtration', 'Networks of biological neurons', 'Muscle contraction'],
    correctAnswer: 2,
    explanation: 'ANNs abstract the neuron-synapse model: weighted inputs, activation function, and learned connection strengths.'
  }
];
