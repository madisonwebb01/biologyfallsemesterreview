// Unit 1: Properties of Water & Macromolecules
// Curated for the semester review from the unit1 practice bank.
window.BANK_UNIT1 = {
  id: "unit1",
  name: "Unit 1: Characteristics of Life, Water & Macromolecules",
  questions: [

  // ---------- Vocabulary & Root Words ----------
  {
    n: 1,
    topic: "Root words",
    stem: "Lactase is an enzyme that breaks down lactose. <b>Which two root words tell you this?</b>",
    opts: [
      ["-lact- meaning milk, and -ase meaning name of an enzyme", 1, "Correct. -Lact- points to milk and -ase marks the molecule as an enzyme, so lactase is the enzyme that works on the milk sugar."],
      ["-lact- meaning milk, and -ose meaning name of a sugar", 0, "Those roots describe lactose, the sugar itself, not the enzyme that breaks it down."],
      ["-lysis meaning to break, and -ase meaning name of an enzyme", 0, "There is no -lysis in the word lactase. The first root is -lact-."],
      ["macro- meaning large, and -ase meaning name of an enzyme", 0, "There is no macro- in lactase."]
    ]
  },
  {
    n: 2,
    topic: "Vocabulary",
    stem: "Fill in the blank:<br>_______ is the reaction that uses a water molecule to break a polymer back into its monomers.",
    opts: [
      ["Hydrolysis", 1, "Correct. Hydro- is water and -lysis is to break, so hydrolysis splits a polymer apart using water."],
      ["Dehydration synthesis", 0, "That reaction removes water to build a polymer up, the opposite direction."],
      ["Solvency", 0, "Solvency is water's ability to dissolve substances, not a reaction that breaks bonds."],
      ["Cohesion", 0, "Cohesion is water molecules sticking to each other. It is a property of water, not a reaction."]
    ]
  },
  {
    n: 3,
    topic: "Root words",
    stem: "Using its root words, what does <b>dehydration synthesis</b> do? (<b>de-</b> = off, from &nbsp;|&nbsp; <b>hydro-</b> = water &nbsp;|&nbsp; <b>synth-</b> = to make)",
    opts: [
      ["Takes water off in order to build a larger molecule", 1, "Correct. A water molecule is removed so two monomers can bond together into a polymer."],
      ["Adds water in order to build a larger molecule", 0, "De- means off or from, not added. Adding water to break a molecule apart is hydrolysis."],
      ["Takes water off in order to break a molecule apart", 0, "The water part is right, but synth- means to make, so this reaction builds rather than breaks."],
      ["Dissolves a molecule in water", 0, "Dissolving is solvency. None of these roots refer to dissolving."]
    ]
  },
  {
    n: 4,
    topic: "Vocabulary",
    stem: "Fill in the blank:<br>_______ molecules are attracted to water and dissolve in it easily.",
    opts: [
      ["Hydrophobic", 0, "Hydrophobic molecules repel water. -Phobic means fearing."],
      ["Hydrophilic", 1, "Correct. Hydro- is water and -philic is loving, so hydrophilic molecules mix with water."],
      ["Nonpolar", 0, "Nonpolar molecules do not dissolve well in water, because water is polar."],
      ["Saturated", 0, "Saturated describes a fatty acid with no carbon-carbon double bonds, not how a molecule behaves in water."]
    ]
  },
  {
    n: 5,
    topic: "Root words",
    stem: "What does the root word <b>\"-lysis\"</b> stand for?",
    opts: [
      ["to make", 0, "That is synth-, the root in dehydration synthesis."],
      ["cut, break down, split", 1, "Correct. -Lysis means to break apart, which is why hydrolysis uses water to split a bond."],
      ["water", 0, "That is hydro-."],
      ["many", 0, "That is poly-."]
    ]
  },

  // ---------- Atoms & Molecules ----------
  {
    n: 6,
    topic: "Counting atoms",
    stem: "The chemical formula for rubbing alcohol is <b>C<sub>3</sub>H<sub>8</sub>O</b>.<br>How many total atoms are there in one molecule of rubbing alcohol?",
    opts: [
      ["3", 0, "That counts only the carbon atoms. Every element in the formula counts toward the total."],
      ["11", 0, "This leaves out the oxygen. A symbol with no number after it means there is exactly 1 of that atom."],
      ["12", 1, "Correct. C = 3, H = 8, and O = 1, so 3 + 8 + 1 = 12 atoms."],
      ["24", 0, "The subscripts are added together, not multiplied by each other."]
    ]
  },
  {
    n: 7,
    topic: "Molecular shape",
    stem: "H<sub>2</sub>O and CO<sub>2</sub> each contain exactly three atoms, but the two marshmallow models are not the same shape.<br><b>Besides the number of atoms, what else decides a molecule's shape?</b>",
    opts: [
      ["Which elements are bonded together and how they are arranged around the center atom", 1, "Correct. The central atom and the arrangement of bonds around it set the angles, which is why water is bent and carbon dioxide is linear."],
      ["The total mass of the molecule", 0, "Mass does not set bond angles. Two molecules of similar mass can have completely different shapes."],
      ["Whether the molecule dissolves in water", 0, "This has it backwards. Shape helps decide whether a molecule dissolves, not the other way around."],
      ["Nothing else, the two shapes should be identical", 0, "They are genuinely different. Water is bent at about 105 degrees and carbon dioxide is linear at 180 degrees."]
    ]
  },
  {
    n: 8,
    topic: "Coefficients",
    stem: "A student is told to build <b>2H<sub>2</sub>O</b> out of marshmallows, and a classmate builds <b>H<sub>2</sub>O<sub>2</sub></b> instead.<br><b>Which model contains more atoms in total?</b>",
    opts: [
      ["2H<sub>2</sub>O, with 6 atoms compared to 4", 1, "Correct. 2H<sub>2</sub>O is two separate water molecules: H is 2 x 2 = 4 and O is 2 x 1 = 2, giving 6 atoms. H<sub>2</sub>O<sub>2</sub> is one molecule with 2 H and 2 O, giving 4."],
      ["H<sub>2</sub>O<sub>2</sub>, because it has two subscripts", 0, "The number of subscripts does not decide the total. H<sub>2</sub>O<sub>2</sub> comes to 4 atoms, which is fewer than 6."],
      ["They contain the same number of atoms", 0, "They do not. Moving the 2 from the front to the back changes what gets multiplied."],
      ["H<sub>2</sub>O<sub>2</sub>, because a subscript counts more atoms than a coefficient", 0, "A coefficient multiplies every atom in the molecule, so it usually adds more than a single subscript does."]
    ]
  },
  {
    n: 9,
    topic: "Element symbols",
    stem: "Which element does the symbol <b>P</b> stand for?",
    opts: [
      ["Potassium", 0, "Potassium is K."],
      ["Phosphorus", 1, "Correct. P is phosphorus, one of the elements to know for this unit."],
      ["Protein", 0, "Protein is a macromolecule, not an element."],
      ["Platinum", 0, "Platinum is Pt. The single letter P is phosphorus."]
    ]
  },

  // ---------- Properties of Water ----------
  {
    n: 10,
    topic: "Cohesion",
    stem: "At the penny station you kept adding drops and the water piled into a dome before it finally spilled over the edge.<br><b>Which property of water explains the dome?</b>",
    opts: [
      ["Adhesion, because the water was sticking to the metal of the penny", 0, "Adhesion is water sticking to a <i>different</i> substance. That is what holds the drop onto the penny, but it does not explain the dome piling upward."],
      ["Cohesion, because the water molecules were sticking to each other and resisting the force pulling them apart", 1, "Correct. Cohesion gives water a high surface tension, letting it resist outside forces and hold a dome shape."],
      ["Solvency, because the water was dissolving part of the penny", 0, "Nothing dissolved. The penny was unchanged when you dried it off."],
      ["High specific heat capacity, because the water resisted a change in temperature", 0, "Specific heat capacity is about temperature, not about the shape a drop holds."]
    ]
  },
  {
    n: 11,
    topic: "Density",
    stem: "A pond in Boulder freezes over in January, but fish and insects go on living in the water underneath.<br><b>Why does ice floating matter for the organisms below it?</b>",
    opts: [
      ["The ice layer sits on top and keeps the pond from freezing solid all the way down", 1, "Correct. Because ice is less dense it forms a layer on the surface, and the organisms underneath can carry on living as normal."],
      ["The ice layer warms the water underneath it", 0, "Ice does not add heat. It insulates and, more importantly, it keeps the whole pond from becoming solid."],
      ["The ice dissolves oxygen into the water below", 0, "Solvency is a real property of water, but it is not why a floating ice layer helps."],
      ["The ice sinks and pushes warmer water to the surface", 0, "Ice does not sink. If it did, ponds would freeze from the bottom up and organisms would have nowhere to go."]
    ]
  },
  {
    n: 12,
    topic: "Adhesion",
    stem: "At the climbing water station, you rested a strip of tissue paper so it just touched the colored water, and within a few minutes the color had traveled up above the water line.<br><b>Which property of water is mainly responsible?</b>",
    opts: [
      ["Cohesion, because water molecules stick to each other", 0, "Cohesion helps pull the column along, but the water only starts climbing because it is attracted to the paper itself."],
      ["Adhesion, because water is attracted to a different substance and climbs it", 1, "Correct. Water is more attracted to the paper than to itself, so it climbs. This is called capillary action."],
      ["Density, because water rises when it becomes less dense", 0, "The water did not change temperature or state, so density is not what moved it."],
      ["Solvency, because the food coloring dissolved in the water", 0, "The coloring dissolving is why you could <i>see</i> the movement, but it is not what caused the climb."]
    ]
  },
  {
    n: 13,
    topic: "Specific heat capacity",
    stem: "The air temperature in a meadow can swing by 30 degrees over the course of a day, but the pond in the same meadow barely changes temperature.<br><b>Which property of water makes this possible?</b>",
    opts: [
      ["Water has a high specific heat capacity, so it takes a great deal of heat energy to change its temperature", 1, "Correct. Water acts as a buffer against temperature change, which creates a stable environment for the organisms living in the pond."],
      ["Water is cohesive, so the molecules hold together", 0, "Cohesion explains surface tension, not resistance to temperature change."],
      ["Water is a universal solvent, so it dissolves heat", 0, "Heat is energy, not a substance that dissolves."],
      ["Water is less dense as a solid than as a liquid", 0, "That explains why ice floats. It does not explain the pond's steady daytime temperature."]
    ]
  },
  {
    n: 14,
    topic: "Latent heat of vaporization",
    stem: "On a hot day you sweat, and as the sweat evaporates off your skin you feel cooler.<br><b>Which property of water explains why this cools you down?</b>",
    opts: [
      ["Water has a high latent heat of vaporization, so evaporating it takes a large amount of heat energy away from your skin", 1, "Correct. Breaking the hydrogen bonds to turn liquid water into gas requires a lot of heat, and that heat comes from your body."],
      ["Water is cohesive, so the sweat pulls heat along with it", 0, "Cohesion explains surface tension. It does not move heat off your skin."],
      ["Water is denser than air, so it sinks and carries heat downward", 0, "Density is not what makes evaporation cooling work."],
      ["Water dissolves the salt in sweat, which lowers your temperature", 0, "Solvency explains why sweat is salty, but the cooling comes from the energy needed to evaporate the water."]
    ]
  },
  {
    n: 15,
    topic: "Solvency",
    stem: "A spoonful of salt is stirred into a glass of water and disappears.<br><b>What are the water molecules doing to make this happen?</b>",
    opts: [
      ["They surround each ion and pull it away from the crystal", 1, "Correct. Because water is polar, its partially positive and partially negative ends surround each ion, dissolving the salt."],
      ["They chemically break each ion into smaller atoms", 0, "Dissolving is not the same as breaking the ions apart. The ions stay intact, just separated and surrounded."],
      ["They form hydrogen bonds with each other and push the salt to the bottom", 0, "The salt does not settle at the bottom once it dissolves. Water actively surrounds the ions."],
      ["They evaporate, leaving the salt behind", 0, "That is what happens when a salt solution dries out, which is the opposite of dissolving."]
    ]
  },
  {
    n: 16,
    topic: "Polarity",
    stem: "<b>Polarity</b> in water refers to:",
    opts: [
      ["Water carrying a full positive charge on one end and a full negative charge on the other", 0, "The charges are partial, not full. A water molecule is neutral overall."],
      ["The shared electrons sitting closer to oxygen, making oxygen partially negative and the hydrogens partially positive", 1, "Correct. That uneven pull on the shared electrons creates a difference in charge across the molecule, which is what polarity means."],
      ["Water molecules breaking apart into hydrogen and oxygen gas", 0, "That would be a chemical reaction. Polarity describes how charge is spread within an intact molecule."],
      ["Water having no charge anywhere in the molecule", 0, "That describes a nonpolar molecule, like a fatty acid tail."]
    ]
  },

  // ---------- Carbohydrates ----------
  {
    n: 17,
    topic: "Sugar Lab",
    stem: "A group left their Benedict's tubes in the boiling bath far longer than 2 minutes, and afterward Unknowns A, C, and D all looked the same brick red.<br><b>Why did the longer time ruin their results?</b>",
    opts: [
      ["Given enough time even a small amount of sugar uses up all the copper, so the color stops showing how much sugar there was", 1, "Correct. The timer is what makes the test a measurement. Without it the color only tells you sugar was present, not how much."],
      ["The extra heat created new sugar in the tubes", 0, "Heating does not create sugar. The amount in each tube was fixed before it went into the bath."],
      ["The extra heat evaporated the Benedict's solution", 0, "Some water may evaporate, but that is not why the three tubes ended up matching."],
      ["Boiling turned the starch into glucose", 0, "Unknowns A, C, and D were glucose solutions to begin with. No starch was involved."]
    ]
  },
  {
    n: 18,
    topic: "Polysaccharides",
    stem: "Cellulose is made of long straight chains that form hydrogen bonds with each other, and it is found in the plant cell wall.<br><b>Which function of carbohydrates does this demonstrate?</b>",
    opts: [
      ["Immediate energy release", 0, "Simple sugars like glucose release energy quickly. Cellulose is doing something else here."],
      ["Providing structure and support", 1, "Correct. Cellulose's long straight chains and the hydrogen bonds between them suit it to providing structure, for example in the cell wall."],
      ["Speeding up chemical reactions", 0, "That is what enzymes do, and enzymes are proteins."],
      ["Carrying genetic information", 0, "That is the job of nucleic acids."]
    ]
  },
  {
    n: 19,
    topic: "Monomers and polymers",
    stem: "Glucose, fructose, and galactose all have the same number of atoms but arranged differently.<br><b>What do we call molecules related this way?</b>",
    opts: [
      ["Polymers of each other", 0, "A polymer is a chain built from monomers. These three are each single sugars."],
      ["Isomers of each other", 1, "Correct. These monosaccharides have the same atoms arranged in a different structure, which makes them isomers."],
      ["Subunits of each other", 0, "Subunit refers to a polypeptide chain within a protein's quaternary structure."],
      ["Enzymes of each other", 0, "Enzymes are proteins that speed up reactions. These are sugars."]
    ]
  },
  {
    n: 20,
    topic: "Chemical reactions",
    stem: "Two monosaccharides join together and a water molecule is released.<br><b>What is this type of reaction called?</b>",
    opts: [
      ["Hydrolysis", 0, "Hydrolysis is the opposite. It <i>adds</i> water to break a bond apart."],
      ["Dehydration synthesis", 1, "Correct. Removing a water molecule to build a larger molecule is dehydration synthesis. It is how disaccharides and polysaccharides form."],
      ["Solvency", 0, "Solvency is water dissolving a substance, not a reaction that builds molecules."],
      ["Denaturing", 0, "Denaturing is when a protein loses its shape. It is not how sugars bond together."]
    ]
  },
  {
    n: 21,
    topic: "Polysaccharides",
    stem: "Glycogen is a highly branched molecule with many side branches.<br><b>How does that structure help an animal?</b>",
    opts: [
      ["The branches let glucose be released very quickly when it is needed", 1, "Correct. The heavily branched structure allows very fast release of glucose, and it is also very compact."],
      ["The branches make it waterproof", 0, "Waterproofing is a job of lipids like waxes, not of glycogen."],
      ["The branches let it form hydrogen bonds for structural support", 0, "That describes cellulose, whose long straight chains bond to each other."],
      ["The branches let it pass easily through the cell membrane", 0, "Glycogen is far too large to cross the membrane. It gets broken into glucose first."]
    ]
  },
  {
    n: 22,
    topic: "Sugar Lab",
    stem: "In the Sugar Lab, Unknown B was distilled water with nothing added.<br><b>Why was it included in the set of unknowns?</b>",
    opts: [
      ["To use up the extra Benedict's solution", 0, "Reagent was limited, so no tube was included just to use some up."],
      ["It was the negative control, showing what both reagents look like with no sugar and no starch present", 1, "Correct. Having that comparison means a blue result on another tube can be trusted as a real zero rather than a failed test."],
      ["To show the highest possible sugar concentration", 0, "That was Unknown C at 8% glucose, the high end of the set."],
      ["To rinse the test tubes between trials", 0, "Unknown B was tested like every other sample, not used as a rinse."]
    ]
  },

  // ---------- Proteins ----------
  {
    n: 23,
    topic: "Enzymes",
    fig: "enzyme-rate.svg",
    stem: "The graph shows how much product forms in the same reaction with an enzyme and without one.<br><b>What does the graph tell you about what enzymes do?</b>",
    opts: [
      ["Enzymes increase the total amount of product the reaction can make", 0, "Check the right-hand end of the graph: both lines finish at the same height. The enzyme did not change how much product formed."],
      ["Enzymes speed up how quickly the reaction gets to that product", 1, "Correct. The solid line climbs much faster early on, so the same amount of product is reached in less time."],
      ["Enzymes slow the reaction down so the cell does not use up resources too quickly", 0, "The line with the enzyme climbs above the other one almost immediately and stays higher until the two meet at the end, so the reaction ran faster, not slower."],
      ["Enzymes have no real effect on the rate of a reaction", 0, "The two lines are far apart in the middle of the graph, which is exactly what a difference in rate looks like."]
    ]
  },
  {
    n: 24,
    topic: "Protein structure",
    fig: "sequence-change.svg",
    stem: "A gene is changed so that one amino acid in a protein's chain is swapped for a different one.<br><b>Which level of structure is affected first?</b>",
    opts: [
      ["Primary structure", 1, "Correct. Genes code for the amino acid sequence, which is the primary structure. Because the sequence determines the final shape, the other levels can be affected too, but primary changes first."],
      ["Secondary structure", 0, "Secondary structure can certainly change as a result, but only because the sequence changed first."],
      ["Tertiary structure", 0, "Tertiary folding may end up different, but the change begins with the sequence."],
      ["Quaternary structure", 0, "Not every protein even has quaternary structure, and any change there would follow from the sequence change."]
    ]
  },
  {
    n: 25,
    topic: "Protein functions",
    stem: "When a pathogen enters the body, white blood cells produce proteins that can neutralize it or mark it for destruction by other cells.<br><b>What are these proteins called?</b>",
    opts: [
      ["Enzymes", 0, "Enzymes speed up chemical reactions. They are not what white blood cells make to target pathogens."],
      ["Antibodies", 1, "Correct. Antibodies are defense proteins made by white blood cells to neutralize pathogens or mark them for destruction."],
      ["Hormones", 0, "Hormones regulate body processes. Insulin and glucagon are the examples."],
      ["Keratin", 0, "Keratin is a structural protein, found in hair and nails."]
    ]
  },
  {
    n: 26,
    topic: "Monomers and bonds",
    stem: "What are the <u>monomers</u> of <b>proteins</b>?",
    opts: [
      ["Monosaccharides", 0, "Those are the monomers of carbohydrates."],
      ["Fatty acids", 0, "Fatty acids are building blocks of lipids."],
      ["Amino acids", 1, "Correct. Amino acids link together by peptide bonds to build polypeptides and proteins."],
      ["Nucleotides", 0, "Those are the monomers of nucleic acids."]
    ]
  },
  {
    n: 27,
    topic: "Protein structure",
    stem: "Hemoglobin is made of four separate polypeptide chains bound together.<br><b>Which level of protein structure does this describe?</b>",
    opts: [
      ["Primary structure", 0, "Primary structure is the sequence within a single chain."],
      ["Secondary structure", 0, "Secondary structure is the coiling and folding within a chain, not the joining of separate chains."],
      ["Tertiary structure", 0, "Tertiary structure is the 3D folding of one polypeptide chain."],
      ["Quaternary structure", 1, "Correct. Quaternary structure is two or more polypeptide chains bound together, and each chain is called a subunit. Not all proteins have it."]
    ]
  },
  {
    n: 28,
    topic: "Protein functions",
    stem: "Hemoglobin binds to oxygen in red blood cells and carries it to tissues around the body.<br><b>Which protein function does this demonstrate?</b>",
    opts: [
      ["Transport", 1, "Correct. Transport proteins move substances around the body in the bloodstream or lymph."],
      ["Contractile", 0, "Contractile proteins let muscles move. Actin and myosin are the examples."],
      ["Defense", 0, "Defense proteins are antibodies, which target pathogens."],
      ["Storage", 0, "Storage proteins provide food for developing embryos or seedlings, like albumin in eggs."]
    ]
  },
  {
    n: 29,
    topic: "Protein functions",
    stem: "Actin and myosin are filaments that slide over each other so that muscles can move.<br><b>Which protein function does this demonstrate?</b>",
    opts: [
      ["Hormonal", 0, "Hormones regulate processes by traveling in the blood to target organs."],
      ["Contractile", 1, "Correct. Contractile proteins are what allow muscles to contract, using filaments that slide past one another."],
      ["Transport", 0, "Transport proteins move substances around the body. Hemoglobin is the example."],
      ["Defense", 0, "Defense proteins are antibodies produced by white blood cells."]
    ]
  },

  // ---------- Lipids ----------
  {
    n: 30,
    topic: "Phospholipids",
    stem: "The diagram of a cell membrane shows phospholipids arranged in a bilayer, with the tails pointing inward and the heads pointing outward.<br><b>Why are the tails turned inward?</b>",
    opts: [
      ["The tails are hydrophilic, so they are attracted to the water inside the membrane", 0, "The tails are hydrophobic, and there is no water inside the membrane for them to be attracted to."],
      ["The tails are hydrophobic, so they turn away from the water on both sides of the membrane", 1, "Correct. The hydrophilic heads face the water and the hydrophobic tails face inward, away from it."],
      ["The tails carry a positive charge that pulls them together", 0, "The tails are nonpolar hydrocarbon chains, so they carry no charge."],
      ["The tails are made of glycerol, which cannot touch water", 0, "Glycerol is part of the head region, and the arrangement is explained by the tails repelling water."]
    ]
  },
  {
    n: 31,
    topic: "Lipids in water",
    stem: "Olive oil is poured into a glass of water and, no matter how much it is stirred, it separates back out into its own layer.<br><b>Why does this happen?</b>",
    opts: [
      ["Lipids are insoluble in water, so they do not mix and instead form a separate layer", 1, "Correct. Lipids are hydrophobic, which is why triglycerides form an insoluble layer in water."],
      ["Lipids are polar, so they are repelled by the polar water molecules", 0, "Lipids are nonpolar. Two polar substances would mix, not separate."],
      ["Lipids dissolve completely but become invisible", 0, "The oil stays visible as a separate layer, which shows it has not dissolved."],
      ["The oil is denser than water and sinks to the bottom", 0, "Oil floats on top of water. Either way, density is not what keeps the two from mixing."]
    ]
  },
  {
    n: 32,
    topic: "Functions and examples",
    stem: "A doctor tells a patient that his LDL cholesterol is too high.<br><b>Why is that a concern?</b>",
    opts: [
      ["High LDL causes fatty deposits to build up in the arteries, raising the risk of heart disease and stroke", 1, "Correct. To bring LDL down, a diet should be low in saturated fats and trans fats."],
      ["High LDL means the patient has no cholesterol in his cell membranes", 0, "Cholesterol is a key component of cell membranes, and high LDL does not remove it from them."],
      ["High LDL prevents the body from making any hormones", 0, "Steroids are the basis of many hormones, but high LDL does not shut hormone production down."],
      ["High LDL causes the blood to become too thin", 0, "The concern is fatty deposits narrowing the arteries, not thin blood."]
    ]
  },
  {
    n: 33,
    topic: "Building blocks",
    stem: "Glycerol bonds with three fatty acids to form a triglyceride, and three water molecules are released.<br><b>What is this type of reaction called?</b>",
    opts: [
      ["Hydrolysis", 0, "Hydrolysis adds water to break molecules apart. Here water is being released."],
      ["Dehydration synthesis", 1, "Correct. Water is removed so the pieces can bond, which is the same reaction that builds disaccharides and polypeptides."],
      ["Vaporization", 0, "Vaporization turns liquid water into gas. It is not how molecules bond together."],
      ["Denaturing", 0, "Denaturing is when a protein loses its shape."]
    ]
  },
  {
    n: 34,
    topic: "Saturated and unsaturated",
    stem: "What is the difference between a <b>saturated</b> and an <b>unsaturated</b> fatty acid?",
    opts: [
      ["A saturated fatty acid has carbon-carbon double bonds and an unsaturated one does not", 0, "This is backwards. The double bonds are what make a fatty acid unsaturated."],
      ["An unsaturated fatty acid has one or more carbon-carbon double bonds and a saturated one has none", 1, "Correct. On the doodle note you highlighted the carbon-carbon double bonds to identify the unsaturated fatty acids."],
      ["A saturated fatty acid contains water and an unsaturated one does not", 0, "Neither type contains water. The difference is in the bonds along the carbon chain."],
      ["An unsaturated fatty acid is always longer than a saturated one", 0, "Chain length varies in both types. Length is not what the terms describe."]
    ]
  },
  {
    n: 35,
    topic: "Lipids in water",
    stem: "Triglycerides are stored in the body as fat.<br><b>Why does being insoluble in water make them good for storage?</b>",
    opts: [
      ["Because they do not dissolve, they do not affect the water potential of a cell", 1, "Correct. Triglycerides can be stored in large amounts without interfering with the cell's water balance."],
      ["Because they do not dissolve, they cannot be broken down for energy", 0, "They can be broken down. Their long hydrocarbon tails release a lot of energy when broken."],
      ["Because they do not dissolve, they float out of the body", 0, "Stored fat stays in the body. Insolubility is about mixing with water, not leaving the body."],
      ["Because they do not dissolve, they can pass through the cell membrane freely", 0, "A triglyceride is far too large to slip through the membrane, and a storage molecule that leaked out of the cell would be no use. Insolubility helps because stored fat does not disturb the cell's water balance."]
    ]
  },

  // ---------- Characteristics of Life ----------
  {
    n: 36,
    topic: "Characteristics of life",
    stem: "A moth flies toward a porch light, and a Venus flytrap snaps shut when an insect brushes its trigger hairs.<br><b>Which characteristic of life do both of these show?</b>",
    opts: [
      ["Response to stimuli", 1, "Correct. A stimulus can be light, touch, temperature or a chemical. Receptors detect the change and the organism reacts, which is what both of these are doing."],
      ["Growth and development", 0, "Neither organism is getting larger or becoming more specialised here. Both are reacting to something happening right now."],
      ["Metabolism", 0, "Metabolism is the chemical reactions running inside cells. These are outward reactions to the environment, not the chemistry powering them."],
      ["Homeostasis", 0, "Homeostasis holds internal conditions steady. Neither flying toward a light nor snapping a trap shut keeps anything inside the organism stable, because both are reactions to the outside world."]
    ]
  },
  {
    n: 37,
    topic: "Characteristics of life",
    stem: "A desert lizard moves into the shade when its body gets too warm, and a runner begins to sweat.<br><b>Which characteristic of life do both of these show?</b>",
    opts: [
      ["Reproduction", 0, "Neither organism is producing offspring. Both are managing conditions inside their own body."],
      ["Evolution", 0, "Evolution is a change in a population across generations. These are changes within one individual, happening in minutes."],
      ["Homeostasis", 1, "Correct. Both keep internal conditions stable when the outside changes, which is exactly what homeostasis means. Sweating and seeking shade are both feedback responses to rising temperature."],
      ["Cells", 0, "Both organisms are made of cells, but that is true of every living thing all the time. It is not what these two behaviours have in common."]
    ]
  },
  {
    n: 38,
    topic: "Characteristics of life",
    stem: "A population of bacteria is treated with an antibiotic. A few survive, reproduce, and over many generations most of the population is no longer killed by that antibiotic.<br><b>Which characteristic of life does this show?</b>",
    opts: [
      ["Growth and development", 0, "The individual bacteria are not developing new body structures. What changed is which traits are common across the whole population."],
      ["Response to stimuli", 0, "A response to a stimulus happens within an organism's own lifetime. This change took many generations and is inherited."],
      ["Evolution", 1, "Correct. Evolution is a change in the genetic makeup of a population over generations, driven here by the survivors reproducing and passing on their traits."],
      ["Homeostasis", 0, "Homeostasis keeps conditions stable inside one organism. This is a change spreading through a population."]
    ]
  },
  {
    n: 39,
    topic: "Characteristics of life",
    stem: "A muscle cell breaks down glucose to release energy and stores it in ATP, then uses that ATP to build new proteins.<br><b>Which characteristic of life does this show?</b>",
    opts: [
      ["Metabolism", 1, "Correct. Metabolism is the sum of the chemical reactions in a cell, including breaking molecules down to release energy and building new ones for growth and repair."],
      ["DNA", 0, "The DNA characteristic is about storing genetic information and copying it before a cell divides. Nothing here is being stored, copied or inherited. Glucose is being broken down and ATP spent."],
      ["Reproduction", 0, "The cell is powering its own work, not producing a new organism."],
      ["Response to stimuli", 0, "Nothing in the environment triggered this. These reactions run continuously to keep the cell alive."]
    ]
  },
  {
    n: 40,
    topic: "Characteristics of life",
    stem: "A duck decoy carved from wood looks so much like a duck that real ducks land beside it.<br><b>Why is the decoy still not a living thing?</b>",
    opts: [
      ["It does not move on its own", 0, "Movement alone does not settle it. A car moves and is not alive, and a tree barely moves and is alive."],
      ["It is not made of cells, and it has none of the other characteristics of life", 1, "Correct. Biologists decide by the whole list, and something counts as alive only when it has all of the characteristics. The decoy has none of them, starting with not being built from cells."],
      ["It was made by a person rather than born", 0, "How something came to exist is not one of the characteristics. Bacteria grown in a lab are still alive."],
      ["It is the wrong size and shape to be alive", 0, "Living things range from a single bacterium to a blue whale. Size and shape are not on the list."]
    ]
  }
  ]
};
