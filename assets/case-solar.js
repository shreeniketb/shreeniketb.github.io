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
      '<div class="cs-eyebrow">Try it</div>' +
      '<h2 class="cs-q">Can four 100 W panels refill our battery in a day?</h2>' +
      '<div class="cs-labgrid">' +
        '<div class="cs-lab" id="sunLab">' +
          '<svg class="cs-pulse" viewBox="0 0 380 170" role="img" aria-labelledby="sunTitle"><title id="sunTitle">Modelled panel power across a clear day</title>' +
            '<g class="cs-grid"><path d="M44 22H364M44 62H364M44 102H364M44 142H364"/></g>' +
            '<g class="cs-axis"><text x="44" y="12">Panel power (W)</text><text x="36" y="26" text-anchor="end">400</text><text x="36" y="66" text-anchor="end">267</text><text x="36" y="106" text-anchor="end">133</text><text x="36" y="146" text-anchor="end">0</text>' +
            '<text x="44" y="162" text-anchor="middle">sunrise</text><text x="204" y="162" text-anchor="middle">midday</text><text x="364" y="162" text-anchor="middle">sunset</text></g>' +
            '<path id="sunArea" class="cs-area" d=""/><path id="sunLine" class="cs-sunline" d=""/></svg>' +
          '<label class="cs-label" for="sunG">Midday sunlight <b id="sunGv"></b></label><input id="sunG" type="range" min="200" max="1100" step="10" value="700">' +
          '<label class="cs-label" for="sunT">Air temperature <b id="sunTv"></b></label><input id="sunT" type="range" min="-5" max="40" step="1" value="25">' +
          '<label class="cs-label" for="sunN">Panels in use <b id="sunNv"></b></label><input id="sunN" type="range" min="1" max="4" step="1" value="4">' +
          '<div class="cs-readout" aria-live="polite">' +
            '<div><span>Peak power</span><strong id="sunPk"></strong></div>' +
            '<div><span>Heat loss</span><strong id="sunLoss"></strong></div>' +
            '<div><span>Daily energy</span><strong id="sunE"></strong></div>' +
          '</div>' +
          '<div class="cs-batt" aria-hidden="true"><div id="sunBatt"></div></div>' +
          '<p class="cs-battlabel"><b id="sunPct"></b> of the 1,920 Wh battery</p>' +
          '<p class="cs-fine">Idealized model using datasheet values; ignores shading and system losses.</p>' +
        '</div>' +
        '<aside class="cs-labside">' +
          '<p>I built the dashboard and data pipeline for the project, so the team and demo visitors can see live solar output, battery charge and energy use.</p>' +
          '<figure class="cs-shot plain"><div class="cs-shot-img" style="aspect-ratio:1600/987"><img src="' + img('dash-replay.jpg') + '" alt="Dashboard Replay view at midday: 132 W panel power, 80% battery, 34 W load" width="1600" height="987" loading="lazy"></div><figcaption><p>Live dashboard (simulated data)</p></figcaption></figure>' +
          '<div class="cs-labactions">' + ext(DASH, 'Open the dashboard', 'btn') + ext(REPO, 'GitHub', 'btn ghost') + '</div>' +
        '</aside>' +
      '</div>' +
    '</div></section>' +

    /* 2. Two roles */
    '<section class="band alt"><div class="wrap">' +
      '<div class="sec-head"><h2>My two roles</h2></div>' +
      '<div class="cs-roles">' +
        '<div><h3>Data Lead</h3><ul>' +
          '<li>Built the pipeline from charge controller to cloud database.</li>' +
          '<li>Deployed the web dashboard, with a replay mode for cloudy demo days.</li>' +
          '<li>Defined the KPIs: energy produced, battery runtime, data coverage.</li>' +
        '</ul></div>' +
        '<div><h3>EE Co-Lead</h3><ul>' +
          '<li>Run a 6-person team: deliverables, deadlines, two meetings a week.</li>' +
          '<li>Proposed the plan to take the demo to a product, which the team adopted.</li>' +
          '<li>Built one standardized BOM, with an owner for each section.</li>' +
        '</ul></div>' +
      '</div>' +
    '</div></section>' +

    /* 3. Data pipeline */
    '<section class="band"><div class="wrap">' +
      '<div class="sec-head"><h2>Data pipeline</h2><p class="muted" style="margin:0">Solid: live. Dashed: in progress.</p></div>' +
      '<figure class="pdiagram cs-arch"><div class="pdiagram-scroll">' + PIPE + '</div></figure>' +
      '<p class="cs-fine">Specced with Claude, built with Cursor.</p>' +
    '</div></section>' +

    /* 4. Electrical decisions */
    '<section class="band alt"><div class="wrap">' +
      '<div class="sec-head"><h2>Key electrical decisions</h2></div>' +
      '<figure class="pdiagram cs-arch"><div class="pdiagram-scroll">' + BLOCK + '</div></figure>' +
      '<div class="cs-decs">' +
        dec('Caught a wrong part', 'Rechecked our charge controller before ordering: it used RS232, not RS485. Switched the interface parts, and the ESP32 now reads it.', 'Done') +
        dec('Redesigned an undersized cable', 'The inverter draws ~90–100 A on 10 AWG cable rated ~30 A. Redesigned it with 2 AWG (~115 A) and a fuse.', 'Redesigned') +
        dec('Kept monitoring on', 'The controller’s load output cuts out at low battery. We power the ESP32 from a fused battery feed instead.', 'Designed') +
      '</div>' +
      '<figure class="cs-wiring"><img src="' + img('wiring-2s2p.jpg') + '" alt="2S2P wiring: two strings of two panels in series, connected in parallel, with the circuit schematic" width="1181" height="792" loading="lazy"><figcaption>Panel wiring under consideration: two strings of two (2S2P) keep voltage under the controller’s 100 V limit.</figcaption></figure>' +
    '</div></section>';
  }

  function dec(h, p, st) {
    return '<div class="cs-dec2"><h3>' + h + '</h3><p>' + p + '</p><span class="cs-status">' + st + '</span></div>';
  }

  var PIPE = '<svg viewBox="0 0 1100 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Data pipeline: charge controller read by an ESP32, sent to a cloud API and database, shown on the web dashboard. Alerts and Power BI in progress.">' +
    '<defs><marker id="sa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>' +
    '<g fill="var(--accsoft)" stroke="var(--acc)" stroke-width="1.6"><rect x="20" y="30" width="190" height="76" rx="10"/><rect x="240" y="30" width="190" height="76" rx="10"/><rect x="460" y="30" width="190" height="76" rx="10"/><rect x="680" y="30" width="190" height="76" rx="10"/><rect x="890" y="30" width="190" height="76" rx="10"/></g>' +
    '<g fill="var(--card)" stroke="var(--rule)" stroke-dasharray="6 4" stroke-width="1.5"><rect x="680" y="146" width="190" height="64" rx="10"/><rect x="890" y="146" width="190" height="64" rx="10"/></g>' +
    '<g font-size="15" font-weight="700" fill="var(--ink)"><text x="38" y="62">Charge controller</text><text x="258" y="62">ESP32</text><text x="478" y="62">Cloud API</text><text x="698" y="62">Database</text><text x="908" y="62">Web dashboard</text><text x="698" y="184">Alerts</text><text x="908" y="184">Power BI</text></g>' +
    '<g font-size="13" fill="var(--ink2)"><text x="38" y="86">RS232</text><text x="258" y="86">reads every second</text><text x="478" y="86">validates readings</text><text x="698" y="86">Supabase</text><text x="908" y="86">Next.js on Vercel</text></g>' +
    '<g fill="none" stroke="var(--acc)" stroke-width="2.2"><path d="M210 68H236" marker-end="url(#sa)"/><path d="M430 68H456" marker-end="url(#sa)"/><path d="M650 68H676" marker-end="url(#sa)"/><path d="M870 68H886" marker-end="url(#sa)"/></g>' +
    '<g fill="none" stroke="var(--ink2)" stroke-width="1.6" stroke-dasharray="6 4"><path d="M775 106V142" marker-end="url(#sa)"/><path d="M985 106V142" marker-end="url(#sa)"/></g>' +
    '</svg>';

  var BLOCK = '<svg viewBox="0 0 1100 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electrical system: 400 W of panels to a 30 A MPPT controller, charging a 1,920 Wh LiFePO4 battery that feeds the inverter through 2 AWG cable and a fuse, and the ESP32 through a fused 5 V supply.">' +
    '<defs><marker id="ba" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>' +
    '<g fill="var(--card)" stroke="var(--rule)"><rect x="20" y="30" width="210" height="76" rx="10"/><rect x="300" y="30" width="210" height="76" rx="10"/><rect x="580" y="30" width="210" height="76" rx="10"/><rect x="860" y="30" width="220" height="76" rx="10"/></g>' +
    '<g fill="var(--accsoft)" stroke="var(--acc)" stroke-width="1.6"><rect x="580" y="160" width="210" height="70" rx="10"/><rect x="300" y="160" width="210" height="70" rx="10"/></g>' +
    '<g font-size="15" font-weight="700" fill="var(--ink)"><text x="38" y="62">Solar panels</text><text x="318" y="62">MPPT controller</text><text x="598" y="62">LiFePO4 battery</text><text x="878" y="62">Inverter</text><text x="598" y="190">Fused 5 V supply</text><text x="318" y="190">ESP32 monitor</text></g>' +
    '<g font-size="13" fill="var(--ink2)"><text x="38" y="86">4 × 100 W</text><text x="318" y="86">Renogy Rover 30 A</text><text x="598" y="86">12.8 V · 1,920 Wh</text><text x="878" y="86">USB + AC outlets</text><text x="598" y="212">2 A fuse + buck</text><text x="318" y="212">reads the controller</text></g>' +
    '<g fill="none" stroke-width="2.4"><path stroke="#d08a16" d="M230 68H296" marker-end="url(#ba)"/><path class="cs-batline" d="M510 68H576" marker-end="url(#ba)"/><path stroke="#c0392b" d="M790 68H856" marker-end="url(#ba)"/><path class="cs-batline" d="M685 106V156" marker-end="url(#ba)"/><path class="cs-batline" d="M580 195H514" marker-end="url(#ba)"/></g>' +
    '<g fill="none" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 4"><path d="M405 106V156" marker-end="url(#ba)"/></g>' +
    '<g font-size="12.5" font-weight="700"><text x="823" y="44" text-anchor="middle" fill="#c0392b">2 AWG</text><text x="823" y="59" text-anchor="middle" fill="#c0392b">+ fuse</text><text x="415" y="136" fill="var(--acc)">RS232</text></g>' +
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
