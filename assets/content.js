/* ==========================================================================
   PORTFOLIO CONTENT — the single source for BOTH the website (index.html)
   and the printable portfolio (print.html → Shreeniket_Bhat_Portfolio.pdf).
   Edit here once and both update.

   ADDING PHOTOS: drop an image into assets/img/ and add it to an item's
   `media` list, e.g.  media:[{src:'assets/img/ampf-1.jpg', cap:'Tormach ZA6 cell'}]
   Items with no media show a metrics panel instead of a photo.
   Only list work that is Done or In progress.
   ========================================================================== */

window.PORTFOLIO = {

  person: {
    name: 'Shreeniket Bhat',
    first: 'SHREENIKET', last: 'BHAT',
    headline: 'Industrial engineer at Georgia Tech',
    brand: 'I build automation for manufacturing, and the data tools that show whether it works.',
    nowIds: ['ampf', 'solar', 'wear', 'sclo'],
    workStepRows: 1,
    // Field filter on the Work grid (a project can sit in several fields)
    fields: {
      'Manufacturing': ['ampf', 'siemens', 'vip', 'wood-treating', 'forage'],
      'Robotics & automation': ['ampf', 'vip', 'gripper', 'wear', 'siemens', 'weargt-course', 'frc'],
      'Supply chain & operations': ['iise', 'tradelink', 'tesla', 'sclo', 'forage'],
      'Data & energy': ['iise', 'solar', 'harvard', 'wood-treating', 'energyhack', 'desert'],
      'Product design': ['gripper', 'aakruti', 'wear', 'vision', 'growup', 'studyunit', 'lamp', 'print3d']
    },
    workOrder: ['ampf', 'iise', 'vip', 'gripper', 'wear', 'siemens', 'solar', 'wood-treating',
      'tradelink', 'harvard', 'aakruti', 'weargt-course', 'hackgt', 'vision', 'frc', 'energyhack',
      'sclo', 'desert', 'growup', 'studyunit', 'lamp', 'print3d', 'adirondack', 'truss',
      'mekong', 'ieee', 'room', 'forage', 'bcg', 'tesla'],
    tagline: 'Smart manufacturing, Robotics & automation, Supply chain analytics',
    location: 'Atlanta, GA',
    email: 'shreeniketb@gmail.com',
    phone: '+1 470 891 7896',
    linkedin: 'linkedin.com/in/shreeniket-bhat',
    github: 'github.com/shreeniketb',
    site: 'shreeniketb.github.io',
    photo: 'assets/img/profile.jpg',
    aboutPhoto: { src: 'assets/img/valedictorian.jpg', cap: 'Giving the valedictorian address, Stamford American School, Class of 2026' },
    statsBg: 'assets/img/techtower.jpg',
    contactBg: 'assets/img/techtower-aerial.jpg',
    banner: 'assets/img/banner-valedictorian.jpg', bannerVideo: 'assets/video/banner.mp4', bannerPoster: 'assets/img/banner-poster.jpg',
    resume: 'assets/docs/Shreeniket_Bhat_Resume_Manufacturing.pdf',
    resumes: [                           // shown in the Resume menu
      { label: 'Manufacturing & process', src: 'assets/docs/Shreeniket_Bhat_Resume_Manufacturing.pdf' },
      { label: 'Mechanical design & robotics', src: 'assets/docs/Shreeniket_Bhat_Resume_Design_Robotics.pdf' },
      { label: 'Supply chain & operations', src: 'assets/docs/Shreeniket_Bhat_Resume_SupplyChain.pdf' },
      { label: 'Data, AI & analytics', src: 'assets/docs/Shreeniket_Bhat_Resume_Data_Analytics.pdf' },
      { label: 'Full resume (all experience)', src: 'assets/docs/Shreeniket_Bhat_Resume.pdf' }
    ],
    logos: [],                           // top logo strip disabled; logos show in the Experience timeline
    strengths: [],                       // section hidden while empty
    weaknesses: [],
    intro: 'I like making machines, processes and people work better together. I do paid research at Georgia Tech’s Advanced Manufacturing Pilot Facility, lead club teams, and use data and simulation to make supply-chain decisions.',
    about: [
      'I was born in India, grew up in Hong Kong, and now study <strong>Industrial & Systems Engineering at Georgia Tech</strong> (#1 IE program, U.S. News). Most of my work sits where hardware meets operations: robotic cells, inspection, fixtures and safety on one side; forecasting, sourcing and process improvement on the other.',
      'Right now I’m a paid research assistant in Dr. Stebner’s BeamTeam at the <strong>Advanced Manufacturing Pilot Facility</strong>, owning workstreams that automate how metal additive-manufactured samples are produced, inspected and handled. Before Georgia Tech I spent two months at the <strong>Siemens Centre of Excellence</strong> working across the full digital-manufacturing chain, from CAD and FEA to CNC, robot simulation and live ABB and KUKA hardware.',
      'Outside the lab I lead people: a 45-member mechanical subteam at WEAR@GT, a 6-person robotics VIP team, an electrical team on Energy@GT’s solar array, and the team that won the IISE x UCC case competition. I learn by building, and I’m comfortable starting from zero.'
    ],
    facts: [
      ['Based in', 'Atlanta, GA'],
      ['Studying', 'B.S. Industrial & Systems Engineering, concentration in Supply Chain Engineering, minor in Robotics. Expected May 2029'],
      ['Interests', 'Manufacturing automation, Robotics, Supply chain & operations analytics'],
      ['Languages', 'English (native), Konkani (native), Spanish (intermediate, B2+), Hindi (intermediate), Mandarin (basic), German (basic)']
    ],
    stats: [
      { n: '1st', l: 'of 35 teams<br>IISE x UCC case competition' },
      { n: '100%', l: 'pick success over 15 trials<br>soft robotic gripper' },
      { n: '45', l: 'member mechanical team<br>I lead at WEAR@GT' },
      { n: '45/45', l: 'IB Diploma<br>Valedictorian' }
    ]
  },

  /* ---------------- EXPERIENCE ---------------- */
  experience: [
    {
      id: 'ampf', cover: 'assets/img/ampf/cell.jpg', logo: 'assets/img/logos/ampf.png',
      group: 'Research & Internships',
      title: 'Robotic Inspection, Handling & Safeguarding for Metal AM',
      role: 'Research Assistant (Paid)',
      org: 'Advanced Manufacturing Pilot Facility (AMPF), Georgia Tech',
      date: 'August 2026 – Present', location: 'Atlanta, GA',
      cat: 'Industry 4.0, Robotics, Metrology',
      context: 'AMPF is an Industry 4.0 pilot facility automating AMR-driven production and testing of metal additive-manufactured (AM) samples. Each sample needs to be inspected, handled and moved safely between robot cells before X-ray CT.',
      why: 'Scanning each sample against its CAD right on the robot catches geometry problems before the sample goes to slower, more expensive X-ray CT, and proper safeguarding lets robots and people share the cell safely.',
      roleText: 'I own three workstreams in Dr. Stebner’s BeamTeam: robotic 3D inspection, vacuum handling, and machine safeguarding, working up to 20 hours a week alongside a full course load.',
      result: 'Scoped the Tormach ZA6 inspection station, shortlisted sensors for a vendor demo, drafted the light-curtain purchasing report, and built a vacuum-gripper prototype that lifted parts in a demo.',
      bullets: [
        'Own 3 workstreams automating AMR-driven production & testing of metal AM samples at an Industry 4.0 pilot facility: robotic inspection, vacuum handling, & machine safeguarding.',
        'Developing a robotic 3D inspection station on a Tormach ZA6 robot to scan metal AM samples against CAD before X-ray CT; scoped full-surface deviation analysis & point-cloud export with a research engineer.',
        'Sized the sensor to the insert geometry (41 x 23 mm base): showed a 35 mm field of view is too narrow, while a 72 mm head covers the insert in one scan; scoped a two-part NX fixture against ±0.5 mm robot repeatability.',
        'Shortlisted Keyence LJ-S8000 sensor heads by field of view, standoff, height range, & weight vs. the 6 kg robot payload; requested an on-site vendor demo to evaluate scan quality, CAD comparison, & data export.',
        'Drafted a safety light curtain purchasing report for a two-robot Tormach cell: compared 4 Type 4 (IEC 61496) options & 3 layouts with ISO 13855 safety-distance calculations & costs from ~$3.8K to ~$24K.',
        'Designed a vacuum end-effector for robotic insert pickup: CAD, 3D-printed frame, & suction-cup sizing with holding-force analysis (4x safety factor); built an Arduino, DC-pump, & solenoid-valve prototype that lifted parts in a demo.',
        'Completed AMPF safety training; contribute up to 20 hrs/week in Dr. Stebner’s BeamTeam alongside a full course load.'
      ],
      tools: ['Tormach ZA6', 'Keyence LJ-S8000', 'Siemens NX', 'IEC 61496 / ISO 13855', 'Arduino', 'Pneumatics', 'Otto AMRs'],
      media: [
        { src: 'assets/img/ampf/cell.jpg', cap: 'The Tormach robot cell covered by the light-curtain purchasing report' },
        { src: 'assets/img/ampf/inserts.jpg', cap: 'Metal additive-manufactured sample inserts' },
        { type: 'video', src: 'assets/video/ampf-vacuum-2.mp4', poster: 'assets/img/ampf-vacuum-2-poster.jpg', cap: 'Vacuum gripper prototype: Arduino, DC pump and solenoid valve' },
        { type: 'video', src: 'assets/video/ampf-vacuum-1.mp4', poster: 'assets/img/ampf-vacuum-1-poster.jpg', cap: 'Vacuum gripper prototype lifting a part' },
        { src: 'assets/img/ampf/effector-cad.jpg', cap: 'Vacuum end-effector CAD with the spring-loaded suction cup' },
        { src: 'assets/img/ampf/effector-print.jpg', cap: '3D-printed end-effector frame before assembly' },
        { src: 'assets/img/ampf/work-1.jpg', cap: 'Fitting the vacuum gripper to the robot' },
        { src: 'assets/img/ampf/work-2.jpg', cap: 'Vacuum line routed to the robot end effector' },
        { src: 'assets/img/ampf/work-3.jpg', cap: 'Insert fixture tray' },
        { type: 'video', src: 'assets/video/ampf-amr.mp4', poster: 'assets/img/ampf-amr-poster.jpg', cap: 'The autonomous mobile robot (AMR) the cell is built around' }
      ],
      docs: [{ src: 'assets/docs/AMPF_Tormach_Cell_Light_Curtain_Purchasing_Report.docx', label: 'Light curtain purchasing report (Word)' }, { src: 'assets/docs/AMPF_Lab_Safety_101.pdf', label: 'Certificate: Lab Safety 101' }, { src: 'assets/docs/AMPF_Laser_Safety_Awareness.pdf', label: 'Certificate: Laser Safety Awareness Training' }, { src: 'assets/docs/AMPF_Right_to_Know.pdf', label: 'Certificate: Right to Know' }]
    },
    {
      id: 'siemens', cover: 'assets/img/siemens-cell-poster.jpg', thumb: 'assets/img/siemens-cell-thumb.jpg', logo: 'assets/img/logos/siemens.png',
      group: 'Research & Internships',
      title: 'Full Digital-Manufacturing Chain: CAD to Live Robots',
      role: 'Smart Manufacturing Engineering Intern',
      org: 'Siemens Centre of Excellence, VNIT Nagpur',
      date: 'July – August 2026', location: 'Nagpur, India',
      cat: 'Smart Manufacturing, Industry 4.0',
      context: 'A two-month intensive covering design, simulation, CNC, robotics and inspection, certified by VNIT Nagpur, Siemens and 3D Engineering Automation LLP.',
      roleText: 'Delivered CAD/CAM/CAE/PLM workflows for healthtech and automotive use cases, then took simulated robot programs onto physical ABB and KUKA hardware.',
      result: 'Earned the Siemens Smart Manufacturing certification after working every stage of the chain hands-on.',
      bullets: [
        'Completed a 2-month intensive across the full digital-manufacturing chain (design, simulation, CNC, robotics, inspection), earning Siemens Smart Manufacturing certification.',
        'Delivered CAD/CAM/CAE/PLM workflows for healthtech & automotive in Siemens NX, Simcenter 3D, & Tecnomatix.',
        'Ran FEA on 2 engineering problems (gas tank, turbine under combined loading), refining mesh density, boundary conditions, & results interpretation to assess structural response.',
        'Programmed CNC parts from scratch in SinuTrain (G-code, toolpaths, tool offsets), verifying in simulation first.',
        'Built & programmed a conveyor robotic workcell in Tecnomatix Process Simulate, validating material flow, cycle sequence, & layout offline before commissioning; moved simulated robot paths to live ABB & KUKA hardware.',
        'Performed RAPID arc welding on a physical ABB robot & created a TCP for a 7-axis KUKA cobot with automatic tool changer, taking programmed paths from simulation to live hardware.',
        'Built a Zeiss COMET scan-to-CAD pipeline (GOM Inspect, Colin3D, NX) to capture, remodel, & 3D-print client geometries.'
      ],
      tools: ['Siemens NX', 'Simcenter 3D (FEA)', 'Tecnomatix Process Simulate', 'SinuTrain / G-code', 'ABB RAPID', 'KUKA cobot', 'Zeiss COMET', 'GOM Inspect'],
      media: [
        { type: 'video', src: 'assets/video/siemens-cell.mp4', poster: 'assets/img/siemens-cell-poster.jpg', cap: 'ABB robot arc welding live at the Siemens Centre of Excellence' },
        { type: 'video', src: 'assets/video/siemens-kuka.mp4', poster: 'assets/img/siemens-kuka-poster.jpg', cap: 'Walking through the 7-axis KUKA cobot, joint by joint' },
        { type: 'video', src: 'assets/video/siemens-sinutrain.mp4', poster: 'assets/img/siemens-sinutrain-poster.jpg', cap: 'Programming a multi-pass canned-cycle CNC program in SinuTrain' },
        { type: 'video', src: 'assets/video/siemens-jogging.mp4', poster: 'assets/img/siemens-jogging-poster.jpg', cap: 'First attempt at jogging the robot along different coordinate axes' },
        { type: 'video', src: 'assets/video/siemens-rapid-code.mp4', poster: 'assets/img/siemens-rapid-code-poster.jpg', cap: 'Editing RAPID code on the ABB teach pendant' },
        { type: 'video', src: 'assets/video/siemens-abb-run.mp4', poster: 'assets/img/siemens-abb-run-poster.jpg', cap: 'ABB robot running the programmed path' },
        { type: 'video', src: 'assets/video/siemens-cell-sim.mp4', poster: 'assets/img/siemens-cell-sim-poster.jpg', cap: 'Robotic cell simulation' },
        { type: 'video', src: 'assets/video/siemens-human-sim.mp4', poster: 'assets/img/siemens-human-sim-poster.jpg', cap: 'Human simulation in Tecnomatix Process Simulate' },
        { type: 'video', src: 'assets/video/siemens-fea-mesh.mp4', poster: 'assets/img/siemens-fea-mesh-poster.jpg', cap: 'Building a 3D FEA mesh in Simcenter 3D' },
        { type: 'video', src: 'assets/video/siemens-fea-modes.mp4', poster: 'assets/img/siemens-fea-modes-poster.jpg', cap: 'FEA: natural frequency mode shapes' },
        { type: 'video', src: 'assets/video/siemens-fea-graph.mp4', poster: 'assets/img/siemens-fea-graph-poster.jpg', cap: 'FEA simulation results and graphing' },
        { type: 'video', src: 'assets/video/siemens-airfoil-mesh.mp4', poster: 'assets/img/siemens-airfoil-mesh-poster.jpg', cap: 'Simplifying a turbine-airfoil mesh for temperature and pressure FEA' },
        { type: 'video', src: 'assets/video/siemens-cnc-controller.mp4', poster: 'assets/img/siemens-cnc-controller-poster.jpg', cap: 'Setting up a part on the Siemens CNC controller' },
        { type: 'video', src: 'assets/video/siemens-assembly-station.mp4', poster: 'assets/img/siemens-assembly-station-poster.jpg', cap: 'Cobot assembly station' },
        { type: 'video', src: 'assets/video/siemens-robot-cell2.mp4', poster: 'assets/img/siemens-robot-cell2-poster.jpg', cap: 'Smart-factory flow path: AGV route and ASRS (automated storage and retrieval system)' },
        { type: 'video', src: 'assets/video/siemens-cabinet.mp4', poster: 'assets/img/siemens-cabinet-poster.jpg', cap: 'Inside a workcell control cabinet' }
      ]
    },
    {
      id: 'harvard', logo: 'assets/img/logos/harvard.png',
      group: 'Research & Internships',
      title: 'Energy Data Pipelines & Leadership Dashboards',
      role: 'Technical Product Intern',
      org: 'Harvard Undergraduate Ventures–TECH, Rayfield Systems',
      date: 'July – August 2025', location: 'Remote',
      cat: 'Data, Product, Energy',
      context: 'Rayfield Systems, an AI/ML startup, works with energy datasets that arrive in many formats, and its AI-generated reports needed to reach leadership in a usable form. The program accepts under 15% of applicants.',
      why: 'Forecasts are only as good as the data going into them; clean, validated inputs and clear visuals are what turn a model\u2019s output into a decision leadership can act on.',
      roleText: 'Built Python data-cleaning and validation pipelines, mapped workflows, and designed Figma dashboards.',
      result: 'Eliminated all multi-format ingestion errors, identified 3 workflow bottlenecks supporting demand-planning and energy-forecasting models, and built an automated AI weekly analytics report generator. Pitched to industry mentors; awarded a US$2k scholarship.',
      metrics: [
        { n: 'All', l: 'multi-format ingestion errors eliminated' },
        { n: 'US$2k', l: 'scholarship, <15% acceptance' }
      ],
      bullets: [
        'Eliminated multi-format ingestion errors in energy datasets with Python data-cleaning & validation pipelines.',
        'Identified 3 workflow bottlenecks, supporting demand-planning & energy-forecasting models.',
        'Designed Figma dashboards turning AI-generated reports into leadership visuals (AI/ML startup, <15% acceptance).',
        'Built an automated AI weekly analytics report generator.',
        'Pitched work to industry mentors; awarded a US$2k scholarship.'
      ],
      tools: ['Python', 'Pandas', 'Figma', 'Prompt engineering', 'Data validation', 'Dashboard design'],
      media: [
        { src: 'assets/img/harvard/workflow.jpg', cap: 'Workflow map: from data upload to AI-generated reports' },
        { src: 'assets/img/harvard/certificate.jpg', cap: 'Harvard Undergraduate Ventures-TECH certificate of completion' }
      ],
      docs: [{ src: 'assets/docs/Harvard_HUVTSP_Certificate.pdf', label: 'Certificate of completion (PDF)' }]
    },
    {
      id: 'tradelink', logo: 'assets/img/logos/tradelink.png',
      group: 'Research & Internships',
      title: 'Purchase-Order Automation: KPI Experiment & UX',
      role: 'Supply Chain Automation Intern',
      org: 'TradeLink Technologies',
      date: 'May – June 2025', location: 'Hong Kong',
      cat: 'Supply Chain Automation, Industry 4.0',
      context: 'TradeLink is a Hong Kong supply-chain automation and Industry 4.0 firm working with ERP/WMS, RFID-based purchase-order tracking and GS1 standards.',
      why: 'Purchase-order processing is repetitive and error-prone; putting hard numbers on how much effort AI saves is what convinces funders and customers to adopt automation, and software only saves time if people find it easy to use.',
      roleText: 'Ran an investor-facing KPI experiment benchmarking AI vs. human effort on purchase-order data, ran usability tests and UI/UX mockups for the PO automation software, and designed mockups for AI-guided warehouse packing workflows.',
      result: 'The KPI experiment helped secure HK$50,000 in government funding; usability work raised Net Promoter Score 11%.',
      metrics: [
        { n: 'HK$50K', l: 'government funding I helped secure' },
        { n: '+11%', l: 'Net Promoter Score' }
      ],
      bullets: [
        'Helped secure HK$50,000 in government funding via an investor-facing KPI experiment benchmarking AI vs. human effort on purchase-order data; Excel PivotTables surfaced inaccuracies.',
        'Raised Net Promoter Score 11% via usability testing & UI/UX mockups for PO automation software.',
        'Designed UI/UX mockups for AI-guided warehouse packing workflows.'
      ],
      tools: ['Excel (PivotTables)', 'ERP / WMS', 'RFID', 'GS1', 'Usability testing', 'UI/UX mockups'],
      cover: false,
      media: [
        { src: 'assets/img/tradelink/page-1.jpg', cap: 'Usability review: landing-page visibility and branding fixes' },
        { src: 'assets/img/tradelink/page-2.jpg', cap: 'Usability review: onboarding message and start button' },
        { src: 'assets/img/tradelink/page-3.jpg', cap: 'Usability review: text-format and wrap errors in the packing flow' },
        { src: 'assets/img/tradelink/page-4.jpg', cap: 'Usability review: colour scheme and contrast' }
      ],
      docs: [{ src: 'assets/docs/TradeLink_mLinkOne_Usability_Testing.pdf', label: 'mLinkOne usability testing and feedback (PDF)' }],
    }
  ],

  /* ---------------- PROJECTS & LEADERSHIP ---------------- */
  projects: [
    {
      id: 'iise', logo: 'assets/img/logos/901partners.png',
      group: 'Competitions',
      title: 'Launch Demand Forecast & Purchase Plan for 170 Stores',
      role: 'Team Lead',
      org: 'IISE x UCC Case Competition (901 Partners), Georgia Tech',
      date: 'November 2026', badge: '1st of 35 teams, $500 prize',
      team: 'Team Scoop Strategy',
      cat: 'Supply Chain Analytics, Forecasting',
      context: 'Jeremiah\u2019s Italian Ice launched a Cheesecake limited-time offer (LTO) across 170 stores for 13 weeks. The base ingredient is bought once, before launch, with no reorders, then either shipped to stores or held at 7 regional warehouses (Opcos); 19 stores had never run an LTO.',
      why: 'A limited-time launch gives one shot at the order: buy too little and stores stock out on launch day, buy too much and the leftovers are wasted, so a better forecast and order size is worth real money.',
      roleText: 'Led the team and pitched the plan to 901 Partners’ founder. Built the forecast, the newsvendor purchase model, Monte Carlo checks and a Python replenishment simulator.',
      result: '1st of 35 teams (131 participants), winning a $500 prize (and free Italian ice from Jeremiah\u2019s). Forecast error cut from 37.5% to 19.1%, and ~$45K (27%) expected savings identified per launch.',
      metrics: [
        { n: '37.5→19.1%', l: 'store-level forecast error' },
        { n: '~$45K', l: 'expected savings per launch (27%)' }
      ],
      bullets: [
        'Led team to 1st of 35 (131 participants) with a demand forecast, purchase, & allocation plan for Jeremiah’s Italian Ice’s 170-store limited-time launch; pitched to 901 Partners’ founder.',
        'Cut store-level forecast error from 37.5% to 19.1% by blending store launch history with relative size, validated by leave-one-launch-out backtesting & stockout-censored demand correction.',
        'Set a 6,192-case purchase (~$477K) minimizing expected system cost via a per-store newsvendor critical-ratio model, confirmed in a 1,000-scenario Monte Carlo simulation & avoiding $47K excess expected cost vs. standard 15% safety stock.',
        'Identified ~$45K (27%) in expected savings per launch by modeling franchisee over-ordering in a Python replenishment simulator & recommending gated approvals for extra orders; 100% launch shipping beat reserves in 6 of 6 replays.',
        'Stress-tested the plan across 9 demand scenarios (buy within $0.7K of optimal) & forecast 19 new stores lacking history via store-size indices.'
      ],
      tools: ['Python', 'Newsvendor model', 'Monte Carlo simulation', 'Backtesting', 'Excel'],
      media: [
        { src: 'assets/img/iise/photo-3.jpg', cap: 'Team Scoop Strategy at the UCC x IISE final' },
        { src: 'assets/img/iise/slide-01.jpg', cap: 'Our winning pitch: \u201cAuto-ship all and sell it through\u201d' },
        { src: 'assets/img/iise/photo-1.jpg', cap: 'Team Scoop Strategy' },
        { src: 'assets/img/iise/photo-2.jpg', cap: 'Celebrating the win' }
      ]
    },
    {
      id: 'aakruti', logo: 'assets/img/logos/dassault.png',
      group: 'Competitions',
      title: 'AirShield: Solar-Powered Air-Filtration Wall',
      role: 'Team & CAD Lead',
      org: 'Dassault Systèmes SolidWorks AAKRUTI Competition',
      date: 'May 2026 – Present', badge: 'Regional finalist (Top 8), Patent application in preparation',
      team: 'Team Sparkline',
      cat: 'Product Design, CAD, Simulation',
      context: 'A global team product challenge run by Dassault Syst\u00e8mes: design, validate and make the business case for a new product in SolidWorks. Our concept, AirShield, replaces an ordinary boundary wall with a solar-powered wall that pulls street air through modular filter cartridges to remove PM2.5.',
      why: 'Fine-particle pollution is a serious health problem in Indian cities, and most air filtration happens indoors. A wall that cleans air at street level without grid power has to filter well at low airflow and stand up to high wind loads, which is why the design was checked against India\u2019s IS:875 Zone V wind-load standard.',
      roleText: 'Lead a 4-member global team (with a faculty mentor) through the full product cycle: concept scoring, SolidWorks CAD, material selection, simulation, documentation and a business-to-government (B2G) business case.',
      result: 'Reached the regional finals (Top 8) and pitched to industry judges. Provisional patent application in preparation. Design validated against India’s IS:875 Zone V wind-load standard at ~3.1x factor of safety, with est. 99.89% PM2.5 removal.',
      metrics: [
        { n: '99.89%', l: 'est. PM2.5 removal at 0.20 m/s' },
        { n: '~3.1×', l: 'factor of safety, IS:875 Zone V' }
      ],
      bullets: [
        'Lead a 4-member global team through the full product cycle for the AirShield solar-powered air-filtration wall: concept scoring, SolidWorks CAD, material selection, simulation, & B2G business case.',
        'Validated the design with airflow simulation & static structural testing against India’s IS:875 Zone V wind-load standard: est. 99.89% PM2.5 removal at 0.20 m/s design face velocity & ~3.1x factor of safety.',
        'Produced datasheets, BOM tables, & technical documentation; drafted a provisional patent application (3 independent claims), now in preparation for filing & pitch videos.',
        'Scored concepts against competition criteria (SolidWorks value, differentiation, feasibility), retiring weaker concepts early to focus effort on AirShield.',
        'Resolved critical design conflicts (sealed plenum integrity, fan-housing stress concentration under IS:875 Zone V loading) through quantitative verification of airflow & structural performance.'
      ],
      tools: ['SolidWorks', 'SolidWorks Flow Simulation', 'Static structural FEA', 'BOM & datasheets', 'Patent drafting'],
      media: [
        { src: 'assets/img/airshield/iso-1.jpg', cap: 'AirShield wall with two filtration modules, solar panels and wind turbines' },
        { src: 'assets/img/airshield/cross-section.jpg', cap: 'Horizontal airflow cross-section: four-stage filter stack, sealed plenum and 47 W fan' },
        { src: 'assets/img/airshield/street-vs-community.jpg', cap: 'The goal: street-side PM2.5 of 185 \u00b5g/m\u00b3 brought down to 27 on the community side' },
        { src: 'assets/img/airshield/front.jpg', cap: 'Front view render' },
        { src: 'assets/img/airshield/back.jpg', cap: 'Rear view render' },
        { src: 'assets/img/airshield/iso-3.jpg', cap: 'Filtration module close-up' },
        { src: 'assets/img/airshield/flow-velocity.jpg', cap: 'SolidWorks Flow Simulation: velocity through the filter module' },
        { src: 'assets/img/airshield/displacement.jpg', cap: 'Static structural study: wall displacement under wind load' },
        { type: 'video', src: 'assets/video/airshield-flowsim-video.mp4', poster: 'assets/img/airshield/flowsim-video-poster.jpg', cap: 'Flow simulation (video)' },
        { type: 'video', src: 'assets/video/airshield-flow-trajectories-video.mp4', poster: 'assets/img/airshield/flow-trajectories-video-poster.jpg', cap: 'Flow trajectories through the module openings' },
        { type: 'video', src: 'assets/video/airshield-von-mises.mp4', poster: 'assets/img/airshield-von-mises-poster.jpg', cap: 'Static structural study: von Mises stress (video)' },
        { src: 'assets/img/airshield/team-call.jpg', cap: 'Team Sparkline on a design call' },
        { src: 'assets/img/airshield/shortlist.jpg', cap: 'AAKRUTI 2026 regional results: Team Sparkline shortlisted' }
      ],
      embeds: [
        { src: 'https://www.canva.com/design/DAHVajC_dsA/dhg1O5kHhMlxPJ0QLqYVuQ/watch?embed', cap: 'AirShield pitch video' },
        { src: 'https://www.canva.com/design/DAHVqHDCRus/9o2Bg9RqLoN8L37JidMCqQ/watch?embed', cap: 'Our AAKRUTI journey' }
      ],
      docs: [{ src: 'assets/docs/AirShield_FDC_Submission_Sparkline.pptx', label: 'Explore the full competition deck (PowerPoint)' }]
    },
    {
      id: 'wear', thumb: 'assets/img/wear/hand-blue.jpg', cover: 'assets/img/wear/showcase-2.jpg', logo: 'assets/img/logos/weargt.png',
      group: 'Student Teams & Leadership',
      title: 'Leading Mechanical for a Wearable-Robotics Club: Prosthetics to Exoskeleton',
      role: 'Mechanical Subteam Lead & Founding Member',
      org: 'WEAR@GT, Georgia Tech Wearable Robotics',
      date: 'September 2026 – Present',
      cat: 'Wearable Robotics, Team Leadership',
      context: 'WEAR@GT is a new Georgia Tech wearable-robotics club. New members onboard by building open-source prosthetic hands and arms in mentor-led groups; in spring 2027 the club builds a lower-body exoskeleton for a competition modeled on the University of Michigan\u2019s ACE challenge.',
      why: 'A new club\u2019s first build sets its habits. Shared purchasing, safety rules and a \u201cmodify it, don\u2019t just copy it\u201d standard turn 45 new members into engineers ready to take on a real exoskeleton competition.',
      roleText: 'As a founding member, I lead the 45-member mechanical team. This fall I ran the onboarding prosthetics build. Now I recruit and manage four mechanical subteams, lead mechanical R&D for the spring 2027 ACE exoskeleton competition, own the overall mechanical design choices and coordinate integration with the Electrical, Software and Human Factors teams.',
      result: '7 mentor-led groups presented 6 prosthetic designs at the onboarding showcase; four mechanical subteams are staffed with interviewed leads and working through 32 allocated R&D tasks for the ACE build.',
      metrics: [
        { n: '45', l: 'members led' },
        { n: '15+', l: 'members upskilled in CAD & 3D printing' }
      ],
      bullets: [
        'Lead a 45-member mechanical subteam through a 1-month onboarding build: 7 mentor-led groups building 6 open-source prosthetic hand & arm designs, with staged deliverables from design brief to final presentation.',
        'Consolidated 7 groups\u2019 BOMs into one 38-item, ~$403 club order: merged duplicates into shared bulk buys, added overlooked parts (e.g., servo batteries), & capped group budgets at $90 (1 documented exception).',
        'Run weekly team meetings (agendas, slides, published minutes), organized an Onshape CAD workshop, & analyzed the UMich ACE 2027 lower-body exoskeleton rulebook (scoring, weight handicaps, deadlines) to brief the team for the spring 2027 effort.',
        'Recruited the four mechanical sub-leads and deputies through applications and interviews, selecting for leadership, clarity and technical confidence.',
        'Manage the four mechanical subteams for the ACE exoskeleton (Structures & Joints, Actuation & Transmission, Attachment & Fit, Materials & Manufacturing), owning overall mechanical design choices and cross-team integration with Electrical, Software and Human Factors.',
        'Lead mechanical R&D for ACE: allocated 32 research tasks across the subteams (assisted joints, actuation, attachment, materials and the weight budget against competition handicaps), with weekly check-ins feeding the January design decisions.',
      ],
      tools: ['Onshape', 'Servo & tendon actuation', 'BOM consolidation', 'Interviewing & recruiting', 'R&D planning', 'Cross-team integration'],
      docs: [{ src: 'projects/weargt-course/', label: 'Case study: the interactive exoskeleton course I built for the team' }, { src: 'https://shreeniketb.github.io/weargt/', label: 'Open the WEAR@GT course' }],
      media: [
        { src: 'assets/img/wear/showcase-2.jpg', cap: 'Onboarding showcase: groups present their prosthetic designs' },
        { src: 'assets/img/wear/showcase-1.jpg', cap: 'A group presenting its final design at the showcase' },
        { src: 'assets/img/wear/showcase-final.jpg', cap: 'Final project showcase presentation' },
        { src: 'assets/img/wear/hand-blue.jpg', cap: 'Printed prosthetic hand next to a human hand for scale' },
        { src: 'assets/img/wear/meeting-1.jpg', cap: 'Members following along in the Onshape CAD workshop' },
        { src: 'assets/img/wear/hand-orange.jpg', cap: 'Printed prosthetic hand' },
        { src: 'assets/img/wear/parts.jpg', cap: 'Printed finger parts for the onboarding build' },
        { src: 'assets/img/wear/meeting-2.jpg', cap: 'Onshape CAD workshop I organized for the mechanical subteam' },
        { src: 'assets/img/wear/meeting-3.jpg', cap: 'Onboarding groups at work' }
      ]
    },
    {
      id: 'weargt-course', caseScript: 'assets/case-weargt.js',
      cover: 'assets/img/weargt-course/duty-hero.jpg', thumb: 'assets/img/weargt-course/timing-thumb.jpg', ogImage: 'assets/img/weargt-course/timing-thumb.jpg',
      logo: 'assets/img/logos/weargt.png',
      group: 'Student Teams & Leadership',
      title: 'WEAR@GT Interactive Exoskeleton Design Course',
      role: 'Mechanical Lead \u00b7 Curriculum and product design',
      org: 'WEAR@GT, Georgia Tech Wearable Robotics',
      date: 'November 2026 – Present',
      cat: 'Engineering Education, Web Platform',
      context: 'I turned the questions I was asking as a first-year engineering student into a free, searchable exoskeleton design course for our team. Members change a design variable, see the result and follow the math behind it.',
      result: '14 modules, 117 indexed interactive labs and a 71-entry research library, published on GitHub Pages with local search and no login.',
      metrics: [
        { n: '14', l: 'modules, from biomechanics to systems integration' },
        { n: '117', l: 'indexed interactive labs' },
        { n: '71', l: 'reading and reference entries' }
      ],
      cta: [
        { label: 'Open the working lab', href: 'https://shreeniketb.github.io/weargt/#m2-profile/find-lab-lab-2-6-duty-cycle-16bw0jo' },
        { label: 'Try it on this page', href: '#try' },
        { label: 'Published build', href: 'https://github.com/shreeniketb/weargt' }
      ],
      docs: [
        { src: 'https://shreeniketb.github.io/weargt/', label: 'Open the WEAR@GT course' },
        { src: 'https://shreeniketb.github.io/weargt/#m2-profile/find-lab-lab-2-6-duty-cycle-16bw0jo', label: 'Duty-cycle lab (Lab 2.6)' },
        { src: 'https://shreeniketb.github.io/weargt/#references', label: 'Research library' },
        { src: 'https://github.com/shreeniketb/weargt', label: 'Published build on GitHub' }
      ]
    },
    {
      id: 'vip', thumb: 'assets/img/vip/attaching-fan-enclosure-to-base.jpg', logo: 'assets/img/logos/vip.png',
      group: 'Student Teams & Leadership',
      title: 'Six-Axis AR4 Arm for Sheet-Metal Automation',
      role: 'Co-Lead Undergraduate Researcher',
      org: 'Intelligent Robotics for Assembly & Design VIP, Georgia Tech',
      date: 'August 2026 – Present',
      cat: 'Robotics, Simulation, Team Operations',
      context: 'A Vertically Integrated Projects research team building a six-axis AR4 robotic arm (motors, controller, simulation) to automate sheet-metal processes, with NVIDIA Isaac Sim computer vision planned next.',
      roleText: 'Co-lead a 6-person team, continuing as co-lead in spring 2027. Mapping failure modes ahead of vision integration, learning Rhino and Grasshopper for a parametric arm simulation, and setting up team documentation and inventory.',
      result: 'All six joints of the AR4 arm are assembled. Kit reconciled against the BOM (7 missing part categories flagged), hardware labeled, and SOPs giving the team traceable progress.',
      bullets: [
        'Co-lead a 6-person team building a six-axis AR4 robotic arm (motors, controller, simulation) to automate sheet-metal processes; mapping failure modes ahead of Isaac Sim computer-vision integration.',
        'All six AR4 joints now assembled.',
        'Starting a Rhino & Grasshopper parametric AR4 simulation (URDF-based inverse kinematics) that checks joint range & collision clearance before physical runs.',
        'Cut build search time & part mix-ups by reconciling kit vs. BOM, flagging 7 missing part categories, & labeling hardware.',
        'Implemented SOPs for documentation, change logs, & inventory tracking, giving the 6-person team traceable progress.',
        'Led a pilot of Wispr Flow AI note-taking for build logs & action items, reducing manual note-taking.'
      ],
      tools: ['AR4 robot', 'NVIDIA Isaac Sim (learning)', 'Rhino / Grasshopper (learning)', 'URDF / inverse kinematics', 'SOPs', 'Wispr Flow'],
      docs: [{ src: 'assets/docs/AR4_MK4_Construction_Documentation.pdf', label: 'AR4 MK4 construction documentation (team build log)' }],
      media: [
        { src: 'assets/img/vip/measuring-screw-w-caliper-for-sorting.jpg', cap: 'Measuring fasteners with calipers to sort the kit' },
        { src: 'assets/img/vip/first-two-days-screw-inventory.jpg', cap: 'The first two days of fastener inventory' },
        { src: 'assets/img/vip/labelling-sorted-and-inventoried-parts.jpg', cap: 'Labeling sorted, inventoried parts' },
        { src: 'assets/img/vip/logging-screw-inventory.jpg', cap: 'Logging the inventory against the BOM' },
        { src: 'assets/img/vip/pneumatic-enclosure.jpg', cap: 'Pneumatic enclosure' },
        { src: 'assets/img/vip/securing-pneumatic-parts-into-enclosure.jpg', cap: 'Securing pneumatic parts into the enclosure' },
        { src: 'assets/img/vip/attaching-fan-enclosure-to-base.jpg', cap: 'Attaching the fan enclosure to the base' },
        { src: 'assets/img/vip/base-to-j1.jpg', cap: 'Joining the base to J1' },
        { src: 'assets/img/vip/greasing-bearings.jpg', cap: 'Greasing bearings before assembly' },
        { src: 'assets/img/vip/heat-shrink-solder.jpg', cap: 'Heat-shrinking a soldered joint' },
        { src: 'assets/img/vip/heat-shrink-switch.jpg', cap: 'Heat-shrinking the AWG cable connection to the switch' },
        { src: 'assets/img/vip/sheet-metal.jpg', cap: 'Sheet-metal bending attempt' }
      ]
    },
    {
      id: 'solar', cover: 'assets/img/solar/wiring-test.jpg', logo: 'assets/img/logos/energygt.png',
      group: 'Student Teams & Leadership',
      title: 'Collapsible Solar Array: From Demo to Product',
      role: 'Data Lead & EE Co-Lead',
      org: 'Energy@GT, Georgia Tech',
      date: 'September 2026 – Present',
      cat: 'Energy, Electrical, Data',
      caseScript: 'assets/case-solar.js', caseGallery: true, galleryTitle: 'Leading the frame build',
      galleryLead: 'I led the 5-member build of our 2 frames: bending brackets to 90° with a vice and hammer, mapping and drilling pilot holes, and power screwing. I taught the method to non-mechanical members and split the work into parallel tasks.',
      cta: [
        { label: 'Open the live dashboard', href: 'https://gt-solar-dashboard.vercel.app/' },
        { label: 'Try the energy model', href: '#try' },
        { label: 'Source on GitHub', href: 'https://github.com/shreeniketb/gt-solar-dashboard' }
      ],
      metrics: [
        { n: '1,920 Wh', l: 'Battery storage behind a 400 W solar array' },
        { n: '2S2P', l: 'Proposed panel wiring: ~45 V, safely under the controller’s 100 V limit' },
        { n: '6', l: 'Engineers on the electrical team I co-lead' }
      ],
      context: 'Energy@GT is building a collapsible solar array, with a demo planned for early February 2027. The dashboard is being built to show live data at the demo, give visitors their own view through a QR code, and replay a stored day if the sky is cloudy.',
      why: 'Turning a club demo into a product: live data people can read, safe wiring, and a design that scales.',
      roleText: 'I have been the sole Data Lead since September 2026 and co-lead the 6-person electrical team since October 2026. I proposed the commercialization plan the project adopted, built the data pipeline and dashboard, and drive microcontroller interface, sourcing and budget decisions.',
      result: 'Project scope now runs beyond the demo to a user-facing dashboard, ergonomic design and a modular architecture. The web dashboard is live on simulated data, the ESP32 has read data from the charge controller on the bench, and an earlier short circuit has been traced and fixed.',
      bullets: [
        'Led the commercialization plan for the collapsible solar array, redefining project scope beyond the demo to include a user-facing dashboard, ergonomic design, & scalable modular architecture.',
        'Co-lead a 6-person electrical team on the collapsible solar array: assigning deliverables, managing deadlines in 2 weekly meetings, & mentoring members on microcontroller fundamentals (IEEE SSCS).',
        'Drive microcontroller interface, sourcing, & budget decisions under cost & schedule constraints ahead of the demo.',
        'Built a standardized BOM for the team: 5 sections with one owner each, consistent columns, & safety-critical parts flagged, so the team orders consistently ahead of the demo.',
        'Sole data lead: designed the ESP32-to-cloud pipeline & data contract & deployed a 5-view Next.js dashboard (simulated data until the array goes live), with Power BI reporting in progress.'
      ],
      tools: ['ESP32', 'Modbus RTU / RS232', 'Next.js', 'Supabase Postgres', 'Vercel', 'Power BI', 'Claude', 'Cursor'],
      media: [
        { src: 'assets/img/solar/wiring-test.jpg', cap: 'Electrical wiring and outdoor testing of the array' },
        { src: 'assets/img/solar/frame-lead.jpg', cap: 'Running parallel tasks across the team' },
        { src: 'assets/img/solar/central-frame.jpg', cap: 'The central frame taking shape' },
        { type: 'video', src: 'assets/video/solar-drilling.mp4', poster: 'assets/img/solar/drilling-poster.jpg', cap: 'Assembling the frame' },
        { src: 'assets/img/solar/bracket-bend.jpg', cap: 'Bending a steel bracket' },
        { src: 'assets/img/solar/mech-build.jpg', cap: 'Sanding the frame beams' },
        { type: 'video', src: 'assets/video/solar-panel.mp4', poster: 'assets/img/solar-panel-poster.jpg', cap: 'Outdoor panel test' }
      ]
    },
    {
      id: 'energyhack', cover: 'assets/img/banners/energyhack.jpg', logo: 'assets/img/logos/energygt.png',
      group: 'Student Teams & Leadership',
      title: 'EnergyHack@GT 2027: Judges, Sponsors and an Automated Outreach Pipeline',
      role: 'Judging and Sponsor Chair',
      org: 'EnergyHack@GT 2027, Energy Club @ Georgia Tech',
      date: 'November 2026 – Present',
      cat: 'Event Leadership, Industry Relations, Automation',
      context: 'EnergyHack@GT is the Energy Club\u2019s annual hackathon: about 150 students across three tracks (Energy Markets & Policy, Energy Optimization and Energy Hardware), January 22\u201324, 2027 at Georgia Tech.',
      why: 'A hackathon is only as good as the people who judge it and the companies that back it. Credible judges give teams real feedback, and sponsors fund the prizes and bring the problems worth solving.',
      roleText: 'I lead judge recruitment and sponsor outreach together with a second chair. I researched and built the judge and sponsor pipeline, wrote the outreach, and built my own Power Automate pipeline so personalized emails go out from my Georgia Tech Outlook in controlled, tracked batches.',
      result: 'Sponsored by GE Vernova and Shell. Judge invitations are out to 30 faculty and industry experts, and 6 judging panelists are confirmed across the three tracks, from organizations including the Southern Alliance for Clean Energy, Georgia Tech\u2019s Strategic Energy Institute, Southface Institute and Joulea.',
      metrics: [{ n: '6', l: 'judging panelists confirmed across 3 tracks' }, { n: '30', l: 'faculty and industry judges invited' }],
      bullets: [
        'Built a judge and sponsor tracker matched to the club\u2019s master sheet: 78 judge candidates and 30+ sponsor prospects per track, each with a public source and no guessed emails.',
        'Routed every sponsor through the club\u2019s ownership rules (assigned exec, channel sign-off for new companies, warm intros before cold outreach), so no company gets contacted twice.',
        'Built my own Power Automate pipeline from an Excel tracker: each email assembles a personalized greeting and fit line, only approved rows send, and every row is stamped Sent so nobody is emailed twice.',
        'Designed it to fail safe: test mode is the default and routes every email to my own inbox, and a live send needs the mode and a typed confirmation word.',
        'Verify each judge\u2019s current role and email against public sources before any send, and release invitations in small batches to stay within Outlook limits and keep replies manageable.',
        'Sent the first 30 judge invitations after a pilot test to my own inbox, reaching Georgia Tech faculty across ISyE, ECE, ME, MSE, ChBE, Scheller and GTRI, plus the City of Atlanta, Greenlink Group, Emrgy, Southface, Baringa, the Southern Alliance for Clean Energy and Joulea.',
        'Run onboarding calls with prospective judges to walk them through the event and the time commitment and convince them to join, then confirmed 6 judging panelists across the Energy Markets & Policy, Energy Optimization and Energy Hardware tracks.'
      ],
      tools: ['Power Automate', 'Excel', 'Outlook', 'Sponsor outreach', 'Judge recruitment'],
      media: [
        { src: 'assets/img/banners/energyhack.jpg', cap: 'Energy Club @ Georgia Tech leadership team' }
      ]
    },
    {
      id: 'tesla', cover: 'assets/img/banners/tesla.jpg', logo: 'assets/img/logos/sclo.png',
      group: 'Competitions',
      title: 'Tesla Sourcing Strategy under Uncertainty',
      role: 'Team Lead',
      org: 'Tesla Supply Chain Case Competition (SCLO), Georgia Tech',
      date: 'October 2026',
      cat: 'Sourcing, Risk Modeling',
      context: 'An end-to-end sourcing-strategy case for Tesla, weighing supplier risk, cost and lead-time trade-offs.',
      roleText: 'Led a 3-person team (Team 14) and built the Monte Carlo model behind the recommendation.',
      result: 'Ranked sourcing options by risk-adjusted cost and delivered a 3-minute executive video pitch on deadline.',
      bullets: [
        'Led a 3-person team (Team 14) through end-to-end sourcing-strategy analysis for Tesla (supplier risk, cost, & lead-time trade-offs), delivering a 3-minute executive video pitch on deadline.',
        'Built a 10,000-trial Monte Carlo model of supply, lead-time, & cost variability to rank sourcing options by risk-adjusted cost.'
      ],
      tools: ['Monte Carlo simulation', 'Supplier risk analysis', 'Excel', 'Video pitch'],
      media: []
    },
    {
      id: 'hackgt', cover: 'assets/img/hackgt/team.jpg', logo: 'assets/img/logos/hackgt.png',
      group: 'Competitions',
      title: 'ScamShield-AI: Real-Time Scam-Call Protection',
      role: 'Product Lead',
      org: 'HackGT 13, Georgia Tech',
      date: 'September 2026',
      cat: 'Product, Full-Stack, AI',
      context: 'A 36-hour hackathon build: real-time protection against scam phone calls.',
      roleText: 'Product lead of a 4-person team. Wrote the spec, API contract and build plan, and directed AI coding agents (Cursor, Claude Code) to deliver the app.',
      diagram: {
        svg: 'assets/diagrams/scamshield-architecture.svg',
        sub: 'Three programs pass one call between them. The teal path is the route a scam alert takes.',
        cap: 'Numbers match the steps below. On a phone, scroll sideways to see the whole diagram.',
        steps: [
          { t: 'The call is detected' }, { t: 'Both sides are recorded' }, { t: 'Transcript and voice check run together' },
          { t: 'An LLM scores the scam risk' }, { t: 'The senior is coached live', hot: true }, { t: 'The verdict is sent to the API', hot: true },
          { t: 'The API applies the family\u2019s rules' }, { t: 'Community Watch is updated' },
          { t: 'The real relative is asked \u201cIs this you?\u201d', hot: true }, { t: '\u201cNot me\u201d tells the senior to hang up', hot: true }
        ]
      },
      result: 'Shipped a full-stack Next.js app with 27 REST endpoints in 36 hours; pitched live across 4 prize tracks and got technical feedback from NSA, Meta and SpaceX AI engineers.',
      metrics: [
        { n: '36 hrs', l: 'spec to a shipped full-stack app' }
      , { n: '84%', l: 'voice-clone detection accuracy on test audio' }],
      bullets: [
        'Shipped ScamShield-AI, real-time scam-call protection, in 36 hours as product lead of a 4-person team: wrote the spec, API contract, & build plan; directed AI coding agents (Cursor, Claude Code) to deliver a full-stack Next.js app (27 REST endpoints).',
        'Pitched live across 4 prize tracks; earned technical feedback from NSA, Meta, & SpaceX AI engineers.'
      ],
      tools: ['Next.js / React / TypeScript', 'Node.js', 'REST APIs', 'MongoDB', 'Vercel', 'Cursor', 'Claude Code'],
      media: [
        { src: 'assets/img/hackgt/team.jpg', cap: 'The team at HackGT 13' },
        { type: 'video', src: 'assets/video/hackgt-demo.mp4', poster: 'assets/img/hackgt-demo-poster.jpg', cap: 'ScamShield-AI demo: Community Watch dashboard' },
        { type: 'video', src: 'assets/video/hackgt-caller-check.mp4', poster: 'assets/img/hackgt-caller-check-poster.jpg', cap: 'Live caller check: \u201cIs this Vanessa?\u201d' },
        { src: 'assets/img/hackgt/community-watch.jpg', cap: 'Community Watch dashboard for metro Atlanta: families warned, active campaigns, dollars protected' },
        { src: 'assets/img/hackgt/campaign-spread.jpg', cap: 'How one report protected 38 families within 2 hours, and scam types ranked' },
        { src: 'assets/img/hackgt/elder-fraud-map.jpg', cap: 'Elder-fraud losses by state (FBI IC3 data)' },
        { src: 'assets/img/hackgt/app-home.jpg', cap: 'Family app: protection home screen' },
        { src: 'assets/img/hackgt/app-incident.jpg', cap: 'Incident story: a grandparent scam stopped mid-call' },
        { src: 'assets/img/hackgt/app-activity.jpg', cap: 'Activity log of stopped and checked calls' },
        { src: 'assets/img/hackgt/app-circle.jpg', cap: 'Family circle, safe word and protection rules' },
        { src: 'assets/img/hackgt/app-scams-near.jpg', cap: 'Scams reported near a protected family member' }
      ],
      docs: [{ src: 'https://scamshield-ai-iota.vercel.app/family/circle', label: 'Try the live app' }, { src: 'https://claude.ai/artifact/HVsKK4XXgfpjAeX6oC82Pb', label: 'Full technical write-up: architecture, stack and design decisions' }, { src: 'https://github.com/shreeniketb/scamshield-ai', label: 'Source code on GitHub' }, { src: 'https://devpost.com/software/scamshield-ai-1wag3o', label: 'Devpost project page' }]
    },
    {
      id: 'wood-treating', cover: 'assets/img/wood/cover.jpg', galleryTitle: 'The dashboard', galleryShots: true, thumb: 'assets/img/wood/cover.jpg', ogImage: 'assets/img/wood/cover.jpg',
      group: 'Personal Projects',
      title: 'Wood Treating Quality Dashboard',
      role: 'Personal project',
      org: 'Self-directed data analysis',
      date: 'December 2026 – January 2027',
      cat: 'Data, Manufacturing',
      badge: 'Simulated data',
      why: 'Found two hidden causes of failed batches, and cleared the night shift of blame. The obvious fix, retraining the night crew, would have changed nothing.',
      context: 'Pressure-treated lumber must absorb enough preservative, or it is treated again. I analysed 1,874 simulated batches from three plants to find which fail, why, and what to change.',
      roleText: 'I used Claude to generate a messy, realistic production dataset, then cleaned and analysed it in Python, SQL and Power BI, and built a three-page dashboard.',
      result: 'In the simulated data, a 22% moisture limit flags 48 of 68 failures while holding only 11% of batches, and the faulty meter could have been caught about 3.5 weeks sooner.',
      metrics: [
        { n: '48 of 68', l: 'failures flagged by one moisture limit, holding 11% of batches' },
        { n: '23% vs 1%', l: 'failure rate with lumber at 22%+ moisture vs below' },
        { n: '$35,280', l: 'of $51,645 rework cost flagged (simulated data, assumed unit costs)' }
      ],
      bullets: [
        'Cleaned 3 messy tables in Python (pandas): removed duplicates, standardized plant and supplier names with regex, unified mixed date formats, and converted units. Logged all 10 issue types with a reason.',
        'Merged batches, lab results and lumber lots into one 1,874-batch table in pandas, with checks that no batch was lost or duplicated.',
        'Loaded it into SQLite and wrote 7 queries (GROUP BY, CASE) comparing first-pass yield by plant, shift, supplier and moisture band.',
        'Ran a root-cause analysis: Plant 2 nights failed ~3× as often, but got far more of one supplier’s wet lumber. On that wood, nights did no worse, so it was the supplier, not the shift.',
        'Built an individuals control chart in pandas and Matplotlib on actual vs expected retention at Plant 3. Readings fell below the lower limit on August 10, most likely a faulty meter.',
        'Made a Pareto chart with Excel Power Query and PivotTables: 2 of 6 defect types make up 56% of all defects.',
        'Built a 3-page Power BI dashboard: linked tables, DAX measures for yield and failure rate, supplier and shift filters, and a what-if slider to test moisture limits.',
        'Recommended holding lumber at 22%+ moisture on arrival, which flags 48 of 68 failures while holding 11% of batches, and checking actual vs expected on every batch.'
      ],
      tools: ['Python (pandas, Matplotlib)', 'SQL (SQLite)', 'Power BI (DAX)', 'Excel (Power Query, PivotTables)', 'Control charts', 'Root-cause analysis'],
      media: [
        { src: 'assets/img/wood/page2.jpg', alt: 'Dashboard with a bar chart of failure rate rising with lumber moisture, and a control chart showing Plant 3 dropping below its lower limit from August 10.', cap: 'Two causes, two fixes. The slider shows the trade-off in choosing a moisture limit. Simulated data.' },
        { src: 'assets/img/wood/page1.jpg', cap: 'First-pass yield, where failures happen and when. Simulated data; costs are assumed.' },
        { src: 'assets/img/wood/page3.jpg', cap: 'Warping was the most common defect and tripled in the wettest lumber. Simulated data.' }
      ],
      docs: [
        { src: 'assets/docs/wood-treating/dashboard.pdf', label: 'Dashboard (PDF, 3 pages)' },
        { src: 'https://github.com/shreeniketb/shreeniketb.github.io/blob/main/assets/docs/wood-treating/cleaning.ipynb', label: 'Cleaning and analysis notebook (Python)' },
        { src: 'assets/docs/wood-treating/queries.sql', label: 'SQL queries' },
        { src: 'assets/docs/wood-treating/cleaning_log.csv', label: 'Data cleaning log: 10 issues, each with a reason' },
        { src: 'assets/docs/wood-treating/pareto.xlsx', label: 'Defect Pareto (Excel)' },
        { src: 'assets/docs/wood-treating/simulated_raw_data.zip', label: 'Simulated raw data (CSV)' }
      ]
    },
    {
      id: 'forage', cover: 'assets/img/banners/siemens-mobility.jpg', logo: 'assets/img/logos/siemens.png',
      group: 'Job Simulations',
      title: 'Wheel-Assembly Bottleneck & Layout Fix',
      role: 'Participant',
      org: 'Siemens Mobility: Operations & Industrial Engineering Job Simulation (Forage)',
      date: 'May 2026',
      cat: 'Operations, Process Analysis',
      context: 'A Siemens Mobility operations-optimization job simulation focused on a wheel-assembly process.',
      roleText: 'Used process analysis to find the bottleneck and propose a layout change.',
      result: 'Pinpointed the wheel-assembly bottleneck and presented a layout fix in PowerPoint.',
      bullets: [
        'Completed the Siemens Mobility operations-optimization job simulation: used process analysis to pinpoint a wheel-assembly bottleneck & propose a layout fix, presented via PowerPoint.'
      ],
      tools: ['Process analysis', 'Bottleneck analysis', 'Layout design', 'PowerPoint'],
      media: [],
      docs: [{ src: 'https://www.theforage.com/completion-certificates/YtWaumzWHmKiqP63y/pH8NRjPQN55KWunfb_YtWaumzWHmKiqP63y_6a17d031e2b90693596321fe_1780061085580_completion_certificate.pdf', label: 'Forage completion certificate' }]
    },
    {
      id: 'bcg', logo: 'assets/img/logos/bcg.png',
      group: 'Job Simulations',
      title: 'Thinking Like a Strategy Consultant: Revenue Growth Ideas',
      role: 'Participant',
      org: 'BCG: Introduction to Strategy Consulting Job Simulation (Forage)',
      date: 'July 2026',
      cat: 'Strategy, Problem Solving',
      context: 'A Boston Consulting Group job simulation on Forage: help a fictional luxury clothing company grow sales revenue, using the way BCG consultants approach a problem.',
      why: 'Good engineering and operations work starts the same way good strategy does: question the assumptions everyone takes for granted before generating solutions.',
      roleText: 'Worked through BCG\u2019s tasks on challenging mental models, then generated and pressure-tested ideas to grow the client\u2019s revenue.',
      result: 'Completed the simulation and earned BCG\u2019s Forage certificate.',
      metrics: [],
      bullets: [
        'Completed BCG\u2019s Introduction to Strategy Consulting job simulation (Forage): challenged the assumptions behind a luxury clothing client\u2019s current thinking & generated ideas to grow its sales revenue.',
        'Built my own paradigm-shift case in the workbook: how low-cost 3D printing challenges mass-manufacturing assumptions and opens the door to custom designs.'
      ],
      tools: ['Brainstorming & ideation', 'Critical thinking', 'Creative problem solving'],
      media: [],
      docs: [{ src: 'assets/docs/BCG_Paradigm_Busting_Workbook.pptx', label: 'My paradigm-busting workbook (PowerPoint)' }, { src: 'https://www.theforage.com/completion-certificates/SKZxezskWgmFjRvj9/4Rfzeut8gXmNwfxXv_SKZxezskWgmFjRvj9_6a17d031e2b90693596321fe_1780886395038_completion_certificate.pdf', label: 'Forage completion certificate' }]
    },
    {
      id: 'sclo', cover: 'assets/img/banners/sclo.jpg', logo: 'assets/img/logos/sclo.png',
      group: 'Student Teams & Leadership',
      title: 'Bringing Supply-Chain Employers to Georgia Tech Students',
      role: 'Corporate Outreach Officer',
      org: 'Supply Chain & Logistics Organization (SCLO), Georgia Tech',
      date: 'November 2026 – Present',
      cat: 'Industry Relations, Leadership',
      context: 'SCLO is Georgia Tech\u2019s supply chain and logistics student organization. Its speaker sessions, Supply Chain Day, case competitions and semester-long pro bono projects all depend on companies agreeing to take part.',
      why: 'Every speaker session, case competition and pro bono project starts with a company saying yes to a first call, so outreach is the pipeline that feeds everything else the club offers students.',
      roleText: 'As Corporate Outreach Officer I source company contacts, prioritizing Georgia Tech alumni and Georgia-based supply-chain professionals, and I built my own Power Automate pipeline that sends personalized, targeted outreach from my Georgia Tech Outlook in tracked batches.',
      result: 'Supply Chain Day 2027 has 12 companies confirmed: Amazon, CHEP, CMA CGM, CONA Services, Dematic, Ebco, Graphic Packaging International, Harris Brokerage, Isaac Operations, Leonardo DRS, Slip Robotics and United Steel Storage (USSI). My own outreach to Amazon, Amazon Robotics, AutoStore, Symbotic and Kuehne+Nagel is live, and I run onboarding calls with interested speakers.',
      bullets: [
        'Built my own Power Automate pipeline from an Excel tracker that sends personalized outreach from my Georgia Tech Outlook, with a daily send cap, the Supply Chain Day flyer attached where relevant, and each row stamped Sent so nobody is emailed twice.',
        'Designed it to fail safe: test mode is the default and routes every email to my own inbox, and a live send needs the mode and a typed confirmation word.',
        'Targeted each contact with the right ask: campus-engagement and talent-acquisition contacts get the Supply Chain Day invitation, and engineering and supply-chain professionals get a weekly speaker-session invitation.',
        'Source contacts through CareerShift, prioritizing Georgia Tech alumni and Georgia-based professionals, and verify every email and role before sending.',
        'Sent the first live batches after a pilot test, reaching Amazon\u2019s transportation, inbound, logistics-exports and Atlanta operations teams, Amazon Robotics, AutoStore (through a Georgia Tech alum), Symbotic\u2019s talent-acquisition team and Kuehne+Nagel, each with a line tied to that company\u2019s recent news.',
        'Run onboarding calls with prospective speakers and Supply Chain Day companies, walking them through the formats and the student audience to turn first replies into commitments.',
        'Work companies up an engagement ladder: a first call, then a speaker or info session, then case competitions, semester-long pro bono projects and sponsorship.'
      ],
      tools: ['Power Automate', 'Excel', 'Outlook', 'CareerShift', 'LinkedIn'],
      media: [
        { src: 'assets/img/banners/sclo.jpg', cap: 'Georgia Tech Supply Chain Day' }
      ]
    }
  ],

  /* ---------------- EARLIER WORK (high school) ---------------- */
  earlier: [
    {
      id: 'desert', group: 'Competitions', logo: 'assets/img/logos/nyas.png',
      title: 'DesertXtreme: A Self-Sustaining Desert Settlement', role: 'Team Lead', org: 'NYAS Junior Academy, Living in Extremes Challenge', date: 'Spring 2025',
      cat: 'Systems Design, Energy, Research', badge: 'Top 10 Distinction of 170 teams',
      context: 'The New York Academy of Sciences Junior Academy challenge asked teams to design for life in extreme environments. We chose the desert: a settlement that has to supply its own energy, water and food.',
      why: 'Desert regions are growing in population while water and energy are scarce, so a settlement that runs on its own microgrid and recycles its water is a test case for building anywhere resources are tight.',
      roleText: 'Led a six-person team from five countries. I synthesised input from 5 industry mentors into one technical proposal built around a smart microgrid backbone, covering housing, water harvesting, energy infrastructure, regenerative agriculture, the economic model and community plan.',
      result: 'Top 10 Distinction of 170 teams in the Spring 2025 Living in Extremes Challenge.',
      bullets: [
        'Achieved Top 10 Distinction across 170 teams (Spring 2025 \u2018Living in Extremes\u2019 Challenge) by leading a five-country team to design a self-sustaining desert settlement with a smart microgrid backbone, synthesising input from 5 industry mentors into a coherent technical proposal.'
      ],
      tools: ['Smart microgrid design', 'Systems thinking', 'Interactive 2D and 3D models', 'Stakeholder and expert interviews'],
      media: [
        { src: 'assets/img/desert/slide-1.jpg', cap: 'DesertXtreme, NYAS Junior Academy, Spring 2025' },
        { src: 'assets/img/desert/slide-4.jpg', cap: 'Modular smart grid and smart technologies' },
        { src: 'assets/img/desert/slide-14.jpg', cap: 'Interactive 2D model' },
        { src: 'assets/img/desert/slide-15.jpg', cap: '3D speculative models' }
      ],
      embeds: [{ src: 'https://www.canva.com/design/DAGklDYymvQ/fUkMKjNJHttJ2NfCqG1CUg/view?embed', cap: 'DesertXtreme presentation' }],
      docs: [{ src: 'assets/docs/DesertXtreme_Executive_Summary.pdf', label: 'Executive summary (PDF)' }, { src: 'assets/docs/DesertXtreme_NYAS_Living_in_Extremes.pdf', label: 'Full presentation (PDF)' }]
    },
    {
      id: 'ieee', group: 'Personal Projects',
      title: 'Arduino Tutorials Challenge: Teaching Microcontrollers on Video', role: 'Co-creator', org: 'IEEE Solid-State Circuits Society (SSCS)', date: 'August 2026',
      cat: 'Electronics, Teaching',
      context: 'IEEE SSCS\u2019s Arduino Tutorials Challenge asks participants to build and explain microcontroller circuits on video. Completing it earns the SSCS Micro-Controller Proficiency Certificate.',
      roleText: 'Built the circuits and co-presented a series of short Arduino tutorials, starting from the basics such as a blinking LED.',
      result: 'Completed the challenge and earned the IEEE SSCS Micro-Controller Proficiency Certificate, which I now use to mentor teammates on microcontroller fundamentals.',
      metrics: [],
      bullets: [],
      tools: ['Arduino (C++)', 'Breadboarding', 'Video tutorials'],
      media: [{ type: 'video', src: 'assets/video/ieee-arduino.mp4', poster: 'assets/img/ieee-arduino-poster.jpg', cap: 'Our Arduino tutorials video' }]
    },
    {
      id: 'print3d', cover: 'assets/img/print3d/lightbox-cover.jpg', group: 'Personal Projects',
      title: '3D Printing Builds: Display Box, Illusion Piece & Keychain', role: 'Designer & maker', org: 'Personal projects on a Bambu Lab A1', date: 'June 2026',
      cat: '3D Printing, Product Design',
      context: 'A set of personal 3D-printing projects designed and printed on a Bambu Lab A1 in PLA: a backlit Mercedes F1 display box, a Mercedes illusion piece, and a lip-balm keychain.',
      why: 'Small builds are a fast way to learn a manufacturing process end to end, from modelling to slicing to finishing, and selling pieces to friends and family proved people wanted them.',
      roleText: 'Designed the Mercedes display box from scratch in Bambu Studio, designed and printed the illusion piece and the keychain, and tested multi-colour printing techniques along the way.',
      result: 'Sold the Mercedes illusion piece and the keychain to friends and family; the display box is printed, with its LED strip and electronics as the next step.',
      metrics: [],
      bullets: [
        'Designed a backlit Mercedes F1 display box from scratch in Bambu Studio, with interchangeable coloured backgrounds.',
        'Designed a desk or wall illusion piece that reads as the word Mercedes from the top and as the Mercedes F1 car from the front.',
        'Learned how purge objects cut unnecessary waste during AMS colour changes, and tested it by printing a screw-shut lip-balm holder keychain as the purge object for another build.',
        'Diagnosed a failed print of the illusion piece: thin sections with small gaps lost bed adhesion, and fast retraction and travel moves dragged the nozzle over the part. Fixed it by adding brims, reorienting the model, turning on z-hop on retraction and setting travel moves to avoid crossing walls, so the nozzle no longer dragged filament across the part.',
        'Finished the illusion piece with a blow torch to remove stringing and dragged filament for a smoother, more professional look.',
        'Sold the illusion piece and the keychain to friends and family.'
      ],
      tools: ['Bambu Studio', 'Bambu Lab A1 + AMS', 'PLA', 'Multi-colour printing', 'Purge objects', 'Brims & print orientation', 'Z-hop & travel tuning', 'Heat finishing'],
      media: [
        { type: 'video', src: 'assets/video/print3d-lightbox.mp4', poster: 'assets/img/print3d-lightbox-poster.jpg', cap: 'Backlit display box: trying background colours' },
        { type: 'video', src: 'assets/video/print3d-illusion.mp4', poster: 'assets/img/print3d-illusion-poster.jpg', cap: 'Illusion piece in Bambu Studio: text from the top, car from the front' },
        { type: 'video', src: 'assets/video/print3d-illusion-final.mp4', poster: 'assets/img/print3d-illusion-final-poster.jpg', cap: 'Finished illusion piece: the car from the front, Mercedes from the top' },
        { type: 'video', src: 'assets/video/print3d-illusion-fail.mp4', poster: 'assets/img/print3d-illusion-fail-poster.jpg', cap: 'Failed first print: thin, closely spaced sections lost bed adhesion and the nozzle dragged over them' },
        { type: 'video', src: 'assets/video/print3d-purge.mp4', poster: 'assets/img/print3d/purge-poster.jpg', cap: 'Bambu Studio plate: useful parts set as purge objects for a multi-colour print' },
        { src: 'assets/img/print3d/keychain-3.jpg', cap: 'Lip-balm keychain, printed as a purge object' },
        { type: 'video', src: 'assets/video/print3d-keychain-open.mp4', poster: 'assets/img/print3d-keychain-open-poster.jpg', cap: 'Unscrewing the lip-balm holder' },
        { type: 'video', src: 'assets/video/print3d-keychain-bag.mp4', poster: 'assets/img/print3d-keychain-bag-poster.jpg', cap: 'Keychain clipped to a bag' },
        { src: 'assets/img/print3d/keychain-4.jpg', cap: 'Screw-shut holder with lip balm inside' },
        { src: 'assets/img/print3d/keychain-2.jpg', cap: 'Opened holder and threaded cap' },
        { src: 'assets/img/print3d/keychain-1.jpg', cap: 'Keychain in hand' }
      ]
    },
    {
      id: 'lamp', cover: 'assets/img/lamp/9098.jpg', group: 'Earlier Work',
      title: 'Flat-Pack Dragon Lamp: Laser-Cut Plywood', role: 'Designer & maker', org: 'Year 10 Design Technology project, “The Photon Factor”', date: '2022 – 2023',
      cat: 'Product Design, Laser Cutting',
      context: 'The brief: design a slot-together desk lamp influenced by artefacts seen across Hong Kong. The dragon concept and every design decision were my own: a decorative flat-pack lamp that is easy to assemble and take apart again.',
      why: 'Flat-pack design makes every part do double duty: it has to look good, lock together firmly and come apart again, so form and function have to be solved together.',
      roleText: 'Ran the full design process myself: research, mood board and existing-product analysis, a design specification, four initial concepts, card models, then 3D CAD in SketchUp and 2D Design. I iterated through two versions before the final, drew its roughly 25 slot-together parts in Techsoft 2D Design, then laser engraved and cut the plywood and assembled the lamp.',
      result: 'A flat-pack dragon lamp of about 25 engraved plywood parts that assembles and disassembles easily, lit by a tealight for a warm orange glow.',
      metrics: [],
      bullets: [
        'Researched Hong Kong and Chinese design influences, analysed existing flat-pack lamps and wrote a design specification before sketching four concepts.',
        'Designed a flat-pack dragon lamp around easy assembly and disassembly, iterating on form factor and aesthetic appeal with card models and 3D CAD in SketchUp.',
        'Drew every part in Techsoft 2D Design and exported the files for the laser cutter.',
        'Laser engraved and cut the plywood parts, then assembled the lamp to check fit, finish and appearance.',
        'Refined the design through two versions before the final, improving form and aesthetic appeal each time.',
        'Chose a tealight over wired LEDs: it best suits the authentic Chinese style, gives a warm orange glow and leaves no wiring to distract from the form.'
      ],
      tools: ['Techsoft 2D Design', 'SketchUp', 'Laser cutting & engraving', 'Card modelling', 'Plywood', 'Product design'],
      media: [
        { src: 'assets/img/lamp/9098.jpg', cap: 'Finished lamp among plants' },
        { type: 'video', src: 'assets/video/lamp-cad.mp4', poster: 'assets/img/lamp-cad-poster.jpg', cap: '3D CAD animation of the dragon lamp' },
        { src: 'assets/img/lamp/9020.jpg', cap: 'Dragon-form lamp lit, side view' },
        { src: 'assets/img/lamp/8999.jpg', cap: 'Lamp lit, showing the engraved ring' },
        { src: 'assets/img/lamp/8596.jpg', cap: 'Lamp lit on its stand' },
        { src: 'assets/img/lamp/8597.jpg', cap: 'Engraved dragon body and tail segments' },
        { src: 'assets/img/lamp/9009.jpg', cap: 'Base and stand detail' },
        { src: 'assets/img/lamp/9109.jpg', cap: 'Lamp outdoors' },
        { src: 'assets/img/lamp/8588.jpg', cap: 'Flat-pack ring parts straight off the laser cutter' },
        { src: 'assets/img/lamp/8584.jpg', cap: 'Testing the interlocking form' },
        { src: 'assets/img/lamp/8581.jpg', cap: 'Laser-engraved panel detail' },
        { src: 'assets/img/lamp/8582.jpg', cap: 'Engraved pattern detail' },
        { src: 'assets/img/lamp/deck-8.jpg', cap: 'Design folio: initial dragon and Hong Kong lantern ideas' },
        { src: 'assets/img/lamp/deck-15.jpg', cap: 'Design folio: 2D CAD parts and slot layout' },
        { src: 'assets/img/lamp/deck-19.jpg', cap: 'Design folio: first and final 3D models in SketchUp' },
        { src: 'assets/img/lamp/deck-21.jpg', cap: 'Design folio: final plywood model and evaluation' }
      ],
      docs: [{ src: 'assets/docs/Dragon_Lamp_Design_Folio.pdf', label: 'Full design folio (PDF)' }]
    },
    {
      id: 'room', group: 'Personal Projects',
      title: '3D Room Model', role: 'Personal project', org: 'Self-directed', date: '2023',
      cat: '3D Modelling',
      context: 'A self-directed project to build my CAD skills: an exact replica of my own room in SketchUp, measured and modelled to accurate dimensions, with its real aesthetics and materials.',
      why: 'Modelling a space I knew well meant every measurement, proportion and finish could be checked against the real thing, which made it a demanding way to learn precise CAD.',
      roleText: 'Measured the room and modelled everything myself: the shell, furniture, fittings, materials and textures, then produced a walkthrough animation.',
      result: 'An exact, true-to-scale 3D replica of my room with accurate materials, plus a walkthrough video.',
      metrics: [],
      bullets: [
        'Measured the room and modelled it in SketchUp at accurate dimensions, including furniture and fittings.',
        'Matched the real aesthetics with materials and textures applied to every surface.',
        'Rendered a walkthrough animation of the finished model.'
      ],
      tools: ['SketchUp', '3D modelling', 'Materials and texturing', 'Animation'],
      media: [{ type: 'video', src: 'assets/video/room-model.mp4', poster: 'assets/img/room-model-poster.jpg', cap: 'Walkthrough of the room model' }]
    },
    {
      id: 'growup', thumb: 'assets/img/growup/page-50.jpg', group: 'Earlier Work', logo: 'assets/img/logos/stamford.png', cover: false,
      title: 'GrowUP: Modular Vertical Garden for Small City Homes', org: 'IB Design Technology Internal Assessment, Stamford American School', date: 'May 2026',
      cat: 'Product Design, CAD, Prototyping',
      context: 'Hong Kong homes are small (the average apartment is about 470 sq ft) and dense, concrete-heavy districts form urban heat islands. Plants help cool them, and many residents want to garden but are held back by space, time and cost.',
      why: 'Making home gardening fit into a few square feet of balcony or wall turns an interested non-gardener into someone who actually grows plants, which is small-scale cooling and greenery for a crowded city.',
      roleText: 'Solo design project, end to end: user survey and interview, environmental analysis, concept generation and scoring, 3D-printed concept models, FEA, full engineering drawings, a manufacturing plan, prototype build and testing, and a commercial redesign.',
      result: 'Built and tested a working prototype (CNC-cut ply ladder, modular planters, adjustable LED grow lights) through a month-long growth trial, then developed a commercial version with injection-moulded planters and a flat-pack exploded assembly.',
      bullets: [
        'Defined the problem with a user survey, an interview with a frequent home gardener and on-site light measurements (around 540 lux at noon on a cloudy balcony).',
        'Generated and scored several concepts against a prototype design specification, testing 3D-printed concept models and running FEA on the planter modules.',
        'Produced a full set of engineering drawings (general assembly, part drawings, exploded view and bill of materials) and a manufacturing plan with a Gantt chart.',
        'Built the prototype and evaluated it against the specification with a month-long growth trial and user feedback, then documented improvements.',
        'Redesigned it for commercial production: injection-moulded planters, CNC-cut pine ply ladder, adjustable LED light modules and flat-pack self-assembly.'
      ],
      tools: ['CAD', '3D printing', 'FEA', 'Engineering drawings', 'CNC', 'User research'],
      media: [
        { src: 'assets/img/growup/page-43.jpg', cap: 'Final commercial design' },
        { src: 'assets/img/growup/cover.jpg', cap: 'Design folio cover' },
        { src: 'assets/img/growup/page-10.jpg', cap: 'Concept modelling: 3D-printed planter modules and FEA' },
        { src: 'assets/img/growup/page-21.jpg', cap: 'General assembly drawing' },
        { src: 'assets/img/growup/page-34.jpg', cap: 'Prototype testing and evaluation' },
        { src: 'assets/img/growup/page-50.jpg', cap: 'Exploded isometric assembly drawing' }
      ],
      docs: [{ src: 'assets/docs/GrowUP_IB_Design_Technology_IA.pdf', label: 'Full design folio (PDF, 56 pages)' }]
    },
    {
      id: 'vision', cover: 'assets/img/vision/render-glasses.jpg', logo: 'assets/img/logos/nyas.png', group: 'Competitions', title: 'VisionXcelerate: AR Smart Glasses for Dementia', role: 'CAD & Hardware Lead', org: 'NYAS Junior Academy', date: '2024',
      cat: 'Wearables, Product Design', badge: 'Winner, 1st of 170 teams',
      press: [{ outlet: 'The New York Academy of Sciences', date: 'July 2024', title: 'Big Time Research from the Junior Academy', src: 'https://www.nyas.org/ideas-insights/blog/the-junior-academy-advancing-aspiring-changemakers/', note: 'NYAS feature on our six-person US and India team and its AI- and AR-enabled smart glasses for dementia care.' }],
      result: 'Won the NYAS Junior Academy challenge, 1st of 170 teams, with a working smart-glasses prototype presented at the symposium.',
      context: 'Dementia patients lose independence as memory declines, and most assistive tech reacts after something goes wrong.',
      roleText: 'One of a 6-person team. I led CAD design, research, and the embedded IoT hardware and software stack, and designed the AR interface concept for real-time memory cues. We built and tested a working prototype.',
      embeds: [{ src: 'https://www.canva.com/design/DAGIHt7yziY/DQNTzZuLio3QWJeyqoAuEQ/view?embed', cap: 'VisionXcelerate symposium pitch presentation' }],
      media: [
        { src: 'assets/img/vision/render-glasses.jpg', cap: 'Smart-glasses CAD render' },
        { src: 'assets/img/vision/render-front.jpg', cap: 'Glasses with cord, front render' },
        { src: 'assets/img/vision/cad-laptop.jpg', cap: 'Modelling the frame in CAD' },
        { src: 'assets/img/vision/prototype.jpg', cap: 'Embedded IoT prototype on the bench' }
      ],
      docs: [{ src: 'https://www.nyas.org/ideas-insights/blog/the-junior-academy-advancing-aspiring-changemakers/', label: 'NYAS feature article (July 2024)' }, { src: 'assets/docs/VisionXcelerate_Presentation.pdf', label: 'Symposium presentation (PDF)' }, { src: 'assets/docs/VisionXcelerate_NYAS_Winner_Certificate.pdf', label: 'NYAS winner certificate (PDF)' }]
    },
    {
      id: 'gripper', cover: 'assets/img/gripper/assembled.jpg', group: 'Personal Projects', title: 'Pneumatic Soft Robotic Gripper for Fruit Harvesting', role: 'Independent project (solo)', org: 'Self-directed project', date: '2024',
      cat: 'Soft Robotics, Force Sensing, Biomimicry', badge: '100% pick success over 15 trials, zero damage',
      context: 'Rigid grippers bruise soft produce; small farms need compliant, low-cost alternatives, a problem I saw in rural Indian agriculture.',
      why: 'Picking delicate fruit is still mostly done by hand because rigid grippers crush it. A soft gripper that senses contact and force can handle a banana and a pineapple with the same hardware.',
      roleText: 'Self-led, end-to-end: Fusion 360 CAD, custom 3D-printed molds (Bambu Studio), 2-part Ecoflex silicone casting of every finger, Arduino-controlled pneumatics, force and touch sensing, and testing.',
      result: '100% pick success over 15 trials with zero damage across apples, bananas, oranges and pineapples. Demoed live to about 100\u2013200 people at a town hall exhibition.',
      bullets: [
        'Designed & built a 5-finger pneumatic soft robotic gripper for gentle fruit harvesting, from Fusion 360 CAD to custom 3D-printed molds (Bambu Studio) & 2-part Ecoflex silicone casting of every actuator, all self-made.',
        'Closed a force-feedback loop on an Arduino Uno: Tekscan FlexiForce (FSR) readings stop solenoid-valve inflation at a set force limit, while a capacitive touch sensor confirms contact before grip.',
        'Integrated an air pump, solenoid valves, & suction-cup assist; achieved 100% pick success over 15 trials with zero damage across apples, bananas, oranges, & pineapples spanning sizes, shapes, & skin firmness.',
        'Presented the working prototype with live picking demos to 100\u2013200 attendees at a town hall exhibition, explaining soft-actuation design & sensing trade-offs.'
      ],
      tools: ['Fusion 360', 'Bambu Studio', 'Ecoflex silicone casting', 'Arduino Uno', 'Tekscan FlexiForce (FSR)', 'Capacitive touch sensor', 'Air pump & solenoid valves', 'Suction cup'],
      media: [
        { type: 'video', src: 'assets/video/gripper-orange.mp4', poster: 'assets/img/gripper-orange-poster.jpg', cap: 'Grasping an orange' },
        { src: 'assets/img/gripper/assembled.jpg', cap: 'Assembled five-finger gripper' },
        { src: 'assets/img/gripper-cad.jpg', cap: 'Gripper CAD model' },
        { src: 'assets/img/gripper-proto.png', cap: 'Working prototype with pumps & valves' },
        { src: 'assets/img/gripper-test.jpg', cap: 'Testing the Arduino control circuit' },
        { src: 'assets/img/gripper-slice.jpg', cap: 'Slicing the 3D-printed base' },
        { src: 'assets/img/gripper-expo.jpg', cap: 'Presenting at the town hall exhibition' },
        { type: 'video', src: 'assets/video/gripper-apple-test.mp4', poster: 'assets/img/gripper-apple-test-poster.jpg', cap: 'Picking up an apple in a live test' },
        { src: 'assets/img/gripper/finger-cad.jpg', cap: 'Single soft-finger CAD with internal air chambers' },
        { src: 'assets/img/gripper/finger-flex.jpg', cap: 'Cast silicone finger flexing under pressure' },
        { src: 'assets/img/gripper/mould.jpg', cap: '3D-printed moulds for casting the silicone fingers' },
        { src: 'assets/img/gripper/finger-channels.jpg', cap: 'Cast finger top piece with its air channels' },
        { type: 'video', src: 'assets/video/gripper-pump-test.mp4', poster: 'assets/img/gripper-pump-test-poster.jpg', cap: 'Testing the pump with an integrated finger' },
        { type: 'video', src: 'assets/video/gripper-touch-test.mp4', poster: 'assets/img/gripper-touch-test-poster.jpg', cap: 'Testing and debugging the touch-sensor input that triggers actuation' },
        { type: 'video', src: 'assets/video/gripper-fsr-test.mp4', poster: 'assets/img/gripper-fsr-test-poster.jpg', cap: 'Reading FlexiForce pressure-sensor data' },
        { src: 'assets/img/gripper/poster.jpg', cap: 'Research poster: pneumatic soft gripper for fruit harvesting' }
      ],
      docs: [{ src: 'assets/docs/Soft_Gripper_Research_Poster.pdf', label: 'Research poster (PDF)' }]
    },
    {
      id: 'frc', cover: 'assets/img/frc/robot.jpg', thumb: 'assets/img/frc/robot.jpg', logo: 'assets/img/logos/northwood.png', group: 'Competitions', title: 'FRC Robot: Mechanical Lead & Autonomous Gyro-Drive', org: 'Northwood School FRC Team', date: '2024',
      cat: 'Robotics, Controls', badge: '3rd, South Florida Regional',
      context: 'FRC robots drift in the 15-second autonomous period; the team had no experienced programmer.',
      roleText: 'Mechanical Lead on the team; also taught myself Java and wrote the gyro-drive autonomous routine that self-corrects heading.',
      result: '3rd at South Florida Regional and 4th at NY Tech Valley Regional (2024).',
      tools: ['Java', 'WPILib', 'Gyro control', 'Mechanical build'],
      media: [
        { src: 'assets/img/frc/robot.jpg', cap: 'Our competition robot in the pits' },
        { type: 'video', src: 'assets/video/frc-1.mp4', poster: 'assets/img/frc-1-poster.jpg', cap: 'Robot in action, clip 1' },
        { type: 'video', src: 'assets/video/frc-2.mp4', poster: 'assets/img/frc-2-poster.jpg', cap: 'Robot in action, clip 2' },
        { type: 'video', src: 'assets/video/frc-3.mp4', poster: 'assets/img/frc-3-poster.jpg', cap: 'Robot in action, clip 3' },
        { type: 'video', src: 'assets/video/frc-4.mp4', poster: 'assets/img/frc-4-poster.jpg', cap: 'Robot climbing the ramp' },
        { type: 'video', src: 'assets/video/frc-programming.mp4', poster: 'assets/img/frc-programming-poster.jpg', cap: 'Learning to program and debug the drive code' }
      ]
    },
    {
      id: 'adirondack', logo: 'assets/img/logos/northwood.png', group: 'Earlier Work', title: 'Modernist Adirondack Home: Full CAD House Plan', org: 'Northwood School', date: 'March – May 2024',
      cat: 'Architectural CAD',
      context: 'Design a complete three-storey home from scratch using CAD only.',
      roleText: 'Independently produced dimensioned floor plans, a 3D model with interiors, section views and a cardboard scale model.',
      result: 'Complete architectural CAD package plus physical scale prototype.',
      tools: ['SketchUp', 'Floor plans', '3D modeling', 'Prototyping'],
      media: [
        { src: 'assets/img/adirondack5.jpg', cap: 'Complete home, isometric' },
        { src: 'assets/img/adirondack.jpg', cap: 'Floor plan' },
        { src: 'assets/img/adirondack4.jpg', cap: 'Floor 1, isometric' },
        { src: 'assets/img/adirondack1.jpg', cap: 'Cross-section, floor 2' },
        { src: 'assets/img/adirondack6.jpg', cap: 'Rapid cardboard scale model' }
      ]
    },
    {
      id: 'studyunit', cover: 'assets/img/studyunit/render-1.jpg', logo: 'assets/img/logos/kgv.png', group: 'Earlier Work', title: 'Portable Study Unit: Electronic Product Design', org: 'King George V School (IGCSE DT)', date: '2023',
      cat: 'Product Design, Electronics', badge: 'Highest in Asia, IGCSE DT',
      context: 'Small Hong Kong homes make it hard for students and remote workers to keep an organised, ventilated workspace.',
      roleText: 'Ran the full design process: client research, three design concepts (a bench-to-table convertible, a ladder-style organiser and a compact unit), CAD, engineering drawings, electronics (LDR, thermistor, cooling fan) and manufacture. The compact concept became the final design.',
      result: 'Built and evaluated a working prototype; highest IGCSE Design Technology mark in Asia.',
      tools: ['CAD', 'Electronics', 'Engineering drawings', 'Manufacturing'],
      media: [
        { src: 'assets/img/studyunit/render-1.jpg', cap: 'Final design, rendered on a bedroom desk' },
        { src: 'assets/img/studyunit/render-2.jpg', cap: 'Final design with the laptop stand raised' },
        { type: 'video', src: 'assets/video/studyunit-bench-to-table.mp4', poster: 'assets/img/studyunit-bench-to-table-poster.jpg', cap: 'Concept 1: bench-to-table mechanism' },
        { type: 'video', src: 'assets/video/studyunit-ladder.mp4', poster: 'assets/img/studyunit-ladder-poster.jpg', cap: 'Concept 2: ladder-style organiser' },
        { type: 'video', src: 'assets/video/studyunit-idea3.mp4', poster: 'assets/img/studyunit-idea3-poster.jpg', cap: 'Concept 3: compact unit, developed into the final design' },
        { src: 'assets/img/studyunit/idea3-render.jpg', cap: 'Concept 3 render' },
        { src: 'assets/img/studyunit/idea3-top.jpg', cap: 'Concept 3, top view' },
        { src: 'assets/img/studyunit/sketch-a.jpg', cap: 'Orthographic sketches, first concept direction' },
        { src: 'assets/img/studyunit/sketch-b.jpg', cap: 'Orthographic sketches, second concept direction' },
        { src: 'assets/img/studyunit/side-drawers.jpg', cap: 'Early model with side drawers and laptop stand' },
        { src: 'assets/img/studyunit/ladder-model.jpg', cap: 'Concept 2 model: ladder-style organiser' },
        { src: 'assets/img/studyunit/ladder-trays.jpg', cap: 'Concept 2 with pull-out trays' },
        { src: 'assets/img/studyunit/development.jpg', cap: 'Developing the compact unit: lid, fans and display' },
        { src: 'assets/img/studyunit/lid-detail.jpg', cap: 'Lid hinge and storage detail' },
        { src: 'assets/img/studyunit/stand-linkage.jpg', cap: 'Laptop-stand linkage mechanism' },
        { src: 'assets/img/studyunit/exploded.jpg', cap: 'Exploded assembly' },
        { src: 'assets/img/studyunit/top-fans.jpg', cap: 'Top view with ventilation fans' },
        { src: 'assets/img/studyunit/final-keyboard.jpg', cap: 'Final model with keyboard' },
        { src: 'assets/img/studyunit/final-laptop.jpg', cap: 'Final model with laptop on the stand' },
        { src: 'assets/img/studyunit-2.jpg', cap: 'Card scale model with drawers & laptop stand' },
        { src: 'assets/img/studyunit-1.jpg', cap: 'Scale model tested on a home desk' }
      ],
      pdf: 'pdfs/dtneaslides.pdf'
    },
    {
      id: 'mekong', logo: 'assets/img/logos/northwood.png', group: 'Earlier Work', title: 'Mekong River Conflict: A Game-Theory Analysis', org: 'Research paper', date: '2023 – 2024',
      cat: 'Research, Mathematics',
      context: 'Six nations share the Mekong; upstream dams give China leverage. Is cooperation or unilateral action the rational strategy?',
      roleText: 'Wrote a research paper modeling the conflict with a two-player payoff matrix and four game variations, including incomplete information.',
      result: 'Completed paper and presentation on cooperation, payoffs and decision-making.',
      tools: ['Game theory', 'Payoff matrices', 'Research writing'],
      media: [{ src: 'assets/img/mekong/slide-1.jpg', cap: 'Presentation title slide' }], pdf: 'pdfs/gametheory_slides.pdf'
    },
    {
      id: 'truss', logo: 'assets/img/logos/northwood.png', group: 'Earlier Work', title: 'Popsicle Warren Truss Bridge', org: 'Northwood School', date: '2024',
      cat: 'Structural Engineering',
      context: 'Maximise load capacity of a popsicle-stick bridge on a fixed materials budget.',
      roleText: 'Chose a Warren truss in simulation, hand-analysed it (moments, method of joints), then built and load-tested it.',
      result: 'Held 40 lbs before failure.',
      metrics: [{ n: '40 lbs', l: 'held before failure' }],
      tools: ['Truss simulation', 'Hand calculations', 'SketchUp'],
      media: [
        { src: 'assets/img/truss/cad.jpg', cap: 'Truss bridge CAD model across two abutments' },
        { src: 'assets/img/truss/report-cover.jpg', cap: 'Engineering report: cost-effective popsicle truss' }
      ],
      docs: [{ src: 'assets/docs/Truss_Bridge_Engineering_Report.pdf', label: 'Engineering report (PDF)' }]
    },

  ],

  /* ---------------- EDUCATION ---------------- */
  education: [
    {
      school: 'Georgia Institute of Technology', place: 'Atlanta, GA', date: 'Expected May 2029',
      degree: 'B.S. Industrial & Systems Engineering (#1 IE program, U.S. News); concentration in Supply Chain Engineering, minor in Robotics',
      notes: 'Sophomore standing. Member of IISE and SCLO; VIP: Intelligent Robotics for Assembly & Design',
      logo: 'assets/img/logos/gatech.png'
    },
    {
      school: 'Stamford American School', place: 'Hong Kong', date: '2024 – 2026',
      degree: 'IB Diploma, Valedictorian',
      notes: 'IB 45/45 (perfect score, top 0.2% globally)',
      logo: 'assets/img/logos/stamford.png'
    },
    {
      school: 'Northwood School', place: 'Lake Placid, NY', date: '2023 – 2024',
      degree: 'AP Program, ranked 1st, 4.0 unweighted GPA',
      notes: 'Student-athlete soccer scholarship, Cum Laude Society, Dean\u2019s List; FRC Robotics Team 6300',
      logo: 'assets/img/logos/northwood.png'
    },
    {
      school: 'King George V School', place: 'Hong Kong', date: '2018 – 2023',
      degree: 'IGCSE: top 4 of 250, all A*/9s in 10 subjects',
      notes: 'Highest in Asia, IGCSE Design Technology; Speech Day awards in DT, Spanish, English and History',
      logo: 'assets/img/logos/kgv.png'
    }
  ],

  /* ---------------- CERTIFICATIONS ---------------- */
  certifications: [
    { t: 'Siemens Smart Manufacturing Certification', s: 'VNIT Nagpur / Siemens / 3D Engineering Automation LLP', st: 'Earned' },
    { t: 'Lean Six Sigma Yellow Belt', s: 'DMAIC, 7 wastes (Sparen & Gewinn Consulting, August 2026)', st: 'Earned', doc: 'assets/docs/Lean_Six_Sigma_Yellow_Belt.pdf' },
    { t: 'IEEE SSCS Micro-Controller Proficiency Certificate', s: 'IEEE Solid-State Circuits Society', st: 'Earned' },
    { t: 'ModelSim 1: Introduction to Engineering Design', s: 'MathWorks (edX), MATLAB & Simulink drone simulation', st: 'Earned', doc: 'https://courses.edx.org/certificates/bc5e0731233443808bd3f448f92fc9e1' },
    { t: 'Semiconductors for Beginners', s: 'National University of Singapore (edX): crystal lattices, bandgaps, semiconductors and solar cells', st: 'Earned', doc: 'https://courses.edx.org/certificates/9c01e49f2d8d4e29915d61f5ca962000' },
    { t: 'Intro to SQL', s: 'Kaggle Learn (December 2026)', st: 'Earned', doc: 'assets/docs/Kaggle_Intro_to_SQL.jpg' },
    { t: 'SolidWorks CSWA & CSWP', s: 'Dassault Systèmes', st: 'In progress' }
  ],

  /* ---------------- SKILLS ---------------- */
  skills: [
    { h: 'Supply Chain & Analytics', items: ['Demand planning', 'Forecasting & backtesting', 'Inventory optimization (newsvendor)', 'Sourcing strategy', 'Monte Carlo simulation', 'ERP / WMS, RFID, GS1', 'Excel (PivotTables), Power BI', 'Python (Pandas), SQL', 'KPI dashboards, Figma, D3/Recharts'] },
    { h: 'Process Excellence', items: ['Lean Six Sigma (DMAIC)', 'Continuous improvement', 'Bottleneck analysis', 'SOPs & standard work', 'Process simulation', 'Metrology (Zeiss COMET)'] },
    { h: 'CAD / CAM / CAE & Fabrication', items: ['Siemens NX, Simcenter 3D (FEA)', 'Tecnomatix', 'SolidWorks (Flow Simulation)', 'Fusion 360, Onshape', 'RobotStudio', 'CNC, EDM machining', 'ABB arc welding', 'Laser cutting, 3D printing'] },
    { h: 'Robotics & Electronics', items: ['ABB RAPID', 'KUKA / Fanuc cobots', 'Otto AMRs', 'NVIDIA Isaac Sim (learning)', 'Rhino / Grasshopper (learning)', 'Arduino (C++)', 'Soldering & wiring', 'Pneumatics', 'Soft robotics (silicone casting)', 'Force & tactile sensing (FSR, capacitive)', 'Servo & tendon actuation'] },
    { h: 'Programming & AI', items: ['Python, Java, C++', 'MATLAB / Simulink', 'M & G-code', 'Next.js / React / TypeScript', 'Node.js, REST APIs, MongoDB', 'Vercel', 'Cursor, Claude Code, Codex', 'Wispr Flow'] },
    { h: 'Languages', items: ['English (native)', 'Konkani (native)', 'Spanish (intermediate, B2+)', 'Hindi (intermediate)', 'Mandarin (basic)', 'German (basic)'] }
  ],

  /* ---------------- EARLIER HONORS (from previous site) ---------------- */
  honors: [
    { l: 'NYAS, 2024', t: 'Winner, Wearable Tech Challenge', s: '1st of 170 global teams' },
    { l: 'NYAS, 2025', t: 'Top 10, Living in Extremes', s: 'Top 10 of 170 teams' },
    { l: 'NYAS, 2022', t: 'Runner-Up, Green Redesign', s: 'IoT & 5G smart closed-loop farm' },
    { l: 'HKAGE, 2025', t: 'Top 50 HK Youth STEAM Talent', s: 'Hong Kong Academy for Gifted Education', doc: 'assets/docs/HKAGE_Top50_STEAM_Talent.pdf' },
    { l: 'IGCSE, 2023', t: 'Highest in Asia, Design Technology', s: 'King George V School' },
    { l: 'ATF, U14', t: 'Ranked 89th in Asia, tennis', s: 'Asian Tennis Federation U14 rankings; Hong Kong national squad' }
  ]
};
