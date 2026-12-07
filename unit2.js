// Unit 2: Cell Structure & Transport
// Curated for the semester review from the unit2 practice bank.
window.BANK_UNIT2 = {
  id: "unit2",
  name: "Unit 2: Cell Structure & Transport",
  questions: [

  // ---------- Osmosis Basics ----------
  {
    n: 1,
    topic: "Reading a membrane diagram",
    fig: "beakerPair",
    stem: "A beaker is divided by a semipermeable membrane. Side A holds a solution that is 90% water and 10% sugar. Side B holds a solution that is 70% water and 30% sugar. The sugar molecules are too large to cross the membrane.<br><b>What is the net movement of water?</b>",
    opts: [
      ["From A to B", 1, "Correct. Side A has the higher water concentration, so the net movement of water is from A into B."],
      ["From B to A", 0, "That would send water from a low water concentration to a high one, which is uphill. Water moves the other way."],
      ["Sugar moves from B to A until the two sides match", 0, "The sugar cannot cross. The membrane is semipermeable, so the sugar stays where it is and only the water moves."],
      ["Nothing moves, because the membrane blocks everything", 0, "A semipermeable membrane blocks some things and lets others through. Water passes through this one freely."]
    ]
  },
  {
    n: 2,
    topic: "Direction of water movement",
    stem: "Two solutions of different concentration are separated by a semipermeable membrane.<br><b>Water moves toward the side with:</b>",
    opts: [
      ["The side with the larger volume", 0, "Size is not what sets the direction. A small cup and a large tank of the same solution pull water the same way, because concentration drives osmosis, not total volume."],
      ["More solute", 1, "Correct. More solute on a side means less water on that side, so water moves in that direction."],
      ["Less solute", 0, "Less solute means more water. Water is already concentrated there, so it moves out of that side rather than into it."],
      ["Neither side, water spreads evenly in both directions", 0, "Equal movement in both directions only happens at equilibrium. The two sides here are at different concentrations, so there is a gradient and a net direction."]
    ]
  },
  {
    n: 3,
    topic: "Dynamic equilibrium",
    stem: "Two solutions separated by a membrane reach equilibrium. A student watching says, \"The water molecules have stopped moving.\"<br><b>What is wrong with that statement?</b>",
    opts: [
      ["Nothing is wrong, water does stop at equilibrium", 0, "Molecules never stop moving. What levels off at equilibrium is the net change in concentration, not the motion itself."],
      ["Water molecules speed up once equilibrium is reached", 0, "Equilibrium does not change how fast molecules move. It means the movement in each direction is balanced."],
      ["Only the solute has stopped moving", 0, "Neither one stops. The solute keeps moving too, and the student's claim was about water in any case."],
      ["Water molecules keep crossing in both directions, there is just no net change", 1, "Correct. This is why it is called dynamic equilibrium. Equal amounts cross each way, so the concentrations hold steady while the motion continues."]
    ]
  },

  // ---------- Cell Stations ----------
  {
    n: 4,
    topic: "Mitochondria",
    stem: "A muscle cell that contracts constantly needs far more usable energy than a skin cell does.<br><b>Which organelle would you expect to find in much higher numbers in that muscle cell?</b>",
    opts: [
      ["Mitochondria", 1, "Correct. Mitochondria are the site of cellular respiration, where energy is converted and released. A cell with a high energy demand carries more of them."],
      ["Ribosomes", 0, "Ribosomes make proteins. A muscle cell does need protein, but the question asks specifically about usable energy, and ribosomes do not release it."],
      ["Lysosomes", 0, "Lysosomes contain enzymes that break down and digest cell waste. That is cleanup, not energy supply."],
      ["Chloroplasts", 0, "Chloroplasts capture light energy, and animal cells do not have them. A human muscle cell has none at all."]
    ]
  },
  {
    n: 5,
    topic: "Animal cell diagram",
    fig: "animalCell",
    stem: "Look at the animal cell diagram.<br><b>What is arrow 2 pointing to?</b>",
    opts: [
      ["Nucleus", 0, "The nucleus is the large round structure near the center with the darker spot inside. Arrow 2 points to a smaller, oval structure out in the cytoplasm."],
      ["Mitochondrion", 1, "Correct. Arrow 2 points to a mitochondrion, the oval, kidney-shaped organelle with the folded inner membrane. It is the site of cellular respiration."],
      ["Lysosome", 0, "A lysosome is a small plain circle. The structure at arrow 2 is oval with folds drawn inside it, which is how a mitochondrion is drawn."],
      ["Golgi apparatus", 0, "The Golgi is the stack of flattened, curved layers. Arrow 2 points to a single oval structure, not a stack."]
    ]
  },
  {
    n: 6,
    topic: "Plant cell diagram",
    fig: "plantCell",
    stem: "Look at the plant cell diagram.<br><b>What is arrow 1 pointing to?</b>",
    opts: [
      ["Cell membrane", 0, "The cell membrane is the thinner layer just inside this one. Arrow 1 points to the thick, rigid outermost layer."],
      ["Cell wall", 1, "Correct. Arrow 1 points to the cell wall, the thick rigid outer layer made of cellulose that protects the cell and holds its shape."],
      ["Large central vacuole", 0, "The large central vacuole is the big compartment filling the middle of the cell, not the outer boundary."],
      ["Cytoplasm", 0, "Cytoplasm is the gel filling the space between organelles. Arrow 1 points to a distinct outer layer, not to the gel inside."]
    ]
  },
  {
    n: 7,
    topic: "Prokaryotic cell diagram",
    fig: "prokaryoteCell",
    stem: "Look at the prokaryotic cell diagram.<br><b>What is arrow 1 pointing to?</b>",
    opts: [
      ["Nucleus", 0, "A prokaryote has no nucleus. That absence is the defining feature of this cell type, so no arrow on this diagram can point to one."],
      ["Nucleoid region", 1, "Correct. Arrow 1 points to the nucleoid region, the open area where the prokaryote's DNA sits loose with no membrane around it."],
      ["Capsule", 0, "The capsule is the outermost layer around the whole cell, and it helps the cell attach to surfaces. Arrow 1 points inside the cell."],
      ["Vacuole", 0, "The structure at arrow 1 holds the coiled DNA strand, not stored material, and prokaryotes do not have membrane-bound storage compartments."]
    ]
  },
  {
    n: 8,
    topic: "Robert Hooke",
    stem: "In 1665 a scientist looked at a thin slice of dead cork under a homemade microscope and saw rows of tiny boxes that reminded him of the small rooms in a monastery.<br><b>Who was he, and what did he name them?</b>",
    opts: [
      ["Anton van Leeuwenhoek, animalcules", 0, "Leeuwenhoek came later, in 1674, and what he saw was alive and moving in pond water. The cork slice was dead and the boxes were empty."],
      ["Matthias Schleiden, plant cells", 0, "Schleiden worked in 1838, and his contribution was the claim that all plant tissue is made of cells. He did not discover or name the cell, and cork had been examined long before him."],
      ["Robert Hooke, cells", 1, "Correct. Hooke was first to see and name cells, in 1665, using dead cork. The monastery rooms are where the word cell comes from."],
      ["Rudolf Virchow, preexisting cells", 0, "Virchow worked in 1855, and his contribution was about where new cells come from, not about naming them."]
    ]
  },
  {
    n: 9,
    topic: "Anton van Leeuwenhoek",
    stem: "Anton van Leeuwenhoek scraped plaque off his own teeth, put it under his microscope, and became the first person to see living single-celled organisms.<br><b>What did he call them?</b>",
    opts: [
      ["Animalcules", 1, "Correct. Animalcules means little animals, which is what the moving organisms looked like to him. He also found them in pond water."],
      ["Cells", 0, "Hooke had already coined cell nine years earlier, for the empty boxes in cork. Leeuwenhoek was naming something different, living and moving."],
      ["Microbes", 0, "Microbe is a modern term that came into use long after Leeuwenhoek. He invented his own word for what he saw."],
      ["Protists", 0, "Protist is a later classification term. Leeuwenhoek was not sorting organisms into kingdoms, he was naming something nobody had seen before."]
    ]
  },
  {
    n: 10,
    topic: "Schleiden and Schwann",
    stem: "One botanist declared that all plant tissue is made of cells in 1838. A year later another scientist said the same was true of animal tissue.<br><b>Who were they, in that order?</b>",
    opts: [
      ["Schwann, then Schleiden", 0, "The two names are swapped. Schleiden was the botanist who worked on plants and came first, in 1838."],
      ["Hooke, then Virchow", 0, "Hooke's work was in 1665 and Virchow's in 1855, so neither fits the 1838 and 1839 dates, and neither one made the plant or animal tissue claim."],
      ["Schleiden, then Schwann", 1, "Correct. Schleiden covered plants in 1838 and Schwann extended the idea to animals in 1839."],
      ["Virchow, then Flemming", 0, "Virchow worked in 1855 on where cells come from, and Flemming in 1878 on mitosis. Neither made the tissue claims."]
    ]
  },
  {
    n: 11,
    topic: "Rudolf Virchow",
    stem: "By the early 1850s scientists knew that plants and animals were both made of cells, but they still could not say where a new cell came from.<br><b>Whose contribution answered that, and what was it?</b>",
    opts: [
      ["Walter Flemming, that cells divide by mitosis", 0, "Flemming did describe mitosis, but not until 1878. The 1855 claim is the broader one about the origin of new cells."],
      ["Matthias Schleiden, that plant tissue is made of cells", 0, "Schleiden's claim was about what tissue is made of, not about where a new cell comes from, and it came in 1838."],
      ["Anton van Leeuwenhoek, that cells move on their own", 0, "Leeuwenhoek never made this claim. In 1674 he described animalcules moving in pond water, which is an observation of what cells do, not an explanation of where a new one comes from."],
      ["Rudolf Virchow, that all cells come from preexisting cells", 1, "Correct. Virchow's 1855 claim completed cell theory by stating that a cell can only come from another cell."]
    ]
  },
  {
    n: 12,
    topic: "Rough and smooth ER",
    stem: "Two regions of the endoplasmic reticulum look different under a microscope. One is covered in ribosomes and one is bare.<br><b>What does the bare, smooth region do?</b>",
    opts: [
      ["Modifies newly created proteins", 0, "That is the rough ER's job, and it is rough precisely because the ribosomes making those proteins are stuck to it."],
      ["Synthesizes lipids and assists with detoxification", 1, "Correct. Smooth ER builds lipids and helps detoxify, which is work that does not require ribosomes on its surface."],
      ["Stores water and nutrients for the cell", 0, "Storage is what a vacuole does. The smooth ER is a site of chemical production, not a storage compartment."],
      ["Packages materials and prepares them for transport", 0, "Packaging for transport happens at a later stop in the pathway, not in the ER itself. The ER builds and modifies material, it does not do the final packing."]
    ]
  },
  {
    n: 13,
    topic: "Golgi apparatus",
    stem: "A protein is built at a ribosome, modified in the rough endoplasmic reticulum, and then sent on to one more organelle before it leaves the cell.<br><b>What does that last organelle do to it?</b>",
    opts: [
      ["Breaks it down with digestive enzymes", 0, "Digestive enzymes destroy material rather than preparing it for export, and a protein on its way out of the cell is not being destroyed."],
      ["Copies the DNA instructions for it", 0, "DNA stays in the nucleus, and that step happens before the protein is ever built, not after."],
      ["Stores it in a large central vacuole", 0, "A large central vacuole stores water and nutrients, and animal cells do not have one. Either way, storage is not a step on the protein export pathway."],
      ["Modifies, sorts, and packages it for transport", 1, "Correct. The Golgi apparatus is the final processing stop, where materials are finished, sorted, and packaged to be shipped."]
    ]
  },
  {
    n: 14,
    topic: "Prokaryote structures",
    stem: "A species of bacteria swims toward a food source, then sticks itself firmly to a solid surface once it arrives.<br><b>Which two structures is it using, in that order?</b>",
    opts: [
      ["Flagellum, then capsule", 1, "Correct. The flagellum provides locomotion, and the capsule helps the cell attach to surfaces."],
      ["Capsule, then flagellum", 0, "The order is reversed. The capsule is what sticks the cell down, so it cannot be what moved the cell there first."],
      ["Pili, then flagellum", 0, "Pili are used to exchange genetic material, not to swim, and the flagellum moves the cell rather than anchoring it."],
      ["Ribosome, then nucleoid region", 0, "Ribosomes make proteins and the nucleoid region holds DNA. Neither one moves a cell or attaches it to anything."]
    ]
  },
  {
    n: 15,
    topic: "Cell wall",
    stem: "The plant cell wall is made of cellulose and sits outside the cell membrane.<br><b>What does it do for the plant?</b>",
    opts: [
      ["Controls exactly which molecules enter and leave the cell", 0, "That is the cell membrane's job, and the membrane is still there underneath the wall. The wall is not the selective layer."],
      ["Captures light energy to make sugar", 0, "That is the chloroplast. The wall is a structural layer and does no photosynthesis."],
      ["Protects the cell and gives it rigidity", 1, "Correct. The wall is a tough outer envelope that protects the cell and maintains its shape."],
      ["Stores the water the plant needs", 0, "The wall is a structural layer around the outside of the cell, not a compartment with anything kept inside it. Water is stored elsewhere in the cell."]
    ]
  },
  {
    n: 16,
    topic: "Large central vacuole",
    stem: "A plant that has not been watered in a week droops over.<br><b>Which organelle is most directly responsible for whether the plant stands up or wilts?</b>",
    opts: [
      ["Chloroplast", 0, "Chloroplasts run photosynthesis. A thirsty plant may photosynthesize less, but that is not what makes the stem go limp today."],
      ["Large central vacuole", 1, "Correct. A full large central vacuole pushes out and supports the cell wall, which holds the plant upright. When it is not full, the plant wilts."],
      ["Golgi apparatus", 0, "The Golgi packages materials for transport. It plays no role in holding the plant's shape."],
      ["Nucleus", 0, "The nucleus directs the cell's activities, but it does not provide the physical support that keeps a stem rigid."]
    ]
  },

  // ---------- Animal Cells ----------
  {
    n: 17,
    topic: "Hypertonic, animal cells",
    fig: "concGraph",
    stem: "The graph shows the water concentration inside a cell and in the solution around it for three different setups.<br><b>In which setup will the cell lose water and shrink?</b>",
    opts: [
      ["Setup 1", 0, "In Setup 1 the solution is 95% water and the cell is 80% water. Water moves from the solution into the cell, so the cell gains water and swells."],
      ["Setup 2", 0, "In Setup 2 both sides are 84% water. They match, so there is no net movement and the cell holds its size."],
      ["Setup 3", 1, "Correct. The solution is 74% water and the cell is 82% water. Water moves out of the cell into the solution, so the cell shrinks. That solution is hypertonic."],
      ["All three, water always leaves a cell over time", 0, "Water moves whichever way the gradient points. Setup 1 has water entering the cell, and Setup 2 has no net movement in either direction."]
    ]
  },
  {
    n: 18,
    topic: "Isotonic, animal cells",
    fig: "rbcThree",
    stem: "Three red blood cells were each left in a different solution. Cell 1 is swollen and round. Cell 2 has a normal biconcave disc shape. Cell 3 is shriveled with a spiky edge.<br><b>Which one was in the isotonic solution?</b>",
    opts: [
      ["Cell 1", 0, "Swollen and round means water moved into the cell, which happens in a hypotonic solution."],
      ["Cell 2", 1, "Correct. The normal biconcave disc shape means the cell neither gained nor lost water, which is what an isotonic solution produces."],
      ["Cell 3", 0, "Shriveled and spiky means water left the cell, which happens in a hypertonic solution."],
      ["Cell 1 and Cell 3 both", 0, "Those two changed shape in opposite directions, so neither one was in a solution that matched it. Only an unchanged cell was in an isotonic solution."]
    ]
  },
  {
    n: 19,
    topic: "Isotonic, real world",
    stem: "An IV bag delivers fluid straight into a patient's bloodstream. Hospitals use a saline solution that is isotonic to blood cells rather than pure water.<br><b>Why not pure water?</b>",
    opts: [
      ["Pure water is hypotonic to the blood cells, so water would rush in and burst them", 1, "Correct. With no solute outside the cells, water floods in until the membranes fail."],
      ["Pure water is hypertonic to the blood cells, so they would shrivel", 0, "Pure water contains no solute at all, which makes it the most hypotonic solution there is. It cannot be hypertonic to anything."],
      ["Water cannot pass through a cell membrane", 0, "Water crosses the membrane freely, and that is exactly what causes the problem here."],
      ["Pure water carries no oxygen for the cells", 0, "An IV is not how cells receive oxygen, and the isotonic saline bag carries no oxygen either. The reason the saline works is osmotic."]
    ]
  },
  {
    n: 20,
    topic: "Lysis",
    stem: "A biology class puts a drop of blood into distilled water on a slide. Two minutes later the red blood cells are gone and the field looks empty.<br><b>What happened to the cells?</b>",
    opts: [
      ["They sank below the focal plane", 0, "Cells that drift out of focus come back when you refocus. These are not out of focus, they are destroyed."],
      ["They shriveled until they were too small to see", 0, "Shriveling happens in a hypertonic solution, where water leaves the cell. Distilled water has no solute in it at all, so the gradient runs the other way."],
      ["They took in water until they burst", 1, "Correct. Distilled water is hypotonic to the cell, so water moved in until the membrane failed. This is lysis."],
      ["The water dissolved them", 0, "Water does not dissolve a cell membrane. The membrane broke from the pressure of water building up inside."]
    ]
  },

  // ---------- Plant Cells ----------
  {
    n: 21,
    topic: "Plasmolysis",
    fig: "plantHypertonic",
    stem: "A plant cell was left in a strongly salty solution. The diagram shows what happened to it.<br><b>What is this called?</b>",
    opts: [
      ["Lysis", 0, "Lysis is a cell bursting from taking in too much water. This cell lost water, and its wall is still intact."],
      ["Plasmolysis", 1, "Correct. Plasmolysis is the membrane peeling away from the cell wall as the cell loses water to a hypertonic solution."],
      ["Flaccidity", 0, "A flaccid cell has no pressure on its wall, but its membrane is still lying against the wall. Here the membrane has peeled away from the wall entirely, which is a further stage."],
      ["Crenation", 0, "Crenation is the shriveled, spiky look of an animal cell that has lost water. A plant cell has a wall holding its outline, so the membrane peels inward instead."]
    ]
  },
  {
    n: 22,
    topic: "The cell wall",
    stem: "Celery left in a bowl of plain water gets crisp. A red blood cell left in plain water bursts. Both are sitting in the same kind of hypotonic solution.<br><b>Why does the celery survive?</b>",
    opts: [
      ["Plant cells do not undergo osmosis", 0, "They do. Water moves into a plant cell in plain water exactly as it moves into an animal cell. What differs is how the cell handles the swelling."],
      ["The rigid cell wall resists the pressure, so the cell becomes turgid instead of bursting", 1, "Correct. Water enters until the swelling cytoplasm presses against the wall and the wall pushes back. That pressure is turgor, and it is what makes celery crisp."],
      ["Celery contains less water than blood does", 0, "Celery is mostly water. Even if it held less, that would change how much water moved in, not whether the cell could survive the swelling."],
      ["Plant cell membranes are stronger than animal cell membranes", 0, "Both are ordinary phospholipid bilayers of about the same strength. What the plant cell adds is the wall outside the membrane, not a tougher membrane."]
    ]
  },
  {
    n: 23,
    topic: "Flaccid",
    stem: "A wilted houseplant is watered with a solution that is isotonic to its cells. Hours later it is alive but still limp.<br><b>Why did watering not firm it back up?</b>",
    opts: [
      ["Water moved out of the cells", 0, "An isotonic solution has the same water concentration as the cell, so there is no net movement out of it. The cell is not losing water, it simply has no inward flow."],
      ["The cells underwent plasmolysis", 0, "Plasmolysis is the membrane peeling away from the wall, and it takes a hypertonic solution to cause it. These cells did not lose water, they only stopped gaining it."],
      ["No turgor pressure built against the cell walls", 1, "Correct. A plant cell stays firm because water flows in and pushes outward on its wall. An isotonic solution matches the cell, so no water flows in, that push never develops, and the cell stays flaccid. Flaccid is limp but alive."],
      ["The plant could not photosynthesize", 0, "Nothing in this scenario changes light, carbon dioxide, or chlorophyll. The limpness comes from the missing turgor pressure."]
    ]
  },
  {
    n: 24,
    topic: "Hypertonic, plant cells",
    stem: "Road crews spread de-icing salt all winter. By spring, the grass along the roadside is often brown and dead while grass a few meters away is fine.<br><b>Explain the dead grass using osmosis.</b>",
    opts: [
      ["Salt makes the roadside soil hypertonic to the root cells", 1, "Correct. Once the soil holds more solute than the root cells do, the gradient reverses and the plant loses water to the soil instead of taking it up."],
      ["Salt blocks sunlight from reaching the grass", 0, "Salt does not shade a lawn, and the grass a few meters away receives the same light. The damage follows the salt, not the light."],
      ["Salt makes the soil hypotonic, so the root cells take in water and burst", 0, "Adding solute to soil makes it hypertonic, not hypotonic. And a plant cell's wall keeps it from bursting even when water does rush in."],
      ["Salt is toxic to plant DNA", 0, "Sodium chloride does not attack DNA. What kills this grass is osmotic: the soil becomes saltier than the root cells, so water leaves the roots instead of entering them."]
    ]
  },

  // ---------- Water Potential ----------
  {
    n: 25,
    topic: "Water potential arithmetic",
    stem: "A cell has a water potential of -4 bar. It is dropped into a solution with a water potential of -1 bar.<br><b>Which way does water move, and what happens to the cell?</b>",
    opts: [
      ["Out of the cell, because 4 is a bigger number than 1", 0, "Both values are negative, so the bigger digit is the lower value. -4 sits further below zero than -1, which makes the cell the low side, and water moves toward it."],
      ["Out of the cell, because the solution holds more solute", 0, "The solution's water potential is closer to zero, which means it holds less solute than the cell does, not more."],
      ["Into the cell, so the cell swells", 1, "Correct. On this scale -1 sits above -4, so the solution has the higher water potential. Water moves from high to low, which means into the cell, and the cell gains water and swells."],
      ["Neither way, the two values are too close to matter", 0, "Any difference in water potential produces net movement. Only two equal values give no net movement."]
    ]
  },

  // ---------- Plant vs Animal ----------
  {
    n: 26,
    topic: "Hypotonic, both cell types",
    fig: "cellGridBlank",
    stem: "An animal cell and a plant cell are both dropped into distilled water.<br><b>What happens to each one?</b>",
    opts: [
      ["The animal cell bursts, the plant cell becomes turgid", 1, "Correct. Both take in water. Only the animal cell has nothing to stop the swelling, so only it bursts."],
      ["Both of them burst", 0, "The plant cell's rigid wall pushes back once the cell fills, so the swelling stops before the membrane can fail."],
      ["Both of them become turgid", 0, "Turgid means pressing outward against a cell wall. An animal cell has no wall to press against, so nothing limits how far it swells."],
      ["The animal cell becomes turgid, the plant cell bursts", 0, "This has the two reversed. The wall belongs to the plant cell, and the wall is exactly what prevents bursting."]
    ]
  },
  {
    n: 27,
    topic: "Isotonic, both cell types",
    stem: "A lab tech stores loose animal cells overnight in a solution that is isotonic to those animal cells. In a second container she stores a plant cutting in a solution that is isotonic to the plant's cells.<br><b>What does she find in the morning?</b>",
    opts: [
      ["Both are fine, isotonic is ideal for every cell", 0, "Isotonic is ideal for an animal cell only. A plant cell needs water flowing in and pressing on its wall to stay firm, and an isotonic solution gives it none, so the cutting goes limp."],
      ["The animal cells have burst and the plant is fine", 0, "Bursting takes a hypotonic solution, and neither container holds one. The plant cutting is not fine either, since without water pushing on its walls it goes limp."],
      ["The animal cells are fine, but the plant cutting has gone limp", 1, "Correct. Isotonic holds an animal cell at its normal shape. A plant cell has to be in a hypotonic solution to stay turgid, so an isotonic one leaves it flaccid."],
      ["Both are shriveled", 0, "Shriveling takes a hypertonic solution, which holds less water than the cell, so water moves out. Neither container holds one. The plant cutting is limp, and limp is not shriveled: flaccid means there is no pressure pushing out on the cell wall."]
    ]
  },
  {
    n: 28,
    topic: "Fluid mosaic model",
    stem: "The cell membrane is described as a <b>fluid mosaic</b>.<br><b>What does the \"fluid\" part of that name refer to?</b>",
    opts: [
      ["The membrane is filled with liquid cytosol", 0, "Cytosol sits inside the cell. The name describes the membrane itself, not what it surrounds."],
      ["The phospholipids are not bonded to each other, so they can move and recombine", 1, "Correct. They are held by loose chemical interactions rather than bonds, which lets the membrane flex. It also makes it easy to break under stress, which causes lysis."],
      ["Only liquids can cross the membrane", 0, "The membrane is selective about what crosses, and it lets gases and dissolved particles through too. Fluidity is about the membrane's own structure."],
      ["The membrane dissolves and re-forms constantly", 0, "The membrane is not dissolving. Its components shift position while the barrier stays intact."]
    ]
  },
  {
    n: 29,
    topic: "Phospholipid bilayer",
    stem: "In a phospholipid bilayer the fatty acid tails point inward, away from the water on both sides.<br><b>Why are the tails arranged this way?</b>",
    opts: [
      ["The tails are hydrophobic, so they are pushed away from water", 1, "Correct. The phosphate heads are hydrophilic and face the water on both surfaces, while the hydrophobic tails tuck inward away from it."],
      ["The tails are hydrophilic, so they are attracted to each other", 0, "Hydrophilic means water loving. If the tails were hydrophilic they would face outward toward the water, not inward."],
      ["The tails carry a negative charge that repels the cell wall", 0, "The arrangement is about water, not charge, and animal cells have no cell wall at all."],
      ["The tails are too large to fit on the outside of the membrane", 0, "Size is not what sorts them. It is their relationship with water that puts the heads out and the tails in."]
    ]
  },
  {
    n: 30,
    topic: "Membrane proteins",
    stem: "<b>What is the difference between a peripheral protein and an integral protein?</b>",
    opts: [
      ["A peripheral protein transports molecules; an integral protein only sends signals", 0, "Both jobs belong to transmembrane proteins. The difference between the two types is where they sit, not what they do."],
      ["A peripheral protein sits on one side of the membrane; an integral protein goes all the way through", 1, "Correct. Integral proteins are also called transmembrane proteins because they span the full membrane, which is what lets them move things across it."],
      ["A peripheral protein is made of carbohydrate; an integral protein is made of lipid", 0, "Both are proteins. Carbohydrate chains may be attached to them, but that does not change what they are made of."],
      ["A peripheral protein is found only in plant cells", 0, "Both types appear in the membranes of plant and animal cells alike."]
    ]
  },
  {
    n: 31,
    topic: "Carbohydrates and recognition",
    stem: "Chains of 3 to 10 sugars attach to proteins on the outer surface of the cell membrane, forming <u>glycoproteins</u>.<br><b>What is the main function of these carbohydrate chains?</b>",
    opts: [
      ["Transport of large molecules into the cell", 0, "Transport is handled by transmembrane transport proteins and by vesicles, not by the sugar tags on the surface."],
      ["Communication and cell-to-cell recognition", 1, "Correct. The sugar tags are how cells identify one another, which is why they determine blood type and why the immune system reads them."],
      ["Keeping the membrane from freezing", 0, "Carbohydrate chains do not affect the membrane's physical properties. Adjusting fluidity as conditions change is cholesterol's job, and the sugar tags are for recognition."],
      ["Producing the ATP the cell needs for active transport", 0, "ATP is produced in the mitochondria. The membrane spends ATP rather than making it."]
    ]
  },
  {
    n: 32,
    topic: "Cholesterol",
    stem: "Cholesterol sits among the phospholipids in the cell membrane.<br><b>What is its role there?</b>",
    opts: [
      ["It carries messages from outside the cell to the inside", 0, "That is the job of receptor proteins, which are transmembrane proteins."],
      ["It acts as a structural buffer, increasing or decreasing fluidity as needed", 1, "Correct. Cholesterol keeps a balance between flexibility, strength and stability as conditions change."],
      ["It forms the channels that polar molecules pass through", 0, "Those channels are proteins. Cholesterol is a hydrophobic fat, not a channel."],
      ["It attaches sugar chains to the outside of the membrane", 0, "Sugar chains attach to phospholipids and proteins to form glycolipids and glycoproteins. Cholesterol is not involved."]
    ]
  },
  {
    n: 33,
    topic: "Passive and active transport",
    stem: "A muscle cell pumps glucose in from the capillary even though glucose is already more concentrated inside the cell than outside.<br><b>What kind of transport is this, and why?</b>",
    opts: [
      ["Passive transport, because glucose is a small molecule", 0, "Size is not what decides this. Passive transport only ever moves things from high concentration to low."],
      ["Active transport, because the cell is moving glucose against its concentration gradient using ATP", 1, "Correct. Going from low concentration to high does not happen on its own, so the cell spends ATP on a protein pump. Storing glycogen in muscle is exactly this case."],
      ["Passive transport, because glucose moves through a protein channel", 0, "Moving through a protein does not make it passive. Facilitated diffusion uses a channel but still runs with the gradient, not against it."],
      ["Active transport, because glucose is a polar molecule", 0, "Polarity decides whether a molecule needs a protein to cross, not whether energy is required. The direction against the gradient is what makes this active."]
    ]
  },
  {
    n: 34,
    topic: "Types of passive transport",
    stem: "Oxygen is a small non-polar gas. Water is polar and crosses through channels called <u>aquaporins</u>.<br><b>Which statement correctly describes how each one crosses the membrane?</b>",
    opts: [
      ["Both cross by simple diffusion straight through the bilayer", 0, "Water is polar, and polar molecules cannot pass freely through the non-polar interior of the bilayer. That is why aquaporins exist."],
      ["Oxygen crosses by simple diffusion; water crosses by osmosis through protein channels", 1, "Correct. Non-polar substances like gases and lipids diffuse straight through the non-polar bilayer, while water moves by osmosis through aquaporins."],
      ["Oxygen requires a protein channel; water passes straight through the bilayer", 0, "These are swapped. Oxygen is non-polar and needs no help, while water is polar and uses channels."],
      ["Both require ATP to cross the membrane", 0, "Both of these are passive. Simple diffusion and osmosis both run with the concentration gradient and need no energy."]
    ]
  },
  {
    n: 35,
    topic: "Bulk transport",
    stem: "A white blood cell engulfs a bacterium far too large to fit through any protein in its membrane, wrapping it in a vesicle and pulling it inside.<br><b>What process is this?</b>",
    opts: [
      ["Exocytosis, because a vesicle is involved", 0, "A vesicle is involved in both, but exocytosis moves material OUT of the cell. This bacterium is going in."],
      ["Endocytosis, a form of bulk transport that uses ATP", 1, "Correct. Endocytosis brings material into the cell inside a vesicle, which is how cells handle things too large to pass through a protein."],
      ["Facilitated diffusion, because the bacterium moves down its gradient", 0, "Facilitated diffusion moves individual dissolved molecules through a protein channel. A whole bacterium cannot fit through one."],
      ["Osmosis, because the vesicle is filled with water", 0, "Osmosis is specifically the movement of water across the membrane. Here the cell is taking in a solid object."]
    ]
  },
  ]
};
