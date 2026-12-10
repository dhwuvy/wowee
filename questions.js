// Utility helpers
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Assembles a question object with randomly shuffled choices (A, B, C, D)
function makeQuestion(questionText, correctAnswer, wrongAnswers, explanationText) {
  const allChoices = [correctAnswer, ...wrongAnswers];
  const shuffled = shuffleArray(allChoices);
  return {
    type: "mcq",
    question: questionText,
    options: shuffled,
    answer: shuffled.indexOf(correctAnswer),
    explanation: explanationText
  };
}
function makeNotesPage(title, sectionsConfig) {
  return {
    type: "notes-page",
    title: title,
    sections: sectionsConfig.map(sec => ({
      heading: sec.heading,
      htmlContent: sec.content,
      image: sec.image || null,
      caption: sec.caption || null,
      blanks: sec.blanks.map(blank => ({
        id: blank.id,
        correct: blank.correctAnswer,
        options: shuffleArray([blank.correctAnswer, ...blank.wrongOptions])
      }))
    }))
  };
}

const topicDefinitions = {
"Cellular Respiration & Photosynthesis": [
    makeNotesPage(
      "Biology",
      [
        {
          heading: "Glycolysis",
          image: "glycolysis.png",
          caption: "Simplified diagram of glycolysis",
          content: `
          <ul>
            <li><strong>Glycolysis:</strong> Breaks 1 glucose (6C) into 2 {{2}} (3C). It is the first stage of cellular respiration.</li>
            <li><strong>Location:</strong> It takes place in the {{3}}. It needs no oxygen and no organelles.</li>
            <li><strong>Net yield:</strong> 2 ATP and {{1}} {{4}}.</li>
            <li><strong>Energy investment phase:</strong> Glucose is phosphorylated and split into two 3-carbon sugars (G3P). This phase costs 2 ATP.</li>
            <li><strong>Energy payoff phase:</strong> G3P is oxidized to pyruvate, making NADH and 4 ATP.</li>
            <li><strong>Net ATP:</strong> The payoff phase runs {{8}} per glucose, once for each G3P. That is why it makes 4 ATP, not 2. After subtracting the 2 ATP invested, the net is +2 ATP.</li>
            <li><strong>{{9}}:</strong> An enzyme moves a phosphate directly from a substrate to {{10}}. This is how glycolysis makes ATP, and it doesn't use the electron transport chain.</li>
            <li><strong>Redox:</strong> Glucose is oxidized and {{11}} is reduced to NADH. NADH carries electrons to the electron transport chain later.</li>
            <li><strong>Evolution:</strong> The pathway is nearly universal and doesn't need oxygen or mitochondria. This suggests it is ancient and shared by common ancestry.</li>
          </ul>
        `,
        blanks: [
          { id: 1, correctAnswer: "2", wrongOptions: ["1", "3", "4"] },
          { id: 2, correctAnswer: "pyruvate", wrongOptions: ["glucose", "G3P", "lactate"] },
          { id: 3, correctAnswer: "cytosol", wrongOptions: ["mitochondrial matrix", "nucleus", "inner mitochondrial membrane"] },
          { id: 4, correctAnswer: "NADH", wrongOptions: ["FADH₂", "NADPH", "ATP"] },
          { id: 8, correctAnswer: "twice", wrongOptions: ["once", "three times", "four times"] },
          { id: 9, correctAnswer: "Substrate-level phosphorylation", wrongOptions: ["Oxidative phosphorylation", "Photophosphorylation", "Chemiosmosis"] },
          { id: 10, correctAnswer: "ADP", wrongOptions: ["ATP", "NAD⁺", "AMP"] },
          { id: 11, correctAnswer: "NAD⁺", wrongOptions: ["NADH", "ADP", "FAD"] },
        ]
        },
        {
          heading: "Pyruvate Oxidation",
          image: "pyruvate_oxidation.png",
          caption: "Diagram of pyruvate oxidation",
          content: `
          <ul>
            <li><strong>Location:</strong> Glycolysis makes pyruvate in the {{1}}, but pyruvate oxidation takes place in the {{2}} (in eukaryotes). Pyruvate must first cross the inner mitochondrial membrane.</li>
            <li><strong>Step 1:</strong> A carboxyl group is removed from pyruvate and released as {{3}}, leaving a two-carbon molecule.</li>
            <li><strong>Step 2:</strong> The two-carbon molecule is oxidized. The electrons it loses are picked up by {{4}}, forming {{5}}.</li>
            <li><strong>Step 3:</strong> The oxidized two-carbon molecule, an acetyl group, attaches to {{6}} to form {{7}}. This carrier molecule delivers the acetyl group to the citric acid cycle.</li>
            <li><strong>Enzyme complex:</strong> The {{8}} carries out these steps. It is also a key regulation point, because it controls how much acetyl CoA enters the citric acid cycle.</li>
            <li><strong>Per glucose:</strong> The two pyruvates from glycolysis become {{9}} acetyl CoA. {{10}} carbons are released as CO₂, out of the six in glucose. The step also makes 2 NADH from NAD⁺.</li>
          </ul>
        `,
        blanks: [
          { id: 1, correctAnswer: "cytoplasm", wrongOptions: ["mitochondrial matrix", "nucleus", "inner mitochondrial membrane"] },
          { id: 2, correctAnswer: "mitochondrial matrix", wrongOptions: ["cytoplasm", "intermembrane space", "nucleus"] },
          { id: 3, correctAnswer: "carbon dioxide", wrongOptions: ["oxygen", "water", "lactate"] },
          { id: 4, correctAnswer: "NAD⁺", wrongOptions: ["NADH", "FAD", "ADP"] },
          { id: 5, correctAnswer: "NADH", wrongOptions: ["NAD⁺", "FADH₂", "ATP"] },
          { id: 6, correctAnswer: "coenzyme A (CoA)", wrongOptions: ["ATP", "NADH", "acetate"] },
          { id: 7, correctAnswer: "acetyl CoA", wrongOptions: ["pyruvate", "citrate", "oxaloacetate"] },
          { id: 8, correctAnswer: "pyruvate dehydrogenase complex", wrongOptions: ["ATP synthase", "phosphofructokinase", "citrate synthase"] },
          { id: 9, correctAnswer: "two", wrongOptions: ["one", "three", "six"] },
          { id: 10, correctAnswer: "Two", wrongOptions: ["One", "Three", "Six"] }
        ]
        },
        {
          heading: "Krebs Cycle",
          image: "krebs_cycle.png",
          caption: "Diagram of Krebs cycle",
          content: `
          <ul>
            <li><strong>Other names:</strong> The Krebs cycle is also called the {{1}} and the TCA (tricarboxylic acid) cycle.</li>
            <li><strong>Location:</strong> It takes place in the {{2}}, the innermost compartment of the mitochondrion.</li>
            <li><strong>Position:</strong> It comes after glycolysis and the pyruvate-to-acetyl CoA step.</li>
            <li><strong>Main purpose:</strong> It produces the electron carriers {{4}} and {{5}}, plus a small amount of ATP/GTP.</li>
            <li><strong>Linking step:</strong> Each pyruvate loses one CO₂, is oxidized (making NADH), and joins coenzyme A to form acetyl CoA.</li>
            <li><strong>Step 1:</strong> Acetyl CoA (2C) combines with {{7}} (4C) to form a 6-carbon molecule.</li>
            <li><strong>Step 2:</strong> The 6-carbon molecule is rearranged (an isomerization).</li>
            <li><strong>Steps 3 and 4:</strong> Each step releases CO₂ and makes NADH.</li>
            <li><strong>Step 5:</strong> ATP or GTP is made by {{10}}.</li>
            <li><strong>Step 6:</strong> FADH₂ is made.</li>
            <li><strong>Step 7:</strong> The third NADH is made, and the 4-carbon starting molecule is regenerated so the cycle can continue.</li>
            <li><strong>Yield per acetyl CoA (1 turn):</strong> 3 NADH, 1 FADH₂, 1 ATP/GTP and 2 CO₂.</li>
            <li><strong>Yield per glucose:</strong> One glucose gives two acetyl CoA, so the cycle turns {{11}}. That gives 6 NADH, 2 FADH₂, 2 ATP/GTP and 4 CO₂. Pyruvate oxidation adds 2 more NADH.</li>
          </ul>
        `,
        blanks: [
          { id: 1, correctAnswer: "citric acid cycle", wrongOptions: ["Calvin cycle", "urea cycle", "Cori cycle"] },
          { id: 2, correctAnswer: "mitochondrial matrix", wrongOptions: ["cytoplasm", "intermembrane space", "inner mitochondrial membrane"] },
          { id: 4, correctAnswer: "NADH", wrongOptions: ["NADPH", "ATP", "pyruvate"] },
          { id: 5, correctAnswer: "FADH₂", wrongOptions: ["NADH", "ADP", "acetyl CoA"] },
          { id: 7, correctAnswer: "oxaloacetate", wrongOptions: ["pyruvate", "citrate", "malate"] },
          { id: 10, correctAnswer: "substrate-level phosphorylation", wrongOptions: ["oxidative phosphorylation", "chemiosmosis", "photophosphorylation"] },
          { id: 11, correctAnswer: "twice", wrongOptions: ["once", "three times", "four times"] }
        ]
        },
        {
          heading: "Oxidative Phosphorylation",
          image: "oxidative_phosphorylation.png",
          caption: "Diagram of oxidative phosphorylation",
          content: `
          <ul>
            <li><strong>{{1}}:</strong> The electron transport chain (ETC) and {{2}} together make up this process.</li>
            <li><strong>Location:</strong> In eukaryotes, the ETC is a series of proteins and organic molecules in the {{3}}. In prokaryotes, it is in the plasma membrane.</li>
            <li><strong>Delivery of electrons:</strong> NADH and FADH₂ from earlier stages pass their electrons to molecules near the start of the chain. They turn back into {{4}} and FAD, which can be reused.</li>
            <li><strong>Entry points:</strong> NADH gives its electrons to complex I. FADH₂ feeds its electrons into {{5}}, which doesn't pump protons. So each FADH₂ adds less to the gradient than each NADH.</li>
            <li><strong>Proton pumping:</strong> Electrons move from higher to lower energy levels, and the energy released is used by complexes I, III and IV to pump H⁺ from the matrix into the {{6}}. This builds a {{7}}.</li>
            <li><strong>Final step of the chain:</strong> Electrons are transferred to {{8}}, which splits and takes up H⁺ to form {{9}}.</li>
            <li><strong>Functions of the chain:</strong> It regenerates NAD⁺ and FAD so glycolysis and the citric acid cycle can keep running, and it builds a stored form of energy, like a battery.</li>
            <li><strong>Making ATP:</strong> H⁺ ions can't cross the phospholipid bilayer. They flow back into the matrix down their gradient through {{10}}, which acts like a turbine and adds a phosphate to ADP.</li>
            <li><strong>Importance:</strong> This process makes over 80% of the ATP produced from glucose breakdown. It also occurs in the light reactions of photosynthesis.</li>
            <li><strong>ATP yield:</strong> The maximum is about 30-32 ATP per glucose. Each NADH gives about 2.5 ATP, and each FADH₂ gives about 1.5 ATP.</li>
          </ul>
        `,
        blanks: [
          { id: 1, correctAnswer: "Oxidative phosphorylation", wrongOptions: ["Substrate-level phosphorylation", "Glycolysis", "Photophosphorylation"] },
          { id: 2, correctAnswer: "chemiosmosis", wrongOptions: ["fermentation", "glycolysis", "osmosis"] },
          { id: 3, correctAnswer: "inner mitochondrial membrane", wrongOptions: ["mitochondrial matrix", "outer mitochondrial membrane", "cytosol"] },
          { id: 4, correctAnswer: "NAD⁺", wrongOptions: ["NADH", "ADP", "NADPH"] },
          { id: 5, correctAnswer: "complex II", wrongOptions: ["complex I", "complex III", "complex IV"] },
          { id: 6, correctAnswer: "intermembrane space", wrongOptions: ["matrix", "cytosol", "nucleus"] },
          { id: 7, correctAnswer: "proton gradient", wrongOptions: ["electron gradient", "ATP gradient", "oxygen gradient"] },
          { id: 8, correctAnswer: "oxygen (O₂)", wrongOptions: ["carbon dioxide", "NAD⁺", "water"] },
          { id: 9, correctAnswer: "water", wrongOptions: ["carbon dioxide", "glucose", "ATP"] },
          { id: 10, correctAnswer: "ATP synthase", wrongOptions: ["complex IV", "cytochrome C", "ubiquinone"] }
        ]
        }
      ]
    )
],
"Cell Communication, Feedback Loops, & Mitosis": [
    makeNotesPage(
      "Biology",
      [
        {
          heading: "Cell Communication",
          content: `
            <ul>
              <li><strong>{{1}} (touching cells):</strong> Animal cells use {{2}}, plant cells use plasmodesmata, and an antigen-presenting cell (APC) signals to a T cell.</li>
              <li><strong>{{3}} (same cell):</strong> A cell releases a signal that binds receptors on itself.</li>
              <li><strong>{{4}} (short distance):</strong> A {{5}}, a local regulator, diffuses to neighboring cells.</li>
              <li><strong>{{6}} (long distance):</strong> {{7}} travel in the blood in animals or in vascular tissue in plants. Long-distance signals are the slowest to reach their targets.</li>
              <li><strong>{{8}} (bacteria):</strong> Bacteria use it to measure population density. Cells release an {{9}}, and once density is high enough, genes switch on together. Examples are biofilms and bioluminescence.</li>
              <li><strong>Stage 1, {{10}}:</strong> The target cell detects a signal molecule, called the {{11}}, from outside the cell.</li>
              <li><strong>Stage 2, {{12}}:</strong> The signal is relayed through a chain of proteins.</li>
              <li><strong>Stage 3, {{13}}:</strong> The cell changes its gene expression, enzyme activity, or shape or movement.</li>
              <li><strong>Ligand and receptor:</strong> The ligand binds the receptor's ligand-binding domain in a specific, one-to-one fit.</li>
              <li><strong>Hydrophilic ligands:</strong> Ligands such as peptides and epinephrine can't cross the membrane, so they bind cell-surface receptors.</li>
              <li><strong>Hydrophobic ligands:</strong> Ligands such as steroids cross the membrane and bind {{14}} receptors. These often act as transcription factors.</li>
              <li><strong>GPCR:</strong> Ligand binding makes {{15}} replace GDP on the G protein. The G protein then activates an enzyme.</li>
              <li><strong>Ligand-gated ion channel:</strong> The ligand opens the channel, and ions flow.</li>
              <li><strong>Receptor tyrosine kinase:</strong> It phosphorylates proteins.</li>
              <li><strong>Kinases and phosphatases:</strong> Kinases add phosphates and turn proteins on. {{16}} remove phosphates and turn proteins off.</li>
              <li><strong>Second messengers:</strong> Molecules such as {{17}} and {{18}} spread the signal fast.</li>
              <li><strong>Amplification:</strong> One receptor activation leads to many second messengers, so a small signal gives a big response. This is called {{19}}.</li>
              <li><strong>Resetting and variety:</strong> Steps are short-lived, so the cell can reset. The same ligand can cause different responses in different cells, because their receptors and {{20}} differ.</li>
              <li><strong>Mutations:</strong> A mutation in a receptor or relay protein can block the signal or leave it permanently on.</li>
              <li><strong>Agonists and antagonists:</strong> {{21}} mimic the ligand. {{22}} block the receptor.</li>
              <li><strong>Other changes:</strong> Blocking a kinase, a phosphatase or a second messenger changes the output. Constant growth signaling can cause cancer.</li>
              <li><strong>Homeostasis:</strong> Signaling pathways help cells adjust to their environment and keep {{23}}.</li>
            </ul>
          `,
          blanks: [
            { id: 1, correctAnswer: "Juxtacrine", wrongOptions: ["Autocrine", "Paracrine", "Endocrine"] },
            { id: 2, correctAnswer: "gap junctions", wrongOptions: ["plasmodesmata", "desmosomes", "tight junctions"] },
            { id: 3, correctAnswer: "Autocrine", wrongOptions: ["Juxtacrine", "Paracrine", "Endocrine"] },
            { id: 4, correctAnswer: "Paracrine", wrongOptions: ["Autocrine", "Juxtacrine", "Endocrine"] },
            { id: 5, correctAnswer: "growth factor", wrongOptions: ["neurotransmitter", "steroid hormone", "autoinducer"] },
            { id: 6, correctAnswer: "Endocrine", wrongOptions: ["Autocrine", "Juxtacrine", "Paracrine"] },
            { id: 7, correctAnswer: "Hormones", wrongOptions: ["Neurotransmitters", "Autoinducers", "Antigens"] },
            { id: 8, correctAnswer: "Quorum sensing", wrongOptions: ["Endocrine signaling", "Paracrine signaling", "Juxtacrine signaling"] },
            { id: 9, correctAnswer: "autoinducer", wrongOptions: ["neurotransmitter", "growth factor", "antigen"] },
            { id: 10, correctAnswer: "reception", wrongOptions: ["transduction", "response", "amplification"] },
            { id: 11, correctAnswer: "ligand", wrongOptions: ["receptor", "second messenger", "kinase"] },
            { id: 12, correctAnswer: "transduction", wrongOptions: ["reception", "response", "amplification"] },
            { id: 13, correctAnswer: "response", wrongOptions: ["reception", "transduction", "amplification"] },
            { id: 14, correctAnswer: "intracellular", wrongOptions: ["cell-surface", "extracellular", "membrane-bound"] },
            { id: 15, correctAnswer: "GTP", wrongOptions: ["ATP", "cAMP", "GMP"] },
            { id: 16, correctAnswer: "Phosphatases", wrongOptions: ["Kinases", "Receptors", "Ligands"] },
            { id: 17, correctAnswer: "cAMP", wrongOptions: ["GTP", "ATP", "GDP"] },
            { id: 18, correctAnswer: "Ca²⁺", wrongOptions: ["Na⁺", "Cl⁻", "Mg²⁺"] },
            { id: 19, correctAnswer: "amplification", wrongOptions: ["inhibition", "reception", "degradation"] },
            { id: 20, correctAnswer: "relay proteins", wrongOptions: ["ribosomes", "lipids", "cell walls"] },
            { id: 21, correctAnswer: "Agonists", wrongOptions: ["Antagonists", "Kinases", "Phosphatases"] },
            { id: 22, correctAnswer: "Antagonists", wrongOptions: ["Agonists", "Ligands", "Second messengers"] },
            { id: 23, correctAnswer: "homeostasis", wrongOptions: ["mutation", "evolution", "replication"] }
          ]
        },
        {
          heading: "Feedback Loops",
          image: "feedback_loops.png",
          caption: "Negative and positive feedback loops",
          content: `
            <ul>
              <li><strong>{{1}}:</strong> Keeping the internal environment stable while the outside changes. Each controlled variable has a {{2}} and a normal range around it.</li>
              <li><strong>{{3}} feedback:</strong> The response opposes the stimulus and returns the system to its set point. It maintains homeostasis, ends when the set point is reached, and is far more common. Examples are blood glucose, temperature, blood pressure and feedback inhibition.</li>
              <li><strong>{{4}} feedback:</strong> The response amplifies the stimulus and moves the system further away from its set point. It drives a process to completion, ends when an outside event stops it, and is rare. Examples are labor, lactation, clotting and fruit ripening.</li>
              <li><strong>Loop parts:</strong> Stimulus, then {{5}}, then {{6}}, then {{7}}, then response.</li>
              <li><strong>Thermostat example:</strong> The room cools, the thermometer senses it, the circuit compares it with the dial, the furnace switches on, and the room warms.</li>
              <li><strong>Blood glucose rises:</strong> {{8}} release {{9}}, which stimulates glucose uptake.</li>
              <li><strong>Blood glucose falls:</strong> {{10}} release {{11}}, which stimulates glycogen breakdown.</li>
              <li><strong>Other negative feedback:</strong> Temperature, pH and blood pressure are also regulated by negative feedback.</li>
              <li><strong>Childbirth:</strong> The baby's head presses on the cervix, which triggers release of {{12}}. This strengthens contractions, so there is more pressure and more release, until the baby is born.</li>
              <li><strong>Fruit ripening:</strong> Ripening fruit releases {{13}}, which promotes more ripening and more of its own release.</li>
              <li><strong>Blood clotting:</strong> Platelets at an injury release chemicals that attract more platelets, which builds the clot quickly.</li>
            </ul>
          `,
          blanks: [
            { id: 1, correctAnswer: "Homeostasis", wrongOptions: ["Amplification", "Transduction", "Metabolism"] },
            { id: 2, correctAnswer: "set point", wrongOptions: ["stimulus", "effector", "threshold"] },
            { id: 3, correctAnswer: "Negative", wrongOptions: ["Positive", "Neutral", "Direct"] },
            { id: 4, correctAnswer: "Positive", wrongOptions: ["Negative", "Neutral", "Direct"] },
            { id: 5, correctAnswer: "sensor", wrongOptions: ["effector", "control center", "ligand"] },
            { id: 6, correctAnswer: "control center", wrongOptions: ["sensor", "effector", "receptor"] },
            { id: 7, correctAnswer: "effector", wrongOptions: ["sensor", "control center", "stimulus"] },
            { id: 8, correctAnswer: "Beta cells", wrongOptions: ["Alpha cells", "Liver cells", "Fat cells"] },
            { id: 9, correctAnswer: "insulin", wrongOptions: ["glucagon", "glycogen", "oxytocin"] },
            { id: 10, correctAnswer: "Alpha cells", wrongOptions: ["Beta cells", "Liver cells", "Muscle cells"] },
            { id: 11, correctAnswer: "glucagon", wrongOptions: ["insulin", "glycogen", "ethylene"] },
            { id: 12, correctAnswer: "oxytocin", wrongOptions: ["insulin", "ethylene", "prolactin"] },
            { id: 13, correctAnswer: "ethylene", wrongOptions: ["oxytocin", "insulin", "glucagon"] }
          ]
        },
        {
          heading: "Cell Cycle",
          image: "cell_cycle.png",
          caption: "Diagram of the cell cycle, including the phases of mitosis",
          content: `
            <ul>
              <li><strong>G1 phase:</strong> The first growth phase. The cell grows, makes proteins and {{1}}, and carries out its normal functions.</li>
              <li><strong>S phase:</strong> The cell's DNA undergoes {{2}}, so each chromosome has two identical copies. The {{3}} is also duplicated.</li>
              <li><strong>G2 phase:</strong> The second growth phase. The cell makes the proteins it needs for division and checks the copied DNA for errors.</li>
              <li><strong>G0 phase:</strong> A resting state in which a cell leaves the cell cycle and stops dividing. Mature neurons are an example.</li>
              <li><strong>Prophase:</strong> Chromosomes {{4}} and become visible. Spindle fibers emerge from the {{5}}.</li>
              <li><strong>Prometaphase:</strong> The {{6}} breaks down and the {{7}} disappears. Chromosomes continue to condense. {{8}} appear at the centromeres, and mitotic spindle microtubules attach to them. The centrosomes move toward opposite poles.</li>
              <li><strong>Metaphase:</strong> The mitotic spindle is fully developed, and the centrosomes are at opposite poles of the cell. Chromosomes are lined up at the {{9}}. Each sister chromatid is attached to a spindle fiber originating from {{10}} poles.</li>
              <li><strong>Anaphase:</strong> {{11}} proteins that bind the sister chromatids together break down. The sister chromatids (now called chromosomes) are pulled toward opposite poles. Non-kinetochore spindle fibers {{12}}, elongating the cell.</li>
              <li><strong>Telophase:</strong> Chromosomes arrive at opposite poles and begin to {{13}}. Nuclear envelope material surrounds each set of chromosomes, and the mitotic spindle {{14}}.</li>
              <li><strong>Cytokinesis:</strong> In animal cells, a {{15}} separates the daughter cells. In plant cells, a {{16}} separates them.</li>
              <li><strong>Checkpoints:</strong> The cell cycle has three main checkpoints. They occur at the end of {{17}}, the end of {{18}}, and the end of {{19}}.</li>
            </ul>
          `,
          blanks: [
            { id: 1, correctAnswer: "organelles", wrongOptions: ["chromosomes", "centromeres", "spindle fibers"] },
            { id: 2, correctAnswer: "replication", wrongOptions: ["condensation", "separation", "transcription"] },
            { id: 3, correctAnswer: "centrosome", wrongOptions: ["centromere", "kinetochore", "nucleolus"] },
            { id: 4, correctAnswer: "condense", wrongOptions: ["decondense", "replicate", "separate"] },
            { id: 5, correctAnswer: "centrosomes", wrongOptions: ["centromeres", "kinetochores", "nucleoli"] },
            { id: 6, correctAnswer: "nuclear envelope", wrongOptions: ["plasma membrane", "cell wall", "endoplasmic reticulum"] },
            { id: 7, correctAnswer: "nucleolus", wrongOptions: ["centrosome", "kinetochore", "ribosome"] },
            { id: 8, correctAnswer: "kinetochores", wrongOptions: ["centrosomes", "centrioles", "telomeres"] },
            { id: 9, correctAnswer: "metaphase plate", wrongOptions: ["cleavage furrow", "cell plate", "spindle pole"] },
            { id: 10, correctAnswer: "opposite", wrongOptions: ["the same", "adjacent", "random"] },
            { id: 11, correctAnswer: "cohesin", wrongOptions: ["histone", "tubulin", "actin"] },
            { id: 12, correctAnswer: "lengthen", wrongOptions: ["shorten", "break down", "condense"] },
            { id: 13, correctAnswer: "decondense", wrongOptions: ["condense", "replicate", "separate"] },
            { id: 14, correctAnswer: "breaks down", wrongOptions: ["lengthens", "duplicates", "attaches"] },
            { id: 15, correctAnswer: "cleavage furrow", wrongOptions: ["cell plate", "metaphase plate", "spindle"] },
            { id: 16, correctAnswer: "cell plate", wrongOptions: ["cleavage furrow", "metaphase plate", "spindle"] },
            { id: 17, correctAnswer: "G1", wrongOptions: ["S phase", "prophase", "telophase"] },
            { id: 18, correctAnswer: "G2", wrongOptions: ["S phase", "prophase", "anaphase"] },
            { id: 19, correctAnswer: "metaphase", wrongOptions: ["prophase", "telophase", "cytokinesis"] }
          ]
        },
        {
          heading: "Cell Cycle Continued",
          image: "metaphase.png",
          caption: "Image of a cell in metaphase",
          content: `
            <ul>
              <li><strong>Label A:</strong> The protein fibers made of {{6}} that extend from the spindle poles, attach to chromosomes, and pull {{7}} apart toward opposite ends of the cell are the {{1}}.</li>
              <li><strong>Label B:</strong> The condensed structures of DNA wrapped around {{8}} proteins that carry genetic information are the {{2}}. Each one is copied during {{9}} and appears X-shaped, made of two {{10}}, before division.</li>
              <li><strong>Label C:</strong> The constricted region where two sister chromatids are joined together is the {{3}}. It is also the site where the kinetochore assembles.</li>
              <li><strong>Label D:</strong> The microtubule-organizing center of animal cells is the {{4}}. It contains a pair of {{11}}, duplicates during {{12}}, and the two copies move to opposite poles to form the {{13}}.</li>
              <li><strong>Label E:</strong> The protein structure that assembles on the centromere of each sister chromatid is the {{5}}. Spindle microtubules attach to it, and it helps pull the chromatids apart during {{14}}.</li>
              </ul>
          `,
          blanks: [
            { id: 1, correctAnswer: "spindle fibers", wrongOptions: ["chromatids", "cleavage furrow", "nuclear envelope"] },
            { id: 2, correctAnswer: "chromosomes", wrongOptions: ["ribosomes", "centrioles", "nucleoli"] },
            { id: 3, correctAnswer: "centromere", wrongOptions: ["telomere", "kinetochore", "centrosome"] },
            { id: 4, correctAnswer: "centrosome", wrongOptions: ["centromere", "kinetochore", "golgi apparatus"] },
            { id: 5, correctAnswer: "kinetochore", wrongOptions: ["centromere", "spindle pole", "chromatid"] },
            { id: 6, correctAnswer: "microtubules", wrongOptions: ["microfilaments", "intermediate filaments", "histones"] },
            { id: 7, correctAnswer: "sister chromatids", wrongOptions: ["homologous chromosomes", "daughter cells", "centrioles"] },
            { id: 8, correctAnswer: "histone", wrongOptions: ["tubulin", "actin", "ribosomal"] },
            { id: 9, correctAnswer: "S phase", wrongOptions: ["G1 phase", "G2 phase", "M phase"] },
            { id: 10, correctAnswer: "sister chromatids", wrongOptions: ["homologous chromosomes", "daughter cells", "centromeres"] },
            { id: 11, correctAnswer: "centrioles", wrongOptions: ["centromeres", "ribosomes", "kinetochores"] },
            { id: 12, correctAnswer: "interphase", wrongOptions: ["prophase", "telophase", "cytokinesis"] },
            { id: 13, correctAnswer: "spindle", wrongOptions: ["cleavage furrow", "nuclear envelope", "metaphase plate"] },
            { id: 14, correctAnswer: "anaphase", wrongOptions: ["prophase", "metaphase", "telophase"] }
          ]
          
        }
      ]
    )
],
"Meiosis": [
    makeNotesPage(
      "Biology",
      [
        {
          heading: "Meiosis",
          image: "meiosis_diagram.png",
          content: `
            <ul>
              <li><strong>Purpose:</strong> Meiosis makes {{1}} (gametes) for sexual reproduction. One {{2}} cell becomes four {{3}} cells, each with half the original number of chromosomes.</li>
              <li><strong>Two divisions:</strong> DNA is copied once, during {{4}}. It is followed by {{5}} rounds of division, called meiosis I and meiosis II.</li>
              <li><strong>Prophase I:</strong> Homologous chromosomes pair up and form {{6}} (tetrads). {{7}} occurs, so non-sister chromatids swap sections of DNA at points called chiasmata. This phase is much longer than prophase in mitosis.</li>
              <li><strong>Metaphase I:</strong> Homologous pairs line up along the metaphase plate. Each pair's orientation is random, which is called {{8}}.</li>
              <li><strong>Anaphase I:</strong> {{9}} homologous chromosomes are pulled to opposite poles. The sister chromatids stay joined at the centromere.</li>
              <li><strong>Telophase I and cytokinesis:</strong> The cell splits into two cells. Each is {{10}} (one chromosome from each pair), but each chromosome still has two sister chromatids.</li>
              <li><strong>Between divisions:</strong> The DNA is {{11}} copied again before meiosis II.</li>
              <li><strong>Metaphase II:</strong> Chromosomes line up individually at the cell's center. This looks like metaphase in {{12}}.</li>
              <li><strong>Anaphase II:</strong> {{13}} chromatids separate and are pulled to opposite poles.</li>
              <li><strong>Telophase II and cytokinesis:</strong> The result is four {{14}} cells that are genetically different from each other and from the parent cell.</li>
              <li><strong>Sources of variation:</strong> Crossing over, independent assortment, and the random joining of gametes at {{15}} all increase genetic diversity.</li>
              <li><strong>Nondisjunction:</strong> If chromosomes or chromatids fail to separate, gametes end up with the wrong number of chromosomes. An example is trisomy 21, which causes {{16}} syndrome.</li>
            </ul>
          `,
          blanks: [
            { id: 1, correctAnswer: "sex cells", wrongOptions: ["somatic cells", "stem cells", "daughter cells"] },
            { id: 2, correctAnswer: "diploid", wrongOptions: ["haploid", "triploid", "polyploid"] },
            { id: 3, correctAnswer: "haploid", wrongOptions: ["diploid", "triploid", "identical"] },
            { id: 4, correctAnswer: "interphase", wrongOptions: ["prophase I", "metaphase I", "telophase II"] },
            { id: 5, correctAnswer: "two", wrongOptions: ["one", "three", "four"] },
            { id: 6, correctAnswer: "bivalents", wrongOptions: ["chiasmata", "kinetochores", "centrosomes"] },
            { id: 7, correctAnswer: "Crossing over", wrongOptions: ["Cytokinesis", "Replication", "Nondisjunction"] },
            { id: 8, correctAnswer: "independent assortment", wrongOptions: ["crossing over", "nondisjunction", "amplification"] },
            { id: 9, correctAnswer: "Homologous", wrongOptions: ["Sister", "Identical", "Daughter"] },
            { id: 10, correctAnswer: "haploid", wrongOptions: ["diploid", "identical to the parent", "tetraploid"] },
            { id: 11, correctAnswer: "not", wrongOptions: ["partially", "always", "twice"] },
            { id: 12, correctAnswer: "mitosis", wrongOptions: ["metaphase I", "interphase", "G0 phase"] },
            { id: 13, correctAnswer: "Sister", wrongOptions: ["Homologous", "Non-sister", "Daughter"] },
            { id: 14, correctAnswer: "haploid", wrongOptions: ["diploid", "identical", "somatic"] },
            { id: 15, correctAnswer: "fertilization", wrongOptions: ["replication", "cytokinesis", "transduction"] },
            { id: 16, correctAnswer: "Down", wrongOptions: ["Turner", "Klinefelter", "Cystic fibrosis"] }
        ]
        },
      ]
    )
],
"SI Units": [
  // Dynamic SI Unit Problem
  () => {
    const constants = [
      {
        name: `\\varepsilon_0`,
        dim: [-1, -3, 4, 2, 0, 0, 0] // kg, m, s, A, K, mol, cd
      },
      {
        name: `\\mu_0`,
        dim: [1, 1, -2, -2, 0, 0, 0]
      },
      {
        name: `h`,
        dim: [1, 2, -1, 0, 0, 0, 0]
      },
      {
        name: `G`,
        dim: [-1, 3, -2, 0, 0, 0, 0]
      },
      {
        name: `c`,
        dim: [0, 1, -1, 0, 0, 0, 0]
      },
      {
        name: `k_B`,
        dim: [1, 2, -2, 0, -1, 0, 0]
      },
      {
        name: `R`,
        dim: [1, 2, -2, 0, -1, -1, 0]
      },
      {
        name: `\\sigma`,
        dim: [1, 0, -3, 0, -4, 0, 0]
      },
      {
        name: `m_e`,
        dim: [1, 0, 0, 0, 0, 0, 0]
      },
      {
        name: `m_p`,
        dim: [1, 0, 0, 0, 0, 0, 0]
      },
      {
        name: `k_e`,
        dim: [1, 3, -4, -2, 0, 0, 0]
      }
    ];


    const c1 = constants[getRandomInt(0, constants.length - 1)];
    let c2 = constants[getRandomInt(0, constants.length - 1)];


    // Avoid using the same constant twice for multiply/divide.
    while (c2 === c1) {
      c2 = constants[getRandomInt(0, constants.length - 1)];
    }


    // Only allow square roots when all exponents are even.
    const canSqrt = c1.dim.every((power) => power % 2 === 0);


    const operations = canSqrt
      ? ["multiply", "multiply", "divide", "divide", "square", "sqrt"]
      : ["multiply", "multiply", "divide", "divide", "square"];


    const operation = operations[getRandomInt(0, operations.length - 1)];


    let prompt;
    let dim;


    if (operation === "multiply") {
      prompt = `${c1.name} \\cdot ${c2.name}`;
      dim = c1.dim.map((power, i) => power + c2.dim[i]);
    } else if (operation === "divide") {
      prompt = `\\frac{${c1.name}}{${c2.name}}`;
      dim = c1.dim.map((power, i) => power - c2.dim[i]);
    } else if (operation === "square") {
      prompt = `\\left(${c1.name}\\right)^2`;
      dim = c1.dim.map((power) => power * 2);
    } else {
      prompt = `\\sqrt{${c1.name}}`;
      dim = c1.dim.map((power) => power / 2);
    }


    const baseNames = ["kg", "m", "s", "A", "K", "mol", "cd"];


    const dimToLatex = (d) => {
      const parts = [];


      d.forEach((power, i) => {
        if (power === 0) return;


        if (power === 1) {
          parts.push(`\\mathrm{${baseNames[i]}}`);
        } else if (power === -1) {
          parts.push(`\\mathrm{${baseNames[i]}^{-1}}`);
        } else {
          parts.push(`\\mathrm{${baseNames[i]}^{${power}}}`);
        }
      });


      return parts.length ? parts.join("\\,") : "\\mathrm{dimensionless}";
    };


    const correct = `$${dimToLatex(dim)}` + "$";


    // Distractors: reciprocal and squared version.
    const reciprocal = dim.map((power) => -power);
    const squared = dim.map((power) => power * 2);


    return makeQuestion(
      `What are the SI base units of $${prompt}$?`,
      correct,
      [
        correct,
        `$${dimToLatex(reciprocal)}$`,
        `$${dimToLatex(squared)}$`
      ],
      `Use dimensional analysis: multiplication adds exponents, division subtracts them, squaring doubles them, and a square root halves them. Therefore, the expression has SI base units ${correct}.`
    );
  },
],
"Polyatomic Ions": [
  ...[
    // Positive ions
    { name: "Ammonium", formula: "NH4", charge: "+" },
    { name: "Hydronium", formula: "H3O", charge: "+" },

    // Common negative ions
    { name: "Hydroxide", formula: "OH", charge: "-" },
    { name: "Nitrate", formula: "NO3", charge: "-" },
    { name: "Nitrite", formula: "NO2", charge: "-" },
    { name: "Nitride", formula: "N", charge: "3-" },
    { name: "Acetate", formula: "C2H3O2", charge: "-" },
    { name: "Thiocyanate", formula: "SCN", charge: "-" },
    { name: "Cyanide", formula: "CN", charge: "-" },

    // Carbon-containing ions
    { name: "Carbonate", formula: "CO3", charge: "2-" },
    { name: "Hydrogen carbonate (bicarbonate)", formula: "HCO3", charge: "-" },
    { name: "Oxalate", formula: "C2O4", charge: "2-" },

    // Sulfur-containing ions
    { name: "Sulfate", formula: "SO4", charge: "2-" },
    { name: "Sulfite", formula: "SO3", charge: "2-" },
    { name: "Hydrogen sulfate (bisulfate)", formula: "HSO4", charge: "-" },

    // Phosphorus-containing ions
    { name: "Phosphate", formula: "PO4", charge: "3-" },
    { name: "Hydrogen phosphate", formula: "HPO4", charge: "2-" },
    { name: "Dihydrogen phosphate", formula: "H2PO4", charge: "-" },
    { name: "Phosphite", formula: "PO3", charge: "3-" },
    { name: "Phosphide", formula: "P", charge: "3-" },

    // Chlorine-containing ions
    { name: "Perchlorate", formula: "ClO4", charge: "-" },
    { name: "Chlorate", formula: "ClO3", charge: "-" },
    { name: "Chlorite", formula: "ClO2", charge: "-" },
    { name: "Hypochlorite", formula: "ClO", charge: "-" },
    { name: "Chloride", formula: "Cl", charge: "-" },

    // Bromine-containing ions
    { name: "Perbromate", formula: "BrO4", charge: "-" },
    { name: "Bromate", formula: "BrO3", charge: "-" },
    { name: "Bromite", formula: "BrO2", charge: "-" },
    { name: "Hypobromite", formula: "BrO", charge: "-" },
    { name: "Bromide", formula: "Br", charge: "-" },

    // Iodine-containing ions
    { name: "Periodate", formula: "IO4", charge: "-" },
    { name: "Iodate", formula: "IO3", charge: "-" },
    { name: "Iodite", formula: "IO2", charge: "-" },
    { name: "Hypoiodite", formula: "IO", charge: "-" },
    { name: "Iodide", formula: "I", charge: "-" },

    // Transition metal-containing ions
    { name: "Chromate", formula: "CrO4", charge: "2-" },
    { name: "Dichromate", formula: "Cr2O7", charge: "2-" },
    { name: "Permanganate", formula: "MnO4", charge: "-" },
    { name: "Manganate", formula: "MnO4", charge: "2-" }
  ].map(({ name, formula, charge }) => () => ({
    type: "text",
    question: `What is the formula for the ${name.toLowerCase()} ion?`,
    correctAnswer: `(${formula})${charge}`,
    placeholder: "Enter formula and charge",
    hint:
      "Put the formula in parentheses, then write the charge outside. " +
      "Use ordinary numbers and omit 1 for a single charge.",
    explanation:
      `${name} has the formula $\\mathrm{${formula}}^{${charge}}$. ` +
      `In this quiz's typing format, enter (${formula})${charge}.`
  }))
],
"Nuclear Physics": [
  // Nuclear structure
  () => makeQuestion(
    "Which force holds protons and neutrons together in an atomic nucleus?",
    "The strong nuclear force",
    [
      "The gravitational force",
      "The electromagnetic force",
      "The weak nuclear force"
    ],
    "The strong nuclear force holds protons and neutrons together in the nucleus."
  ),

  () => makeQuestion(
    "In nuclear notation ${}^{A}_{Z}X$, what do $A$ and $Z$ represent?",
    "$A$: protons plus neutrons; $Z$: protons",
    [
      "$A$: protons; $Z$: neutrons",
      "$A$: neutrons; $Z$: protons plus neutrons",
      "$A$: electrons; $Z$: neutrons"
    ],
    "$A$ is the mass number, and $Z$ is the atomic number. The neutron number is $A-Z$."
  ),

  // Alpha decay
  () => makeQuestion(
    "What is an alpha particle?",
    "A helium-4 nucleus containing two protons and two neutrons",
    [
      "An electron emitted from a nucleus",
      "A positron emitted from a nucleus",
      "A photon emitted by an excited nucleus"
    ],
    "An alpha particle is written as ${}^{4}_{2}\\mathrm{He}$ and contains two protons and two neutrons."
  ),

  () => makeQuestion(
    "Which equation correctly represents alpha decay?",
    "${}^{A}_{Z}X \\rightarrow {}^{A-4}_{Z-2}Y + {}^{4}_{2}\\mathrm{He}$",
    [
      "${}^{A}_{Z}X \\rightarrow {}^{A}_{Z+1}Y + {}^{0}_{-1}e + \\bar{\\nu}_e$",
      "${}^{A}_{Z}X \\rightarrow {}^{A}_{Z-1}Y + {}^{0}_{+1}e + \\nu_e$",
      "${}^{A}_{Z}X^{*} \\rightarrow {}^{A}_{Z}X + {}^{0}_{0}\\gamma$"
    ],
    "Alpha decay removes two protons and two neutrons, so $A$ decreases by $4$ and $Z$ decreases by $2$."
  ),

  () => makeQuestion(
    "A nucleus with $A=238$ and $Z=92$ undergoes alpha decay. What are the daughter's values?",
    "$A=234,\\ Z=90$",
    [
      "$A=238,\\ Z=93$",
      "$A=234,\\ Z=94$",
      "$A=236,\\ Z=90$"
    ],
    "Alpha decay gives $A'=238-4=234$ and $Z'=92-2=90$."
  ),

  // Beta-minus decay
  () => makeQuestion(
    "What happens during beta-minus decay?",
    "A neutron becomes a proton, emitting an electron and an electron antineutrino.",
    [
      "A proton becomes a neutron, emitting a positron and an electron neutrino.",
      "The nucleus ejects two protons and two neutrons.",
      "An excited nucleus emits only a gamma-ray photon."
    ],
    "Beta-minus decay converts a neutron into a proton and emits $e^-$ and $\\bar{\\nu}_e$."
  ),

  () => makeQuestion(
    "Which equation correctly represents beta-minus decay?",
    "${}^{A}_{Z}X \\rightarrow {}^{A}_{Z+1}Y + {}^{0}_{-1}e + \\bar{\\nu}_e$",
    [
      "${}^{A}_{Z}X \\rightarrow {}^{A}_{Z-1}Y + {}^{0}_{+1}e + \\nu_e$",
      "${}^{A}_{Z}X \\rightarrow {}^{A-4}_{Z-2}Y + {}^{4}_{2}\\mathrm{He}$",
      "${}^{A}_{Z}X^{*} \\rightarrow {}^{A}_{Z}X + {}^{0}_{0}\\gamma$"
    ],
    "Beta-minus decay leaves $A$ unchanged and increases $Z$ by $1$."
  ),

  () => makeQuestion(
    "A nucleus with $A=14$ and $Z=6$ undergoes beta-minus decay. What are the daughter's values?",
    "$A=14,\\ Z=7$",
    [
      "$A=14,\\ Z=5$",
      "$A=10,\\ Z=4$",
      "$A=13,\\ Z=7$"
    ],
    "One neutron becomes a proton, so $A$ remains $14$ and $Z$ increases to $7$."
  ),

  // Beta-plus decay
  () => makeQuestion(
    "What happens during beta-plus decay?",
    "A proton becomes a neutron, emitting a positron and an electron neutrino.",
    [
      "A neutron becomes a proton, emitting an electron and an electron antineutrino.",
      "The nucleus ejects a helium-4 nucleus.",
      "An excited nucleus emits only a gamma-ray photon."
    ],
    "Beta-plus decay converts a proton into a neutron and emits $e^+$ and $\\nu_e$."
  ),

  () => makeQuestion(
    "Which equation correctly represents beta-plus decay?",
    "${}^{A}_{Z}X \\rightarrow {}^{A}_{Z-1}Y + {}^{0}_{+1}e + \\nu_e$",
    [
      "${}^{A}_{Z}X \\rightarrow {}^{A}_{Z+1}Y + {}^{0}_{-1}e + \\bar{\\nu}_e$",
      "${}^{A}_{Z}X \\rightarrow {}^{A-4}_{Z-2}Y + {}^{4}_{2}\\mathrm{He}$",
      "${}^{A}_{Z}X^{*} \\rightarrow {}^{A}_{Z}X + {}^{0}_{0}\\gamma$"
    ],
    "Beta-plus decay leaves $A$ unchanged and decreases $Z$ by $1$."
  ),

  () => makeQuestion(
    "A nucleus with $A=22$ and $Z=11$ undergoes beta-plus decay. What are the daughter's values?",
    "$A=22,\\ Z=10$",
    [
      "$A=22,\\ Z=12$",
      "$A=18,\\ Z=9$",
      "$A=21,\\ Z=10$"
    ],
    "One proton becomes a neutron, so $A$ remains $22$ and $Z$ decreases to $10$."
  ),

  // Gamma decay
  () => makeQuestion(
    "Which equation correctly represents gamma decay?",
    "${}^{A}_{Z}X^{*} \\rightarrow {}^{A}_{Z}X + {}^{0}_{0}\\gamma$",
    [
      "${}^{A}_{Z}X \\rightarrow {}^{A-4}_{Z-2}Y + {}^{4}_{2}\\mathrm{He}$",
      "${}^{A}_{Z}X \\rightarrow {}^{A}_{Z+1}Y + {}^{0}_{-1}e + \\bar{\\nu}_e$",
      "${}^{A}_{Z}X \\rightarrow {}^{A}_{Z-1}Y + {}^{0}_{+1}e + \\nu_e$"
    ],
    "An excited nucleus releases a gamma-ray photon without changing $A$ or $Z$."
  ),

  () => makeQuestion(
    "What does the asterisk in ${}^{A}_{Z}X^{*}$ indicate?",
    "The nucleus is in an excited energy state.",
    [
      "The nucleus contains no neutrons.",
      "The nucleus has a negative atomic number.",
      "The nucleus is an alpha particle."
    ],
    "The asterisk identifies an excited nucleus. Gamma emission allows it to transition to a lower-energy state."
  ),

  () => makeQuestion(
    "Which listed decay leaves both the mass number and atomic number unchanged?",
    "Gamma decay",
    [
      "Alpha decay",
      "Beta-minus decay",
      "Beta-plus decay"
    ],
    "Gamma decay releases energy without changing the number of protons or neutrons."
  ),

  // Comparing decay types
  () => makeQuestion(
    "Why do beta-minus and beta-plus decay leave the mass number unchanged?",
    "One nucleon changes type, but the total number of nucleons stays the same.",
    [
      "Both processes remove two protons and two neutrons.",
      "The emitted particle replaces a lost nucleon.",
      "Neither process changes a proton or neutron."
    ],
    "Beta-minus converts a neutron into a proton; beta-plus converts a proton into a neutron. The total nucleon count remains unchanged."
  ),

  () => makeQuestion(
    "Which pairing of decay type and emitted particles is correct?",
    "Beta-minus: electron and electron antineutrino",
    [
      "Beta-minus: positron and electron neutrino",
      "Beta-plus: electron and electron antineutrino",
      "Alpha: electron and positron"
    ],
    "Beta-minus emits $e^-$ and $\\bar{\\nu}_e$, while beta-plus emits $e^+$ and $\\nu_e$."
  ),

  // Baryon fundamentals
  () => makeQuestion(
    "What are baryons typically made of?",
    "Three quarks",
    [
      "Three electrons",
      "Two photons",
      "An electron and a positron"
    ],
    "The baryons in this topic each have three valence quarks."
  ),

  // Typed-answer baryon questions
  ...[
    {
      name: "Proton",
      symbol: "$p^{+}$",
      composition: "uud"
    },
    {
      name: "Neutron",
      symbol: "$n^{0}$",
      composition: "udd"
    },
    {
      name: "Delta minus",
      symbol: "$\\Delta^{-}$",
      composition: "ddd"
    },
    {
      name: "Delta double-plus",
      symbol: "$\\Delta^{++}$",
      composition: "uuu"
    },
    {
      name: "Omega minus",
      symbol: "$\\Omega^{-}$",
      composition: "sss"
    },
    {
      name: "Lambda",
      symbol: "$\\Lambda^{0}$",
      composition: "uds"
    },
    {
      name: "Sigma plus",
      symbol: "$\\Sigma^{+}$",
      composition: "uus"
    },
    {
      name: "Sigma zero",
      symbol: "$\\Sigma^{0}$",
      composition: "uds"
    },
    {
      name: "Sigma minus",
      symbol: "$\\Sigma^{-}$",
      composition: "dds"
    }
  ].map(({ name, symbol, composition }) => () => ({
    type: "text",
    question:
      `${name} (${symbol}): Enter its three-letter quark composition.`,
    correctAnswer: composition,
    placeholder: "Enter quark composition",
    hint: "Use u, d, and s. Order does not matter.",
    explanation:
      `${name} (${symbol}) has quark composition $${composition}$.`
  }))
],
"Galaxies": [
    () => makeQuestion(
      "Which letter represents elliptical galaxies in galaxy classification?",
      "E",
      ["S", "SB", "I"],
      "Elliptical galaxies are designated E."
    ),

    () => makeQuestion(
      "What does the classification E0 indicate about an elliptical galaxy?",
      "It appears nearly spherical.",
      [
        "It has tightly wound spiral arms.",
        "It has a prominent central bar.",
        "It has no stars."
      ],
      "E0 galaxies appear nearly spherical, while higher E numbers indicate a more flattened appearance."
    ),

    () => makeQuestion(
      "Which elliptical galaxy classification indicates the most flattened appearance?",
      "E7",
      ["E0", "E2", "E5"],
      "The elliptical galaxy sequence runs from E0, nearly spherical, to E7, flattened."
    ),

    () => makeQuestion(
      "How does the appearance of elliptical galaxies change from E0 to E7?",
      "They appear increasingly flattened.",
      [
        "Their spiral arms become more tightly wound.",
        "Their central bars become longer.",
        "They appear increasingly spherical."
      ],
      "Increasing E numbers indicate an increasingly flattened appearance."
    ),

    () => makeQuestion(
      "Which stellar population is characteristic of elliptical galaxies?",
      "Mostly old stars",
      [
        "Only newly formed stars",
        "Only stars orbiting in spiral arms",
        "No stars, only gas"
      ],
      "Elliptical galaxies are characterized by populations of mostly old stars."
    ),

    () => makeQuestion(
      "Which galaxy type is the most common?",
      "Elliptical galaxies",
      [
        "Spiral galaxies",
        "Barred spiral galaxies",
        "Irregular galaxies"
      ],
      "Elliptical galaxies are the most common galaxy type."
    ),

    () => makeQuestion(
      "How do stars typically orbit within an elliptical galaxy?",
      "In many different directions",
      [
        "All in the same direction within a thin disk",
        "Only along spiral arms",
        "Only in circular orbits around a central bar"
      ],
      "Stars in elliptical galaxies have orbits oriented in many different directions."
    ),

    () => makeQuestion(
      "What is a defining structural feature of a spiral galaxy?",
      "Spiral arms surrounding a central bulge",
      [
        "A nearly spherical shape with no disk",
        "A central bar with no surrounding stars",
        "An irregular distribution with no central structure"
      ],
      "Spiral galaxies have spiral arms arranged around a central bulge."
    ),

    () => makeQuestion(
      "What does S represent in galaxy classification?",
      "Spiral galaxy",
      [
        "Spherical galaxy",
        "Stellar stream",
        "Supernova bubble"
      ],
      "S is the designation for spiral galaxies."
    ),

    () => makeQuestion(
      "What distinguishes a barred spiral galaxy from an ordinary spiral galaxy?",
      "It has a bar-shaped structure through its center.",
      [
        "It contains no central bulge.",
        "It contains only old stars.",
        "It has no spiral arms."
      ],
      "Barred spiral galaxies have a central bar-shaped structure and are designated SB."
    ),

    () => makeQuestion(
      "Which designation identifies a barred spiral galaxy?",
      "SB",
      ["E", "S0", "S"],
      "SB identifies barred spiral galaxies."
    ),

    () => makeQuestion(
      "As spiral galaxy classifications progress from a to c, how do the spiral arms change?",
      "They become more loosely wound.",
      [
        "They become more tightly wound.",
        "They disappear entirely.",
        "They become a spherical halo."
      ],
      "From a to c, the spiral arms become more loosely wound."
    ),

    () => makeQuestion(
      "As spiral galaxy classifications progress from a to c, how does the central bulge change?",
      "It becomes smaller.",
      [
        "It becomes larger.",
        "It becomes a stellar stream.",
        "It becomes the entire galaxy."
      ],
      "From a to c, the central bulge becomes smaller."
    ),

    () => makeQuestion(
      "Compared with an Sa galaxy, which features would an Sc galaxy have?",
      "More loosely wound arms and a smaller central bulge",
      [
        "More tightly wound arms and a larger central bulge",
        "More loosely wound arms and a larger central bulge",
        "More tightly wound arms and a smaller central bulge"
      ],
      "The progression from a to c corresponds to more loosely wound arms and a smaller central bulge."
    ),

    () => makeQuestion(
      "How is the Milky Way classified?",
      "An SBbc barred spiral galaxy",
      [
        "An E0 elliptical galaxy",
        "An S0 galaxy",
        "An irregular galaxy"
      ],
      "The Milky Way is classified as a barred spiral galaxy of type SBbc."
    ),

    () => makeQuestion(
      "Where are the Milky Way's oldest stars found?",
      "In the halo",
      [
        "Only in the spiral arms",
        "Inside the central black hole",
        "Only in supernova bubbles"
      ],
      "The Milky Way's oldest stars are found in the halo."
    ),

    () => makeQuestion(
      "Which structures characterize an S0 galaxy?",
      "A smooth disk and a central bulge",
      [
        "Spiral arms with no central bulge",
        "A central black hole with no stars",
        "Only an irregular cloud of gas"
      ],
      "S0 galaxies have a smooth disk and a central bulge."
    ),

    () => makeQuestion(
      "S0 galaxies combine characteristics of which two galaxy types?",
      "Elliptical and spiral galaxies",
      [
        "Irregular and barred spiral galaxies",
        "Elliptical and irregular galaxies",
        "Dwarf galaxies and stellar streams"
      ],
      "S0 galaxies combine characteristics of elliptical and spiral galaxies."
    ),

    () => makeQuestion(
      "Which description best matches an irregular galaxy?",
      "A galaxy that does not fit the other regular shape categories",
      [
        "A galaxy with tightly wound spiral arms",
        "A galaxy with a smooth disk and bulge",
        "A galaxy classified between E0 and E7"
      ],
      "Irregular galaxies do not fit the other regular galaxy shape categories."
    ),

    () => makeQuestion(
      "Approximately what percentage of all galaxies are irregular?",
      "25%",
      ["5%", "50%", "75%"],
      "Irregular galaxies account for approximately 25% of all galaxies."
    ),

    () => makeQuestion(
      "What is a galactic year?",
      "The time the Sun takes to complete one orbit around the Milky Way's center",
      [
        "The time Earth takes to orbit the Sun",
        "The time light takes to cross the Milky Way",
        "The time a supernova takes to form a bubble"
      ],
      "A galactic year is one complete orbit of the Sun around the Milky Way's center, where Sagittarius A* is located."
    ),

    () => makeQuestion(
      "Approximately how long is a galactic year?",
      "225 million years",
      [
        "225 thousand years",
        "100 million years",
        "225 billion years"
      ],
      "The Sun's orbital period around the Galactic center is approximately 225 million years."
    ),

    () => makeQuestion(
      "Approximately how wide is the Milky Way?",
      "100,000 light-years",
      [
        "100 light-years",
        "1,000 light-years",
        "225 million light-years"
      ],
      "The Milky Way is approximately 100,000 light-years across."
    ),

    () => makeQuestion(
      "How do supernovae create clear bubbles in interstellar gas?",
      "They sweep away surrounding gas, creating a clearer region.",
      [
        "They gather all surrounding stars into a central bulge.",
        "They turn spiral galaxies into elliptical galaxies.",
        "They stop the Sun from orbiting the Galactic center."
      ],
      "Supernovae sweep away surrounding gas to form clearer bubble-like regions, allowing a relatively clear view."
    ),

    () => makeQuestion(
      "Which galaxy is the Milky Way currently merging with, and what does this interaction produce?",
      "The Sagittarius Dwarf Spheroidal Galaxy, producing stellar streams",
      [
        "An E7 galaxy, producing a central bar",
        "An S0 galaxy, producing supernova bubbles",
        "An Sc galaxy, producing the Galactic halo in a single event"
      ],
      "The Milky Way is merging with the Sagittarius Dwarf Spheroidal Galaxy. Stars pulled from the dwarf galaxy form stellar streams."
    ),

    () => makeQuestion(
      "What powers an active galactic nucleus?",
      "Matter falling toward and accreting onto a central black hole",
      [
        "Stars orbiting in different directions",
        "The winding of a galaxy's spiral arms",
        "The Sun completing a galactic year"
      ],
      "An active galactic nucleus is powered by matter accreting onto the galaxy's central black hole."
    )
],
"Chapter 1: End of the Age of Silicon": [
  () => makeQuestion(
    "Who coined the term “quantum supremacy”?",
    "John Preskill",
    [
      "Richard Feynman",
      "Sundar Pichai",
      "Albert Einstein"
    ],
    "The term “quantum supremacy” was coined by Caltech physicist John Preskill."
  ),

  () => makeQuestion(
    "What is the basic idea behind quantum computers?",
    "Computing directly using atoms themselves",
    [
      "Computing using only classical electrical circuits",
      "Computing by making larger microchips",
      "Computing using mechanical gears"
    ],
    "Quantum computers compute using the quantum states of atoms, as suggested by Richard Feynman."
  ),

  () => makeQuestion(
    "Which scientist suggested the idea of using atoms themselves for computation?",
    "Richard Feynman",
    [
      "John Preskill",
      "Sundar Pichai",
      "Fritz Haber"
    ],
    "Richard Feynman suggested that computers could compute using atoms themselves."
  ),

  () => makeQuestion(
    "What is the basic unit of information used by a quantum computer?",
    "Qubit",
    [
      "Bit",
      "Byte",
      "Transistor"
    ],
    "Quantum computers use qubits, the quantum analogue of classical bits."
  ),

  () => makeQuestion(
    "What condition must atoms be in for quantum computation to work?",
    "Coherence",
    [
      "Ionization",
      "Superposition of classical bits",
      "Thermal equilibrium at room temperature"
    ],
    "Atoms must be in unison, or coherence, for quantum computation to function."
  ),

  () => makeQuestion(
    "How are atoms typically brought into coherence in quantum computers?",
    "By cooling them to near 0 K",
    [
      "By heating them to extremely high temperatures",
      "By exposing them to visible light only",
      "By increasing their pressure"
    ],
    "Quantum computers often achieve coherence by cooling atoms to temperatures near absolute zero."
  ),

  () => makeQuestion(
    "Which natural process is described as a quantum process that can maintain quantum effects at normal temperatures?",
    "Photosynthesis",
    [
      "Volcanic eruptions",
      "Nuclear fission",
      "Plate tectonics"
    ],
    "Photosynthesis is described as a quantum process that can operate at normal temperatures, unlike most engineered quantum systems."
  ),

  () => makeQuestion(
    "According to Moore’s Law, how often does computing power double?",
    "Every 18 months",
    [
      "Every 18 days",
      "Every 18 years",
      "Every 225 million years"
    ],
    "Moore’s Law states that computing power doubles approximately every 18 months."
  ),

  () => makeQuestion(
    "Why is Moore’s Law slowing down?",
    "Microchips have already been optimized close to their physical limits.",
    [
      "Quantum computers have made classical computers obsolete.",
      "There is no longer any demand for faster computing.",
      "Microchips are becoming too large to manufacture."
    ],
    "Moore’s Law is slowing because conventional microchips have already been optimized near their limits."
  ),

  () => makeQuestion(
    "What comparison did Sundar Pichai make about quantum computing?",
    "It is comparable to the Wright brothers’ first flight.",
    [
      "It is comparable to the invention of the printing press.",
      "It is comparable to the discovery of fire.",
      "It is comparable to the development of the automobile."
    ],
    "Sundar Pichai compared the current stage of quantum computing to the Wright brothers’ early flight."
  ),

  () => makeQuestion(
    "Which company was the first major quantum computing company to go public?",
    "IonQ",
    [
      "IBM",
      "Google",
      "ExxonMobil"
    ],
    "IonQ was the first major quantum computing company to become publicly traded."
  ),

  () => makeQuestion(
    "What is the purpose of the National Quantum Initiative Act?",
    "To fund quantum research",
    [
      "To regulate lithium-sulfur battery sales",
      "To replace classical computers with quantum computers immediately",
      "To fund the Haber-Bosch process"
    ],
    "The National Quantum Initiative Act provides funding for quantum research."
  ),

  () => makeQuestion(
    "What is computational chemistry in the context of quantum computing?",
    "Simulating chemical properties using quantum computers",
    [
      "Using classical computers to build physical batteries",
      "Using quantum computers only to encrypt data",
      "Using chemical reactions to cool atoms"
    ],
    "Computational chemistry uses quantum computers to simulate the properties and behavior of chemicals."
  ),

  () => makeQuestion(
    "What is the key bottleneck for solar energy?",
    "The battery",
    [
      "The solar panel",
      "The electrical grid",
      "The inverter"
    ],
    "The battery is the key bottleneck for solar energy."
  ),

  () => makeQuestion(
    "Which battery technology are utilities and car companies trying to improve?",
    "Lithium-sulfur batteries",
    [
      "Lead-acid batteries",
      "Nickel-cadmium batteries",
      "Alkaline batteries"
    ],
    "Utilities and car companies are working to increase the capacity and recharge speed of lithium-sulfur batteries."
  ),

  () => makeQuestion(
    "Which two battery characteristics are companies trying to improve in lithium-sulfur batteries?",
    "Capacity and recharge speed",
    [
      "Color and weight",
      "Voltage and temperature",
      "Cost and thickness"
    ],
    "Companies are trying to increase lithium-sulfur battery capacity and recharge speed."
  ),

  () => makeQuestion(
    "Which company uses IBM’s quantum computers to develop new chemicals for low-energy processing and carbon capture?",
    "ExxonMobil",
    [
      "IonQ",
      "Google",
      "Tesla"
    ],
    "ExxonMobil uses IBM’s computers to help create new chemicals for low-energy processing and carbon capture."
  ),

  () => makeQuestion(
    "What drove the Green Revolution?",
    "The Haber-Bosch process",
    [
      "The development of lithium-sulfur batteries",
      "The invention of quantum supremacy",
      "The National Quantum Initiative Act"
    ],
    "The Green Revolution was driven by the Haber-Bosch process, which enabled large-scale fertilizer production."
  ),

  () => makeQuestion(
    "Approximately what percentage of the world’s energy is used by the Haber-Bosch process?",
    "2%",
    [
      "10%",
      "25%",
      "50%"
    ],
    "The Haber-Bosch process accounts for approximately 2% of the world’s energy use."
  ),

  () => makeQuestion(
    "How might quantum computers affect the Haber-Bosch process?",
    "They could reduce the amount of energy it requires.",
    [
      "They could eliminate the need for nitrogen.",
      "They could make the process require more energy.",
      "They could replace fertilizer with solar panels."
    ],
    "Quantum computers could help make the Haber-Bosch process more efficient, reducing its energy use."
  )
],
"Chapter 2: End of the Digital Age": [
  () => makeQuestion(
    "What is the Antikythera mechanism considered to be?",
    "The world’s oldest computer",
    [
      "The first electronic computer",
      "The first steam engine",
      "The first telescope"
    ],
    "The Antikythera mechanism, created by the Greeks about 2,000 years ago, is considered the world’s oldest computer."
  ),

  () => makeQuestion(
    "What did the Antikythera mechanism simulate?",
    "The movements of heavenly bodies",
    [
      "Weather patterns",
      "Human brains",
      "Ocean currents"
    ],
    "The Antikythera mechanism was used to simulate the movements of astronomical bodies."
  ),

  () => makeQuestion(
    "Who is known as the father of the computer?",
    "Charles Babbage",
    [
      "Alan Turing",
      "David Hilbert",
      "Kurt Gödel"
    ],
    "Charles Babbage is known as the father of the computer."
  ),

  () => makeQuestion(
    "What were Babbage’s two main goals for his machine?",
    "To predict astronomical movements and produce accurate navigational charts",
    [
      "To encrypt messages and build rockets",
      "To create artificial intelligence and translate languages",
      "To calculate taxes and design bridges"
    ],
    "Babbage wanted a machine that could predict astronomical movements and produce accurate navigational charts."
  ),

  () => makeQuestion(
    "Who did Charles Babbage recruit to help with his computing work?",
    "Ada Lovelace",
    [
      "Grace Hopper",
      "Marie Curie",
      "Rosalind Franklin"
    ],
    "Babbage recruited Ada Lovelace to help with his computing project."
  ),

  () => makeQuestion(
    "What is Ada Lovelace known as?",
    "The world’s first programmer",
    [
      "The inventor of the vacuum tube",
      "The founder of artificial intelligence",
      "The first computer engineer"
    ],
    "Ada Lovelace is known as the world’s first programmer."
  ),

  () => makeQuestion(
    "What program did Ada Lovelace write?",
    "A program to produce Bernoulli numbers",
    [
      "A program to break the Enigma code",
      "A program to simulate planetary motion",
      "A program to run the Turing test"
    ],
    "Ada Lovelace wrote a program that could produce Bernoulli numbers."
  ),

  () => makeQuestion(
    "What did David Hilbert propose?",
    "23 major unsolved problems in mathematics",
    [
      "23 rules for building computers",
      "23 laws of physics",
      "23 types of artificial intelligence"
    ],
    "David Hilbert proposed 23 major unsolved problems that shaped much of 20th-century mathematics."
  ),

  () => makeQuestion(
    "What did Hilbert want to prove about mathematics?",
    "That all true mathematical statements could be proven from a set of axioms",
    [
      "That mathematics was purely based on observation",
      "That computers could never solve equations",
      "That geometry was more important than algebra"
    ],
    "One of Hilbert’s goals was to prove that all true statements in mathematics could be proven from a given set of axioms."
  ),

  () => makeQuestion(
    "What did Kurt Gödel prove about mathematics?",
    "That mathematics can never be fully completed",
    [
      "That every math problem has a simple solution",
      "That all numbers are rational",
      "That computers can solve every problem"
    ],
    "Kurt Gödel proved that it is impossible to prove every true mathematical statement, meaning math can never be completed."
  ),

  () => makeQuestion(
    "What question did Alan Turing ask?",
    "Can computers prove everything?",
    [
      "Can computers travel through time?",
      "Can computers replace the human brain?",
      "Can computers create new elements?"
    ],
    "Turing asked whether computers could prove everything, building on Gödel’s work."
  ),

  () => makeQuestion(
    "What did Alan Turing develop to explore computation?",
    "The Turing machine",
    [
      "The Colossus computer",
      "The Antikythera mechanism",
      "The Bernoulli engine"
    ],
    "Alan Turing developed the Turing machine as a theoretical model of computation."
  ),

  () => makeQuestion(
    "How does a Turing machine work?",
    "It reads symbols on an infinite tape and follows rules to write, move, change state, or halt",
    [
      "It uses vacuum tubes to process electrical signals",
      "It simulates planets using gears",
      "It stores data only in magnetic disks"
    ],
    "A Turing machine reads the symbol under its head on an infinite tape, then writes, moves, changes state, or halts according to fixed rules."
  ),

  () => makeQuestion(
    "What did Turing use the Turing machine to prove?",
    "That Gödel’s work was correct",
    [
      "That Babbage’s machine could be built",
      "That the Enigma code was unbreakable",
      "That AI already existed"
    ],
    "Turing used his machine to support Gödel’s conclusion that not all true mathematical statements can be proven."
  ),

  () => makeQuestion(
    "What did Alan Turing help break during World War II?",
    "Nazi Germany’s Enigma code",
    [
      "The Soviet Union’s diplomatic code",
      "The Japanese naval code",
      "The British government’s code"
    ],
    "Turing helped break Nazi Germany’s Enigma code during World War II."
  ),

  () => makeQuestion(
    "What machine did Turing design to decode German messages?",
    "The Bombe",
    [
      "The Colossus",
      "The Analytical Engine",
      "The Turing test machine"
    ],
    "Turing designed the Bombe machine to help decode German Enigma messages."
  ),

  () => makeQuestion(
    "What was Colossus?",
    "The first programmable digital electronic computer",
    [
      "The first mechanical calculator",
      "The first quantum computer",
      "The first personal computer"
    ],
    "Colossus was the first programmable digital electronic computer."
  ),

  () => makeQuestion(
    "What did Colossus use as logic circuits?",
    "Vacuum tubes",
    [
      "Transistors",
      "Microchips",
      "Mechanical gears"
    ],
    "Colossus used vacuum tubes as its logic circuits."
  ),

  () => makeQuestion(
    "What question inspired early AI research?",
    "Is the brain a Turing machine of sorts?",
    [
      "Can machines build other machines?",
      "Is the universe made of mathematics?",
      "Can computers feel emotions?"
    ],
    "Early AI research was inspired by the question of whether the brain works like a Turing machine."
  ),

  () => makeQuestion(
    "What does the Turing test measure?",
    "Whether a machine can convince a human judge that it is human",
    [
      "Whether a machine can solve math proofs",
      "Whether a machine can break encryption",
      "Whether a machine can move like a human"
    ],
    "The Turing test asks whether a human judge, conversing by text, can reliably tell a machine apart from a human."
  ),

  () => makeQuestion(
    "Has any machine passed the Turing test?",
    "No",
    [
      "Yes, in 1950",
      "Yes, in 1997",
      "Yes, every AI passes it"
    ],
    "No machine has passed the Turing test yet."
  )
],
"Chapter 3: Rise of the Quantum": [
  () => makeQuestion(
    "Who created quantum theory?",
    "Max Planck",
    [
      "Albert Einstein",
      "Erwin Schrödinger",
      "Werner Heisenberg"
    ],
    "Max Planck is credited with creating quantum theory."
  ),

  () => makeQuestion(
    "What idea did Planck’s quantum theory challenge?",
    "Newtonian determinism",
    [
      "Relativity",
      "Evolution",
      "Classical thermodynamics"
    ],
    "Planck’s theory challenged Newtonian determinism, which viewed the universe as a clock obeying Newton’s laws."
  ),

  () => makeQuestion(
    "What did Planck propose about energy?",
    "It comes in packets of a certain size",
    [
      "It flows continuously in any amount",
      "It exists only as waves",
      "It cannot be measured"
    ],
    "Planck stated that energy occurs in discrete packets called quanta."
  ),

  () => makeQuestion(
    "What problem did Planck’s idea of energy quanta solve?",
    "The Rayleigh-Jeans catastrophe",
    [
      "The photoelectric effect",
      "Quantum entanglement",
      "The uncertainty principle"
    ],
    "Planck’s idea of energy packets solved the problem of predicting light emitted from a hot object, known as the Rayleigh-Jeans catastrophe."
  ),

  () => makeQuestion(
    "What does Planck’s constant show?",
    "That energy at very small scales comes in discrete packets",
    [
      "That energy is always continuous",
      "That light travels faster than anything else",
      "That gravity controls quantum particles"
    ],
    "Planck’s constant shows that energy at very small scales comes in discrete packets called quanta."
  ),

  () => makeQuestion(
    "What happens to physics as Planck’s constant approaches zero?",
    "We get Newtonian physics",
    [
      "We get quantum physics",
      "We get relativity",
      "We get no physics"
    ],
    "As Planck’s constant goes to zero, quantum effects disappear and Newtonian physics applies."
  ),

  () => makeQuestion(
    "What did Einstein explain using light quanta?",
    "The photoelectric effect",
    [
      "The double-slit experiment",
      "Quantum entanglement",
      "Schrödinger’s cat"
    ],
    "Einstein explained the photoelectric effect by claiming that light energy could occur in quanta."
  ),

  () => makeQuestion(
    "What question did Louis de Broglie ask?",
    "If light can be a particle and wave, why can’t matter?",
    [
      "Can matter travel faster than light?",
      "Can energy be created from nothing?",
      "Can particles exist without mass?"
    ],
    "De Broglie asked whether matter, like light, could behave as both a particle and a wave."
  ),

  () => makeQuestion(
    "What does the double-slit experiment demonstrate?",
    "That light and particles can behave like both waves and particles",
    [
      "That particles always travel in straight lines",
      "That light cannot interfere with itself",
      "That electrons have no mass"
    ],
    "The double-slit experiment shows wave-particle behavior through interference patterns."
  ),

  () => makeQuestion(
    "What happens to the double-slit interference pattern when you measure which slit a particle passes through?",
    "It disappears",
    [
      "It becomes stronger",
      "It splits into two patterns",
      "It reverses direction"
    ],
    "Trying to measure which slit a particle passes through destroys the interference pattern."
  ),

  () => makeQuestion(
    "What does Schrödinger’s equation describe?",
    "How a quantum particle’s wave function changes over time",
    [
      "How planets orbit the Sun",
      "How light travels through glass",
      "How atoms combine in chemical reactions"
    ],
    "Schrödinger’s equation describes the time evolution of a quantum particle’s wave function."
  ),

  () => makeQuestion(
    "What can Schrödinger’s equation help calculate?",
    "The probabilities of a particle’s location or energy",
    [
      "The exact path of every particle",
      "The age of the universe",
      "The speed of light"
    ],
    "The equation lets you calculate probabilities for where a particle may be found or what energy it may have."
  ),

  () => makeQuestion(
    "What is Schrödinger’s cat a thought experiment about?",
    "Superposition before observation",
    [
      "Quantum tunneling",
      "Entanglement between cats",
      "The speed of light"
    ],
    "Schrödinger’s cat links a cat’s fate to a random quantum event, placing it in a superposition of alive and dead before observation."
  ),

  () => makeQuestion(
    "What did George Berkeley believe about objects?",
    "They do not exist until observed",
    [
      "They exist independently of observation",
      "They are made entirely of energy",
      "They cannot change over time"
    ],
    "George Berkeley believed that objects do not exist until they are observed."
  ),

  () => makeQuestion(
    "What did Max Born say about the wave function?",
    "Its amplitude gives the probability of finding a particle in a state or location",
    [
      "It gives the exact position of a particle",
      "It describes only light waves",
      "It proves particles have no energy"
    ],
    "Max Born interpreted the wave function’s amplitude as a probability for a particle’s state or location."
  ),

  () => makeQuestion(
    "What is Heisenberg’s uncertainty principle?",
    "Certain pairs of properties cannot both be known with perfect precision at the same time",
    [
      "All particles have uncertain mass",
      "Energy cannot be measured",
      "Light always behaves as a particle"
    ],
    "The uncertainty principle states that certain pairs of properties, such as position and momentum, cannot both be known perfectly at once."
  ),

  () => makeQuestion(
    "What did John von Neumann propose about the macroworld and microworld?",
    "There is an invisible wall between them with different laws of physics",
    [
      "They follow exactly the same laws",
      "The microworld does not exist",
      "The macroworld is made of quanta"
    ],
    "Von Neumann proposed that the macro and micro worlds are separated by an invisible wall and follow different physical laws."
  ),

  () => makeQuestion(
    "What did Bohr and Einstein disagree about?",
    "Whether quantum randomness is fundamental or shows the theory is incomplete",
    [
      "Whether light has a speed limit",
      "Whether atoms contain electrons",
      "Whether gravity exists"
    ],
    "Bohr and Einstein disagreed over the meaning of quantum mechanics, especially whether its randomness is fundamental."
  ),

  () => makeQuestion(
    "Who wrote the EPR paper?",
    "Einstein, Podolsky, and Rosen",
    [
      "Planck, Bohr, and Heisenberg",
      "Schrödinger, Born, and de Broglie",
      "Newton, Maxwell, and Faraday"
    ],
    "The EPR paper was written by Einstein, Podolsky, and Rosen."
  ),

  () => makeQuestion(
    "What did the EPR paper argue about quantum entanglement?",
    "That it shows quantum mechanics cannot be a complete description of reality",
    [
      "That it proves particles cannot interact",
      "That it eliminates randomness from physics",
      "That it only applies to light"
    ],
    "The EPR paper argued that entanglement implies quantum mechanics is incomplete because measuring one particle seems to reveal a property of a distant particle."
  ),

  () => makeQuestion(
    "What role did Heisenberg have during World War II?",
    "He was the Nazi lead on developing the atomic bomb",
    [
      "He led the Allied atomic bomb project",
      "He broke the Enigma code",
      "He designed radar systems"
    ],
    "Heisenberg led Nazi Germany’s atomic bomb development effort, which failed."
  )
],
"Chapter 4: Dawn of Quantum Computers": [
  () => makeQuestion(
    "Who created the transistor?",
    "John Bardeen, Walter Brattain, and William Shockley",
    [
      "Albert Einstein, Max Planck, and Niels Bohr",
      "Richard Feynman, David Deutsch, and Peter Shor",
      "Andre Geim, Konstantin Novoselov, and John Wheeler"
    ],
    "John Bardeen, Walter Brattain, and William Shockley created the transistor."
  ),

  () => makeQuestion(
    "What type of material does a transistor use to control the flow of electrons?",
    "A semiconductor",
    [
      "A superconductor",
      "A permanent magnet",
      "An electrical insulator alone"
    ],
    "Transistors use semiconductors, whose electrical properties allow the flow of electrons to be controlled."
  ),

  () => makeQuestion(
    "In the simplified fabrication process described, what defines the circuit pattern?",
    "A template containing an image of the desired circuits",
    [
      "A magnetic field surrounding the wafer",
      "An image taken by an electron microscope",
      "A laser beam carrying an encryption key"
    ],
    "The process begins with a template containing the circuit pattern to be transferred to the wafer."
  ),

  () => makeQuestion(
    "What material is the wafer made of in the described transistor fabrication process?",
    "Silicon",
    [
      "Copper",
      "Graphene",
      "Steel"
    ],
    "The described process uses a silicon wafer as the foundation for the circuits."
  ),

  () => makeQuestion(
    "What kind of radiation is used to transfer the template's pattern in the described process?",
    "Ultraviolet radiation",
    [
      "Radio waves",
      "Infrared radiation",
      "Microwaves"
    ],
    "The described process uses ultraviolet radiation to help transfer the circuit pattern."
  ),

  () => makeQuestion(
    "In the simplified fabrication sequence described, what follows ultraviolet exposure and removal of the template?",
    "An acid treatment",
    [
      "Freezing the wafer",
      "Adding a permanent magnet",
      "Measuring an entangled qubit"
    ],
    "In the simplified sequence, the template is removed and an acid treatment follows."
  ),

  () => makeQuestion(
    "What interactions does quantum electrodynamics describe?",
    "Interactions between light and electrically charged particles",
    [
      "Interactions between planets and their moons",
      "Interactions between sound waves and ocean currents",
      "Interactions between gravity and spacetime alone"
    ],
    "Richard Feynman helped develop quantum electrodynamics, which describes interactions involving light and charged particles, including electrons and photons."
  ),

  () => makeQuestion(
    "How much money did Feynman offer for each of his two miniaturization challenges?",
    "$1,000",
    [
      "$100",
      "$10,000",
      "$1,000,000"
    ],
    "Feynman offered two prizes of $1,000 each for completing his miniaturization challenges."
  ),

  () => makeQuestion(
    "What was Feynman's book-page miniaturization challenge?",
    "Shrink a page so that it could only be read using an electron microscope",
    [
      "Print a book using only a single letter",
      "Make a page visible from the Moon",
      "Store a page inside a laser without encoding it"
    ],
    "One challenge was to miniaturize a page of text so dramatically that reading it would require an electron microscope."
  ),

  () => makeQuestion(
    "What was Feynman's miniature electric motor challenge?",
    "Build an electric motor that fits inside a cube measuring 1/64 inch on each side",
    [
      "Build an electric motor with no moving parts",
      "Build an electric motor the size of a car",
      "Build an electric motor powered only by gravity"
    ],
    "Feynman challenged people to build a working electric motor small enough to fit inside a cube measuring 1/64 inch on each side."
  ),

  () => makeQuestion(
    "What does the principle of least action say about a physical system's actual path?",
    "Small changes to the path produce no first-order change in its action",
    [
      "It must always be the shortest path through space",
      "It must always take the least time",
      "It must use no energy"
    ],
    "The actual path makes the action stationary: a small variation in the path produces no first-order change in the action."
  ),

  () => makeQuestion(
    "What is action in the principle of least action?",
    "The time integral of the system's Lagrangian",
    [
      "The total distance traveled divided by time",
      "The number of particles in the system",
      "The probability of observing a photon"
    ],
    "Action is calculated by integrating the system's Lagrangian over time."
  ),

  () => makeQuestion(
    "What is the central idea of Feynman's path integral approach?",
    "Combine quantum contributions from all possible paths",
    [
      "Assume a particle follows only the shortest path",
      "Ignore every path that cannot be observed directly",
      "Replace all particle motion with gravitational motion"
    ],
    "Feynman's path integral approach combines contributions from all possible paths, rather than assigning a particle just one classical path."
  ),

  () => makeQuestion(
    "Which equation could Feynman derive using his path integral approach?",
    "Schrödinger's equation",
    [
      "Newton's law of universal gravitation",
      "Einstein's equation for mass-energy equivalence",
      "The ideal gas equation"
    ],
    "Feynman's path integral formulation provides a way to derive Schrödinger's equation."
  ),

  () => makeQuestion(
    "Which two scientists are associated with the discovery of graphene in these notes?",
    "Andre Geim and Konstantin Novoselov",
    [
      "John Bardeen and Walter Brattain",
      "Albert Einstein and Max Planck",
      "David Deutsch and Peter Shor"
    ],
    "The notes credit Andre Geim and Konstantin Novoselov with the discovery of graphene."
  ),

  () => makeQuestion(
    "What is graphene?",
    "A one-atom-thick layer of carbon",
    [
      "A thick sheet of silicon",
      "A liquid made of electrically charged particles",
      "A metal composed entirely of photons"
    ],
    "Graphene is a layer of carbon just one atom thick and is known for its exceptional strength."
  ),

  () => makeQuestion(
    "What question did David Deutsch ask about computation?",
    "Can quantum mechanics be applied to a Turing machine?",
    [
      "Can a computer operate without following any rules?",
      "Can a transistor move faster than light?",
      "Can a classical computer eliminate quantum uncertainty?"
    ],
    "Deutsch explored whether the principles of quantum mechanics could be applied to the theoretical model of computation called a Turing machine."
  ),

  () => makeQuestion(
    "What interpretation of quantum mechanics did Hugh Everett propose?",
    "The many-worlds interpretation",
    [
      "The theory of relativity",
      "The uncertainty principle",
      "The classical wave theory of light"
    ],
    "Everett proposed the many-worlds interpretation, in which the wave function does not collapse and different outcomes persist in different branches."
  ),

  () => makeQuestion(
    "According to Everett's interpretation, what happens to the wave function during a measurement?",
    "It continues evolving without collapsing",
    [
      "It disappears completely",
      "It becomes a classical particle with no quantum properties",
      "It stops changing for the rest of time"
    ],
    "In Everett's interpretation, measurement does not collapse the wave function; the possible outcomes correspond to different branches."
  ),

  () => makeQuestion(
    "Who was Hugh Everett's professor?",
    "John Wheeler",
    [
      "Max Planck",
      "Peter Shor",
      "Walter Brattain"
    ],
    "John Wheeler was Everett's professor and tried to bring his ideas into discussion with Niels Bohr."
  ),

  () => makeQuestion(
    "Which set contains the four main quantum concepts listed in these notes?",
    "Superposition, entanglement, sum over paths, and tunneling",
    [
      "Gravity, friction, acceleration, and inertia",
      "Voltage, resistance, current, and capacitance",
      "Reflection, refraction, convection, and conduction"
    ],
    "The notes highlight superposition, entanglement, sum over paths, and tunneling."
  ),

  () => makeQuestion(
    "What major possibility did Peter Shor demonstrate for quantum computing?",
    "Efficiently factoring large integers, threatening certain widely used encryption systems",
    [
      "Breaking every possible encryption method without exception",
      "Sending information faster than light",
      "Eliminating the need for encryption keys"
    ],
    "Shor's algorithm showed how a sufficiently capable quantum computer could factor large integers efficiently, threatening encryption systems that rely on factoring being difficult."
  ),

  () => makeQuestion(
    "What does it mean for a laser beam to be linearly polarized?",
    "Its electric field oscillates along a particular direction",
    [
      "Its light travels at different speeds in every direction",
      "Its photons have stopped moving",
      "Its energy has been converted entirely into sound"
    ],
    "Linear polarization means that the light's electric field oscillates along a particular direction perpendicular to its direction of travel."
  ),

  () => makeQuestion(
    "How can quantum communication reveal an attempt to intercept a key?",
    "An eavesdropper's measurements can introduce detectable disturbances",
    [
      "An intercepted photon automatically sends an alarm message",
      "The communication beam becomes visible to the naked eye",
      "The encryption key becomes longer whenever it is copied"
    ],
    "Measurements made by an eavesdropper can disturb the quantum states used to distribute a key, introducing errors that the communicating parties can detect."
  ),

  () => makeQuestion(
    "What is the main purpose of quantum key distribution?",
    "To establish a shared encryption key using quantum states",
    [
      "To transmit matter through a laser beam",
      "To make all messages public",
      "To increase the speed of light"
    ],
    "Quantum key distribution uses quantum states to establish shared keys while allowing the communicating parties to check for evidence of eavesdropping."
  ),

  () => makeQuestion(
    "What quantum resource is used in the entanglement-based form of quantum key distribution described in these notes?",
    "Entangled qubits",
    [
      "Classical clockwork mechanisms",
      "Unpolarized sound waves",
      "Gravitational orbits"
    ],
    "Entanglement-based quantum key distribution uses correlations between entangled qubits to help establish a shared encryption key."
  )
],
"Chapter 5: The Race is On": [
  () => makeQuestion(
    "According to the chapter, which company developed a 433-qubit quantum computer?",
    "IBM",
    [
      "Google",
      "Honeywell",
      "Microsoft"
    ],
    "The chapter identifies IBM as the developer of a 433-qubit quantum computer; this figure reflects the chapter's account rather than a current ranking."
  ),

  () => makeQuestion(
    "What long-term qubit target does the chapter describe?",
    "One million qubits",
    [
      "One hundred thousand qubits",
      "Ten million qubits",
      "One billion qubits"
    ],
    "The chapter describes a goal of reaching one million qubits."
  ),

  () => makeQuestion(
    "Why are superconducting quantum computers cooled to temperatures near absolute zero?",
    "To support superconductivity and reduce disturbances to quantum states",
    [
      "To turn electrical signals into polarized photons",
      "To hold charged atoms in fixed positions",
      "To increase the resistance of their circuits"
    ],
    "Extremely low temperatures support superconducting circuits and help protect the quantum states needed for computation."
  ),

  () => makeQuestion(
    "What does coherence time describe?",
    "How long a system preserves its quantum coherence",
    [
      "How long a cooling system takes to reach operating temperature",
      "How long a processor takes to complete an entire algorithm",
      "How long a laser pulse takes to travel between qubits"
    ],
    "Coherence time measures how long quantum coherence persists before disturbances degrade it."
  ),

  () => makeQuestion(
    "Which difficulty does the chapter emphasize for superconducting quantum computers?",
    "Maintaining extremely cold, carefully isolated operating conditions",
    [
      "Producing enough light to connect distant beam splitters",
      "Keeping individual ions suspended without collisions",
      "Manufacturing silicon that cannot transmit infrared light"
    ],
    "The chapter emphasizes the complex cooling and environmental isolation needed to preserve coherence."
  ),

  () => makeQuestion(
    "What is the purpose of using redundant physical qubits in quantum error correction?",
    "To protect logical quantum information against errors",
    [
      "To eliminate the need for low-temperature operation",
      "To make every physical qubit perform a separate algorithm",
      "To replace entanglement with ordinary electrical signals"
    ],
    "Redundant physical qubits help encode and protect logical quantum information rather than simply serving as independent computational units."
  ),

  () => makeQuestion(
    "What possible error-correction overhead does the chapter mention?",
    "As many as 1,000 physical qubits for one logical qubit",
    [
      "As many as 1,000 logical qubits for one physical qubit",
      "One additional physical qubit for every 1,000 logical qubits",
      "Exactly 1,000 physical qubits for every complete processor"
    ],
    "The chapter suggests that protecting one logical qubit could require as many as 1,000 physical qubits; it presents this as a possible overhead, not a universal fixed ratio."
  ),

  () => makeQuestion(
    "What development timeline does the chapter attribute to Google?",
    "A million-qubit processor might be attainable within ten years",
    [
      "A million-qubit processor might be attainable within two years",
      "A hundred-million-qubit processor might be attainable within ten years",
      "A thousand-qubit processor might be attainable within twenty years"
    ],
    "The chapter reports a ten-year estimate for a million-qubit processor; this is the estimate presented in the text, not a new forecast."
  ),

  () => makeQuestion(
    "What serves as the quantum information carrier in an ion-trap quantum computer?",
    "Trapped ions",
    [
      "Photons moving through optical circuits",
      "Currents in superconducting circuits",
      "Protected states in semiconductor nanowires"
    ],
    "Ion-trap quantum computers encode quantum information in the states of trapped ions."
  ),

  () => makeQuestion(
    "How does the chapter describe changing the states of trapped-ion qubits?",
    "Applying microwave signals or laser beams",
    [
      "Passing infrared light through a chain of beam splitters",
      "Etching new pathways into a silicon wafer",
      "Changing the topology of an indium antimonide nanowire"
    ],
    "Microwave signals or laser beams can drive transitions between the states used to encode trapped-ion qubits."
  ),

  () => makeQuestion(
    "What trade-off does the chapter associate with ion-trap quantum computers?",
    "Longer coherence times but difficulty scaling up",
    [
      "Shorter coherence times but no need for precise control",
      "Easier scaling but a requirement for optical beam splitters",
      "Room-temperature operation but no ability to entangle qubits"
    ],
    "The chapter presents long coherence times as an advantage of trapped ions and scaling as a major challenge."
  ),

  () => makeQuestion(
    "Which company does the chapter associate with leadership in ion-trap quantum computing?",
    "Honeywell",
    [
      "Xanadu",
      "PsiQuantum",
      "D-Wave"
    ],
    "The chapter identifies Honeywell with the ion-trap approach."
  ),

  () => makeQuestion(
    "Which country does the chapter highlight for a major photonic quantum computing demonstration?",
    "China",
    [
      "Canada",
      "The Netherlands",
      "The United States"
    ],
    "The chapter highlights a Chinese photonic quantum computing demonstration."
  ),

  () => makeQuestion(
    "What performance comparison does the chapter report for the Chinese photonic demonstration?",
    "About 200 seconds versus an estimated half-billion years on a classical computer",
    [
      "About 200 minutes versus an estimated half-billion years on a classical computer",
      "About 200 seconds versus an estimated half-million years on a classical computer",
      "About 2,000 seconds versus an estimated five billion years on a classical computer"
    ],
    "The chapter reports approximately 200 seconds for a particular task, compared with an estimated half-billion years using classical computation; this is not a claim about every computational problem."
  ),

  () => makeQuestion(
    "What property of light is described by its polarization?",
    "The orientation of its electric-field oscillations",
    [
      "The spacing between successive wave crests",
      "The number of photons emitted each second",
      "The phase difference between separate laser pulses"
    ],
    "Polarization describes the orientation of the electric field's oscillations, rather than the light's wavelength, intensity, or relative phase."
  ),

  () => makeQuestion(
    "What role does a beam splitter play in the photonic setup described?",
    "It directs light into transmitted and reflected paths",
    [
      "It converts light into the electrical current of a superconducting qubit",
      "It traps charged atoms at fixed positions",
      "It removes all but one wavelength from a laser beam"
    ],
    "A beam splitter divides incoming light between transmitted and reflected paths; the chapter describes an approximately equal split."
  ),

  () => makeQuestion(
    "How does the chapter describe Xanadu's photonic chip?",
    "It guides infrared light through a microscopic network of beam splitters",
    [
      "It controls trapped ions using a microscopic network of electrodes",
      "It manipulates superconducting currents through magnetic fields",
      "It stores quantum information in indium antimonide nanowires"
    ],
    "The chapter describes Xanadu's chip as manipulating infrared light through a microscopic network of beam splitters."
  ),

  () => makeQuestion(
    "Which limitation does the chapter attribute to the Xanadu system it describes?",
    "It had only eight qubits and still required supercooling",
    [
      "It had 433 qubits but could not manipulate infrared light",
      "It had 5,600 qubits but could perform only quantum annealing",
      "It had one million qubits but required trapped ions"
    ],
    "The chapter describes an eight-qubit Xanadu system that still required supercooling; these details refer to the system discussed in the text."
  ),

  () => makeQuestion(
    "Which company does the chapter associate with silicon photonic quantum computing?",
    "PsiQuantum",
    [
      "Honeywell",
      "D-Wave",
      "Microsoft"
    ],
    "The chapter associates PsiQuantum with silicon photonic quantum computing."
  ),

  () => makeQuestion(
    "Why is silicon useful for the photonic approach described in the chapter?",
    "It supports established electronic fabrication and can guide suitable wavelengths of light",
    [
      "It naturally traps ions and eliminates the need for control fields",
      "It remains superconducting at ordinary room temperature",
      "It prevents photons from interacting with any surrounding material"
    ],
    "The chapter emphasizes silicon's connection to transistor fabrication and its usefulness in transmitting light in photonic circuits."
  ),

  () => makeQuestion(
    "Which company does the chapter associate with topological quantum computing?",
    "Microsoft",
    [
      "Xanadu",
      "Honeywell",
      "D-Wave"
    ],
    "The chapter identifies Microsoft with the topological approach to quantum computing."
  ),

  () => makeQuestion(
    "What material featured in the Delft research discussed in the chapter?",
    "Indium antimonide nanowires",
    [
      "Silicon photonic waveguides",
      "Superconducting wire loops",
      "Trapped-ion chains"
    ],
    "The chapter discusses Delft research involving indium antimonide nanowires."
  ),

  () => makeQuestion(
    "What happened to the Delft research paper discussed in the chapter?",
    "It was withdrawn after its findings were challenged",
    [
      "It became the basis of the 433-qubit IBM processor",
      "It was expanded into a commercial trapped-ion computer",
      "It established that all quantum computers can operate at room temperature"
    ],
    "The chapter states that the paper's findings were challenged and the paper was subsequently withdrawn."
  ),

  () => makeQuestion(
    "What qubit count and future target does the chapter attribute to D-Wave?",
    "About 5,600 qubits, with a goal above 7,000",
    [
      "About 433 qubits, with a goal above 1,000",
      "About 1,000 qubits, with a goal above 5,600",
      "About 7,000 qubits, with a goal above one million"
    ],
    "The chapter reports a D-Wave claim of roughly 5,600 qubits and a target exceeding 7,000; these are figures from the chapter, not a current product update."
  ),

  () => makeQuestion(
    "What price range does the chapter give for D-Wave computers?",
    "$10 million to $15 million",
    [
      "$1 million to $5 million",
      "$20 million to $25 million",
      "$50 million to $100 million"
    ],
    "The chapter gives a commercial price range of $10 million to $15 million."
  ),

  () => makeQuestion(
    "How does the chapter describe D-Wave's computational approach?",
    "Manipulating superconducting currents so the system moves toward a low-energy state",
    [
      "Guiding infrared photons through a network of beam splitters",
      "Applying laser pulses to ions held in electromagnetic traps",
      "Encoding information in the topology of semiconductor nanowires"
    ],
    "The chapter describes controlling currents in superconducting wires and seeking a low-energy state, rather than using the trapped-ion or photonic approaches."
  )
],
"Chapter 6: The Origin of Life": [
  () => makeQuestion(
    "What theory did Louis Pasteur's 19th-century boiling-water experiments definitively disprove?",
    "Spontaneous generation (the idea that life magically arises from inanimate matter)",
    [
      "The panspermia theory of life originating in outer space",
      "The double-helix molecular structure of DNA",
      "The thermodynamic laws governing organic chemical bonds"
    ],
    "Louis Pasteur demonstrated that boiling water creates a sterile environment, showing that life cannot spontaneously generate without existing organisms."
  ),

  () => makeQuestion(
    "Who conducted the landmark 1952 experiment at the University of Chicago involving a flask of toxic chemicals and an electrical spark?",
    "Stanley Miller, working under Harold Urey",
    [
      "Francis Crick and James Watson",
      "Walter Gilbert and Francis Collins",
      "Erwin Schrödinger and Rosalind Franklin"
    ],
    "In 1952, graduate student Stanley Miller conducted this simulation experiment under Harold Urey."
  ),

  () => makeQuestion(
    "Which chemical mixture did Stanley Miller use in his flask to mimic the harsh atmosphere of the early Earth?",
    "Methane, ammonia, water, and hydrogen",
    [
      "Oxygen, nitrogen, carbon dioxide, and helium",
      "Sulfuric acid, carbon monoxide, neon, and argon",
      "Sodium chloride, glucose, oxygen, and methane"
    ],
    "Miller used a toxic brew of methane, ammonia, water, and hydrogen, applying an electrical spark to simulate lightning or UV radiation."
  ),

  () => makeQuestion(
    "What did Stanley Miller find inside his flask after leaving the experiment running for a week?",
    "A red liquid containing amino acids",
    [
      "Pure water crystals and frozen hydrogen gas",
      "A colony of microscopic single-celled bacteria",
      "Unchanged methane gas with no chemical alterations"
    ],
    "The red coloration was caused by amino acids, the basic building blocks of proteins, forming spontaneously."
  ),

  () => makeQuestion(
    "According to quantum mechanics, what makes carbon uniquely capable of forming the building blocks of life?",
    "It has four electrons in its second-level orbitals, leaving room for four chemical bonds",
    [
      "It is the rarest element found in the periodic table of elements",
      "Its electrons never pair up or interact with other atomic elements",
      "It completely lacks any electrical charge distribution"
    ],
    "Carbon's four unpaired electrons in its second-level orbitals allow it to form four bonds and create long, complex chains of carbon, oxygen, and hydrogen."
  ),

  () => makeQuestion(
    "How does the quantum-mechanical shape of a water molecule assist in chemical reactions for life?",
    "It is shaped like the letter L with a 104.5-degree angle, creating an uneven electrical charge that dissolves other chemicals",
    [
      "It is perfectly linear, preventing any electrical charge from forming",
      "It is completely spherical, allowing it to repel all organic molecules",
      "It has triple covalent bonds that freeze molecules at room temperature"
    ],
    "Water's L-shape and 104.5-degree hydrogen angle create an uneven net electrical charge that can break weak chemical bonds and dissolve other chemicals."
  ),

  () => makeQuestion(
    "Which physicist wrote the 1944 seminal book 'What Is Life?', arguing that life's blueprint is encoded in a molecule governed by quantum physics?",
    "Erwin Schrödinger",
    [
      "Albert Einstein",
      "Max Planck",
      "Richard Feynman"
    ],
    "Erwin Schrödinger proposed that life can be explained through quantum mechanics and mathematics via a code in an unknown molecule."
  ),

  () => makeQuestion(
    "Which scientists successfully unraveled the atomic structure of the DNA double helix?",
    "Francis Crick and James Watson",
    [
      "Stanley Miller and Harold Urey",
      "Walter Gilbert and Francis Collins",
      "Max Planck and Albert Einstein"
    ],
    "Crick and Watson pieced together the double helix using X-ray crystallography data."
  ),

  () => makeQuestion(
    "Whose X-ray crystallography photographs of DNA were crucial to Crick and Watson's discovery?",
    "Rosalind Franklin",
    [
      "Jeannette M. Garcia",
      "K. Birgitta Whaley",
      "Pamela Silver"
    ],
    "Crick and Watson recognized the double-helix pattern by examining X-ray photographs taken by Rosalind Franklin."
  ),

  () => makeQuestion(
    "What are the four nucleic acids that form the linear sequence of DNA?",
    "A, C, T, and G",
    [
      "H, O, N, and C",
      "1S, 2S, 2P, and 3P",
      "Alpha, Beta, Gamma, and Delta"
    ],
    "DNA is built from four nucleic acid clusters (A, C, T, and G) intertwined in a staircase-like double helix."
  ),

  () => makeQuestion(
    "What was Walter Gilbert's original academic background before transitioning to biotechnology and winning the Nobel Prize in Chemistry?",
    "Theoretical elementary particle physics",
    [
      "Organic chemistry and botany",
      "Inorganic geology and mineralogy",
      "Macroeconomic theory and banking"
    ],
    "Gilbert started as a Harvard physics professor studying subatomic particles before switching to biology and winning the 1980 Nobel Prize in Chemistry."
  ),

  () => makeQuestion(
    "How did Walter Gilbert calculate the initial $3 billion budget estimate for the Human Genome Project in 1986?",
    "He estimated it would cost roughly $1 to sequence each of the 3 billion base pairs in human DNA",
    [
      "He multiplied the cost of building a particle accelerator by twenty",
      "He based it on the commercial market value of synthetic insulin",
      "He estimated the cost of manufacturing 20,000 individual proteins"
    ],
    "Gilbert based his controversial $3 billion estimate on 3 billion base pairs at roughly $1 per base pair."
  ),

  () => makeQuestion(
    "What major medical breakthrough did Francis Collins achieve in 1989?",
    "He uncovered the gene mutation responsible for cystic fibrosis",
    [
      "He mapped the complete atomic structure of the Covid-19 spike protein",
      "He synthesized the first artificial chloroplast for solar power",
      "He isolated the first prion responsible for Alzheimer's disease"
    ],
    "In 1989, Collins discovered that cystic fibrosis is caused by the deletion of three base pairs in DNA."
  ),

  () => makeQuestion(
    "What is the title of the best-selling book authored by Francis Collins discussing science and religion?",
    "The Language of God: A Scientist Presents Evidence for Belief",
    [
      "What Is Life? The Physical Aspect of the Living Cell",
      "Quantum Supremacy: How the Quantum Computer Revolution Will Change Everything",
      "The Gene Wars: Science, Politics, and the Human Genome"
    ],
    "Francis Collins wrote 'The Language of God' reflecting on his scientific career and religious beliefs."
  ),

  () => makeQuestion(
    "In the chapter's framework, what characterizes 'Stage One' of biotechnology?",
    "Mapping the genome (cataloguing genes without knowing their definitions)",
    [
      "Modifying and improving genes to cure incurable diseases",
      "Determining the specific biological function of individual genes",
      "Building commercial quantum computers to simulate protein folding"
    ],
    "Stage One maps the genome, Stage Two determines gene functions, and Stage Three modifies and improves the genome."
  ),

  () => makeQuestion(
    "What is the 'panspermia theory' proposed by cosmologist Fred Hoyle to explain how DNA emerged so quickly on Earth?",
    "Life or DNA originated in outer space and was delivered to Earth via meteorites or gas clouds",
    [
      "Life spontaneously generated inside boiling hydrothermal ocean vents",
      "All biological life forms evolved from quantum fluctuations in the early sun",
      "Simple bacteria were created directly by atmospheric lightning strikes"
    ],
    "Because DNA appeared within a couple hundred million years after oceans cooled, Hoyle suggested life might have come from outer space."
  ),

  () => makeQuestion(
    "What evidence supports the possibility of material traveling between planets, such as in panspermia?",
    "Meteorites like ALH 84001 found on Earth have been conclusively identified as originating from Mars",
    [
      "Fossilized dinosaur footprints discovered on the surface of the moon",
      "Living bacteria retrieved directly from the rings of Saturn",
      "Radio signals transmitted by ancient Martian computers"
    ],
    "At least 125 of the 60,000 discovered meteorites, including ALH 84001, match rocks found on Mars, proving rocks can drift between planets."
  ),

  () => makeQuestion(
    "How does quantum mechanics help explain how life started so early despite strict thermodynamic barriers?",
    "Path integrals and quantum tunneling allow chemical reactions to bypass high activation energy thresholds",
    [
      "Quantum mechanics slows down time so molecules never collide",
      "It eliminates electrical charges from water molecules completely",
      "It prevents organic carbon chains from ever breaking apart"
    ],
    "Quantum effects like path integrals and tunneling enable unlikely chemical reactions to proceed rapidly without massive external energy."
  ),

  () => makeQuestion(
    "Why are classical digital computers inadequate for simulating larger molecules like caffeine or proteins?",
    "The required bits grow exponentially ($10^{48}$ bits or more), quickly overwhelming classical memory",
    [
      "Classical computers cannot operate at room temperature",
      "Digital microchips are too large to process carbon atoms",
      "Silicon transistors destroy all chemical bonds instantly"
    ],
    "As IBM's Jeannette M. Garcia and Bob Sutor note, larger molecules quickly get out of the realm of classical simulation because of extreme computational complexity."
  ),

  () => makeQuestion(
    "What milestone did Google's Sycamore computer achieve in computational chemistry in 2020?",
    "It accurately simulated a chain of 12 hydrogen atoms using 12 qubits",
    [
      "It mapped all 350,000 known protein structures in a single second",
      "It completely synthesized an artificial human genome from scratch",
      "It broke all 128-bit encryption codes using quantum superposition"
    ],
    "Led by researchers like Ryan Babbush, Sycamore simulated 12 hydrogen atoms with 12 qubits, doubling prior simulation limits."
  )
]
};