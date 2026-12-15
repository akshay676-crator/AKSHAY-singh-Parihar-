(() => {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const themeButton = document.querySelector('.theme-toggle');
  const motionButton = document.querySelector('.motion-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const dialog = document.querySelector('#project-dialog');
  const profileDialog = document.querySelector('#profile-dialog');
  const chatDialog = document.querySelector('#chat-dialog');
  const projects = {
    amar: {
      title: 'AMAR', category: 'ENVIRONMENTAL INTELLIGENCE / LONG-TERM VISION', overline: '01 / COMPANY & DIRECTION',
      description: 'AMAR is an environmental intelligence platform being built around the wildfire lifecycle. The vision spans risk, detection, prediction, action and recovery.',
      slides: [
        ['The long view', 'AMAR is a solo-founded environmental intelligence company. Its long-term direction covers wildfire risk, detection, prediction, response and recovery.', 'assets/earth-observation.svg', 'A connected view of Earth / illustrative artwork'],
        ['A lifecycle, not a single alert', 'Risk and early signals matter, but so do the decisions that follow detection and the work after a fire. AMAR’s lifecycle is a long-term vision, not a claim that every stage is available today.', 'scene:lifecycle', 'Risk → detection → response → recovery / long-term vision'],
        ['Start focused with Groot', 'The first Groot scope grew too broad, so it was scrapped and rebuilt leaner. Groot is the focused flagship product and the first working step in the wider AMAR direction.', 'assets/groot-observation.svg', 'Groot satellite detection view / illustrative, not live telemetry'],
        ['Building with discipline', 'AMAR is being developed one focused capability at a time. Accelerator applications to Y Combinator (Winter 2027) and Techstars are in progress; neither is an acceptance or endorsement.', 'scene:roadmap', 'A staged product path / proposed sequence']
      ]
    },
    groot: {
      title: 'Groot', category: 'SATELLITE WILDFIRE DETECTION / LIVE MVP', overline: '02 / PRODUCT & PIPELINE',
      description: 'A live detection-and-monitoring MVP. Today it works with NASA FIRMS satellite detections and a hand-weighted scoring formula.',
      slides: [
        ['From satellite feed to map', 'Groot pulls live detections from NASA FIRMS and shows them in an interactive Leaflet dashboard deployed on Vercel. Its current job is detection and monitoring.', 'assets/groot-observation.svg', 'Satellite observations mapped for review / illustrative view'],
        ['How an alert is scored today', 'A hand-weighted formula assigns scores to detections to flag likely wildfires. The weights are manually set; there is no trained classifier in the current scoring step.', 'scene:score', 'Current path: detection → hand-weighted score → map alert'],
        ['The honest boundary', 'This is a working MVP, not yet an autonomous analyst. Scores can help surface detections, but should not be described as model-verified fire truth.', 'scene:review', 'Human review remains part of the current interpretation'],
        ['The intended next system', 'The future direction is continuous ingestion across multiple nodes and a trained model that can better separate likely fires from noise. These are planned capabilities, not shipped features.', 'scene:network', 'Multi-node ingestion and trained filtering / proposed'],
        ['From dashboard to analyst', 'The longer-term goal is for an analyst layer to report findings proactively instead of requiring someone to watch a dashboard. Groot is early stage, with customer discovery underway and no paying users yet.', 'scene:report', 'Autonomous reporting / future direction']
      ]
    },
    nexus: {
      title: 'Nexus', category: 'STUDENT COMMUNITY / COMMUNITY BUILDING', overline: '03 / PEOPLE & INITIATIVE',
      description: 'A student community Akshay founded and leads as Founder and President.',
      slides: [
        ['A student community', 'Nexus is a student community founded and led by Akshay, who serves as Founder and President.', 'scene:community', 'A community is made of people and connections'],
        ['Leadership through initiative', 'Starting and leading Nexus adds a people-facing dimension to a portfolio otherwise centered on engineering and product work.', 'scene:collaboration', 'Community building / conceptual illustration'],
        ['Room to grow the story', 'The supplied materials do not list programs, membership numbers or outcomes. This page keeps the claims grounded and leaves space to add verified community details later.', 'scene:community-note', 'No membership or outcome figures are claimed']
      ]
    },
    lungwell: {
      title: 'Lungwell', category: 'SMOKING CESSATION / CONCEPT STAGE', overline: '04 / CARE BETWEEN VISITS',
      description: 'A concept for helping a doctor and patient see smoking patterns between appointments and adjust a quit plan in time.',
      slides: [
        ['Care between appointments', 'Many smoking apps count use but stop short of connecting that pattern to care. Lungwell asks whether a clinician could see usage between visits and adjust a quit plan sooner.', 'scene:care', 'Patient and clinician in a continuous care loop / concept'],
        ['Make tracking fit real life', 'The concept includes cigarettes, bidis and loose sticks so the experience can reflect different tobacco habits. Any tracking detail is a proposed product design, not a built feature.', 'scene:tracking', 'A flexible record of use / proposed interface'],
        ['Start by listening', 'Lungwell is at concept stage; nothing has been built. The first proposed step is short interviews with doctors to learn whether they would use this kind of between-visit context.', 'scene:interview', 'Doctor interviews before implementation'],
        ['Support, not judgement', 'The idea is to support a quit conversation with a care team, not to shame someone for their use. The supplied brief frames doctor oversight as central to the concept.', 'scene:support', 'A supportive care conversation / illustrative'],
        ['Careful health claims', 'Lungwell does not claim a safe smoking limit or assign a damage score to each cigarette. Ayurveda and lifestyle support are described as complementary, not as a way to repair harm.', 'scene:guardrails', 'Evidence and clinical guidance stay in view']
      ]
    },
    kyn: {
      title: 'KYN Write', category: 'HANDWRITING / ASSIGNMENT OPERATIONS PLATFORM', overline: '05 / CUSTOMER-TO-DELIVERY SYSTEM',
      description: 'A connected platform concept for the full assignment journey, from customer onboarding through payment, handwriting production and delivery.',
      slides: [
        ['One connected flow', 'KYN Write is designed to connect customers, administrators and handwriting-machine operations in one platform. The intended journey covers onboarding, assignment handling, payment, production and delivery.', 'scene:overview', 'Customer, platform and production / concept architecture'],
        ['Customer onboarding', 'Customer and order management sit at the start of the workflow. Secure PDF, image and handwriting-sample uploads are proposed to give the operations team the information needed to prepare an order.', 'scene:onboarding', 'Customer details and uploaded order materials / proposed flow'],
        ['Assignment to production queue', 'The platform concept includes automated scheduling, queue management and delivery estimates. A small assignment-drafting model is part of the same KYN Write idea, rather than a separate portfolio project.', 'scene:queue', 'Assignment request → queue → scheduled production'],
        ['Handwriting-machine operations', 'A Python-based integration is proposed to connect software orders with handwriting-machine operations. Production monitoring and quality-control management are included in the brief.', 'scene:machine', 'Software workflow linked to handwriting hardware / proposed'],
        ['Payment, updates and delivery', 'The design includes online payment processing, transaction tracking and automated order and delivery notifications through WhatsApp Business. Feedback and service tracking close the customer loop.', 'scene:delivery', 'Payment → status updates → delivery → feedback'],
        ['Operations and business view', 'Financial and operational dashboards are part of the proposed platform, alongside marketing campaign and PR management. These are planned system capabilities, not claims of a live service.', 'scene:operations', 'Operations visibility / platform concept'],
        ['Proposed technology', 'The document proposes Next.js, React and TypeScript with Python, FastAPI and REST APIs; Supabase/PostgreSQL and Google OAuth; OpenAI API assistance; file uploads, payments and WhatsApp Business.', 'scene:technology', 'Proposed stack and integrations'],
        ['What is documented', 'The project brief defines a product and operating workflow. It does not establish a deployed platform, live customer base, payment volume or production outcomes.', 'scene:status', 'Concept details shown; implementation status not asserted']
      ]
    }
  };
  const profileNotes = {
    more: [
      ['Builder, not just an idea person', 'I like moving from a big possibility to something concrete: writing code, making product calls and learning from a real first version. I am comfortable rethinking work when the scope stops serving the problem.', 'scene:overview', 'Ideas become useful when people, product and execution connect'],
      ['How I’m learning to work', 'My instinct is to explore widely. The discipline I’m building is to finish the useful, focused slice before adding the next layer. Groot’s rebuild is one example of that lesson.', 'scene:roadmap', 'A focused build loop: make, learn, improve'],
      ['A wide set of questions', 'Climate, space, healthcare and frontier physics all interest me. I’m drawn to places where engineering can meet a practical human or environmental need.', 'scene:lifecycle', 'Curiosity across environmental and human systems'],
      ['Where I am now', 'I’m a second-year Computer Science and Engineering student at SRM University Sonipat, building AMAR while learning across engineering, product and business. I have attended the India AI Summit and startup and entrepreneurship summits.', 'scene:technology', 'Engineering, product and business / learning in progress']
    ],
    space: [
      ['Space & climate', 'I’m interested in how satellite observations and remote sensing can help people understand a changing planet. Groot is my current hands-on connection to that question.', 'assets/earth-observation.svg', 'Satellite view of a living planet / illustration'],
      ['A practical question', 'How can raw environmental signals become information that a person or agency can act on? The question guides the work; it is not a claim that every step is solved.', 'scene:lifecycle', 'From environmental signal to useful response']
    ],
    health: [
      ['Healthcare', 'I’m curious about useful, careful technology in healthcare. Lungwell is a concept about continuity between a patient’s visit and the rest of their week.', 'scene:care', 'Continuity between appointments / concept'],
      ['Respect the evidence', 'The Lungwell brief calls for doctor interviews before building. It also avoids unsupported safe-limit or per-cigarette damage claims.', 'scene:guardrails', 'Support with careful health claims']
    ],
    physics: [
      ['Frontier physics', 'I enjoy following fundamental ideas and asking where their applications may reach into everyday life. This is a personal interest, not a claim of completed research.', 'scene:technology', 'Following ideas toward possible applications']
    ]
  };

  document.querySelector('#year').textContent = new Date().getFullYear();

  const storedTheme = localStorage.getItem('asp-theme');
  if (storedTheme === 'light') body.classList.add('light');
  const setThemeLabel = () => themeButton.setAttribute('aria-label', body.classList.contains('light') ? 'Switch to dark theme' : 'Switch to light theme');
  setThemeLabel();
  themeButton.addEventListener('click', () => {
    body.classList.toggle('light');
    localStorage.setItem('asp-theme', body.classList.contains('light') ? 'light' : 'dark');
    setThemeLabel();
  });

  const motionOff = localStorage.getItem('asp-motion') === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (motionOff) body.classList.add('motion-off');
  const setMotionLabel = () => {
    const off = body.classList.contains('motion-off');
    motionButton.setAttribute('aria-pressed', String(off));
    motionButton.setAttribute('aria-label', off ? 'Enable decorative motion' : 'Disable decorative motion');
    motionButton.title = off ? 'Enable motion' : 'Disable motion';
  };
  setMotionLabel();
  motionButton.addEventListener('click', () => {
    body.classList.toggle('motion-off');
    localStorage.setItem('asp-motion', body.classList.contains('motion-off') ? 'off' : 'on');
    setMotionLabel();
    if (!body.classList.contains('motion-off')) revealAll();
  });

  function closeMenu() {
    mobileNav.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    mobileNav.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 700) closeMenu(); });

  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 12), { passive: true });

  const revealItems = [...document.querySelectorAll('.reveal')];
  const revealAll = () => revealItems.forEach(item => item.classList.add('is-visible'));
  if (body.classList.contains('motion-off') || !('IntersectionObserver' in window)) revealAll();
  else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach(item => observer.observe(item));
  }

  let projectSlide = 0;
  let profileSlide = 0;
  let activeProject = null;

  const sceneArt = {
    lifecycle: `<g fill="none" stroke="#5b8290" stroke-width="2"><circle cx="316" cy="252" r="148" stroke-opacity=".22"/><circle cx="316" cy="252" r="105" stroke-opacity=".13" stroke-dasharray="4 9"/><path d="M186 179Q248 92 342 120T447 218Q463 308 383 371T233 347Q153 286 186 179Z" stroke="#7ad3c2" stroke-opacity=".55"/><path d="M191 182 267 127l101-5 79 89 11 94-85 66-133-24-50-65z" stroke="#a4c9b7" stroke-opacity=".34"/></g><g fill="#eaf5ee"><circle cx="186" cy="179" r="7"/><circle cx="267" cy="127" r="7"/><circle cx="368" cy="122" r="7"/><circle cx="447" cy="218" r="7"/><circle cx="383" cy="371" r="7"/></g><g fill="#8ed1c3" font-family="monospace" font-size="10" letter-spacing="1"><text x="145" y="162">RISK</text><text x="239" y="104">DETECT</text><text x="349" y="95">LEARN</text><text x="456" y="212">ACT</text><text x="385" y="397">RECOVER</text></g><circle cx="316" cy="252" r="42" fill="#132b34" stroke="#8ed1c3" stroke-opacity=".6"/><text x="316" y="249" fill="#eef5f4" text-anchor="middle" font-family="sans-serif" font-size="11">ENVIRONMENT</text><text x="316" y="266" fill="#91b5bd" text-anchor="middle" font-family="monospace" font-size="8">INTELLIGENCE</text>`,
    roadmap: `<path d="M94 280H545" stroke="#567984" stroke-width="2"/><g font-family="monospace" font-size="9" text-anchor="middle"><circle cx="119" cy="280" r="14" fill="#94dfd0"/><circle cx="254" cy="280" r="14" fill="#4f8e8f"/><circle cx="389" cy="280" r="14" fill="#3c6471"/><circle cx="523" cy="280" r="14" fill="#2a4653"/><text x="119" y="236" fill="#edf5f1">FOCUS</text><text x="254" y="236" fill="#c1d4d1">BUILD</text><text x="389" y="236" fill="#a6bbc0">LEARN</text><text x="523" y="236" fill="#91a6ad">EXPAND</text><text x="119" y="321" fill="#9db7b7">Groot MVP</text><text x="254" y="321" fill="#8ca9ad">focused pipeline</text><text x="389" y="321" fill="#8199a1">validate needs</text><text x="523" y="321" fill="#738992">long-term vision</text></g><path d="M119 280v-74h125v74m10 0v-98h125v98m10 0v-74h125v74" fill="none" stroke="#8ed1c3" stroke-opacity=".14"/>`,
    score: `<g fill="none" stroke="#7197a0"><path d="M68 150q105-70 196 4t186 7q64-38 135-8M61 187q102-57 192 7t185 5q74-31 142 0M65 226q99-46 186 9t191 4q75-20 135 7M76 266q80-32 165 9t191 10q86-5 131 16" stroke-opacity=".2"/></g><g><rect x="75" y="345" width="126" height="66" rx="5" fill="#12232a" stroke="#456771"/><rect x="257" y="345" width="126" height="66" rx="5" fill="#142a2f" stroke="#6db2a9"/><rect x="439" y="345" width="126" height="66" rx="5" fill="#19292a" stroke="#ba815a"/><text x="138" y="373" fill="#d4e3e1" text-anchor="middle" font-size="10" font-family="monospace">NASA FIRMS</text><text x="138" y="391" fill="#8ca8ad" text-anchor="middle" font-size="8" font-family="monospace">DETECTIONS</text><text x="320" y="373" fill="#d4e3e1" text-anchor="middle" font-size="10" font-family="monospace">MANUAL WEIGHTS</text><text x="320" y="391" fill="#8ca8ad" text-anchor="middle" font-size="8" font-family="monospace">CURRENT SCORING</text><text x="502" y="373" fill="#f1d8bd" text-anchor="middle" font-size="10" font-family="monospace">MAP ALERT</text><text x="502" y="391" fill="#b5a18c" text-anchor="middle" font-size="8" font-family="monospace">REVIEW SIGNAL</text><path d="M202 378h53m128 0h53" stroke="#91c9bb" stroke-width="2"/><path d="m248 372 8 6-8 6m128-12 8 6-8 6" fill="none" stroke="#91c9bb" stroke-width="2"/></g><text x="320" y="105" fill="#d8e5e4" text-anchor="middle" font-size="13" font-family="sans-serif">A transparent, rule-based path</text>`,
    review: `<g fill="none" stroke="#849b91" stroke-opacity=".2"><path d="M32 105q104-45 178 15t190 5q98-43 202 9M23 152q107-33 180 17t196 4q103-30 194 14M16 212q100-28 185 17t189 9q109-22 205 17M25 277q101-22 178 21t194 10q107-13 194 22"/><path d="M116 40q-38 98-5 179t-3 205m374-380q-41 91-7 186t8 211"/></g><rect x="355" y="117" width="188" height="258" rx="9" fill="#111d23" stroke="#506e75"/><text x="379" y="153" fill="#8fd4c5" font-family="monospace" font-size="9">REVIEW LAYER</text><text x="379" y="192" fill="#e9f0ee" font-family="sans-serif" font-size="17">A signal is a start.</text><path d="M379 212h136" stroke="#3e5961"/><g fill="#a9bac0" font-family="sans-serif" font-size="11"><text x="379" y="248">Check context</text><text x="379" y="283">Compare detections</text><text x="379" y="318">Decide what to do</text></g><g fill="#78cdbc"><circle cx="365" cy="244" r="3"/><circle cx="365" cy="279" r="3"/><circle cx="365" cy="314" r="3"/></g><text x="78" y="383" fill="#9fb4b2" font-family="monospace" font-size="9">ALERT SCORE ≠ CONFIRMED FIRE</text>`,
    network: `<g fill="none" stroke="#5b9093" stroke-opacity=".57" stroke-width="1.5"><path d="M130 166 260 126 378 164 487 116M130 166 201 282 331 247 487 116M201 282 310 376 433 305 331 247M378 164 433 305M260 126 331 247 310 376M130 166 98 356 201 282M487 116 528 240 433 305"/></g><g fill="#bde6d5" stroke="#172d32" stroke-width="5"><circle cx="130" cy="166" r="10"/><circle cx="260" cy="126" r="10"/><circle cx="378" cy="164" r="10"/><circle cx="487" cy="116" r="10"/><circle cx="201" cy="282" r="10"/><circle cx="331" cy="247" r="13"/><circle cx="433" cy="305" r="10"/><circle cx="310" cy="376" r="10"/><circle cx="98" cy="356" r="8"/><circle cx="528" cy="240" r="8"/></g><text x="320" y="443" fill="#9ab1b2" text-anchor="middle" font-family="monospace" font-size="10">DISTRIBUTED INGESTION / FUTURE DIRECTION</text>`,
    report: `<rect x="112" y="92" width="416" height="315" rx="9" fill="#101d23" stroke="#4e6b73"/><text x="146" y="135" fill="#85cebd" font-family="monospace" font-size="9">FUTURE ANALYST / CONCEPT</text><text x="146" y="183" fill="#eff5f3" font-family="sans-serif" font-size="22">A finding worth a look</text><path d="M146 203h344" stroke="#314952"/><circle cx="159" cy="246" r="10" fill="#f0a06d" fill-opacity=".2" stroke="#ecad78"/><text x="184" y="243" fill="#e5eeea" font-family="sans-serif" font-size="12">New detection cluster</text><text x="184" y="263" fill="#9eb2b6" font-family="sans-serif" font-size="10">Context summary would appear here</text><rect x="146" y="301" width="147" height="36" rx="4" fill="#173039" stroke="#597982"/><text x="219" y="324" text-anchor="middle" fill="#b8d3d0" font-family="monospace" font-size="9">REVIEW DETAILS</text><text x="146" y="376" fill="#7f9aa1" font-family="monospace" font-size="8">ILLUSTRATIVE FUTURE INTERFACE · NOT SHIPPED</text>`,
    community: `<g stroke="#527b7f" stroke-width="1.5" opacity=".8"><path d="M319 245 177 147m142 98 94-123m-94 123 151 84m-151-84-112 143m112-143 13 171m181-171-43-164M177 147l81 264m-81-264 245 157m-245-157 52 176m194-333-63 185m63-185 43 320"/></g><g fill="#142b31" stroke="#91d5c6" stroke-width="2"><circle cx="319" cy="245" r="34"/><circle cx="177" cy="147" r="19"/><circle cx="413" cy="122" r="19"/><circle cx="470" cy="329" r="19"/><circle cx="207" cy="386" r="19"/><circle cx="332" cy="416" r="19"/><circle cx="457" cy="279" r="15"/><circle cx="229" cy="323" r="15"/></g><text x="319" y="250" text-anchor="middle" fill="#edf4f1" font-family="sans-serif" font-size="11">NEXUS</text><g fill="#9bb9b8" font-family="monospace" font-size="8"><text x="137" y="111">STUDENT</text><text x="396" y="88">IDEAS</text><text x="471" y="365">COMMUNITY</text></g>`,
    collaboration: `<circle cx="320" cy="250" r="144" fill="none" stroke="#618a8a" stroke-opacity=".25"/><circle cx="320" cy="250" r="94" fill="none" stroke="#618a8a" stroke-opacity=".22" stroke-dasharray="3 7"/><g fill="#10232a" stroke="#88cbbb" stroke-width="2"><circle cx="320" cy="118" r="31"/><circle cx="204" cy="316" r="31"/><circle cx="436" cy="316" r="31"/></g><g fill="#e3eeea" font-family="monospace" font-size="8" text-anchor="middle"><text x="320" y="121">LEARN</text><text x="204" y="319">BUILD</text><text x="436" y="319">SHARE</text></g><path d="M292 144 224 288m124-144 68 144m-182 39h171" stroke="#77b5a9" stroke-opacity=".55" stroke-width="2"/><text x="320" y="251" text-anchor="middle" fill="#e5efec" font-family="sans-serif" font-size="12">A student-led</text><text x="320" y="270" text-anchor="middle" fill="#a5c4bd" font-family="sans-serif" font-size="12">community</text>`,
    care: `<rect x="92" y="82" width="456" height="335" rx="10" fill="#101d24" stroke="#3b5961"/><rect x="118" y="107" width="154" height="286" rx="19" fill="#091219" stroke="#6f8588" stroke-width="2"/><rect x="129" y="125" width="132" height="249" rx="12" fill="#142930"/><text x="145" y="154" fill="#82cfc0" font-family="monospace" font-size="8">LUNGWELL / CONCEPT</text><text x="145" y="192" fill="#edf4f1" font-family="sans-serif" font-size="14">Your week,</text><text x="145" y="211" fill="#edf4f1" font-family="sans-serif" font-size="14">in context.</text><path d="M145 260q18-14 29 5t25-13 25 12" fill="none" stroke="#89d2bf" stroke-width="2"/><text x="145" y="302" fill="#99b2b6" font-family="monospace" font-size="8">SHARE WITH YOUR</text><text x="145" y="316" fill="#99b2b6" font-family="monospace" font-size="8">CARE TEAM</text><circle cx="394" cy="210" r="48" fill="#17343a" stroke="#73bcae"/><path d="M372 215q22-38 44 0m-34 8q12 14 24 0" fill="none" stroke="#c3e1d8" stroke-width="3" stroke-linecap="round"/><text x="394" y="284" text-anchor="middle" fill="#dce9e5" font-family="sans-serif" font-size="12">Doctor</text><path d="M274 235h60" stroke="#83c9b7" stroke-width="2"/><path d="m324 228 10 7-10 7" fill="none" stroke="#83c9b7" stroke-width="2"/><text x="320" y="360" text-anchor="middle" fill="#8da9ad" font-family="monospace" font-size="8">BETWEEN-VISIT SUPPORT / IDEA ONLY</text>`,
    tracking: `<rect x="82" y="92" width="476" height="322" rx="8" fill="#101d23" stroke="#47636b"/><text x="112" y="132" fill="#dce9e4" font-family="sans-serif" font-size="15">A clearer pattern, not a score</text><text x="112" y="154" fill="#91a9ab" font-family="monospace" font-size="8">CONCEPTUAL USAGE LOG · NO DATA SHOWN</text><path d="M126 330h369M126 208v122" stroke="#4a656c"/><path d="m130 300 51-29 51 13 52-48 52 22 52-36 51 22 53-35" fill="none" stroke="#7dc8b4" stroke-width="3"/><g fill="#d2eadf" stroke="#14302d" stroke-width="4"><circle cx="130" cy="300" r="6"/><circle cx="181" cy="271" r="6"/><circle cx="232" cy="284" r="6"/><circle cx="284" cy="236" r="6"/><circle cx="336" cy="258" r="6"/><circle cx="388" cy="222" r="6"/><circle cx="439" cy="244" r="6"/><circle cx="492" cy="209" r="6"/></g><g fill="#859fa4" font-family="monospace" font-size="8"><text x="124" y="353">USE TYPE</text><text x="245" y="353">PERSONAL PATTERN</text><text x="423" y="353">DOCTOR REVIEW</text></g><text x="320" y="390" text-anchor="middle" fill="#739096" font-family="monospace" font-size="8">PROPOSED INTERACTION — NOT A BUILT FEATURE</text>`,
    interview: `<rect x="78" y="99" width="226" height="279" rx="7" fill="#14252b" stroke="#55737a"/><text x="105" y="138" fill="#89d2be" font-family="monospace" font-size="8">DISCOVERY / DOCTORS</text><text x="105" y="184" fill="#edf3f0" font-family="sans-serif" font-size="17">Would this help</text><text x="105" y="207" fill="#edf3f0" font-family="sans-serif" font-size="17">between visits?</text><path d="M105 236h167" stroke="#3e5d64"/><text x="105" y="269" fill="#a7bec0" font-family="sans-serif" font-size="10">What context is useful?</text><text x="105" y="294" fill="#a7bec0" font-family="sans-serif" font-size="10">When would you respond?</text><text x="105" y="319" fill="#a7bec0" font-family="sans-serif" font-size="10">What should stay private?</text><path d="M330 180h180M330 250h142M330 320h164" stroke="#75bbaa" stroke-opacity=".45" stroke-width="2"/><circle cx="330" cy="180" r="5" fill="#9de0cc"/><circle cx="330" cy="250" r="5" fill="#9de0cc"/><circle cx="330" cy="320" r="5" fill="#9de0cc"/><text x="421" y="145" text-anchor="middle" fill="#b5c8c6" font-family="monospace" font-size="8">LISTEN → LEARN → DECIDE</text>`,
    support: `<rect x="86" y="94" width="468" height="320" rx="8" fill="#101d23" stroke="#45616a"/><text x="118" y="132" fill="#83caba" font-family="monospace" font-size="8">A SUPPORTIVE CONVERSATION</text><rect x="118" y="166" width="260" height="63" rx="14" fill="#1a3238"/><text x="139" y="192" fill="#e2eee9" font-family="sans-serif" font-size="12">What has felt difficult</text><text x="139" y="210" fill="#e2eee9" font-family="sans-serif" font-size="12">since we last spoke?</text><rect x="254" y="252" width="267" height="69" rx="14" fill="#233c40"/><text x="277" y="278" fill="#c7ddd5" font-family="sans-serif" font-size="11">Let’s adjust your plan</text><text x="277" y="298" fill="#c7ddd5" font-family="sans-serif" font-size="11">together, one step at a time.</text><text x="118" y="369" fill="#8da6a8" font-family="monospace" font-size="8">ILLUSTRATIVE COPY · NOT MEDICAL ADVICE</text>`,
    guardrails: `<g><rect x="69" y="123" width="220" height="105" rx="8" fill="#202b2c" stroke="#9e8362"/><rect x="350" y="123" width="220" height="105" rx="8" fill="#202b2c" stroke="#9e8362"/><text x="179" y="163" text-anchor="middle" fill="#e8dec9" font-family="monospace" font-size="10">NO SAFE LIMIT CLAIM</text><text x="179" y="189" text-anchor="middle" fill="#ad9a7e" font-family="sans-serif" font-size="10">No threshold presented as safe</text><text x="460" y="163" text-anchor="middle" fill="#e8dec9" font-family="monospace" font-size="10">NO DAMAGE SCORE</text><text x="460" y="189" text-anchor="middle" fill="#ad9a7e" font-family="sans-serif" font-size="10">No per-cigarette calculation</text><path d="M180 271h279" stroke="#75bbaa" stroke-width="2"/><circle cx="320" cy="271" r="28" fill="#152b30" stroke="#80cabb"/><text x="320" y="275" text-anchor="middle" fill="#d6e9e2" font-family="monospace" font-size="8">CARE</text><text x="320" y="340" text-anchor="middle" fill="#a9bfbd" font-family="sans-serif" font-size="12">Clinical conversation first</text><text x="320" y="364" text-anchor="middle" fill="#809a9e" font-family="monospace" font-size="8">COMPLEMENTARY SUPPORT ≠ REPAIR</text></g>`,
    overview: `<g><rect x="67" y="169" width="143" height="149" rx="8" fill="#14272d" stroke="#63838a"/><rect x="249" y="132" width="143" height="223" rx="8" fill="#152b30" stroke="#7cafa7"/><rect x="430" y="169" width="143" height="149" rx="8" fill="#172629" stroke="#8e9b83"/><text x="138" y="215" text-anchor="middle" fill="#dce8e3" font-family="sans-serif" font-size="14">CUSTOMER</text><text x="138" y="247" text-anchor="middle" fill="#9eb8b8" font-family="monospace" font-size="8">ORDER / FILES</text><text x="320" y="204" text-anchor="middle" fill="#dce8e3" font-family="sans-serif" font-size="14">KYN WRITE</text><text x="320" y="239" text-anchor="middle" fill="#9eb8b8" font-family="monospace" font-size="8">ONBOARD</text><text x="320" y="261" text-anchor="middle" fill="#9eb8b8" font-family="monospace" font-size="8">SCHEDULE</text><text x="320" y="283" text-anchor="middle" fill="#9eb8b8" font-family="monospace" font-size="8">TRACK</text><text x="501" y="215" text-anchor="middle" fill="#dce8e3" font-family="sans-serif" font-size="14">PRODUCTION</text><text x="501" y="247" text-anchor="middle" fill="#b5b8a5" font-family="monospace" font-size="8">HANDWRITING</text><path d="M210 243h39m143 0h38" stroke="#90c8b8" stroke-width="2"/><path d="m242 237 8 6-8 6m148-12 8 6-8 6" fill="none" stroke="#90c8b8" stroke-width="2"/><text x="320" y="403" text-anchor="middle" fill="#899fa2" font-family="monospace" font-size="8">PROPOSED PLATFORM SYSTEM</text></g>`,
    onboarding: `<rect x="73" y="98" width="273" height="325" rx="8" fill="#111e24" stroke="#4f6d73"/><text x="101" y="137" fill="#83d0bd" font-family="monospace" font-size="8">CUSTOMER / ORDER INTAKE</text><text x="101" y="177" fill="#e6efeb" font-family="sans-serif" font-size="17">Start with a clear brief</text><rect x="101" y="200" width="215" height="34" rx="4" fill="#192b31" stroke="#3d5960"/><text x="116" y="222" fill="#a4b8b8" font-family="sans-serif" font-size="10">Assignment details</text><rect x="101" y="247" width="215" height="63" rx="4" fill="#192b31" stroke="#3d5960" stroke-dasharray="4 4"/><path d="M208 263v25m-10-10 10 10 10-10" fill="none" stroke="#91cbbb" stroke-width="2"/><text x="208" y="302" text-anchor="middle" fill="#829da0" font-family="monospace" font-size="7">PDF · IMAGE · SAMPLE</text><path d="M373 159h126M373 239h152M373 319h100" stroke="#61848a" stroke-width="2"/><g fill="#152c31" stroke="#7fc1b3"><circle cx="373" cy="159" r="6"/><circle cx="373" cy="239" r="6"/><circle cx="373" cy="319" r="6"/></g><g fill="#bdd0cd" font-family="sans-serif" font-size="11"><text x="393" y="163">Create customer record</text><text x="393" y="243">Attach order materials</text><text x="393" y="323">Send to operations</text></g>`,
    queue: `<g fill="#111f25" stroke="#45636a"><rect x="70" y="111" width="153" height="294" rx="7"/><rect x="244" y="111" width="153" height="294" rx="7"/><rect x="418" y="111" width="153" height="294" rx="7"/></g><g font-family="monospace" font-size="8"><text x="93" y="145" fill="#86cdbd">NEW REQUEST</text><text x="267" y="145" fill="#9ab7b6">SCHEDULED</text><text x="441" y="145" fill="#c0b48e">IN PRODUCTION</text></g><g fill="#1b3036" stroke="#547078"><rect x="87" y="171" width="119" height="62" rx="4"/><rect x="87" y="246" width="119" height="62" rx="4"/><rect x="261" y="171" width="119" height="62" rx="4"/><rect x="435" y="171" width="119" height="62" rx="4"/></g><g fill="#d3e0dc" font-family="sans-serif" font-size="10"><text x="101" y="196">Order brief</text><text x="101" y="271">Files attached</text><text x="275" y="196">Queue slot</text><text x="449" y="196">Machine handoff</text></g><text x="320" y="444" text-anchor="middle" fill="#879fa2" font-family="monospace" font-size="8">QUEUE AND ESTIMATES / PROPOSED WORKFLOW</text>`,
    machine: `<rect x="92" y="340" width="458" height="16" rx="6" fill="#52645b"/><rect x="131" y="126" width="382" height="17" rx="5" fill="#77887e"/><rect x="165" y="139" width="15" height="196" fill="#56665f"/><rect x="480" y="139" width="15" height="196" fill="#56665f"/><rect x="273" y="158" width="114" height="41" rx="5" fill="#293e3e" stroke="#88b8a7"/><path d="M331 199v77" stroke="#b7c7b2" stroke-width="4"/><path d="m323 274 8 17 8-17" fill="#d1c9aa"/><rect x="187" y="303" width="268" height="31" fill="#e0ded2"/><path d="M210 313q23-13 45 1t42 0 45 0 43 0 44 0" fill="none" stroke="#537364" stroke-width="2"/><g fill="#8ebdad"><circle cx="160" cy="117" r="4"/><circle cx="500" cy="117" r="4"/></g><text x="320" y="393" text-anchor="middle" fill="#adbfbd" font-family="monospace" font-size="8">HARDWARE LINK / PROPOSED PYTHON INTEGRATION</text>`,
    delivery: `<path d="M106 266h425" stroke="#536e73" stroke-width="2"/><g fill="#12282d" stroke="#82cbb9" stroke-width="2"><circle cx="117" cy="266" r="11"/><circle cx="254" cy="266" r="11"/><circle cx="389" cy="266" r="11"/><circle cx="524" cy="266" r="11"/></g><g fill="#dce8e4" font-family="sans-serif" font-size="11" text-anchor="middle"><text x="117" y="218">PAY</text><text x="254" y="218">PRODUCE</text><text x="389" y="218">DISPATCH</text><text x="524" y="218">FEEDBACK</text></g><g fill="#8fa7a8" font-family="monospace" font-size="8" text-anchor="middle"><text x="117" y="306">GATEWAY</text><text x="254" y="306">STATUS UPDATE</text><text x="389" y="306">WHATSAPP</text><text x="524" y="306">SERVICE LOOP</text></g><rect x="165" y="355" width="310" height="42" rx="5" fill="#14272c" stroke="#3c5b61"/><text x="320" y="381" fill="#a9bfbc" text-anchor="middle" font-family="monospace" font-size="8">PAYMENT &amp; DELIVERY TRACKING / CONCEPT</text>`,
    operations: `<g fill="#12232a" stroke="#4b656d"><rect x="76" y="109" width="223" height="130" rx="7"/><rect x="338" y="109" width="223" height="130" rx="7"/><rect x="76" y="267" width="223" height="130" rx="7"/><rect x="338" y="267" width="223" height="130" rx="7"/></g><g fill="#dce8e3" font-family="sans-serif" font-size="13"><text x="100" y="146">Orders &amp; production</text><text x="362" y="146">Finance &amp; transactions</text><text x="100" y="304">Quality &amp; feedback</text><text x="362" y="304">Marketing &amp; PR</text></g><g stroke="#7bc5b3" stroke-width="3"><path d="M100 176h133M100 190h108M362 176h147M362 190h118M100 334h158M100 348h124M362 334h138M362 348h104"/></g><text x="320" y="435" text-anchor="middle" fill="#849da0" font-family="monospace" font-size="8">DASHBOARD AREAS / PROPOSED · NO LIVE METRICS</text>`,
    technology: `<g fill="#12242a" stroke="#55727a"><rect x="67" y="116" width="151" height="93" rx="6"/><rect x="244" y="116" width="151" height="93" rx="6"/><rect x="421" y="116" width="151" height="93" rx="6"/><rect x="67" y="285" width="151" height="93" rx="6"/><rect x="244" y="285" width="151" height="93" rx="6"/><rect x="421" y="285" width="151" height="93" rx="6"/></g><g fill="#dce9e4" font-family="sans-serif" font-size="12" text-anchor="middle"><text x="142" y="153">Next.js / React</text><text x="319" y="153">FastAPI / REST</text><text x="496" y="153">Supabase / Postgres</text><text x="142" y="322">Google OAuth</text><text x="319" y="322">OpenAI API</text><text x="496" y="322">WhatsApp / Payments</text></g><g fill="#87bcb1" font-family="monospace" font-size="7" text-anchor="middle"><text x="142" y="177">FRONTEND</text><text x="319" y="177">BACKEND</text><text x="496" y="177">DATA &amp; AUTH</text><text x="142" y="346">SIGN-IN</text><text x="319" y="346">ASSISTANCE</text><text x="496" y="346">INTEGRATIONS</text></g><path d="M142 209v75m177-75v75m177-75v75M218 162h26m151 0h26M218 331h26m151 0h26" stroke="#7bc4b3" stroke-opacity=".55" stroke-dasharray="3 5"/>`,
  };
  sceneArt.status = `<rect x="91" y="104" width="458" height="310" rx="9" fill="#111f25" stroke="#5d7778"/><rect x="113" y="127" width="414" height="40" rx="4" fill="#1a3033"/><circle cx="135" cy="147" r="5" fill="#efb584"/><text x="152" y="151" fill="#dce9e4" font-family="monospace" font-size="9">STATUS / CONCEPT DOCUMENT</text><g fill="#b7cac6" font-family="sans-serif" font-size="12"><text x="126" y="214">Workflow and feature set described</text><text x="126" y="256">Platform deployment not verified</text><text x="126" y="298">No customer or payment metrics supplied</text></g><g fill="none" stroke="#86c5b5" stroke-width="2"><circle cx="105" cy="210" r="5"/><circle cx="105" cy="252" r="5"/><circle cx="105" cy="294" r="5"/><path d="M105 215v32m0 10v32"/></g><text x="320" y="365" text-anchor="middle" fill="#8fa8a8" font-family="monospace" font-size="8">AN HONEST PRODUCT BASELINE</text>`;
  sceneArt['community-note'] = `<rect x="86" y="98" width="468" height="314" rx="8" fill="#111e24" stroke="#4d6870"/><text x="116" y="135" fill="#8ed0c0" font-family="monospace" font-size="8">NEXUS / WHAT IS KNOWN</text><g fill="#dce8e3" font-family="sans-serif" font-size="14"><text x="117" y="188">Founded by Akshay</text><text x="117" y="240">Led as Founder &amp; President</text><text x="117" y="292">Student community</text></g><g fill="#8ecdbc"><circle cx="99" cy="184" r="4"/><circle cx="99" cy="236" r="4"/><circle cx="99" cy="288" r="4"/></g><path d="M116 207h398m-398 52h398m-398 52h398" stroke="#324b52"/><text x="320" y="364" text-anchor="middle" fill="#82999d" font-family="monospace" font-size="8">NO UNSOURCED PROGRAMS OR OUTCOMES ADDED</text>`;

  function sceneImage(scene, caption) {
    if (!scene?.startsWith('scene:')) return scene || '';
    const art = sceneArt[scene.slice(6)] || sceneArt.overview;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 520"><defs><radialGradient id="bg"><stop stop-color="#203b3d"/><stop offset="1" stop-color="#0a1219"/></radialGradient><linearGradient id="edge" x2="1" y2="1"><stop stop-color="#d0f2df" stop-opacity=".18"/><stop offset="1" stop-color="#79bdc8" stop-opacity=".02"/></linearGradient><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="#b7d4d0" stroke-opacity=".045"/></pattern></defs><rect width="640" height="520" fill="url(#bg)"/><rect width="640" height="520" fill="url(#grid)"/><ellipse cx="126" cy="85" rx="180" ry="100" fill="#65b8a5" opacity=".045"/><ellipse cx="545" cy="454" rx="190" ry="140" fill="#e99f70" opacity=".035"/><rect x="18" y="18" width="604" height="484" rx="14" fill="none" stroke="url(#edge)"/><g>${art}</g><text x="34" y="478" fill="#8ba8a9" font-family="monospace" font-size="8" letter-spacing="1.2">${caption.replace(/[<&>]/g, '')}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function renderSlides({ slides, index, host, dots, current, total, fill, onChange, visual }) {
    const [heading, text, visualSrc, visualCaption] = slides[index];
    const title = document.createElement('h3'); title.textContent = heading;
    const paragraph = document.createElement('p'); paragraph.textContent = text;
    host.classList.add('is-changing');
    host.replaceChildren(title, paragraph);
    requestAnimationFrame(() => host.classList.remove('is-changing'));
    current.textContent = String(index + 1).padStart(2, '0');
    total.textContent = String(slides.length).padStart(2, '0');
    fill.style.width = `${((index + 1) / slides.length) * 100}%`;
    if (visual && visualSrc) {
      const { image, caption, indexLabel, frame } = visual;
      frame.classList.add('is-changing');
      image.onload = () => frame.classList.remove('is-changing');
      image.src = sceneImage(visualSrc, visualCaption);
      image.alt = visualCaption;
      caption.textContent = visualCaption;
      indexLabel.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      if (image.complete) requestAnimationFrame(() => frame.classList.remove('is-changing'));
    }
    dots.replaceChildren(...slides.map((_, dotIndex) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = dotIndex === index ? 'active' : '';
      button.setAttribute('aria-label', `Go to slide ${dotIndex + 1}`);
      button.setAttribute('aria-current', String(dotIndex === index));
      button.addEventListener('click', () => onChange(dotIndex));
      return button;
    }));
  }

  function renderProjectSlide() {
    const data = projects[activeProject]; if (!data) return;
    renderSlides({
      slides: data.slides, index: projectSlide,
      host: document.querySelector('#dialog-slide-copy'), dots: document.querySelector('#slide-dots'),
      current: document.querySelector('#slide-current'), total: document.querySelector('#slide-total'),
      fill: document.querySelector('#slide-fill'),
      visual: { image: document.querySelector('#slide-image'), caption: document.querySelector('#slide-visual-caption'), indexLabel: document.querySelector('#slide-visual-index'), frame: document.querySelector('#slide-visual') },
      onChange: value => { projectSlide = value; renderProjectSlide(); }
    });
  }

  function openProject(key, slideIndex = 0) {
    const data = projects[key]; if (!data) return;
    activeProject = key; projectSlide = Math.max(0, Math.min(slideIndex, data.slides.length - 1));
    document.querySelector('#dialog-category').textContent = data.category;
    document.querySelector('#dialog-overline').textContent = data.overline;
    document.querySelector('#dialog-title').textContent = data.title;
    document.querySelector('#dialog-description').textContent = data.description;
    renderProjectSlide();
    if (!dialog.open) dialog.showModal();
  }

  function renderProfileSlide() {
    const notes = profileNotes[activeProfile]; if (!notes) return;
    renderSlides({
      slides: notes, index: profileSlide,
      host: document.querySelector('#profile-slide-copy'), dots: document.querySelector('#profile-dots'),
      current: document.querySelector('#profile-current'), total: document.querySelector('#profile-total'),
      fill: document.querySelector('#profile-fill'), onChange: value => { profileSlide = value; renderProfileSlide(); },
      visual: { image: document.querySelector('#profile-image'), caption: document.querySelector('#profile-visual-caption'), indexLabel: document.querySelector('#profile-visual-index'), frame: document.querySelector('#profile-visual') }
    });
  }
  let activeProfile = 'more';
  function openProfile(key, slideIndex = 0) {
    if (!profileNotes[key]) return;
    activeProfile = key; profileSlide = Math.max(0, Math.min(slideIndex, profileNotes[key].length - 1));
    const title = key === 'more' ? 'A builder with a wide lens.' : ({space:'Space & climate',health:'Healthcare',physics:'Frontier physics'}[key]);
    document.querySelector('#profile-dialog-title').textContent = title;
    document.querySelector('#profile-overline').textContent = key === 'more' ? 'A BIT MORE THAN THE PROJECTS' : 'PERSONAL INTEREST / FIELD NOTE';
    renderProfileSlide();
    if (!profileDialog.open) profileDialog.showModal();
  }
  document.querySelectorAll('.project-card').forEach(card => {
    card.querySelector('.project-open').addEventListener('click', () => openProject(card.dataset.project));
    card.addEventListener('keydown', event => { if (event.key === 'Enter') openProject(card.dataset.project); });
    card.tabIndex = 0;
    card.setAttribute('aria-label', `Open ${projects[card.dataset.project].title} project details`);
  });
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  document.querySelector('.dialog-done').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  document.querySelector('.slide-prev').addEventListener('click', () => { projectSlide = (projectSlide - 1 + projects[activeProject].slides.length) % projects[activeProject].slides.length; renderProjectSlide(); });
  document.querySelector('.slide-next').addEventListener('click', () => { projectSlide = (projectSlide + 1) % projects[activeProject].slides.length; renderProjectSlide(); });
  const slideVisual = document.querySelector('#slide-visual');
  let swipeStart = null;
  slideVisual.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    swipeStart = { x: event.clientX, y: event.clientY };
  });
  slideVisual.addEventListener('pointerup', event => {
    if (!swipeStart) return;
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      document.querySelector(dx < 0 ? '.slide-next' : '.slide-prev').click();
    }
  });
  slideVisual.addEventListener('pointercancel', () => { swipeStart = null; });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') document.querySelector('.slide-prev').click();
    if (event.key === 'ArrowRight') document.querySelector('.slide-next').click();
  });
  document.querySelectorAll('[data-profile]').forEach(button => button.addEventListener('click', () => openProfile(button.dataset.profile)));
  document.querySelectorAll('.profile-close').forEach(button => button.addEventListener('click', () => profileDialog.close()));
  document.querySelector('.profile-close-bottom').addEventListener('click', () => profileDialog.close());
  document.querySelector('.profile-prev').addEventListener('click', () => { profileSlide = (profileSlide - 1 + profileNotes[activeProfile].length) % profileNotes[activeProfile].length; renderProfileSlide(); });
  document.querySelector('.profile-next').addEventListener('click', () => { profileSlide = (profileSlide + 1) % profileNotes[activeProfile].length; renderProfileSlide(); });
  profileDialog.addEventListener('click', event => { if (event.target === profileDialog) profileDialog.close(); });
  profileDialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') document.querySelector('.profile-prev').click();
    if (event.key === 'ArrowRight') document.querySelector('.profile-next').click();
  });

  const greeting = document.querySelector('#companion-greeting');
  const transcript = document.querySelector('#chat-transcript');
  const chatForm = document.querySelector('#assistant-form');
  const chatInput = document.querySelector('#assistant-input');
  let lastTopic = '';
  let greetingTimer;

  function openChat() {
    greeting.classList.remove('is-visible');
    if (!chatDialog.open) chatDialog.show();
    window.setTimeout(() => chatInput.focus(), 40);
  }
  document.querySelector('#companion-button').addEventListener('click', openChat);
  document.querySelector('.open-chat').addEventListener('click', openChat);
  document.querySelector('.chat-close').addEventListener('click', () => chatDialog.close());
  chatDialog.addEventListener('click', event => { if (event.target === chatDialog) chatDialog.close(); });
  document.querySelector('#companion-greeting button').addEventListener('click', () => {
    greeting.classList.remove('is-visible');
    window.clearTimeout(greetingTimer);
  });
  greetingTimer = window.setTimeout(() => greeting.classList.remove('is-visible'), 10000);
  window.setTimeout(() => greeting.classList.add('is-visible'), 850);

  document.querySelector('#chat-reset').addEventListener('click', () => {
    transcript.replaceChildren();
    const welcome = document.createElement('div'); welcome.className = 'chat-welcome';
    const avatar = document.createElement('span'); avatar.className = 'chat-avatar'; avatar.textContent = 'ASP';
    const text = document.createElement('p'); text.textContent = 'Fresh start. What would you like to know about Akshay or the projects?';
    welcome.append(avatar, text); transcript.append(welcome); lastTopic = '';
  });

  const knowledge = [];
  Object.entries(projects).forEach(([key, project]) => {
    project.slides.forEach((slide, slideIndex) => knowledge.push({
      kind: 'project', key, slideIndex, title: project.title,
      text: `${project.title}. ${project.description} ${slide[0]}. ${slide[1]}`
    }));
  });
  Object.entries(profileNotes).forEach(([key, notes]) => {
    notes.forEach((note, slideIndex) => knowledge.push({
      kind: 'profile', key, slideIndex, title: key === 'more' ? 'About Akshay' : key,
      text: `${note[0]}. ${note[1]}`
    }));
  });
  [
    { title: 'Education', text: 'Akshay is a second-year B.Tech Computer Science and Engineering student at SRM University Sonipat.' },
    { title: 'Working skills', text: 'Working skills: Python, FastAPI, SQL, Git and GitHub, REST APIs, Leaflet and Vercel.' },
    { title: 'Basic skills', text: 'Basic familiarity: JavaScript, HTML and CSS, C and C++, and machine learning fundamentals.' },
    { title: 'Tools', text: 'Tools include Supabase and PostgreSQL, SQLite, NASA FIRMS API and AI coding agents.' },
    { title: 'Interests', text: 'Interests include space, climate technology, healthcare and frontier physics applications. Akshay attended the India AI Summit and startup and entrepreneurship summits.' },
    { title: 'Contact', text: 'Contact Akshay at akshayphi87@gmail.com or on GitHub at github.com/akshay676-crator.' }
  ].forEach(item => knowledge.push({ kind: 'general', key: 'more', slideIndex: 0, ...item }));

  const stopWords = new Set('the a an and or is are was were be been being to of in on for from by with about as at it its this that those these do does did can could would should what when where who why how tell me more please explain describe show your you i my his her we'.split(' '));
  const synonymGroups = [
    ['fire', 'wildfire', 'forest', 'burn'], ['satellite', 'firms', 'earth observation', 'remote sensing'],
    ['model', 'machine learning', 'classifier', 'ai'], ['doctor', 'clinician', 'care team', 'healthcare'],
    ['smoking', 'tobacco', 'cigarette', 'bidi', 'quit'], ['handwriting', 'machine', 'plotter', 'kyn write'],
    ['payment', 'transaction', 'billing', 'gateway'], ['delivery', 'dispatch', 'notification', 'whatsapp'],
    ['personality', 'person', 'working style', 'about akshay']
  ];

  function tokenize(value) {
    const words = value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(/\s+/).filter(word => word.length > 2 && !stopWords.has(word));
    const expanded = new Set(words);
    synonymGroups.forEach(group => {
      if (group.some(term => value.toLowerCase().includes(term))) group.forEach(term => term.split(' ').forEach(word => expanded.add(word)));
    });
    return [...expanded];
  }

  function addChatMessage(text, kind, source) {
    const item = document.createElement('div'); item.className = `chat-message ${kind}`;
    const avatar = document.createElement('span'); avatar.className = 'chat-avatar'; avatar.textContent = kind === 'user' ? 'YOU' : 'ASP';
    const content = document.createElement('div'); content.className = 'chat-message-content';
    const paragraph = document.createElement('p'); paragraph.textContent = text; content.append(paragraph);
    if (source) {
      const link = document.createElement('button'); link.type = 'button'; link.className = 'chat-source';
      link.textContent = `Open ${source.title} field note ↗`;
      link.dataset.sourceKind = source.kind; link.dataset.sourceKey = source.key; link.dataset.sourceSlide = String(source.slideIndex || 0);
      content.append(link);
    }
    item.append(avatar, content); transcript.append(item);
    transcript.scrollTo({ top: transcript.scrollHeight, behavior: body.classList.contains('motion-off') ? 'auto' : 'smooth' });
  }

  function answerFromPortfolio(question) {
    const q = question.toLowerCase();
    if (/^(hi|hey|hello|hiya|good morning|good afternoon)\b/.test(q.trim())) return { text: 'Hi! Ask me about Akshay, AMAR, Groot, Lungwell, KYN Write, Nexus, skills, education or interests.' };
    if (/\b(projects|all projects|portfolio projects|what projects)\b/.test(q)) return { text: 'The projects here are AMAR and its wildfire product Groot, Nexus, Lungwell, and KYN Write. KYN Write includes the assignment-drafting and handwriting-machine work, so it appears once as a unified project.' };
    if (/\b(who are you|who is akshay|about yourself|about akshay|what is akshay like|personality|working style)\b/.test(q)) {
      return { text: 'Akshay comes across as a hands-on, ambitious builder: comfortable moving between code, product choices and business questions, curious across several fields, and willing to rebuild when the first scope is wrong. He is learning to turn that broad curiosity into focused execution.', source: { kind: 'profile', key: 'more', slideIndex: 0, title: 'About Akshay' } };
    }
    if (/\b(what do you do|what does akshay do|what is your role|job|founder|career)\b/.test(q)) {
      return { text: 'Akshay is the solo founder of AMAR and a Computer Science and Engineering student. He works across coding, product decisions and the business side of the projects.', source: { kind: 'project', key: 'amar', slideIndex: 0, title: 'AMAR' } };
    }
    if (/\b(what are you interested in|what does akshay like|what is he into|interests|curious about)\b/.test(q)) {
      return { text: 'His stated interests include space, climate technology, healthcare and frontier physics applications. He has also attended the India AI Summit and startup and entrepreneurship summits.', source: { kind: 'profile', key: 'more', slideIndex: 2, title: 'Interests' } };
    }
    if (/\b(email|contact|reach|message)\b/.test(q)) return { text: 'You can email Akshay at akshayphi87@gmail.com or find him on GitHub.', source: { kind: 'general', key: 'more', slideIndex: 0, title: 'Contact' } };

    let query = question;
    if (/\b(it|that|this|they|them|there)\b/.test(q) && lastTopic) query += ` ${lastTopic}`;
    const terms = tokenize(query);
    const ranked = knowledge.map(doc => {
      const haystack = doc.text.toLowerCase();
      let score = terms.reduce((total, word) => total + (haystack.includes(word) ? (doc.title.toLowerCase().includes(word) ? 3 : 1) : 0), 0);
      if (q.includes(doc.title.toLowerCase())) score += 8;
      if (doc.kind === 'project' && q.includes(doc.key)) score += 5;
      return { ...doc, score };
    }).filter(item => item.score > 0).sort((a, b) => b.score - a.score);
    if (!ranked.length || ranked[0].score < 2) return { text: 'I don’t have enough information on this portfolio to answer that accurately. I can help with Akshay’s background, skills, interests, AMAR, Groot, Lungwell, KYN Write or Nexus.' };
    const best = ranked[0];
    const related = ranked.find(item => item.title !== best.title && item.score >= Math.max(2, best.score - 2));
    lastTopic = best.title;
    let text = best.text.replace(/^([^.]*)\. /, '');
    if (related && terms.length > 2) text += ` ${related.text.replace(/^([^.]*)\. /, '')}`;
    if (text.length > 680) text = `${text.slice(0, 677).replace(/\s+\S*$/, '')}…`;
    return { text, source: best.kind === 'general' ? null : best };
  }

  function ask(question) {
    const q = question.trim(); if (!q) return;
    transcript.querySelector('.chat-prompts')?.remove();
    addChatMessage(q, 'user');
    const answer = answerFromPortfolio(q);
    addChatMessage(answer.text, 'assistant', answer.source);
  }
  chatForm.addEventListener('submit', event => { event.preventDefault(); ask(chatInput.value); chatInput.value = ''; chatInput.focus(); });
  transcript.addEventListener('click', event => {
    const source = event.target.closest('.chat-source'); if (!source) return;
    chatDialog.close();
    const index = Number(source.dataset.sourceSlide) || 0;
    window.setTimeout(() => source.dataset.sourceKind === 'project' ? openProject(source.dataset.sourceKey, index) : openProfile(source.dataset.sourceKey, index), 100);
  });
  transcript.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => ask(button.dataset.question)));

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
