/* WEAR@GT interactive course: custom case-study sections.
   Loaded only on projects/weargt-course/. Rendered by site.js via window.CASE[id]. */
(function () {
  var SITE = 'https://shreeniketb.github.io/weargt/';
  var L = {
    duty: SITE + '#m2-profile/find-lab-lab-2-6-duty-cycle-16bw0jo',
    rms: SITE + '#m2-profile/find-rms-heating',
    cuff: SITE + '#m3-mismatch/find-lab-do-the-cuff-points-coincide-1uocijs',
    inertia: SITE + '#m4-12',
    jacobian: SITE + '#m3-jacobian/find-virtual-work',
    library: SITE + '#references'
  };
  var ext = function (href, text, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + href + '" target="_blank" rel="noopener">' + text + ' <span aria-hidden="true">↗</span></a>'; };

  function shot(src, alt, w, h, notes, cap, extra) {
    return '<figure class="cs-shot' + (extra ? ' ' + extra : '') + '"><div class="cs-shot-img" style="aspect-ratio:' + w + '/' + h + '">' +
      '<img src="' + src + '" alt="' + alt + '" width="' + w + '" height="' + h + '" loading="lazy" decoding="async">' +
      notes.map(function (n, i) { return '<span class="cs-pin" style="left:' + n[0] + '%;top:' + n[1] + '%" aria-hidden="true">' + (i + 1) + '</span>'; }).join('') +
      '</div><figcaption>' + (cap ? '<p>' + cap + '</p>' : '') +
      '<ol class="cs-notes">' + notes.map(function (n) { return '<li>' + n[2] + '</li>'; }).join('') + '</ol></figcaption></figure>';
  }

  function html(it, u) {
    var img = function (f) { return u('assets/img/weargt-course/' + f); };
    return '' +
    /* 1. The question, as a working lab */
    '<section class="band cs-lead" id="try"><div class="wrap">' +
      '<div class="cs-eyebrow">Try it · Lab 2.6, ported from the course</div>' +
      '<h2 class="cs-q">How can a motor averaging 6 N·m make as much winding heat as one delivering 19 N·m nonstop?</h2>' +
      '<div class="cs-labgrid">' +
        '<div class="cs-lab" id="dutyLab">' +
          '<p class="cs-labintro">The motor delivers <b>60 N·m</b>, then rests for the rest of a <b>10 s</b> cycle. Raise the active time and watch which number grows faster.</p>' +
          '<svg class="cs-pulse" viewBox="0 0 380 150" role="img" aria-labelledby="dutyTitle"><title id="dutyTitle">Torque over one cycle</title>' +
            '<g class="cs-grid"><path d="M44 22H364M44 62H364M44 102H364"/></g>' +
            '<g class="cs-axis"><text x="44" y="12">Torque (N·m)</text><text x="36" y="26" text-anchor="end">60</text><text x="36" y="66" text-anchor="end">30</text><text x="36" y="106" text-anchor="end">0</text>' +
            '<text x="44" y="124" text-anchor="middle">0</text><text x="204" y="124" text-anchor="middle">5</text><text x="364" y="124" text-anchor="middle">10 s</text><text x="204" y="144" text-anchor="middle">Time in one cycle</text></g>' +
            '<rect id="dutyArea" class="cs-area" x="44" y="22" height="80" width="32"/>' +
            '<path id="dutyRmsLine" class="cs-rmsline" d=""/><path id="dutyAvgLine" class="cs-avgline" d=""/>' +
            '<path id="dutyPulse" class="cs-pulseline" d=""/></svg>' +
          '<label class="cs-label" for="dutyRange">Duty cycle <b id="dutyValue"></b></label>' +
          '<input id="dutyRange" type="range" min="0" max="100" step="1" value="10">' +
          '<div class="cs-presets" role="group" aria-label="Presets"><button type="button" data-p="10" aria-pressed="true">10% duty</button><button type="button" data-p="40" aria-pressed="false">40% duty</button></div>' +
          '<div class="cs-readout" aria-live="polite">' +
            '<div><span><i class="k-avg"></i>Average torque</span><strong id="dutyAvg"></strong></div>' +
            '<div><span><i class="k-rms"></i>RMS torque</span><strong id="dutyRms"></strong></div>' +
            '<div><span>Mean copper loss vs 10%</span><strong id="dutyLoss"></strong></div>' +
          '</div>' +
          '<details class="cs-why"><summary>Why square the torque?</summary><p>Torque comes from current, and winding heat per second goes with current squared. For one motor with a fixed torque constant and resistance, average the squared torque over the cycle, then take the root to get back to N·m. For this pulse with active fraction <i>d</i>: mean = 60<i>d</i>, RMS = 60√<i>d</i>.</p></details>' +
          '<p class="cs-fine">Idealized teaching calculation. It compares mean copper loss only; it cannot predict temperature or a safe actuator rating, and 60 N·m is an example, not a hardware spec.</p>' +
        '</div>' +
        '<aside class="cs-labside">' +
          '<p>This is the question I couldn’t answer as a first-year: I could compute average torque but not say which number matters when choosing an actuator. So I made the question the lab. At 10% duty the average is 6 N·m but RMS is almost 19. Quadruple the run time and the copper loss quadruples, while RMS only doubles.</p>' +
          '<figure class="cs-phone"><img src="' + img('mobile.webp') + '" alt="The duty-cycle lab on a 390 px phone screen, with the torque graph above the sliders" width="390" height="844" loading="lazy"><figcaption>The same lab on a phone.</figcaption></figure>' +
          '<div class="cs-labactions">' + ext(L.duty, 'Open the full lab', 'btn') + ext(L.rms, 'Read the RMS explanation', 'btn ghost') + '</div>' +
        '</aside>' +
      '</div>' +
    '</div></section>' +

    /* 2. Why I built it */
    '<section class="band alt"><div class="wrap cs-two">' +
      '<div><div class="cs-eyebrow">The problem</div><h2>A team that couldn’t yet argue about its own design</h2></div>' +
      '<div class="cs-prose"><p>As a first-year student leading mechanical work at WEAR@GT, I was preparing a team for the 2027 Applied Collegiate Exoskeleton Competition. Some members had years of fabrication experience; others, including me, were still learning the mechanics behind our choices.</p>' +
      '<p>I wanted anyone on the team to be able to challenge a torque estimate or spot a bad joint alignment before a design review, without a textbook or a senior member in the room. That meant making exoskeleton knowledge free, findable and something you can poke at.</p></div>' +
    '</div></section>' +

    /* 3. Evolution */
    '<section class="band"><div class="wrap">' +
      '<div class="sec-head"><h2>From handouts to a platform</h2><p class="muted" style="margin:0">Each version fixed what the last one couldn’t show.</p></div>' +
      '<ol class="cs-evo">' +
        '<li><b>Roadmap and Excel exercises</b><span>A learning sequence and spreadsheets learners could recompute.</span></li>' +
        '<li><b>Handbook and slides</b><span>Too static to show two offset pivots drifting apart.</span></li>' +
        '<li><b>Modular website</b><span>14 modules pairing ideas with drawings, labs and the math.</span></li>' +
        '<li><b>Search and Ask WEAR@GT</b><span>A rendered-content index so answers are findable by concept.</span></li>' +
        '<li class="cur"><b>Release review</b><span>Route sweeps, numerical checks and fixes before sharing.</span></li>' +
      '</ol>' +
    '</div></section>' +

    /* 4. Three decisions */
    '<section class="band alt"><div class="wrap">' +
      '<div class="sec-head"><h2>Three decisions that shaped it</h2></div>' +

      '<article class="cs-dec">' +
        '<div class="cs-dec-text"><span class="cs-num">01</span><h3>Give the reader a variable to change</h3>' +
          '<p>The handbook couldn’t show how two offset pivots move. On the site, you move the joint, compare the cuff points, then open the derivation. Predict, change, explain, check became my pattern for every hard concept.</p>' +
          '<div class="cs-mini" id="cuffLab"><div class="cs-mini-head"><b>Offset pivots, 10 mm apart</b><span>Mismatch <strong id="cuffOut"></strong></span></div>' +
            '<svg viewBox="0 0 300 170" role="img" aria-labelledby="cuffTitle"><title id="cuffTitle">Two links rotating about pivots 10 millimetres apart</title>' +
              '<line x1="20" y1="40" x2="280" y2="40" class="cs-grid1"/>' +
              '<line id="cuffH" class="cs-link-h"/><line id="cuffE" class="cs-link-e"/><line id="cuffGap" class="cs-gap"/>' +
              '<circle cx="130" cy="40" r="5" class="cs-piv-h"/><circle cx="170" cy="40" r="5" class="cs-piv-e"/>' +
              '<circle id="cuffPH" r="4" class="cs-pt-h"/><circle id="cuffPE" r="4" class="cs-pt-e"/>' +
              '<text x="130" y="26" text-anchor="middle" class="cs-svgl">human</text><text x="170" y="26" text-anchor="middle" class="cs-svgl">exo</text></svg>' +
            '<label class="cs-label" for="cuffRange">Knee rotation <b id="cuffVal"></b></label><input id="cuffRange" type="range" min="0" max="120" value="60">' +
            '<p class="cs-fine">Separation = 2e·|sin(θ/2)|. Displacement only; pivot offset exaggerated 4× in the drawing. Interface force needs stiffness and contact data.</p>' +
          '</div>' +
          '<p class="cs-more">' + ext(L.cuff, 'Original lab: do the cuff points coincide?') + '</p>' +
        '</div>' +
        shot(img('cuff.webp'), 'Course lab 3.7A: two fixed pivots with sliders for horizontal axis offset, vertical offset and rotation; a red segment shows the mismatch', 1060, 870, [
          [67, 39, 'The red segment is the mismatch the team should catch before a fitting.'],
          [33, 86, 'Every geometric input is a slider, so offsets can be stress-tested.'],
          [46, 94, 'Equal rotation for both links isolates the effect of the offset alone.']
        ], 'The full lab in the course.') +
      '</article>' +

      '<article class="cs-dec rev">' +
        '<div class="cs-dec-text"><span class="cs-num">02</span><h3>Explain the jump between equations</h3>' +
          '<p>When I reached τ = JᵀF, I could see the formula but not why the transpose appeared. So every derivation gets a drawing, a definition for each symbol and a sentence before each step. Proofs fold away so an experienced teammate can go straight to the calculation.</p>' +
          '<p>My own follow-up questions became revision briefs: draw the rail direction before projecting the mismatch onto it; start energy from force times distance; show how one joint moves the ankle before mapping forces to torques.</p>' +
          '<p class="cs-more">' + ext(L.jacobian, 'Virtual work and the Jacobian') + ' &nbsp; ' + ext(L.inertia, 'Reflected rotor inertia') + '</p>' +
        '</div>' +
        shot(img('assistant.webp'), 'Ask WEAR@GT panel answering “What is RMS torque?” at Beginner depth, with notation, a formula, a folded derivation and a worked example', 488, 960, [
          [3, 4.5, '“Local knowledge base · No AI”: answers come only from course pages.'],
          [3, 9.5, 'Three depths: Beginner, Engineering, Advanced.'],
          [3, 47, 'Each symbol is defined, with units, before the formula.'],
          [3, 61, 'The derivation folds away until it’s wanted.']
        ], 'Ask WEAR@GT pulls an explanation and its sources from the course itself.', 'tall') +
      '</article>' +

      '<article class="cs-dec">' +
        '<div class="cs-dec-text"><span class="cs-num">03</span><h3>Make the answer easy to find again</h3>' +
          '<p>Searching “RMS torque” first ranked an introductory mention above the heating lesson, and the typo “jacobain” found nothing. I had the ranking reworked around concepts: definitions, derivations and applications became separate destinations, aliases and Greek symbols were added, and a result opens the exact section, unfolding hidden content.</p>' +
          '<div class="cs-ba"><div><small>Before</small><p>“RMS torque” → orientation mention (#m0-9) first</p><p>“jacobain” → no match</p></div>' +
          '<div class="after"><small>After</small><p>“RMS torque” → equivalent-heating section first</p><p>“jacobain” → Jacobian lessons</p></div></div>' +
          '<p class="cs-fine">A regression set: 14 of 14 curated queries put the expected page first in the reviewed build. Not a usability study.</p>' +
        '</div>' +
        shot(img('search.webp'), 'Search for “RMS torque” typed from the reflected-inertia lesson; the top recommendation is Module 2.12 Equivalent heating torque', 610, 740, [
          [50, 5, 'Ctrl/Cmd+K search from any lesson.'],
          [2.5, 19, 'Concept card links straight to the related topic.'],
          [2.5, 35, 'The heating section now ranks first.'],
          [2.5, 77, 'Exercises and labs are destinations too.']
        ], '82 results for “RMS torque”, grouped by type.') +
      '</article>' +
    '</div></section>' +

    /* 5. Architecture */
    '<section class="band"><div class="wrap">' +
      '<div class="sec-head"><h2>How it’s built</h2><p class="muted" style="margin:0">A static site that indexes itself. No server, database or login.</p></div>' +
      '<figure class="pdiagram cs-arch"><div class="pdiagram-scroll">' + ARCH + '</div>' +
      '<figcaption>At build time, Chromium renders every lesson and a script extracts typed records (lessons, equations, labs, references) into one index file. In the browser, search and Ask WEAR@GT rank that index locally and deep-link to a section; notes and progress stay in the visitor’s browser. On a phone, scroll the diagram sideways.</figcaption></figure>' +
      '<div class="cs-trade">' +
        '<div><h3>Local retrieval, not a chatbot</h3><p>Ask WEAR@GT answers only from the index, with source links, so explanations stay tied to the course. The cost: it can’t answer beyond what’s written, and the index must be rebuilt when lessons change.</p></div>' +
        '<div><h3>Index what learners see</h3><p>Rendering pages in Chromium captures equations, folded proofs and labs that a source-file parser would miss, at the price of a slower build.</p></div>' +
        '<div><h3>Browser storage over accounts</h3><p>No sign-up barrier. Progress belongs to one browser; if storage is blocked, an in-memory fallback keeps the page working.</p></div>' +
        '<div><h3>Hash routes</h3><p>A shared link opens the exact heading or lab under a GitHub Pages project path, with no server rewrites.</p></div>' +
      '</div>' +
    '</div></section>' +

    /* 6. Stack */
    '<section class="band alt"><div class="wrap">' +
      '<div class="sec-head"><h2>Stack, by job</h2></div>' +
      '<dl class="cs-stack">' +
        '<div><dt>Interface</dt><dd>React and strict TypeScript components reused across lessons, labs, practice and navigation</dd></div>' +
        '<div><dt>Content</dt><dd>Markdown lessons, TypeScript calculation logic, authored SVG schematics, spreadsheet exercises</dd></div>' +
        '<div><dt>Math</dt><dd>KaTeX inline and display equations with expandable derivations</dd></div>' +
        '<div><dt>Build</dt><dd>Node.js, npm and Vite bundling static pages with relative asset paths</dd></div>' +
        '<div><dt>Index</dt><dd>Playwright + Chromium render pass that writes engineering-index.js</dd></div>' +
        '<div><dt>Search</dt><dd>In-browser weighted lookup with aliases, Greek symbols and typo handling</dd></div>' +
        '<div><dt>State</dt><dd>localStorage for progress and notes, note export, in-memory fallback</dd></div>' +
        '<div><dt>Release</dt><dd>GitHub Pages, route sweeps, numerical checks and asset-path review</dd></div>' +
      '</dl>' +
      '<p class="cs-ai"><b>How I used AI.</b> I used ChatGPT to develop and question the teaching material and Codex to help implement and test the site. I set the learning sequence, chose the engineering examples, reviewed the explanations and directed every revision.</p>' +
    '</div></section>' +

    /* 7. Library + validation */
    '<section class="band"><div class="wrap cs-two">' +
      '<div><div class="cs-eyebrow">Evidence behind every lesson</div><h2>A research library, not a reading list</h2>' +
        '<p>71 books, papers, datasets and the competition rulebook, filterable by module, topic and access, so a design claim can be traced to its source.</p>' +
        '<p class="cs-more">' + ext(L.library, 'Browse the library') + '</p></div>' +
      '<figure class="cs-shot plain"><div class="cs-shot-img" style="aspect-ratio:1110/960"><img src="' + img('library.webp') + '" alt="Research Library page filtered to all 14 modules, listing the ACE 2027 rulebook, an anatomy textbook and open biomechanics datasets" width="1110" height="960" loading="lazy" decoding="async"></div></figure>' +
    '</div></section>' +

    '<section class="band alt"><div class="wrap">' +
      '<div class="sec-head"><h2>What I checked, and what I’d measure next</h2></div>' +
      '<div class="cs-checks">' +
        '<div><b>301</b><span>routes swept at 375, 720, 768 and 1,440 px in a release review of an earlier build</span></div>' +
        '<div><b>2</b><span>ways to land on a blank page found and fixed: blocked browser storage, and asset paths under a project folder</span></div>' +
        '<div><b>14 / 14</b><span>curated search queries returned the expected destination first</span></div>' +
      '</div>' +
      '<div class="cs-two cs-next">' +
        '<p>Equations were checked numerically and interfaces with route and slider sweeps. Neither is physical validation, and I keep those claims separate.</p>' +
        '<p><b>Next:</b> ask a new member to find the right torque metric, justify it in their own words and apply it to a different load cycle. I’d measure time to find the lesson and whether the reasoning transfers. Finding an answer and explaining it are different results.</p>' +
      '</div>' +
    '</div></section>';
  }

  var ARCH = '<svg viewBox="0 0 1100 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two lanes. Build: authored lessons and models, Vite build, Chromium render and extraction, static files and engineering index on GitHub Pages. Browser: search or selected text, local ranking, section deep link, interactive lab, with notes and progress stored in the browser.">' +
    '<defs><marker id="wa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink2)"/></marker>' +
    '<marker id="wt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>' +
    '<g fill="var(--band)" stroke="var(--rule)"><rect x="10" y="10" width="1080" height="190" rx="12"/><rect x="10" y="230" width="1080" height="190" rx="12"/></g>' +
    '<g class="ss-head" font-weight="700" font-size="16" fill="var(--ink)"><text x="32" y="40">Build time</text><text x="32" y="260">Run time · in the visitor’s browser</text></g>' +
    '<g fill="var(--card)" stroke="var(--rule)">' +
      '<rect x="32" y="62" width="220" height="112" rx="10"/><rect x="300" y="62" width="200" height="112" rx="10"/><rect x="548" y="62" width="240" height="112" rx="10"/>' +
      '<rect x="32" y="282" width="220" height="112" rx="10"/><rect x="300" y="282" width="200" height="112" rx="10"/><rect x="548" y="282" width="240" height="112" rx="10"/><rect x="866" y="330" width="200" height="64" rx="10"/></g>' +
    '<g fill="var(--accsoft)" stroke="var(--acc)" stroke-width="1.6"><rect x="836" y="62" width="230" height="112" rx="10"/><rect x="836" y="282" width="230" height="36" rx="10"/></g>' +
    '<g font-size="15" font-weight="700" fill="var(--ink)">' +
      '<text x="50" y="92">Authored lessons</text><text x="318" y="92">Vite build</text><text x="566" y="92">Chromium render pass</text><text x="854" y="92">Static site + index</text>' +
      '<text x="50" y="312">Search or select text</text><text x="318" y="312">Local ranking</text><text x="566" y="312">Section deep link</text><text x="854" y="305">Interactive lab</text><text x="884" y="358">Notes and progress</text></g>' +
    '<g font-size="13" fill="var(--ink2)">' +
      '<text x="50" y="116">Markdown, TypeScript models</text><text x="50" y="136">SVG schematics, KaTeX</text><text x="50" y="156">equations, exercises</text>' +
      '<text x="318" y="116">React + TypeScript</text><text x="318" y="136">bundled to static</text><text x="318" y="156">pages and assets</text>' +
      '<text x="566" y="116">Playwright opens every lesson;</text><text x="566" y="136">a script extracts typed records</text><text x="566" y="156">(lessons, equations, labs, refs)</text>' +
      '<text x="854" y="116">engineering-index.js</text><text x="854" y="136">3,574 records</text><text x="854" y="156">served by GitHub Pages</text>' +
      '<text x="50" y="336">Ctrl/Cmd+K anywhere, or</text><text x="50" y="356">highlight a passage and</text><text x="50" y="376">Ask WEAR@GT</text>' +
      '<text x="318" y="336">Weighted lookup with</text><text x="318" y="356">aliases, Greek symbols</text><text x="318" y="376">and typo handling</text>' +
      '<text x="566" y="336">Hash route opens the exact</text><text x="566" y="356">heading; folded content</text><text x="566" y="376">unfolds and highlights</text>' +
      '<text x="884" y="378">localStorage · in-memory fallback</text></g>' +
    '<g fill="none" stroke="var(--ink2)" stroke-width="1.6">' +
      '<path d="M252 118H296" marker-end="url(#wa)"/><path d="M500 118H544" marker-end="url(#wa)"/><path d="M788 118H832" marker-end="url(#wa)"/>' +
      '<path d="M966 318V326" marker-end="url(#wa)"/></g>' +
    '<g fill="none" stroke="var(--acc)" stroke-width="2.2">' +
      '<path d="M252 338H296" marker-end="url(#wt)"/><path d="M500 338H544" marker-end="url(#wt)"/><path d="M788 300H832" marker-end="url(#wt)"/>' +
      '<path d="M951 174V200H400V278" stroke-dasharray="6 5" marker-end="url(#wt)"/></g>' +
    '<text x="560" y="218" font-size="12.5" font-weight="700" fill="var(--acc)">index loaded once, ranked locally</text>' +
    '</svg>';

  function init() {
    /* duty-cycle lab */
    var r = document.getElementById('dutyRange');
    if (r) {
      var $ = function (id) { return document.getElementById(id); };
      var X0 = 44, W = 320, Y60 = 22, Y0 = 102, H = 80;
      var y = function (t) { return Y0 - H * t / 60; };
      var btns = document.querySelectorAll('#dutyLab .cs-presets button');
      var upd = function () {
        var p = Number(r.value), d = p / 100, x = X0 + W * d;
        var name = p + '% · ' + (p / 10).toFixed(1) + ' s on';
        $('dutyValue').textContent = name; r.setAttribute('aria-valuetext', name);
        $('dutyTitle').textContent = '60 N·m for ' + p / 10 + ' s, then zero for ' + (100 - p) / 10 + ' s';
        $('dutyArea').setAttribute('width', W * d);
        $('dutyPulse').setAttribute('d', p === 0 ? 'M44 102H364' : p === 100 ? 'M44 22H364' : 'M44 22H' + x + 'V102H364');
        var avg = 60 * d, rms = 60 * Math.sqrt(d);
        $('dutyAvgLine').setAttribute('d', 'M44 ' + y(avg) + 'H364');
        $('dutyRmsLine').setAttribute('d', 'M44 ' + y(rms) + 'H364');
        $('dutyAvg').textContent = avg.toFixed(2) + ' N·m';
        $('dutyRms').textContent = rms.toFixed(2) + ' N·m';
        $('dutyLoss').textContent = (p / 10).toFixed(1) + '×';
        btns.forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.p) === p)); });
      };
      r.addEventListener('input', upd);
      btns.forEach(function (b) { b.addEventListener('click', function () { r.value = b.dataset.p; upd(); }); });
      upd();
    }
    /* offset pivots */
    var c = document.getElementById('cuffRange');
    if (c) {
      var g = function (id) { return document.getElementById(id); };
      var e = 10, S = 4, Lk = 110, H0 = [130, 40], E0 = [130 + e * S, 40];
      var P0 = [130 + e * S / 2, 40 + Lk];
      var rot = function (p, o, th) { var dx = p[0] - o[0], dy = p[1] - o[1], cs = Math.cos(th), sn = Math.sin(th); return [o[0] + dx * cs - dy * sn, o[1] + dx * sn + dy * cs]; };
      var setL = function (el, a, b) { el.setAttribute('x1', a[0]); el.setAttribute('y1', a[1]); el.setAttribute('x2', b[0]); el.setAttribute('y2', b[1]); };
      var cu = function () {
        var deg = Number(c.value), th = -deg * Math.PI / 180;
        var ph = rot(P0, H0, th), pe = rot(P0, E0, th);
        setL(g('cuffH'), H0, ph); setL(g('cuffE'), E0, pe); setL(g('cuffGap'), ph, pe);
        g('cuffPH').setAttribute('cx', ph[0]); g('cuffPH').setAttribute('cy', ph[1]);
        g('cuffPE').setAttribute('cx', pe[0]); g('cuffPE').setAttribute('cy', pe[1]);
        var m = 2 * e * Math.abs(Math.sin(deg * Math.PI / 360));
        g('cuffOut').textContent = m.toFixed(2) + ' mm';
        g('cuffVal').textContent = deg + '°';
        c.setAttribute('aria-valuetext', deg + ' degrees, mismatch ' + m.toFixed(1) + ' millimetres');
      };
      c.addEventListener('input', cu); cu();
    }
  }

  window.CASE = window.CASE || {};
  window.CASE['weargt-course'] = { html: html, init: init };
})();
