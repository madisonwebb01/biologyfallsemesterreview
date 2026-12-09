// Diagrams drawn for this practice test. All inline SVG, no external files.
// Palette rethemed for the semester review (neutral, not any one unit).
(function () {
  var NAVY = "#123c63", A1 = "#3C7A4A", A2 = "#5A9B70", A3 = "#9BC4D4",
      A5 = "#7FCFA3", A6 = "#d9ebf6", INK = "#123c63", HOLLY = "#b3263e";

  function wrap(vb, inner) {
    return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" ' +
      'style="width:100%;height:auto;display:block;font-family:\'Albert Sans\',system-ui,sans-serif">' +
      '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M0,0 L10,5 L0,10 z" fill="' + INK + '"/></marker></defs>' + inner + '</svg>';
  }

  // numbered call-out: line from (x1,y1) to (x2,y2) with a numbered disc at the start
  function arrow(num, x1, y1, x2, y2) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + INK +
      '" stroke-width="1.6" marker-end="url(#ah)"/>' +
      '<circle cx="' + x1 + '" cy="' + y1 + '" r="11" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>' +
      '<text x="' + x1 + '" y="' + (y1 + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + INK + '">' + num + '</text>';
  }

  function t(x, y, s, size, anchor, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" font-size="' +
      (size || 13) + '" font-weight="' + (weight || 400) + '" fill="' + INK + '">' + s + '</text>';
  }

  var F = {};

  // ---------------------------------------------------------------- beakerPair
  (function () {
    var s = '<rect x="40" y="40" width="340" height="150" rx="4" fill="#FBFAF9" stroke="' + NAVY + '" stroke-width="2.5"/>';
    s += '<line x1="210" y1="40" x2="210" y2="190" stroke="' + A2 + '" stroke-width="3" stroke-dasharray="7 5"/>';
    s += t(210, 28, "semipermeable membrane", 12, "middle", 600);
    // sparse sugar dots on A, dense on B
    var A = [[70,70],[120,100],[90,150],[160,65],[150,140],[110,175]];
    var B = [[235,62],[270,80],[310,65],[345,85],[240,110],[280,112],[320,118],[355,132],[235,150],[268,160],[300,150],[340,170],[250,182],[300,182],[355,55]];
    A.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + A1 + '"/>'; });
    B.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + A1 + '"/>'; });
    s += t(125, 213, "Side A", 14, "middle", 700) + t(125, 230, "90% water, 10% sugar", 12);
    s += t(295, 213, "Side B", 14, "middle", 700) + t(295, 230, "70% water, 30% sugar", 12);
    s += '<circle cx="48" cy="250" r="5" fill="' + A1 + '"/>' + t(60, 255, "= sugar molecule (too large to cross)", 12, "start");
    F.beakerPair = { cap: "A beaker split by a semipermeable membrane. Side A is 90% water and 10% sugar with few sugar molecules drawn. Side B is 70% water and 30% sugar with many sugar molecules drawn. Sugar cannot cross the membrane.", svg: wrap("0 0 420 268", s) };
  })();

  // ---------------------------------------------------------------- concGraph
  (function () {
    var s = "";
    var x0 = 62, y0 = 215, h = 165, w = 340;
    // axes + gridlines
    for (var v = 0; v <= 100; v += 20) {
      var y = y0 - (v / 100) * h;
      s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + w) + '" y2="' + y + '" stroke="#E4E1DC" stroke-width="1"/>';
      s += t(x0 - 8, y + 4, v + "%", 11, "end");
    }
    s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + (y0 - h) + '" stroke="' + NAVY + '" stroke-width="2"/>';
    s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w) + '" y2="' + y0 + '" stroke="' + NAVY + '" stroke-width="2"/>';
    s += '<text x="18" y="130" font-size="12" font-weight="700" fill="' + INK + '" transform="rotate(-90 18 130)" text-anchor="middle">Water concentration</text>';
    var data = [["Setup 1", 80, 95], ["Setup 2", 84, 84], ["Setup 3", 82, 74]];
    data.forEach(function (d, i) {
      var cx = x0 + 42 + i * 112;
      // cell bar: solid.  solution bar: hatched, so the two read apart in grayscale too
      var hc = (d[1] / 100) * h, hs = (d[2] / 100) * h;
      s += '<rect x="' + cx + '" y="' + (y0 - hc) + '" width="34" height="' + hc + '" fill="' + A1 + '"/>';
      s += t(cx + 17, y0 - hc - 6, d[1] + "%", 11, "middle", 700);
      var sx = cx + 40;
      s += '<rect x="' + sx + '" y="' + (y0 - hs) + '" width="34" height="' + hs + '" fill="' + A6 + '" stroke="' + A2 + '" stroke-width="1.5"/>';
      for (var k = 4; k < hs; k += 9) {
        s += '<line x1="' + sx + '" y1="' + (y0 - k) + '" x2="' + (sx + 34) + '" y2="' + (y0 - k) + '" stroke="' + A2 + '" stroke-width="1.2"/>';
      }
      s += t(sx + 17, y0 - hs - 6, d[2] + "%", 11, "middle", 700);
      s += t(cx + 37, y0 + 20, d[0], 13, "middle", 700);
    });
    s += '<rect x="96" y="250" width="16" height="12" fill="' + A1 + '"/>' + t(118, 261, "inside the cell", 12, "start");
    s += '<rect x="226" y="250" width="16" height="12" fill="' + A6 + '" stroke="' + A2 + '" stroke-width="1.5"/>';
    s += '<line x1="226" y1="254" x2="242" y2="254" stroke="' + A2 + '" stroke-width="1.2"/><line x1="226" y1="259" x2="242" y2="259" stroke="' + A2 + '" stroke-width="1.2"/>';
    s += t(248, 261, "in the solution", 12, "start");
    F.concGraph = { cap: "Bar graph of water concentration inside the cell versus in the solution. Setup 1: cell 80%, solution 95%. Setup 2: cell 84%, solution 84%. Setup 3: cell 82%, solution 74%.", svg: wrap("0 0 440 276", s) };
  })();

  // ---------------------------------------------------------------- rbcThree
  (function () {
    var s = "";
    // 1 swollen sphere
    s += '<circle cx="80" cy="80" r="46" fill="' + A6 + '" stroke="' + A1 + '" stroke-width="2.5"/>';
    s += '<circle cx="80" cy="80" r="46" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/>';
    s += t(80, 152, "Cell 1", 14, "middle", 700);
    // 2 biconcave disc
    s += '<ellipse cx="210" cy="80" rx="46" ry="34" fill="' + A6 + '" stroke="' + A1 + '" stroke-width="2.5"/>';
    s += '<ellipse cx="210" cy="80" rx="22" ry="13" fill="' + A3 + '" opacity=".45"/>';
    s += t(210, 152, "Cell 2", 14, "middle", 700);
    // 3 crenated
    var pts = [], i, ang, r;
    for (i = 0; i < 20; i++) {
      ang = (i / 20) * Math.PI * 2;
      r = (i % 2 === 0) ? 36 : 25;
      pts.push((340 + r * Math.cos(ang)).toFixed(1) + "," + (80 + r * Math.sin(ang) * 0.92).toFixed(1));
    }
    s += '<polygon points="' + pts.join(" ") + '" fill="' + A6 + '" stroke="' + A1 + '" stroke-width="2.5"/>';
    s += t(340, 152, "Cell 3", 14, "middle", 700);
    F.rbcThree = { cap: "Three red blood cells. Cell 1 is swollen and round. Cell 2 is a normal biconcave disc. Cell 3 is shriveled with a spiky edge.", svg: wrap("0 0 420 166", s) };
  })();

  // ---------------------------------------------------------------- plantHypertonic
  (function () {
    var s = '<rect x="30" y="30" width="240" height="170" rx="6" fill="#fff" stroke="' + NAVY + '" stroke-width="6"/>';
    s += '<path d="M72 72 q78 -18 150 6 q16 44 -6 84 q-72 20 -146 -4 q-14 -44 2 -86 z" fill="' + A6 + '" stroke="' + A2 + '" stroke-width="3"/>';
    s += '<circle cx="150" cy="118" r="21" fill="' + A3 + '" stroke="' + A1 + '" stroke-width="2"/>';
    s += '<line x1="300" y1="44" x2="276" y2="40" stroke="' + INK + '" stroke-width="1.6" marker-end="url(#ah)"/>';
    s += t(306, 48, "cell wall", 12, "start", 700);
    s += '<line x1="300" y1="86" x2="222" y2="68" stroke="' + INK + '" stroke-width="1.6" marker-end="url(#ah)"/>';
    s += t(306, 90, "cell membrane", 12, "start", 700);
    s += '<line x1="300" y1="190" x2="250" y2="172" stroke="' + INK + '" stroke-width="1.6" marker-end="url(#ah)"/>';
    s += t(306, 194, "gap", 12, "start", 700);
    F.plantHypertonic = { cap: "A plant cell after time in a strongly salty solution. The rigid outer cell wall still holds its rectangular shape, but the membrane and the cytoplasm inside have shrunk inward and pulled away from the wall, leaving a gap between them.", svg: wrap("0 0 430 216", s) };
  })();

  // ---------------------------------------------------------------- cellGrid
  (function () {
    var s = "", cols = ["Hypotonic", "Isotonic", "Hypertonic"], i;
    for (i = 0; i < 3; i++) s += t(120 + i * 135, 24, cols[i], 14, "middle", 700);
    s += t(10, 86, "Animal", 13, "start", 700) + t(10, 102, "cell", 13, "start", 700);
    s += t(10, 216, "Plant", 13, "start", 700) + t(10, 232, "cell", 13, "start", 700);
    // animal row
    s += '<circle cx="120" cy="100" r="44" fill="' + A6 + '" stroke="' + A1 + '" stroke-width="2.5" stroke-dasharray="5 4"/>';
    s += '<ellipse cx="255" cy="100" rx="42" ry="30" fill="' + A6 + '" stroke="' + A1 + '" stroke-width="2.5"/>';
    s += '<ellipse cx="255" cy="100" rx="20" ry="12" fill="' + A3 + '" opacity=".45"/>';
    var pts = [], ang, r;
    for (i = 0; i < 18; i++) { ang = (i / 18) * Math.PI * 2; r = (i % 2 === 0) ? 31 : 21;
      pts.push((390 + r * Math.cos(ang)).toFixed(1) + "," + (100 + r * Math.sin(ang) * 0.92).toFixed(1)); }
    s += '<polygon points="' + pts.join(" ") + '" fill="' + A6 + '" stroke="' + A1 + '" stroke-width="2.5"/>';
    // plant row: wall rect + membrane blob
    function plant(cx, inset, label) {
      var o = '<rect x="' + (cx - 48) + '" y="182" width="96" height="78" rx="4" fill="#fff" stroke="' + NAVY + '" stroke-width="5"/>';
      o += '<rect x="' + (cx - 48 + inset) + '" y="' + (182 + inset) + '" width="' + (96 - inset * 2) + '" height="' + (78 - inset * 2) +
        '" rx="' + (4 + inset) + '" fill="' + A6 + '" stroke="' + A2 + '" stroke-width="2.5"/>';
      o += t(cx, 278, label, 12, "middle", 700);
      return o;
    }
    s += plant(120, 4, "");
    s += plant(255, 10, "");
    s += plant(390, 22, "");
    F.cellGridBlank = { cap: "A grid showing an animal cell and a plant cell in a hypotonic, an isotonic, and a hypertonic solution. The shapes are drawn but not labelled, so the outcome has to be read from each picture. The animal cell is drawn stretched with a broken outline, then as a normal disc, then with a spiky edge. The plant cell is drawn as a rectangle whose inner layer fills the wall, then sits slightly inside it, then shrinks well away from it.", svg: wrap("0 0 450 292", s) };
  })();

  // ---------------------------------------------------------------- animalCell
  (function () {
    var s = '<path d="M60 150 q10 -84 96 -98 q92 -16 172 22 q86 38 70 110 q-16 74 -112 86 q-98 12 -162 -20 q-74 -36 -64 -100 z" fill="#FBFAF9" stroke="' + NAVY + '" stroke-width="3.5"/>';
    // nucleus
    s += '<circle cx="196" cy="150" r="46" fill="' + A3 + '" opacity=".5"/><circle cx="196" cy="150" r="46" fill="none" stroke="' + A1 + '" stroke-width="2.5"/>';
    s += '<circle cx="206" cy="142" r="15" fill="' + A1 + '"/>';
    // rough ER around nucleus, with ribosome dots
    s += '<path d="M150 196 q-26 22 -8 46 q20 24 56 16" fill="none" stroke="' + A2 + '" stroke-width="5"/>';
    s += '<path d="M160 210 q-18 16 -4 34" fill="none" stroke="' + A2 + '" stroke-width="5"/>';
    [[146,200],[138,212],[136,228],[144,240],[158,248],[176,252],[194,254],[162,214],[156,228],[160,240]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.4" fill="' + NAVY + '"/>'; });
    // mitochondrion
    s += '<ellipse cx="120" cy="98" rx="34" ry="19" fill="' + A5 + '" stroke="' + A1 + '" stroke-width="2.5"/>';
    s += '<path d="M94 98 q12 -12 22 0 q12 12 24 0" fill="none" stroke="' + A1 + '" stroke-width="2"/>';
    // second mitochondrion
    s += '<ellipse cx="316" cy="226" rx="30" ry="17" fill="' + A5 + '" stroke="' + A1 + '" stroke-width="2.5"/>';
    s += '<path d="M294 226 q11 -11 20 0 q11 11 22 0" fill="none" stroke="' + A1 + '" stroke-width="2"/>';
    // golgi stack
    s += '<g stroke="' + A2 + '" stroke-width="5" fill="none" stroke-linecap="round">' +
      '<path d="M278 78 q34 -16 68 -2"/><path d="M282 92 q32 -15 62 -2"/><path d="M286 106 q29 -14 56 -2"/></g>';
    // free ribosomes
    [[96,186],[108,208],[250,96],[262,200],[230,236],[150,118]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.2" fill="' + NAVY + '"/>'; });
    // lysosome
    s += '<circle cx="244" cy="62" r="13" fill="#fff" stroke="' + A1 + '" stroke-width="2.5"/>';
    // arrows
    s += arrow(1, 196, 300, 196, 198);     // nucleus (from below through ER gap) -> adjust
    s += arrow(2, 44, 56, 112, 96);        // mitochondrion
    s += arrow(3, 400, 300, 352, 252);     // cell membrane
    s += arrow(4, 40, 250, 94, 188);       // ribosome
    s += arrow(5, 404, 34, 331, 70);       // golgi
    s += arrow(6, 44, 300, 133, 226);      // rough ER
    F.animalCell = { cap: "An animal cell diagram with six numbered arrows. Arrow 1 points to the large round nucleus with a darker inner region. Arrow 2 points to an oval mitochondrion with internal folds. Arrow 3 points to the outer cell membrane. Arrow 4 points to a small free ribosome dot. Arrow 5 points to the Golgi apparatus, a stack of flattened curved sacs. Arrow 6 points to the rough endoplasmic reticulum, a folded network studded with ribosome dots near the nucleus.", svg: wrap("0 0 440 320", s) };
  })();

  // ---------------------------------------------------------------- plantCell
  (function () {
    var s = '<rect x="46" y="40" width="330" height="236" rx="10" fill="#fff" stroke="' + NAVY + '" stroke-width="8"/>';
    s += '<rect x="58" y="52" width="306" height="212" rx="6" fill="#FBFAF9" stroke="' + A2 + '" stroke-width="3"/>';
    // large central vacuole
    s += '<rect x="104" y="92" width="214" height="132" rx="26" fill="' + A3 + '" opacity=".28"/>';
    s += '<rect x="104" y="92" width="214" height="132" rx="26" fill="none" stroke="' + A2 + '" stroke-width="2.5"/>';
    // nucleus pushed to the side
    s += '<circle cx="86" cy="196" r="27" fill="' + A3 + '" opacity=".55"/><circle cx="86" cy="196" r="27" fill="none" stroke="' + A1 + '" stroke-width="2.5"/>';
    s += '<circle cx="92" cy="190" r="9" fill="' + A1 + '"/>';
    // chloroplasts
    [[92,76],[146,70],[214,68],[286,74],[338,110],[340,186],[300,250],[220,252],[140,250],[84,120]].forEach(function (p) {
      s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="17" ry="10" fill="' + A5 + '" stroke="#0f7a5a" stroke-width="2"/>';
      s += '<line x1="' + (p[0] - 10) + '" y1="' + p[1] + '" x2="' + (p[0] + 10) + '" y2="' + p[1] + '" stroke="#0f7a5a" stroke-width="1.4"/>';
    });
    // mitochondrion
    s += '<ellipse cx="338" cy="148" rx="23" ry="13" fill="' + A6 + '" stroke="' + A1 + '" stroke-width="2.5"/>';
    s += '<path d="M321 148 q9 -9 16 0 q9 9 18 0" fill="none" stroke="' + A1 + '" stroke-width="1.8"/>';
    // arrows
    s += arrow(1, 410, 40, 374, 44);     // cell wall
    s += arrow(2, 24, 40, 76, 70);       // chloroplast
    s += arrow(3, 180, 306, 180, 198);   // large central vacuole
    s += arrow(4, 24, 282, 76, 208);     // nucleus
    s += arrow(5, 412, 282, 370, 246);   // cell membrane
    s += arrow(6, 412, 148, 364, 148);   // mitochondrion
    F.plantCell = { cap: "A plant cell diagram with six numbered arrows. Arrow 1 points to the thick rigid outer cell wall. Arrow 2 points to one of several green oval chloroplasts. Arrow 3 points to the single large central vacuole filling the middle of the cell. Arrow 4 points to the nucleus pushed to one side. Arrow 5 points to the thinner cell membrane just inside the wall. Arrow 6 points to a mitochondrion.", svg: wrap("0 0 440 322", s) };
  })();

  // ---------------------------------------------------------------- prokaryoteCell
  (function () {
    var s = "";
    // capsule, then wall/membrane, then cytoplasm
    s += '<rect x="86" y="74" width="266" height="136" rx="68" fill="' + A6 + '" opacity=".45" stroke="' + A5 + '" stroke-width="3"/>';
    s += '<rect x="98" y="86" width="242" height="112" rx="56" fill="#FBFAF9" stroke="' + NAVY + '" stroke-width="3"/>';
    // nucleoid: coiled DNA
    s += '<path d="M176 142 q16 -30 42 -16 q26 14 44 -4 q18 -18 34 2 q-10 30 -40 24 q-30 -6 -44 10 q-14 16 -36 -16 z" fill="' + A3 + '" opacity=".35"/>';
    s += '<path d="M178 146 q18 -26 44 -12 q26 14 46 -6 q16 -16 28 4" fill="none" stroke="' + A1 + '" stroke-width="3"/>';
    // ribosomes
    [[130,112],[146,160],[124,170],[160,104],[300,170],[318,120],[286,110],[252,176],[196,180],[118,140]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.2" fill="' + NAVY + '"/>'; });
    // flagellum
    s += '<path d="M352 142 q24 -22 46 0 q22 22 44 0 q20 -20 38 -2" fill="none" stroke="' + A1 + '" stroke-width="4"/>';
    // pili, short projections top
    [[150,74],[186,70],[222,69],[258,71]].forEach(function (p) {
      s += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + (p[0] - 4) + '" y2="' + (p[1] - 26) + '" stroke="' + A1 + '" stroke-width="3.2"/>'; });
    // arrows
    s += arrow(1, 212, 268, 212, 158);    // nucleoid region
    s += arrow(2, 452, 212, 430, 158);    // flagellum
    s += arrow(3, 60, 236, 104, 196);     // capsule
    s += arrow(4, 56, 112, 128, 112);     // ribosome
    s += arrow(5, 212, 14, 184, 48);      // pili
    F.prokaryoteCell = { cap: "A prokaryotic cell diagram with five numbered arrows. Arrow 1 points to the nucleoid region, an open area holding a coiled DNA strand with no membrane around it. Arrow 2 points to the single long whip-like flagellum at one end. Arrow 3 points to the capsule, the outer coating around the whole cell. Arrow 4 points to a small ribosome dot in the cytoplasm. Arrow 5 points to the pili, several short projections on the outside of the cell.", svg: wrap("0 0 500 288", s) };
  })();

  /* Unit 0: a class data set shown as a histogram with a box plot above it,
     the same pairing students meet on the final. The box plot carries the
     median line, the quartile edges and a mean dot; the histogram carries the
     shape and the modal bin. */
  (function(){
    var bins = [
      [30,2],[35,8],[40,14],[45,18],[50,9],[55,5],[60,3],[65,2],[70,1],[75,1]
    ];
    var MINV = 30, MAXV = 80;                 // axis range in mm
    var X0 = 62, X1 = 578;                    // plot area in user units
    var sx = function(v){ return X0 + (v - MINV) / (MAXV - MINV) * (X1 - X0); };

    var BOXTOP = 26, BOXH = 26;               // box plot strip
    var BASE = 250, TOP = 96;                 // histogram baseline and ceiling
    var MAXC = 18;
    var sy = function(c){ return BASE - (c / MAXC) * (BASE - TOP); };

    /* Quartiles chosen to agree with the bin counts above: with n = 63, Q1 is the
       16th value (40-45 bin), the median is the 32nd (45-50) and Q3 is the 48th (50-55). */
    var stats = { min:30, q1:42, med:46, q3:53, max:76, mean:50 };

    var s = "";
    // box plot
    var cy = BOXTOP + BOXH/2;
    s += '<line x1="'+sx(stats.min)+'" y1="'+cy+'" x2="'+sx(stats.q1)+'" y2="'+cy+'" stroke="'+NAVY+'" stroke-width="1.6"/>';
    s += '<line x1="'+sx(stats.q3)+'" y1="'+cy+'" x2="'+sx(stats.max)+'" y2="'+cy+'" stroke="'+NAVY+'" stroke-width="1.6"/>';
    s += '<line x1="'+sx(stats.min)+'" y1="'+(cy-7)+'" x2="'+sx(stats.min)+'" y2="'+(cy+7)+'" stroke="'+NAVY+'" stroke-width="1.6"/>';
    s += '<line x1="'+sx(stats.max)+'" y1="'+(cy-7)+'" x2="'+sx(stats.max)+'" y2="'+(cy+7)+'" stroke="'+NAVY+'" stroke-width="1.6"/>';
    s += '<rect x="'+sx(stats.q1)+'" y="'+BOXTOP+'" width="'+(sx(stats.q3)-sx(stats.q1))+'" height="'+BOXH+'" fill="'+A6+'" stroke="'+NAVY+'" stroke-width="1.6"/>';
    s += '<line x1="'+sx(stats.med)+'" y1="'+BOXTOP+'" x2="'+sx(stats.med)+'" y2="'+(BOXTOP+BOXH)+'" stroke="'+NAVY+'" stroke-width="2.6"/>';
    s += '<circle cx="'+sx(stats.mean)+'" cy="'+cy+'" r="4.2" fill="'+HOLLY+'"/>';
    s += '<text x="'+sx(stats.med)+'" y="'+(BOXTOP-7)+'" text-anchor="middle" font-size="12" fill="'+NAVY+'">median</text>';
    s += '<text x="'+sx(stats.mean)+'" y="'+(BOXTOP+BOXH+15)+'" text-anchor="middle" font-size="12" fill="'+HOLLY+'">mean</text>';
    s += '<text x="'+sx(stats.q1)+'" y="'+(BOXTOP+BOXH+15)+'" text-anchor="middle" font-size="12" fill="'+NAVY+'">Q1</text>';
    s += '<text x="'+sx(stats.q3)+'" y="'+(BOXTOP-7)+'" text-anchor="middle" font-size="12" fill="'+NAVY+'">Q3</text>';

    // histogram bars
    bins.forEach(function(b){
      var x = sx(b[0]), w = sx(b[0]+5) - sx(b[0]);
      if(!b[1]) return;
      s += '<rect x="'+(x+1)+'" y="'+sy(b[1])+'" width="'+(w-2)+'" height="'+(BASE-sy(b[1]))+'" fill="'+A3+'" stroke="'+NAVY+'" stroke-width="1"/>';
    });
    // axes
    s += '<line x1="'+X0+'" y1="'+BASE+'" x2="'+X1+'" y2="'+BASE+'" stroke="'+NAVY+'" stroke-width="1.6"/>';
    s += '<line x1="'+X0+'" y1="'+BASE+'" x2="'+X0+'" y2="'+(TOP-8)+'" stroke="'+NAVY+'" stroke-width="1.6"/>';
    [0,5,10,15].forEach(function(c){
      s += '<line x1="'+(X0-5)+'" y1="'+sy(c)+'" x2="'+X0+'" y2="'+sy(c)+'" stroke="'+NAVY+'" stroke-width="1.2"/>';
      s += '<text x="'+(X0-9)+'" y="'+(sy(c)+4)+'" text-anchor="end" font-size="12" fill="'+NAVY+'">'+c+'</text>';
    });
    for(var v=30; v<=80; v+=10){
      s += '<line x1="'+sx(v)+'" y1="'+BASE+'" x2="'+sx(v)+'" y2="'+(BASE+5)+'" stroke="'+NAVY+'" stroke-width="1.2"/>';
      s += '<text x="'+sx(v)+'" y="'+(BASE+19)+'" text-anchor="middle" font-size="12" fill="'+NAVY+'">'+v+'</text>';
    }
    s += '<text x="'+((X0+X1)/2)+'" y="'+(BASE+38)+'" text-anchor="middle" font-size="13" fill="'+NAVY+'">Leaf length (mm)</text>';
    s += '<text x="18" y="'+((BASE+TOP)/2)+'" text-anchor="middle" font-size="13" fill="'+NAVY+'" transform="rotate(-90 18 '+((BASE+TOP)/2)+')">Number of leaves</text>';

    F.leafStats = {
      cap: "A class data set of 63 leaf lengths in millimetres, shown two ways. Above is a box plot: the left whisker starts at 30, the box runs from Q1 at 42 to Q3 at 53, a heavy line inside the box marks the median at 46, a filled dot marks the mean at 50, and the right whisker ends at 76. Below is a histogram in 5 mm bins. The bars rise from 2 leaves at 30 to 35 mm, to 8, then 14, then a tallest bar of 18 leaves at 45 to 50 mm, then fall away to 9, 5, 3, 2, 1 and 1, leaving a long low tail stretching to the right.",
      svg: wrap("0 0 600 296", s)
    };
  })();

  window.FIGURES = F;
})();
