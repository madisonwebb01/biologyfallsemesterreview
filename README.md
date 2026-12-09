# Biology Semester Review

A self-contained practice site covering CP Biology Units 0 through 3, built as a cumulative
review for the Fall Final. No build step, no dependencies. Open `index.html` by double-clicking
it, or host the folder on GitHub Pages.

## What is in it

**129 questions, four units**

| Unit | Covers | Questions |
|---|---|---|
| Unit 0: The Nature of Science | Mean, median, mode, range, distributions, standard deviation, box plots, IQR, reading graphs | 19 |
| Unit 1: Characteristics of Life, Water & Macromolecules | Root words and vocabulary, atoms, properties of water, carbohydrates, proteins, lipids, characteristics of life | 40 |
| Unit 2: Cell Structure & Transport | Cell theory, organelles, prokaryotes and eukaryotes, membrane and transport, osmosis, water potential | 35 |
| Unit 3: Cell Resp, Photosynthesis & Homeostasis | Cellular respiration, photosynthesis, homeostasis and feedback, homeostasis in plants | 35 |

**Eleven diagrams**, nine drawn inline as SVG and two as files (`sequence-change.svg`,
`enzyme-rate.svg`), all in the winter palette.

**Four tabs**

1. **Practice Test.** Unit filters plus Mixed, Missed only and Flagged, with live counts.
   Toggles for Unseen first, Shuffle questions and Shuffle answers. Each unit keeps its own
   accent colour so a mixed run stays readable. Before answering, students can mark **how sure
   they are**: Sure, Unsure or Guessing. Students answer first and find out after: no hint, no
   answer and no reasoning appears before they commit.
2. **Exam Mode.** A 60-question practice exam drawn at random in the **same proportions as your
   real Fall Final**: Unit 0 eight, Unit 1 sixteen, Unit 2 fifteen, Unit 3 twenty-one. Time
   chips of 60 minutes, 90 minutes or no limit, with a countdown that auto-submits at zero and
   survives a reload. A numbered palette jumps between questions, answers save as they go, and
   nothing is graded until a two-step Finish. The report gives the score, the score by unit as
   bars in the unit colours, the most common mistake types on that exam, and every missed
   question with both explanations and where to review. Past attempts are listed with date,
   score and minutes. **Exam results never change the practice stats.**
3. **Additional Practice Tools.** 125 vocabulary flashcards, 70 root words, a Distractor
   Autopsy built from all 387 wrong answers, and six sorting drills.
4. **My Review.** Opens with **Your top mistakes**: the three most common thinking errors from
   recent wrong answers, each with a fix tip, and tapping one filters to the questions it came
   from. Six filters: Missed, Flagged, **Confident misses** (wrong but marked Sure),
   **Lucky guesses** (right but marked Unsure or Guessing), All answered, and Correct.

**Every option carries an explanation**, right answers and wrong answers alike. On a wrong
answer the page also names the **mistake type** behind that specific distractor and gives a tip
for fixing it. Every answer ends with a **Where to review this** line.

Progress is kept in the browser's local storage. It survives a reload, it does not sync between
devices, and it never reaches you. Reset progress is a two-step button.

## The misconception tracker

`mistakes.js` holds two things. `MISTAKES` maps each tag to a student-facing name and a one-line
fix tip. `MIS` tags **every one of the 387 wrong options** with the thinking error behind it,
not the topic. The twelve types:

| Tag | Name |
|---|---|
| `swap` | Swapped a pair |
| `dir` | Got the direction backwards |
| `loc` | Right idea, wrong place |
| `role` | Gave a part the wrong job |
| `stat` | Used the wrong statistic |
| `calc` | Arithmetic slip |
| `term` | Confused two similar terms |
| `energy` | Lost track of the energy |
| `scope` | Answered at the wrong scale |
| `surface` | Went with what sounds right |
| `partial` | Stopped too early |
| `recall` | Misremembered a fact |

To retag a question, edit its line in the `spec` block. The format is
`"unit2-7":"o:swap,,role,term"`: one slot per option in index order, and the credited option's
slot stays empty.

## Where the questions came from

**No live quiz or exam items were reused.** Your Google Forms quizzes, the unit exams and the
Fall Final are active assessments and were left untouched. The Fall Final PDF was read only to
count how many questions each unit gets, so Exam Mode matches its weighting, and to check
coverage.

Unit 0 and the Unit 2 membrane questions were written fresh. Everything else was curated from
the Unit 1 Macromolecules, Unit 2 Practice and Unit 3 Practice banks. Vocabulary and root words
come straight from your Unit 1, 2 and 3 Root Words & Vocabulary sheets.

## Putting it on GitHub Pages

1. Create a **new repository** and set it to **Public**. Pages is only free on public repos.
2. Click **Add file**, then **Upload files**.
3. Select **the files themselves, not the folder**. Open the folder, select all the files
   inside it, and drag those across, including the two `.svg` diagrams.
4. Commit.
5. Go to **Settings**, then **Pages**. Source **Deploy from a branch**, `main`, `/ (root)`, Save.
6. Give it a minute, then reload. Your link appears at the top of that Settings page.

**Troubleshooting.** If the page loads but no questions ever appear, you uploaded the folder
instead of the files. The browser is looking for `unit0.js` beside `index.html`. If the
questions appear but mistake types never show, `mistakes.js` did not come across.

## Teacher notes

- **Winter theme.** Icy blues on a `#f2f8fc` ground with a fixed snowfall background and a
  snowflake favicon. The fonts are unchanged (Ovo and Albert Sans), and so is the localStorage
  key, so **student progress from the earlier version carries over**. Unit accents were shifted
  into the winter range: Unit 0 glacier teal, Unit 1 evergreen, Unit 2 periwinkle, Unit 3
  holly red. Correct and incorrect colours are untouched.
- **Exam Mode proportions** come from the real Fall Final (8 / 17 / 16 / 22 out of 63 content
  questions), scaled to 60. Change `EXAM_MIX` near the top of the script in `index.html` to
  adjust, and `EXAM_LIMITS` for the time chips.
- **Your Fall Final's Root Words & Vocabulary section is empty.** The header is on the form with
  no questions under it. This site already practises that material, so students are covered
  either way.
- **The exam tests a few things this bank does not**, all of them figure or data items: reading
  an absorption spectrum, the pond oxygen and carbon dioxide day/night graph, identifying a
  transport type from a membrane figure, choosing a measurement type for a research question,
  and identifying organelles in a microscope image. Worth adding if you want full coverage.
- **No fresh numbers and no set-up-first step.** Both are Chem/Phys only in the builder skill,
  since Biology has no calculation word problems. No reference sheet either, for the same reason.
- **Calvin cycle depth** stays at "ATP and NADPH are used to turn carbon dioxide into glucose".
- **Verification.** Mechanical checks passed: one credited option per question, no blank
  explanations, no duplicate stems, every topic mapped to a review source, every figure
  resolves, all 387 wrong options tagged and no credited option tagged. Scripted browser runs
  at 320px, 375px and desktop covered a full 60-question exam (score and section bars
  reconciled against the mix), the confidence chips, the mistake tracker, and every review
  filter. Text contrast was audited against the light winter ground with zero results below
  4.5:1.

---

Created using Claude by Madison Webb, 2026.

Anthropic. (2026). *Claude* [large language model]. https://claude.ai
