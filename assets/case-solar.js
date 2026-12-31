/* Energy@GT collapsible solar array: custom case-study sections.
   Loaded only on projects/solar/. Rendered by site.js via window.CASE[id]. */
(function () {
  var DASH = 'https://gt-solar-dashboard.vercel.app/';
  var REPO = 'https://github.com/shreeniketb/gt-solar-dashboard';
  var ext = function (href, text, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + href + '" target="_blank" rel="noopener">' + text + ' <span aria-hidden="true">↗</span></a>'; };

  /* Array parameters. Panel values are Renogy 100 W datasheet figures (generation not yet confirmed). */
  var P = { wEach: 100, gamma: -0.37, noct: 47, area: 0.564, battWh: 1920 };

  function html(it, u) {
    var img = function (f) { return u('assets/img/solar/' + f); };
    return '' +
    /* 1. Working model */
    '<section class="band cs-lead" id="try"><div class="wrap">' +
      '<div class="cs-eyebrow">Try it · energy model of our array</div>' +
      '<h2 class="cs-q">How much of a 1,920 Wh battery can four 100 W panels refill on a clear day?</h2>' +
      '<div class="cs-labgrid">' +
        '<div class="cs-lab" id="sunLab">' +
          '<svg class="cs-pulse" viewBox="0 0 380 170" role="img" aria-labelledby="sunTitle"><title id="sunTitle">Modelled panel power across a clear day</title>' +
            '<g class="cs-grid"><path d="M44 22H364M44 62H364M44 102H364M44 142H364"/></g>' +
            '<g class="cs-axis"><text x="44" y="12">Panel power (W)</text><text x="36" y="26" text-anchor="end">400</text><text x="36" y="66" text-anchor="end">267</text><text x="36" y="106" text-anchor="end">133</text><text x="36" y="146" text-anchor="end">0</text>' +
            '<text x="44" y="162" text-anchor="middle">sunrise</text><text x="204" y="162" text-anchor="middle">midday</text><text x="364" y="162" text-anchor="middle">sunset</text></g>' +
            '<path id="sunArea" class="cs-area" d=""/><path id="sunLine" class="cs-sunline" d=""/></svg>' +
          '<label class="cs-label" for="sunG">Midday sunlight <b id="sunGv"></b></label><input id="sunG" type="range" min="200" max="1100" step="10" value="800">' +
          '<label class="cs-label" for="sunT">Air temperature <b id="sunTv"></b></label><input id="sunT" type="range" min="-5" max="40" step="1" value="25">' +
          '<label class="cs-label" for="sunN">Panels in use <b id="sunNv"></b></label><input id="sunN" type="range" min="1" max="4" step="1" value="4">' +
          '<div class="cs-readout" aria-live="polite">' +
            '<div><span>Peak power</span><strong id="sunPk"></strong></div>' +
            '<div><span>Heat loss at midday</span><strong id="sunLoss"></strong></div>' +
            '<div><span>Energy for the day</span><strong id="sunE"></strong></div>' +
          '</div>' +
          '<div class="cs-batt" aria-hidden="true"><div id="sunBatt"></div></div>' +
          '<p class="cs-battlabel"><b id="sunPct"></b> of the 1,920 Wh LiFePO4 battery, before losses</p>' +
          '<details class="cs-why"><summary>How it’s calculated</summary><p>P = N × 100 W × (G ÷ 1000) × (1 + γ(T<sub>cell</sub> − 25 °C)), with γ = −0.37 %/°C and T<sub>cell</sub> = T<sub>air</sub> + (47 − 20) ÷ 800 × G. Sunlight follows a clear-sky sine over 10.5 h of daylight; energy is summed minute by minute.</p></details>' +
          '<p class="cs-fine">Idealized model, not measured data. It ignores shading, dust, wiring and controller losses, tilt and the battery filling up. Panel figures come from the manufacturer’s datasheet.</p>' +
        '</div>' +
        '<aside class="cs-labside">' +
          '<p>I built the data side of this array so the team, visitors and sponsors can see where the energy comes from and where it goes. This model uses the same formulas the dashboard is designed around: heat costs a hot panel real output, which is why panel and air temperature are on our sensor list.</p>' +
          '<figure class="cs-shot plain"><div class="cs-shot-img" style="aspect-ratio:1600/987"><img src="' + img('dash-replay.jpg') + '" alt="Dashboard Replay view paused at midday on a stored day: sunlight, 132 W panel power, 80% battery, 34 W device load" width="1600" height="987" loading="lazy"></div><figcaption><p>The live dashboard’s Replay view, the cloudy-day backup for the demo. Simulated data: the array hasn’t sent real readings yet.</p></figcaption></figure>' +
          '<div class="cs-labactions">' + ext(DASH, 'Open the live dashboard', 'btn') + ext(REPO, 'Source on GitHub', 'btn ghost') + '</div>' +
        '</aside>' +
      '</div>' +
    '</div></section>' +

    /* 2. Two roles */
    '<section class="band alt"><div class="wrap">' +
      '<div class="sec-head"><h2>Two roles, one system</h2><p class="muted" style="margin:0">I’m the only member of the data team and co-lead the 6-person electrical team.</p></div>' +
      '<div class="cs-roles">' +
        '<div><h3>Data Lead</h3><ul>' +
          '<li>Decided what the array measures and why: panel, battery and load power, state of charge, temperatures, charge state and faults.</li>' +
          '<li>Wrote the data contract between hardware and dashboard: one name, unit, valid range and source per field, with units built into field names.</li>' +
          '<li>Shipped a five-view web dashboard (Live, Engineering, History, System, Replay) with a kiosk mode for the demo table.</li>' +
          '<li>Defined the KPIs: energy, energy balance, battery runtime, data coverage, and visitor figures such as phones charged.</li>' +
        '</ul></div>' +
        '<div><h3>EE Co-Lead</h3><ul>' +
          '<li>Run two meetings a week, assign deliverables with owners and deadlines, and mentor teammates on microcontrollers.</li>' +
          '<li>Lead microcontroller interface, sourcing and budget decisions.</li>' +
          '<li>Built one bill of materials for the team: 5 sections, one owner each, the same columns everywhere, safety-critical rows flagged.</li>' +
          '<li>Proposed the commercialization plan the project adopted: a user-facing dashboard, ergonomic design and a modular architecture, not just a demo.</li>' +
        '</ul></div>' +
      '</div>' +
    '</div></section>' +

    /* 3. Data pipeline */
    '<section class="band"><div class="wrap">' +
      '<div class="sec-head"><h2>From charge controller to screen</h2><p class="muted" style="margin:0">Teal is built and deployed; dashed is designed and in progress.</p></div>' +
      '<figure class="pdiagram cs-arch"><div class="pdiagram-scroll">' + PIPE + '</div>' +
      '<figcaption>Every reading carries a source tag (rover, sim or manual), so simulated data can never be mistaken for real data. The server stores readings exactly as received, rejects any that fail validation, and never fills gaps: a missing minute counts as zero energy. On a phone, scroll the diagram sideways.</figcaption></figure>' +
      '<div class="cs-two cs-dash">' +
        '<figure class="cs-shot plain"><div class="cs-shot-img" style="aspect-ratio:1600/1447"><img src="' + img('dash-history.jpg') + '" alt="Dashboard History view: daily panel energy bars and one day’s power curve with panel and load lines" width="1600" height="1447" loading="lazy"></div><figcaption><p>History view: daily energy and a day’s power curve. Simulated data.</p></figcaption></figure>' +
        '<div><h3>Rules I wrote into the data contract</h3><ul class="cs-list">' +
          '<li><b>Validation wider than alarms.</b> A dangerous reading must be stored and alarmed, never rejected as out of range.</li>' +
          '<li><b>Never edit data.</b> Bad readings are rejected individually and reported back to the sender.</li>' +
          '<li><b>Safe to resend.</b> Duplicates are ignored, so a Wi-Fi outage never double-counts energy.</li>' +
          '<li><b>Monitoring is not protection.</b> Fuses, breakers and the battery’s BMS protect; the dashboard’s alerts tell people.</li>' +
        '</ul>' +
        '<p class="cs-ai"><b>How I built it.</b> I used Claude to write the product spec, data contract and phase plans and to set up the project’s folder architecture, then built the web dashboard with Cursor, reviewing every phase against its acceptance criteria.</p></div>' +
      '</div>' +
    '</div></section>' +

    /* 4. Electrical system + decisions */
    '<section class="band alt"><div class="wrap">' +
      '<div class="sec-head"><h2>The electrical system, and the calls behind it</h2><p class="muted" style="margin:0">A design diagram, not an as-built drawing.</p></div>' +
      '<figure class="pdiagram cs-arch"><div class="pdiagram-scroll">' + BLOCK + '</div>' +
      '<figcaption>The panels, charge controller, battery, inverter and frame were inherited from the previous team; this semester’s work is the monitoring, protection and wiring around them.</figcaption></figure>' +
      '<div class="cs-decs">' +
        dec('Interface', 'RS232, not RS485', 'The interface plan was written for the RS485 “Rover Li”. I rechecked the club’s controller, confirmed it was the RS232 Rover, and switched the parts list to a MAX3232 converter and a USB-to-RS232 adapter before the order went in. The ESP32 has since read live data from the controller on the bench.', 'Done') +
        dec('Monitor power', 'A fused feed from the battery', 'The controller’s LOAD terminals switch off at low battery, exactly when monitoring matters most, and its data port’s power pin wasn’t worth relying on. We chose a 2 A fused branch from the battery through a 12 → 5 V buck converter.', 'Designed, parts ordered') +
        dec('Inverter cable', '10 AWG → 2 AWG', 'The 1,000 W-plus inverter can draw roughly 90–100 A, but it sat on 10 AWG cable rated around 30 A. I flagged it and redesigned the run around 2 AWG (around 115 A) with a fuse close to the battery.', 'Identified and redesigned') +
        dec('Panel wiring', '2S2P under consideration', 'All-parallel gives about 22 V, too little headroom for the MPPT controller, and about 24 A. All-series reaches about 88 V, near the controller’s 100 V limit on a cold morning. Two strings of two give about 43–49 V and 10–12.5 A.', 'Design') +
        dec('Storage', '12.8 V, 150 Ah LiFePO4', '1,920 Wh of storage charged by a Renogy Rover 30 A MPPT controller, sized by the previous team for about 400 W of panels. Battery chemistry also sets the controller’s charging profile and the dashboard’s alarm thresholds.', 'In place') +
        dec('Enclosure', 'IP65 with a filtered vent', 'The controller is rated only to 45 °C ambient, so the design adds a vent, cable glands, strain relief and UV-rated ties so wiring survives folding and outdoor use.', 'Planned') +
      '</div>' +
    '</div></section>';
  }

  function dec(k, h, p, st) {
    return '<div class="cs-dec2"><small>' + k + '</small><h3>' + h + '</h3><p>' + p + '</p><span class="cs-status">' + st + '</span></div>';
  }

  var PIPE = '<svg viewBox="0 0 1100 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Data pipeline: Renogy Rover controller and sensors read by an ESP32 over RS232; readings posted to an ingest API on Vercel, validated and stored in Supabase Postgres, shown on a five-view Next.js dashboard; a simulator feeds the same API; Power BI and a 30-rule alert engine are in progress.">' +
    '<defs><marker id="sa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink2)"/></marker>' +
    '<marker id="st" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>' +
    '<g fill="var(--card)" stroke="var(--rule)" stroke-dasharray="6 4" stroke-width="1.5"><rect x="20" y="40" width="190" height="104" rx="10"/><rect x="240" y="40" width="190" height="104" rx="10"/><rect x="890" y="196" width="190" height="84" rx="10"/><rect x="660" y="196" width="200" height="84" rx="10"/></g>' +
    '<g fill="var(--accsoft)" stroke="var(--acc)" stroke-width="1.6"><rect x="460" y="40" width="190" height="104" rx="10"/><rect x="680" y="40" width="180" height="104" rx="10"/><rect x="890" y="40" width="190" height="104" rx="10"/><rect x="460" y="196" width="170" height="84" rx="10"/></g>' +
    '<g font-size="15" font-weight="700" fill="var(--ink)">' +
      '<text x="38" y="70">Rover + sensors</text><text x="258" y="70">ESP32</text><text x="478" y="70">Ingest API</text><text x="698" y="70">Database</text><text x="908" y="70">Web dashboard</text>' +
      '<text x="478" y="226">Simulator</text><text x="678" y="226">Alert engine</text><text x="908" y="226">Power BI</text></g>' +
    '<g font-size="13" fill="var(--ink2)">' +
      '<text x="38" y="94">Modbus over RS232</text><text x="38" y="112">via MAX3232 (3.3 V)</text><text x="38" y="130">panel, battery, load</text>' +
      '<text x="258" y="94">1 s samples to microSD</text><text x="258" y="112">5 s averages + extremes</text><text x="258" y="130">queues if Wi-Fi drops</text>' +
      '<text x="478" y="94">API key, ≤500 readings</text><text x="478" y="112">validated per reading</text><text x="478" y="130">duplicates ignored</text>' +
      '<text x="698" y="94">Supabase Postgres</text><text x="698" y="112">raw kept 30 days</text><text x="698" y="130">minute rollups kept</text>' +
      '<text x="908" y="94">Next.js on Vercel</text><text x="908" y="112">5 views + kiosk mode</text><text x="908" y="130">refreshes every 5 s</text>' +
      '<text x="478" y="248">realistic readings</text><text x="478" y="266">through the real API</text>' +
      '<text x="678" y="248">30 rules specified:</text><text x="678" y="266">10 critical, 18 warning, 2 info</text>' +
      '<text x="908" y="248">read-only database role</text><text x="908" y="266">report being built</text></g>' +
    '<text x="258" y="30" font-size="12" font-weight="700" fill="var(--acc)">reads the Rover on the bench</text>' +
    '<g fill="none" stroke="var(--ink2)" stroke-width="1.6" stroke-dasharray="6 4"><path d="M210 92H236" marker-end="url(#sa)"/><path d="M430 92H456" marker-end="url(#sa)"/><path d="M770 144V192" marker-end="url(#sa)"/><path d="M985 144V192" marker-end="url(#sa)"/></g>' +
    '<g fill="none" stroke="var(--acc)" stroke-width="2.2"><path d="M650 92H676" marker-end="url(#st)"/><path d="M860 92H886" marker-end="url(#st)"/><path d="M545 196V148" marker-end="url(#st)"/></g>' +
    '</svg>';

  var BLOCK = '<svg viewBox="0 0 1100 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electrical design: four 100 W panels to a PV breaker and a Renogy Rover 30 A MPPT controller, which charges a 12.8 V 150 Ah LiFePO4 battery. The inverter connects to the battery through a 2 AWG run and a fuse. The controller data port connects through a MAX3232 to an ESP32, which is powered from the battery through a 2 A fuse and a 12 to 5 V buck converter and sends readings over Wi-Fi to the dashboard.">' +
    '<defs><marker id="ba" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>' +
    '<g fill="var(--card)" stroke="var(--rule)">' +
      '<rect x="20" y="30" width="220" height="108" rx="10"/><rect x="280" y="48" width="160" height="72" rx="10"/><rect x="490" y="30" width="240" height="108" rx="10"/>' +
      '<rect x="490" y="200" width="240" height="96" rx="10"/><rect x="820" y="200" width="250" height="96" rx="10"/></g>' +
    '<g fill="var(--accsoft)" stroke="var(--acc)" stroke-width="1.6"><rect x="265" y="196" width="185" height="80" rx="10"/><rect x="265" y="330" width="185" height="100" rx="10"/><rect x="490" y="340" width="240" height="80" rx="10"/><rect x="820" y="330" width="250" height="100" rx="10"/></g>' +
    '<g font-size="15" font-weight="700" fill="var(--ink)">' +
      '<text x="38" y="60">4 × 100 W panels</text><text x="298" y="78">PV breaker</text><text x="508" y="60">Rover 30 A MPPT</text>' +
      '<text x="508" y="230">12.8 V LiFePO4</text><text x="838" y="230">Inverter, 1,000 W+</text>' +
      '<text x="283" y="224">MAX3232</text><text x="283" y="358">ESP32 monitor</text><text x="508" y="368">2 A fuse + buck</text><text x="838" y="358">Dashboard</text></g>' +
    '<g font-size="13" fill="var(--ink2)">' +
      '<text x="38" y="84">400 W rated</text><text x="38" y="102">2S2P under consideration</text><text x="38" y="120">MC4 connectors</text>' +
      '<text x="298" y="100">DC-rated</text>' +
      '<text x="508" y="84">100 V max PV input</text><text x="508" y="102">RS232 data port (RJ12)</text><text x="508" y="120">LOAD terminals unused</text>' +
      '<text x="508" y="254">150 Ah · 1,920 Wh</text><text x="508" y="274">BMS-protected</text>' +
      '<text x="838" y="254">USB + AC sockets</text><text x="838" y="274">on a redesigned 2 AWG run</text>' +
      '<text x="283" y="246">RS232 ↔ 3.3 V serial</text><text x="283" y="264">reads the controller</text>' +
      '<text x="283" y="382">ESP32 WROOM-32E</text><text x="283" y="400">temperature + BME280</text><text x="283" y="418">sensors on the bench</text>' +
      '<text x="508" y="392">12 → 5 V from the battery,</text><text x="508" y="410">not the LOAD terminals</text>' +
      '<text x="838" y="382">ingest API → database</text><text x="838" y="400">5 views on Vercel</text><text x="838" y="418">5 s averages</text></g>' +
    '<g fill="none" stroke-width="2.4">' +
      '<path stroke="#d08a16" d="M240 84H276" marker-end="url(#ba)"/><path stroke="#d08a16" d="M440 84H486" marker-end="url(#ba)"/>' +
      '<path class="cs-batline" d="M610 138V196" marker-end="url(#ba)"/><path class="cs-batline" d="M730 248H816" marker-end="url(#ba)"/><path class="cs-batline" d="M610 296V336" marker-end="url(#ba)"/><path class="cs-batline" d="M490 380H454" marker-end="url(#ba)"/></g>' +
    '<g fill="none" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 4"><path d="M490 120H470V236H454" marker-end="url(#ba)"/><path d="M357 276V326" marker-end="url(#ba)"/><path d="M357 430V456H945V434" marker-end="url(#ba)"/></g>' +
    '<g font-size="12.5" font-weight="700"><text x="745" y="240" fill="var(--ink2)">fused</text><text x="600" y="450" fill="var(--acc)">Wi-Fi</text></g>' +
    '<g font-size="12.5" fill="var(--ink2)"><path d="M30 200h28" stroke="#d08a16" stroke-width="2.4"/><text x="66" y="204">solar (PV) power</text>' +
      '<path class="cs-batline" d="M30 228h28" stroke-width="2.4"/><text x="66" y="232">battery power</text>' +
      '<path d="M30 256h28" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 4"/><text x="66" y="260">data</text>' +
      '<rect x="30" y="276" width="28" height="16" rx="4" fill="var(--accsoft)" stroke="var(--acc)"/><text x="66" y="289">added this semester</text></g>' +
    '</svg>';

  function init() {
    var $ = function (id) { return document.getElementById(id); };
    var g = $('sunG'); if (!g) return;
    var t = $('sunT'), n = $('sunN');
    var X0 = 44, W = 320, Y0 = 142, H = 120, MAXW = 400;
    var tc = function (G, Ta) { return Ta + (P.noct - 20) / 800 * G; };
    var pw = function (G, Ta, N) { if (G <= 0) return 0; return Math.max(0, N * P.wEach * (G / 1000) * (1 + P.gamma / 100 * (tc(G, Ta) - 25))); };
    var upd = function () {
      var Gp = +g.value, Ta = +t.value, N = +n.value, mins = 630, wh = 0, pts = [];
      for (var m = 0; m <= mins; m++) {
        var p = pw(Gp * Math.sin(Math.PI * m / mins), Ta, N);
        if (m) wh += p / 60;
        if (m % 6 === 0) pts.push([X0 + W * m / mins, Y0 - H * p / MAXW]);
      }
      var d = 'M' + pts.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L');
      $('sunLine').setAttribute('d', d);
      $('sunArea').setAttribute('d', d + 'L' + (X0 + W) + ' ' + Y0 + 'L' + X0 + ' ' + Y0 + 'Z');
      var pk = pw(Gp, Ta, N), loss = -P.gamma * (tc(Gp, Ta) - 25), pct = Math.min(100, wh / P.battWh * 100);
      $('sunGv').textContent = Gp + ' W/m²'; $('sunTv').textContent = Ta + ' °C'; $('sunNv').textContent = N + ' of 4';
      g.setAttribute('aria-valuetext', Gp + ' watts per square metre'); t.setAttribute('aria-valuetext', Ta + ' degrees Celsius'); n.setAttribute('aria-valuetext', N + ' of 4 panels');
      $('sunPk').textContent = Math.round(pk) + ' W';
      $('sunLoss').textContent = (loss >= 0 ? '−' : '+') + Math.abs(loss).toFixed(1) + '%';
      $('sunE').textContent = Math.round(wh).toLocaleString('en-US') + ' Wh';
      $('sunPct').textContent = Math.round(pct) + '%';
      $('sunBatt').style.width = pct + '%';
    };
    [g, t, n].forEach(function (el) { el.addEventListener('input', upd); });
    upd();
  }

  window.CASE = window.CASE || {};
  window.CASE['solar'] = { html: html, init: init };
})();
