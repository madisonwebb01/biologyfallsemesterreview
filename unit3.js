// Unit 3: Cell Resp, Photosynthesis & Homeostasis
// Curated for the semester review from the unit3 practice bank.
window.BANK_UNIT3 = {
  id: "unit3",
  name: "Unit 3: Cell Resp, Photosynthesis & Homeostasis",
  questions: [

  // ---------- Cellular Respiration ----------
  {
    n: 1,
    topic: "Purpose of cellular respiration",
    stem: "A cell is actively transporting materials across its membrane, copying DNA, and building new proteins.<br><b>What does cellular respiration provide that makes all of this possible?</b>",
    opts: [
      ["Oxygen for the cell to store", 0, "Oxygen is a reactant in aerobic respiration, not something the process hands back to the cell. It gets used up."],
      ["ATP the cell can spend on its work", 1, "Correct. Cellular respiration converts the chemical energy in nutrients into ATP, which is the form of energy cells can actually use to power their processes."],
      ["Glucose the cell can break down later", 0, "Glucose is the fuel going in, not the product. Respiration takes glucose apart rather than building it."],
      ["Carbon dioxide the cell needs for growth", 0, "Carbon dioxide is a waste product that gets exhaled. Plants use it for photosynthesis, but a respiring cell is getting rid of it."]
    ]
  },
  {
    n: 2,
    topic: "Heat and endotherms",
    stem: "Not all the energy released during respiration ends up in ATP. Some is lost as heat.<br><b>Why is this useful for an endotherm?</b>",
    opts: [
      ["It lets the cell make ATP without oxygen", 0, "Making ATP without oxygen is fermentation, which has nothing to do with the heat released during aerobic respiration."],
      ["It helps the organism regulate its body temperature", 1, "Correct. Your notes point out that endotherms use the heat released by respiration to keep their body temperature steady."],
      ["It increases the amount of glucose stored in the liver", 0, "Heat is energy leaving the system. It cannot be turned back into stored glucose."],
      ["It prevents the mitochondria from denaturing", 0, "Heat is what denatures proteins. Extra heat would be a threat to enzymes, not a protection."]
    ]
  },
  {
    n: 3,
    topic: "Electron carriers",
    stem: "NADH and FADH<sub>2</sub> are described in your notes as coenzymes that accept electrons.<br><b>What is their job in cellular respiration?</b>",
    opts: [
      ["They break glucose apart into pyruvate", 0, "Splitting glucose is the work of glycolysis and its enzymes. The carriers only pick up the electrons that come loose during that process."],
      ["They carry high energy electrons to the electron transport chain", 1, "Correct. Your notes call them energy taxis: they collect electrons at one stage and deliver them to the electron transport chain."],
      ["They act as the final electron acceptor", 0, "In aerobic respiration oxygen is the final acceptor. The carriers hand electrons off rather than keeping them."],
      ["They pump protons across the inner membrane themselves", 0, "The proteins embedded in the inner membrane do the pumping. The carriers deliver the electrons that power it."]
    ]
  },
  {
    n: 4,
    topic: "ATP structure",
    stem: "Your notes compare ATP to a full battery.<br><b>Where is the energy actually stored in an ATP molecule?</b>",
    opts: [
      ["In the bond between the second and third phosphate groups", 1, "Correct. That bond is unstable, and breaking it releases the energy along with the third phosphate group."],
      ["In the adenine base", 0, "Adenine is part of the molecule's structure but it is not where the usable energy sits."],
      ["In the ribose sugar ring", 0, "The sugar holds the molecule together. The energy comes from the phosphate bond, not the ring."],
      ["In the bond between the first and second phosphate groups", 0, "The bond that gets broken for cell work is the outermost one, between the second and third phosphates."]
    ]
  },

  // ---------- Glycolysis, Krebs & ETC ----------
  {
    n: 5,
    topic: "Final electron acceptor",
    stem: "Electrons reach the end of the electron transport chain and have to be passed to something.<br><b>What is the final electron acceptor in aerobic respiration, and what forms?</b>",
    opts: [
      ["Carbon dioxide, forming glucose", 0, "Carbon dioxide accepts electrons in the Calvin cycle of photosynthesis. In respiration it is a waste product leaving the cell."],
      ["Pyruvate, forming lactic acid", 0, "That is what happens in fermentation, when no oxygen is available to take the electrons."],
      ["Oxygen, forming water", 1, "Correct. Oxygen combines with the electrons and hydrogen ions to form water, which is why you need to keep breathing."],
      ["NAD+, forming NADH", 0, "NAD+ picks up electrons earlier in the process and then delivers them to the chain. It is a carrier, not the end of the line."]
    ]
  },
  {
    n: 6,
    topic: "Chemiosmosis",
    stem: "As electrons move along the electron transport chain, hydrogen ions are pumped into the intermembrane space.<br><b>How does the cell use that buildup?</b>",
    opts: [
      ["The ions flow back through ATP synthase, which drives ATP formation", 1, "Correct. The gradient stores potential energy, and letting the ions flow back through ATP synthase converts it into ATP."],
      ["The ions combine with carbon dioxide to form glucose", 0, "Building glucose from carbon dioxide is photosynthesis. Respiration is taking glucose apart."],
      ["The ions are exhaled as a waste product", 0, "Carbon dioxide is the gas that leaves. Hydrogen ions stay inside the cell and get reused."],
      ["The ions denature the enzymes to slow the reaction down", 0, "The gradient powers ATP production rather than shutting anything down."]
    ]
  },
  {
    n: 7,
    topic: "Oxidative phosphorylation",
    stem: "Fill in the blank:<br>Adding a phosphate group to ADP to generate ATP is called phosphorylation. When this happens at the end of the electron transport chain, as hydrogen ions flow back through ATP synthase, it is specifically called _______ phosphorylation.<br><b>Which word belongs in the blank?</b>",
    opts: [
      ["Substrate", 0, "Substrate level phosphorylation is ATP built directly in a single enzyme reaction, which is how glycolysis and the Krebs cycle make theirs. It is not ATP made from the proton gradient."],
      ["Oxidative", 1, "Correct. It is called oxidative phosphorylation because oxygen is required for it to happen."],
      ["Anaerobic", 0, "Anaerobic means without oxygen, which is the opposite of the condition described."],
      ["Photo", 0, "Photophosphorylation is the light driven version that happens in photosynthesis."]
    ]
  },
  {
    n: 8,
    topic: "Glycolysis",
    stem: "A muscle cell has plenty of oxygen available and begins breaking down a glucose molecule.<br><b>Where does glycolysis take place in this cell?</b>",
    opts: [
      ["Cytoplasm", 1, "Correct. Glycolysis runs in the cytoplasm, which is part of why it can happen whether or not oxygen is around."],
      ["Mitochondrial matrix", 0, "The matrix hosts the Krebs cycle. Glucose has already been split before anything enters the mitochondrion."],
      ["Inner mitochondrial membrane", 0, "That membrane holds the electron transport chain, the last stage rather than the first."],
      ["Intermembrane space", 0, "This is the space protons get pumped into. No stage of respiration is carried out there."]
    ]
  },
  {
    n: 9,
    topic: "Krebs cycle",
    stem: "<b>Where does the Krebs cycle occur, and what waste gas does it release?</b>",
    opts: [
      ["Cytoplasm, releasing oxygen", 0, "The cytoplasm is where glycolysis runs, and no stage of respiration releases oxygen."],
      ["Mitochondrial matrix, releasing carbon dioxide", 1, "Correct. Pyruvic acid is broken down in the matrix, and the carbon dioxide produced is the gas you exhale."],
      ["Inner mitochondrial membrane, releasing water", 0, "Water forms at the end of the electron transport chain in that membrane, not during the Krebs cycle."],
      ["Thylakoid membrane, releasing carbon dioxide", 0, "Thylakoids are inside chloroplasts and belong to photosynthesis."]
    ]
  },

  // ---------- Fermentation ----------
  {
    n: 10,
    topic: "Lactic acid fermentation",
    stem: "You sprint until your muscles burn and your breathing cannot keep up with oxygen demand.<br><b>What happens to the pyruvic acid your cells produced during glycolysis?</b>",
    opts: [
      ["It enters the Krebs cycle anyway", 0, "The Krebs cycle cannot run without oxygen, so the pyruvic acid has to go somewhere else."],
      ["It is converted to lactic acid and NAD+", 1, "Correct. Lactic acid fermentation converts the pyruvic acid into lactic acid, and regenerating NAD+ is what lets glycolysis keep going."],
      ["It is converted to ethanol and carbon dioxide", 0, "That is alcoholic fermentation, which happens in yeast rather than in human muscle."],
      ["It is exhaled as carbon dioxide", 0, "Pyruvic acid is a three carbon molecule in the cytoplasm, not a gas that can leave through the lungs."]
    ]
  },
  {
    n: 11,
    topic: "Comparing ATP yields",
    stem: "A yeast cell is moved from a sealed container with no oxygen into open air.<br><b>What happens to the amount of ATP it can produce from each glucose molecule?</b>",
    opts: [
      ["It stays the same, because glycolysis runs either way", 0, "Glycolysis does run either way, but with oxygen the cell can also run the Krebs cycle and the electron transport chain on top of it."],
      ["It increases a great deal, because aerobic respiration produces far more ATP", 1, "Correct. Aerobic respiration produces much more ATP per glucose than fermentation does, so access to oxygen is a large gain."],
      ["It decreases, because oxygen interferes with glycolysis", 0, "Oxygen does not block glycolysis. It opens up the two additional stages that follow."],
      ["It drops to zero, because yeast can only ferment", 0, "Yeast respire aerobically whenever oxygen is available and only ferment when it is not."]
    ]
  },
  {
    n: 12,
    topic: "Yeast and bread",
    stem: "Bread dough rises and the baked loaf is full of small air spaces.<br><b>What produced those spaces?</b>",
    opts: [
      ["Bubbles of carbon dioxide released by yeast during fermentation", 1, "Correct. Yeast ferment in the dough and release carbon dioxide gas, and the bubbles become the air spaces in the slice."],
      ["Bubbles of oxygen released by yeast during respiration", 0, "No form of respiration releases oxygen. That only happens in photosynthesis."],
      ["Steam from the water in the dough escaping during baking", 0, "The dough rises before it goes in the oven, so the gas has to come from the yeast."],
      ["Ethanol evaporating out of the dough", 0, "Ethanol does bake off, but the bubbles are formed by the gas the yeast release."]
    ]
  },

  // ---------- Photosynthesis ----------
  {
    n: 13,
    topic: "Temperature and enzymes",
    stem: "In Station 5 you graphed the rate of photosynthesis against temperature. The rate climbed to a peak at 25&deg;C, then fell to zero by 35&deg;C.<br><b>What explains the drop to zero?</b>",
    opts: [
      ["The plant used up all of its available carbon dioxide", 0, "Carbon dioxide was not limited in this setup, and if it had run out the rate would have been low at every temperature. Instead the rate climbed to 18 at 25&deg;C before collapsing."],
      ["The stomata opened wider as the temperature rose", 0, "Stomata close in hot, dry conditions. More importantly, stomatal width is not what drives the shape of this curve."],
      ["The enzymes denatured", 1, "Correct. Enzymes work best in a narrow temperature range, and by 35&deg;C they have lost their shape and stopped functioning."],
      ["Chlorophyll stopped reflecting green light", 0, "Reflecting green light is not how chlorophyll contributes to the reaction, and it would not halt photosynthesis."]
    ]
  },
  {
    n: 14,
    topic: "Pigments",
    stem: "Carotenoids absorb light that chlorophyll cannot use.<br><b>What else do they do for the plant?</b>",
    opts: [
      ["They prevent damage from too much light and help protect against UV rays", 1, "Correct. Beyond widening the range of light captured, carotenoids shield the plant from excess light and UV damage."],
      ["They replace chlorophyll a as the main photosynthetic pigment", 0, "Chlorophyll a stays the main pigment. Carotenoids are accessory pigments that support it."],
      ["They open and close the stomata in response to light", 0, "Guard cells do that by taking up or releasing water, with no pigment involved."],
      ["They turn carbon dioxide into glucose during the Calvin cycle", 0, "Turning carbon dioxide into glucose happens out in the stroma and uses ATP and NADPH, with no pigment involved."]
    ]
  },
  {
    n: 15,
    topic: "Why leaves are green",
    stem: "<b>Why are leaves green?</b>",
    opts: [
      ["Chlorophyll absorbs green light more strongly than any other color", 0, "The opposite is true. If chlorophyll absorbed green, that light would not reach your eye and the leaf would look dark."],
      ["Chlorophyll absorbs mostly red and blue light and reflects green light", 1, "Correct. The green you see is the light chlorophyll does not absorb, bouncing back off the leaf."],
      ["Green is the color of the glucose stored inside the leaf", 0, "Glucose is colorless. The color comes from pigments in the chloroplasts."],
      ["Carotenoids give the leaf its green color", 0, "Carotenoids produce yellows and oranges. Green comes from chlorophyll."]
    ]
  },
  {
    n: 16,
    topic: "Photosynthesis equation",
    stem: "<b>Write the chemical equation for photosynthesis.</b>",
    opts: [
      ["C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> &rarr; 6CO<sub>2</sub> + 6H<sub>2</sub>O", 0, "This is aerobic cellular respiration, the reverse reaction."],
      ["6CO<sub>2</sub> + 6H<sub>2</sub>O &rarr; C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub>", 1, "Correct. Carbon dioxide and water are the reactants, and glucose and oxygen are the products."],
      ["6CO<sub>2</sub> + 6O<sub>2</sub> &rarr; C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6H<sub>2</sub>O", 0, "Oxygen is a product of photosynthesis, not a reactant. Water is what goes in."],
      ["C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> &rarr; 2C<sub>2</sub>H<sub>5</sub>OH + 2CO<sub>2</sub>", 0, "This is alcoholic fermentation and has nothing to do with plants making food."]
    ]
  },
  {
    n: 17,
    topic: "Role of sunlight",
    stem: "<b>What is the role of sunlight in photosynthesis?</b>",
    opts: [
      ["It provides the energy that drives the reaction", 1, "Correct. Light energy is what allows the plant to convert carbon dioxide and water into glucose and oxygen."],
      ["It supplies the carbon atoms that become glucose", 0, "Carbon comes from carbon dioxide in the air. Light carries energy rather than matter."],
      ["It warms the leaf so the stomata can open", 0, "Stomata open because the guard cells absorb water and swell, not because the leaf is warmed. Warmth is also not what the reaction needs light for."],
      ["It is split to release the oxygen the plant gives off", 0, "Water is the molecule that gets split. Light provides the energy for the splitting."]
    ]
  },
  {
    n: 18,
    topic: "Chloroplast structure",
    stem: "<b>Compare the thylakoids and the stroma.</b>",
    opts: [
      ["Thylakoids are the fluid around the stacks; the stroma is the membrane sacs", 0, "These are swapped. The sacs are the thylakoids and the fluid is the stroma."],
      ["Thylakoids are membrane sacs where the light reactions occur; the stroma is the fluid where the Calvin cycle occurs", 1, "Correct. Light reactions happen in the thylakoid membranes and the light independent reactions happen out in the stroma."],
      ["Both are found only in animal cells", 0, "Animal cells have no chloroplasts, so neither structure appears in them."],
      ["Thylakoids hold the plant's DNA and the stroma stores starch", 0, "Thylakoids are where light is captured. DNA storage is the nucleus's job."]
    ]
  },

  // ---------- Light Reactions & Calvin ----------
  {
    n: 19,
    topic: "Proton gradient",
    stem: "Hydrogen ions build up inside the thylakoid as electrons move down the chain.<br><b>How is that gradient used to make ATP?</b>",
    opts: [
      ["The ions are split to release energy directly", 0, "The ions are not split. It is their movement down the gradient that does the work."],
      ["The ions flow out through ATP synthase, which adds a phosphate to ADP", 1, "Correct. The ions flow from high concentration in the thylakoid back out to the stroma through ATP synthase, and that flow powers ATP formation."],
      ["The ions bond with carbon dioxide to form glucose", 0, "Glucose is assembled in the Calvin cycle using ATP and NADPH, not directly from hydrogen ions."],
      ["The ions are released into the air as a gas", 0, "Oxygen is the gas released. Hydrogen ions stay in the chloroplast and are reused."]
    ]
  },
  {
    n: 20,
    topic: "Splitting water",
    stem: "During the light reactions a water molecule is split at photosystem II.<br><b>What is the purpose of splitting water?</b>",
    opts: [
      ["To replace the electrons chlorophyll lost", 1, "Correct. Chlorophyll passes its excited electrons down the chain, and the electrons from water fill the gap left behind."],
      ["To supply the carbon that becomes glucose", 0, "Carbon comes from carbon dioxide. Water contributes hydrogen and oxygen only."],
      ["To pump hydrogen ions out of the thylakoid", 0, "Splitting water adds hydrogen ions inside the thylakoid. The pumping is done by the proteins of the chain."],
      ["To regenerate NADP+ for the next round", 0, "NADP+ is regenerated when NADPH is spent in the Calvin cycle, which is a separate stage."]
    ]
  },
  {
    n: 21,
    topic: "Calvin cycle",
    stem: "The Calvin cycle is also called the light-independent reaction.<br><b>Which statement about it is TRUE?</b>",
    opts: [
      ["It requires direct light in order to occur", 0, "It is called light independent precisely because light is not required for this stage."],
      ["It converts carbon dioxide into glucose", 1, "Correct. Carbon dioxide is brought into the cycle and, using ATP and NADPH, is converted into sugar."],
      ["It occurs in the thylakoid membranes", 0, "The thylakoid membranes host the light reactions. The Calvin cycle runs in the stroma."],
      ["It produces the oxygen the plant releases", 0, "Oxygen comes from splitting water during the light reactions."]
    ]
  },
  {
    n: 22,
    topic: "Building biomass",
    stem: "A tree gains hundreds of pounds of mass over its lifetime.<br><b>Where does most of that added mass come from?</b>",
    opts: [
      ["Minerals pulled up from the soil by the roots", 0, "Plants do take up minerals, but they account for a very small share of a plant's mass."],
      ["Carbon from the carbon dioxide in the air", 1, "Correct. The Calvin cycle builds sugars out of carbon dioxide, so most of a plant's added mass comes from the air."],
      ["Water absorbed and stored in the trunk", 0, "Water moves through constantly, and most of it is lost again through transpiration."],
      ["Oxygen absorbed through the stomata", 0, "Oxygen is released by the plant during photosynthesis rather than accumulated as mass."]
    ]
  },
  {
    n: 23,
    topic: "Light-dependent reactions",
    stem: "<b>Where do the light-dependent reactions occur?</b>",
    opts: [
      ["In the mitochondria", 0, "Mitochondria run cellular respiration. Photosynthesis takes place in chloroplasts."],
      ["In the chloroplast stroma", 0, "The stroma is where the Calvin cycle runs. The light reactions need the thylakoid membranes."],
      ["In the thylakoid membranes of the chloroplasts", 1, "Correct. The photosystems and the electron transport chain are embedded in those membranes."],
      ["In the nucleus", 0, "The nucleus holds DNA and plays no part in capturing light."]
    ]
  },
  {
    n: 24,
    topic: "Photosystems",
    stem: "<b>What is the function of the photosystems?</b>",
    opts: [
      ["They absorb light energy and use it to excite electrons", 1, "Correct. These protein and pigment complexes capture light, and the energized electrons are then passed to the electron transport chain."],
      ["They use ATP and NADPH to build glucose", 0, "That is the Calvin cycle's job, and it happens out in the stroma rather than at the photosystems. The photosystems make the ATP and NADPH that get spent there."],
      ["They pump water into the thylakoid from the stroma", 0, "Water is split at photosystem II rather than pumped. The ions are what build up inside."],
      ["They convert glucose into starch for storage", 0, "Storage happens after photosynthesis is complete and does not involve the photosystems."]
    ]
  },

  // ---------- Homeostasis & Feedback ----------
  {
    n: 25,
    topic: "Positive feedback",
    stem: "During childbirth, the baby's head pushes against the cervix, nerve impulses travel to the brain, the pituitary secretes oxytocin, and contractions become stronger.<br><b>Why is this a positive feedback loop?</b>",
    opts: [
      ["Because the response reverses the original stimulus", 0, "Reversing the stimulus is the signature of negative feedback. Here the stimulus gets stronger."],
      ["Because the response increases the original stimulus", 1, "Correct. Stronger contractions push the head harder against the cervix, which triggers still more oxytocin, building the cycle."],
      ["Because it involves a hormone rather than a nerve impulse", 0, "Both types of loop can involve hormones. What classifies a loop is the direction of the response."],
      ["Because it has a positive outcome for the organism", 0, "Positive refers to the direction of the change, not to whether the result is good. Severe blood loss is also a positive feedback loop and is dangerous."]
    ]
  },
  {
    n: 26,
    topic: "Negative feedback",
    stem: "Your body temperature rises above the normal range of 36 to 38&deg;C.<br><b>Which response would bring it back down?</b>",
    opts: [
      ["Blood vessels constrict and skeletal muscles contract", 0, "This is the response to being too cold. Constricting vessels holds heat in and shivering generates more."],
      ["Blood vessels dilate and sweat glands release sweat", 1, "Correct. Dilating the vessels brings heat to the surface and sweating carries it away, so the temperature decreases."],
      ["The pituitary secretes oxytocin", 0, "Oxytocin is part of the childbirth loop in your notes and has no role in temperature regulation."],
      ["The hypothalamus raises the set point to match", 0, "The set point stays fixed. The body changes to meet it rather than the other way around."]
    ]
  },
  {
    n: 27,
    topic: "Homer-ostasis Lab",
    stem: "In the Homer-ostasis Lab you had to keep Homer's fluid at his eyebrows, his temperature at 25&deg;C, and his color matching the control tube, all while fluid drained from a hole in the cup.<br><b>What was the hole in the cup modeling?</b>",
    opts: [
      ["The constant loss the body has to keep correcting for", 1, "Correct. The draining fluid is what makes the task continuous, the same way a living body is always losing heat and water and always compensating."],
      ["A disease that makes homeostasis impossible", 0, "Homer could be kept alive for the full five minutes, so the leak was a challenge rather than a fatal condition."],
      ["The set point the group was trying to reach", 0, "The set points were the eyebrow line, 25&deg;C, and the control tube color. The hole is what pushed Homer away from them."],
      ["Positive feedback building on itself", 0, "The group's job was to reverse each change as it happened, which makes the lab a negative feedback model."]
    ]
  },
  {
    n: 28,
    topic: "Parts of a feedback loop",
    stem: "You step outside on a cold morning and begin to shiver.<br><b>In this feedback loop, the skeletal muscles that contract are acting as the:</b>",
    opts: [
      ["stimulus", 0, "The stimulus is the drop in temperature. The muscles are responding to it, not causing it."],
      ["receptor", 0, "The thermoreceptors in the skin are the receptors. They detect the change rather than acting on it."],
      ["control center", 0, "The hypothalamus is the control center. It decides what to do and sends the message."],
      ["effector", 1, "Correct. An effector is a muscle or gland targeted to produce the response, and here the skeletal muscles contract to generate heat."]
    ]
  },
  {
    n: 29,
    topic: "Definition of homeostasis",
    stem: "<b>What is the definition of homeostasis?</b>",
    opts: [
      ["The process by which an organism grows larger over time", 0, "Growth is a change in size. Homeostasis is about holding internal conditions steady."],
      ["The process by which an organism maintains a stable internal environment despite changes outside it", 1, "Correct. This is the definition from your notes, and the phrase about external change is the part that matters."],
      ["The process by which an organism changes to match its environment", 0, "Matching the outside is the opposite of what homeostasis does. The point is to resist the outside change."],
      ["The process by which cells divide to replace damaged tissue", 0, "That is cell division and repair, which is a separate process."]
    ]
  },
  {
    n: 30,
    topic: "Homer-ostasis Lab",
    stem: "In the Homer-ostasis Lab, the group leader watched the temperature and fluid level and told the other students what to add.<br><b>Which part of a feedback loop was the group leader playing?</b>",
    opts: [
      ["The stimulus", 0, "The stimulus was the fluid draining and the temperature drifting. The leader was reacting to those changes."],
      ["The effector", 0, "The effectors were the students actually adding hot water, cold water, or dye. The leader did not pour."],
      ["The control center", 1, "Correct. The leader took in the information and decided how to respond, which is exactly the control center's job."],
      ["The response", 0, "The response was the temperature or color returning to the set point, which is the outcome rather than a role."]
    ]
  },
  {
    n: 31,
    topic: "Homer-ostasis Lab",
    stem: "One group kept Homer's fluid level and temperature perfect, but added water without adding any orange concentrate.<br><b>According to the lab, what happened to Homer?</b>",
    opts: [
      ["He died of a fever, because the temperature rose too high", 0, "The temperature was held steady in this scenario. The problem was in the concentration."],
      ["He died of dehydration, because the fluid level dropped", 0, "The fluid level was maintained. Adding water kept it at the eyebrows."],
      ["He died of a lack of glucose, because his fluid became too diluted", 1, "Correct. Adding water with no concentrate turns the fluid clear, and the lab lists dilution as death by lack of glucose."],
      ["He died of Type 2 Diabetes, because his fluid became too concentrated", 0, "That outcome requires too much orange concentrate. This group added none."]
    ]
  },

  // ---------- Homeostasis in Plants ----------
  {
    n: 32,
    topic: "Stomatal regulation",
    stem: "Your Model 1 data showed osmotic pressure in the guard cells peaking at 3.14 MPa at 11 am and falling to 1.32 MPa at midnight.<br><b>What happens to the stomata when that osmotic pressure drops?</b>",
    opts: [
      ["They open wider, to let more carbon dioxide in", 0, "Opening requires the guard cells to take up water and swell, which happens when osmotic pressure is high."],
      ["They close, which reduces water lost through transpiration", 1, "Correct. Falling osmotic pressure means the guard cells lose water, so the stomata close and the plant conserves water."],
      ["They stay the same, because pressure does not affect them", 0, "Guard cell pressure is the mechanism that opens and closes the pore. It is the whole control system."],
      ["They release chlorophyll into the leaf surface", 0, "Chlorophyll breakdown is part of leaf shedding in the autumn, not part of daily stomatal control."]
    ]
  },
  {
    n: 33,
    topic: "Transpiration and cooling",
    stem: "Two identical plants sit in the same warm room. One is in still air and one has a fan blowing across it.<br><b>Which plant cools faster, and why?</b>",
    opts: [
      ["The plant in still air, because its stomata stay open longer", 0, "Still air lets humid air sit against the leaf, which slows evaporation and slows cooling."],
      ["The plant in the wind, because wind strips the humid air off the leaf surface", 1, "Correct. Removing the humid layer speeds up evaporation, and evaporation is what carries heat away from the leaf."],
      ["Both cool at the same rate, because the room temperature is the same", 0, "Air movement changes the rate of evaporation, so the cooling rates differ even at the same temperature."],
      ["The plant in the wind, because wind is colder than still air", 0, "The air is the same temperature in both cases. The difference comes from evaporation, not from the air being cooler."]
    ]
  },
  {
    n: 34,
    topic: "Seasonal adjustments",
    stem: "Before a deciduous tree drops its leaves in autumn, chlorophyll is broken down and nutrients are pulled back into the stems and roots.<br><b>What does shedding the leaves accomplish for the plant?</b>",
    opts: [
      ["It increases photosynthesis through the winter months", 0, "Losing leaves reduces photosynthesis. The tree trades food production for survival until spring."],
      ["It reduces water loss and lowers the plant's energy needs for winter", 1, "Correct. With soil water frozen and unavailable, shedding leaves cuts transpiration and reduces how much energy the plant needs to get through winter."],
      ["It allows the roots to absorb more frozen water", 0, "Frozen water cannot be absorbed at all, which is part of why shedding is necessary."],
      ["It triggers the stomata to open permanently", 0, "Shedding removes the leaves that hold the stomata. Nothing is left open."]
    ]
  },
  {
    n: 35,
    topic: "Osmoregulation and turgor pressure",
    stem: "Water moves into a plant cell by osmosis and the cell becomes firm.<br><b>What role does the cell wall play?</b>",
    opts: [
      ["It pulls water into the cell to keep it firm", 0, "This is the most common error on this model. The wall does not pull anything in. Osmosis moves the water."],
      ["It pushes back against the pressure of the water already inside", 1, "Correct. The rigid wall resists the pressure from the water that osmosis brought in, and that resistance is turgor pressure, keeping stems upright and leaves firm."],
      ["It blocks water from entering the cell at all", 0, "The cell wall is permeable to water. It is the membrane that controls what crosses."],
      ["It stores the solutes that control osmosis", 0, "The central vacuole stores solutes. The wall provides structure."]
    ]
  },
  ]
};
