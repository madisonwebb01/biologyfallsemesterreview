// UNIT 2 supplement: Cell Membrane & Transport
// Written fresh from the Cell Membrane and Transport Notes and the Unit 2 Root Words & Vocab sheet.
// The existing Unit 2 bank had no coverage of this block.
//
// NOTE: this file is NOT loaded by index.html. These eight questions are already baked into
// unit2.js as questions 28 to 35. It is kept here as a clean standalone copy so it can be
// dropped into the Unit 2 Practice Site, where this content is still missing. Editing this
// file alone changes nothing on the semester review page; edit unit2.js for that.
window.BANK_MEMBRANE = [
  {
    n: 101,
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
    n: 102,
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
    n: 103,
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
    n: 104,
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
    n: 105,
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
    n: 106,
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
    n: 107,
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
    n: 108,
    topic: "Bulk transport",
    stem: "A white blood cell engulfs a bacterium far too large to fit through any protein in its membrane, wrapping it in a vesicle and pulling it inside.<br><b>What process is this?</b>",
    opts: [
      ["Exocytosis, because a vesicle is involved", 0, "A vesicle is involved in both, but exocytosis moves material OUT of the cell. This bacterium is going in."],
      ["Endocytosis, a form of bulk transport that uses ATP", 1, "Correct. Endocytosis brings material into the cell inside a vesicle, which is how cells handle things too large to pass through a protein."],
      ["Facilitated diffusion, because the bacterium moves down its gradient", 0, "Facilitated diffusion moves individual dissolved molecules through a protein channel. A whole bacterium cannot fit through one."],
      ["Osmosis, because the vesicle is filled with water", 0, "Osmosis is specifically the movement of water across the membrane. Here the cell is taking in a solid object."]
    ]
  }
];
