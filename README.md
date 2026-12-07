# Biology Semester Review

A self-contained practice site covering CP Biology Units 0 through 3, built as a cumulative
review for the Fall Final. No build step, no dependencies. Open `index.html` by double-clicking
it, or host the folder on GitHub Pages.

## What is in it

**120 questions, four units**

| Unit | Covers | Questions |
|---|---|---|
| Unit 0: The Nature of Science | Mean, median, mode, range, distributions, standard deviation, box and whisker plots, reading graphs | 15 |
| Unit 1: Properties of Water & Macromolecules | Vocabulary and root words, atoms and molecules, properties of water, carbohydrates, proteins, lipids | 35 |
| Unit 2: Cell Structure & Transport | Cell theory, organelles, prokaryotes and eukaryotes, cell membrane and transport, osmosis, water potential | 35 |
| Unit 3: Cell Resp, Photosynthesis & Homeostasis | Cellular respiration, photosynthesis, homeostasis and feedback, homeostasis in plants | 35 |

The split follows your Fall Final Study Guide. Within Unit 3 the three topics are weighted the
way the study guide lists them: cellular respiration 12, photosynthesis 12, homeostasis 11.

**Ten diagrams.** Eight inline SVG (beaker and membrane, concentration graph, three red blood
cells, plasmolysis, the blank cell grid, and labelled animal, plant and prokaryotic cells) plus
two files (`sequence-change.svg` and `enzyme-rate.svg`). All rethemed to the semester palette.

**Three tabs**

1. **Practice Test.** Unit filters plus Mixed, Missed only and Flagged, with live counts.
   Toggles for Unseen first (on by default), Shuffle questions and Shuffle answers. Each unit
   has its own accent colour, so in a mixed run students can see at a glance which unit a
   question came from. Students answer first and find out after: no hint, no answer and no
   reasoning appears before they commit.
2. **Additional Practice Tools.** 125 vocabulary flashcards, 70 root words, a Distractor
   Autopsy built from all 360 wrong answers in the bank, and six sorting drills. The unit chips
   filter the flashcards, root words and autopsy; the sorting drills always span the semester.
3. **My Review.** Sub-filters for Missed, Flagged, All answered and Correct, each entry tagged
   with its unit and showing what the student chose, the correct answer, both explanations, and
   where to go and review it.

**Every option carries an explanation**, right answers and wrong answers alike. On a correct
answer only that explanation opens; on a wrong answer all of them open. Every answer ends with
a **Where to review this** line pointing at the specific notes, lab, station or slide deck.

Progress is kept in the browser's local storage. It survives a reload, it does not sync between
devices, and it never reaches you. Reset progress is a two-step button.

## Where the questions came from

**No live quiz or exam items were reused.** Your Google Forms quizzes, the unit exams and the
Fall Final are active assessments and were left untouched.

- **Unit 0** was written fresh for this build, from the Measures of Central Tendency notes and
  the Unit 0 Study Guide.
- **Unit 2's Cell Membrane & Transport questions** were written fresh, from the Cell Membrane
  and Transport Notes and the Unit 2 Root Words & Vocab sheet. See the teacher notes below.
- **Everything else** was curated from the question banks already built for the Unit 1
  Macromolecules site, the Unit 2 Practice Site and the Unit 3 Practice site, which were
  themselves written from your doodle notes, labs, readings and stations.

Curation favoured scenario questions over bare definitions, kept every diagram, and made sure
each topic in a unit appears at least once before any topic appears twice.

**Vocabulary and root words come straight from your own sheets:** the Unit 1, Unit 2 and Unit 3
Root Words & Vocabulary documents. Unit 0 terms come from the Measures of Central Tendency
notes.

## Putting it on GitHub Pages

1. Create a **new repository** and set it to **Public**. Pages is only free on public repos.
2. Click **Add file**, then **Upload files**.
3. Select **the files themselves, not the folder**. Open the folder, select all the files
   inside it, and drag those across. There are eleven, including the two `.svg` diagrams.
   (`membrane.js` is not used by the page, but uploading it does no harm. See the teacher
   notes.)
4. Commit.
5. Go to **Settings**, then **Pages**. Under Source choose **Deploy from a branch**, pick
   `main` and the `/ (root)` folder, and Save.
6. Give it a minute, then reload. Your link appears at the top of that Settings page.

**Troubleshooting.** If the page loads but no questions ever appear, you uploaded the folder
instead of the files. The browser is looking for `unit0.js` beside `index.html`. Delete the
folder from the repo and re-upload the files individually. If the questions appear but the
diagrams are missing boxes, the two `.svg` files did not come across.

## Adding or changing questions

Each unit is one `.js` file. A question looks like this:

```js
{
  n: 36,                                  // unique within its own file
  topic: "Krebs cycle",                   // must match a key in REVIEW_SOURCES in tools.js
  fig: "animalCell",                      // optional: a key in figures.js, or an .svg filename
  stem: "Context sentence.<br><b>The actual question?</b>",
  opts: [
    ["A wrong choice", 0, "Why this one does not work."],
    ["The right choice", 1, "Correct. Why this one does."]
  ]
}
```

Add an object to the array and nothing else needs to change. Exactly one option carries the
`1`. The third element is the explanation and must never be blank. If you use a new `topic`,
add a matching entry to `REVIEW_SOURCES` at the top of `tools.js`, or that question falls back
to a generic "Your Unit N notes."

## Teacher notes

- **Theme.** Deliberately neutral, not any one unit. Your Unit 1 deck is navy and aqua, Unit 2
  is ivory and mint, Unit 3 is lavender, so matching one would have made the other three look
  like guests. **Ovo is the one font all three of your unit decks share**, so it anchors the
  page, paired with Albert Sans from your Unit 2 deck. The paper is a warm light grey and the
  primary is a deep indigo that sits between your Unit 1 navy and your Unit 3 purple. Each unit
  then keeps its own accent: teal for Unit 0, green for Unit 1, purple for Unit 2, coral for
  Unit 3. Palette lives in the `:root` block of `index.html` and at the top of `figures.js`.
- **The Unit 2 membrane gap.** The Unit 2 Practice Site had no questions at all on cell
  membrane and transport, even though your Fall Final Study Guide lists it as one of Unit 2's
  three blocks. Eight questions were written to fill it, covering the fluid mosaic model, the
  bilayer, integral and peripheral proteins, glycoproteins and recognition, cholesterol,
  passive versus active transport, the three types of passive transport, and bulk transport.
  They are already baked into `unit2.js` here. They are also kept as a clean standalone file,
  `membrane.js`, which the page does not load, so that you can **drop them into the Unit 2
  Practice Site**, where that gap still exists.
- **Unit 0 is thin on purpose**, at your request. It covers the statistics and graph reading
  from your notes. Characteristics of Life is Unit 0 content but is **not** included; say the
  word and it can be added.
- **Calvin cycle depth** stays at "ATP and NADPH are used to turn carbon dioxide into glucose",
  carried over from the Unit 3 build. No rubisco, RuBP, 3-PGA, G3P or named Calvin stages.
- **No fabricated data.** Unit 0 uses invented practice data sets for the arithmetic items,
  which is normal for a maths drill, but every claimed measurement elsewhere comes from your
  own materials: the Station 5 temperature series, the guard cell osmotic pressures, the
  concentration percentages in the osmosis diagrams.
- **Verification.** Mechanical checks passed (one credited option each, no blank explanations,
  no duplicate stems across all four units, every topic mapped to a review source, every figure
  resolves, no unused figures, no duplicate flashcards, every sorting answer within its
  offered choices, and the Unit 0 arithmetic recomputed independently). The two fresh banks
  were reviewed by a separate agent against your notes; **four defects were found and fixed**,
  including an explanation that stated the wrong median for a data set and a stem that gave
  away its own answer. The app was tested headless at 320px, 375px and desktop, served from a
  repo subpath the way GitHub Pages serves it.

---

Created using Claude by Madison Webb, 2026.

Anthropic. (2026). *Claude* [large language model]. https://claude.ai
