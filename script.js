(() => {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const themeButton = document.querySelector('.theme-toggle');
  const motionButton = document.querySelector('.motion-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const dialog = document.querySelector('#project-dialog');
  const profileDialog = document.querySelector('#profile-dialog');
  const projects = {
    amar: {
      title: 'AMAR', category: 'ENVIRONMENTAL INTELLIGENCE / LONG-TERM VISION', overline: '01 / COMPANY & DIRECTION',
      description: 'AMAR is an environmental intelligence platform being built around the wildfire lifecycle. The vision spans risk, detection, prediction, action and recovery.',
      slides: [
        ['The long view', 'AMAR is a solo-founded environmental intelligence company. Its long-term direction covers wildfire risk, detection, prediction, response and recovery.'],
        ['Start focused', 'The first Groot scope grew too broad, so it was scrapped and rebuilt leaner. Groot is the focused flagship product and the first step in the wider AMAR direction.'],
        ['Where it stands', 'Accelerator applications to Y Combinator (Winter 2027) and Techstars are in progress. They are applications, not acceptances.']
      ]
    },
    groot: {
      title: 'Groot', category: 'SATELLITE WILDFIRE DETECTION / LIVE MVP', overline: '02 / PRODUCT & PIPELINE',
      description: 'A live detection-and-monitoring MVP. Today it works with NASA FIRMS satellite detections and a hand-weighted scoring formula.',
      slides: [
        ['What works today', 'Groot pulls detections from NASA FIRMS, applies a manually weighted scoring formula and presents alerts on a Leaflet map dashboard. The dashboard is live on Vercel.'],
        ['The current boundary', 'The score is a hand-built formula, not a trained model. This is a working monitoring MVP, not yet an intelligent or autonomous fire analyst.'],
        ['What comes next', 'The intended direction is to ingest data continuously across nodes, train a model to separate likely fires from noise, and add an analyst that can report findings on its own. Those capabilities are planned.'],
        ['Build order', 'The brief emphasizes finishing the focused pipeline before widening scope. It also describes the project as early stage, with customer discovery still underway and no paying users yet.']
      ]
    },
    nexus: {
      title: 'Nexus', category: 'STUDENT COMMUNITY / COMMUNITY BUILDING', overline: '03 / PEOPLE & INITIATIVE',
      description: 'A student community Akshay founded and leads as Founder and President.',
      slides: [
        ['A student community', 'Nexus is a student community founded and led by Akshay, who serves as Founder and President.'],
        ['A people-first project', 'The supplied materials do not list programs, membership numbers or outcomes, so this page keeps the description focused on the role and community.']
      ]
    },
    lungwell: {
      title: 'Lungwell', category: 'SMOKING CESSATION / CONCEPT STAGE', overline: '04 / CARE BETWEEN VISITS',
      description: 'A concept for helping a doctor and patient see smoking patterns between appointments and adjust a quit plan in time.',
      slides: [
        ['The idea', 'Most smoking apps count cigarettes and stop there. Lungwell asks what could change if a patient’s doctor could see usage between visits and respond with support sooner.'],
        ['Designed for real habits', 'The concept accounts for cigarettes, bidis and loose sticks, rather than assuming every person smokes a branded cigarette. It is intended to support a conversation with a doctor.'],
        ['Where it stands', 'This is a concept. Nothing is built yet; the proposed first step is short interviews with doctors to learn whether this would fit their care.'],
        ['Health claims stay careful', 'Lungwell does not claim a safe smoking limit or assign a damage score to each cigarette. Ayurveda and lifestyle support are framed as complementary support, not as a way to repair harm.']
      ]
    },
    llm: {
      title: 'Writing machine', category: 'SMALL LANGUAGE MODEL / BUILT EXPERIMENT', overline: '05 / LANGUAGE & HANDWRITING',
      description: 'A small language model that drafts assignments, paired with a machine that writes in each person’s own handwriting.',
      slides: [
        ['A paired experiment', 'A small language model drafts assignment text. A handwriting machine then writes in each person’s own handwriting.'],
        ['What is documented', 'The supplied CV describes the project as built, but gives no performance measures, audience or deployment claims.']
      ]
    },
    kyn: {
      title: 'KYN Write', category: 'HANDWRITING / ASSIGNMENT OPERATIONS PLATFORM', overline: '06 / CUSTOMER-TO-DELIVERY SYSTEM',
      description: 'A platform concept to coordinate customers, administrators and handwriting-machine operations in one workflow.',
      slides: [
        ['One connected flow', 'KYN Write is designed to bring customer onboarding, assignment handling, payment processing, production workflows and delivery management into one central system.'],
        ['Operations behind the order', 'The brief outlines customer and order records, an automated queue, delivery estimates, production monitoring, quality checks, financial and operational dashboards, feedback tracking, and marketing and PR workflows.'],
        ['Tools and integrations', 'The proposed stack includes Next.js, React and TypeScript; FastAPI and REST APIs; Supabase/PostgreSQL and Google OAuth; OpenAI for content assistance; secure file uploads; online payments; and WhatsApp Business notifications.'],
        ['Hardware connection', 'A Python integration is proposed to connect the platform to handwriting-machine operations. The document describes the product design and feature set, not a verified deployment or customer result.']
      ]
    }
  };
  const profileNotes = {
    more: [
      ['Builder, not just an idea person', 'I like moving from a big possibility to something concrete: writing code, making product calls and learning from a real first version. I am comfortable rethinking work when the scope stops serving the problem.'],
      ['How I’m learning to work', 'My instinct is to explore widely. The discipline I’m building is to finish the useful, focused slice before adding the next layer. Groot’s rebuild is one example of that lesson.'],
      ['A wide set of questions', 'Climate, space, healthcare and frontier physics all interest me. I’m drawn to places where engineering can meet a practical human or environmental need.'],
      ['Where I am now', 'I’m a second-year Computer Science and Engineering student at SRM University Sonipat, building AMAR while learning across engineering, product and business. I have attended the India AI Summit and startup and entrepreneurship summits.']
    ],
    space: [
      ['Space & climate', 'I’m interested in how satellite observations and remote sensing can help people understand a changing planet. Groot is my current hands-on connection to that question.'],
      ['A practical question', 'How can raw environmental signals become information that a person or agency can act on? The question guides the work; it is not a claim that every step is solved.']
    ],
    health: [
      ['Healthcare', 'I’m curious about useful, careful technology in healthcare. Lungwell is a concept about continuity between a patient’s visit and the rest of their week.'],
      ['Respect the evidence', 'The Lungwell brief calls for doctor interviews before building. It also avoids unsupported safe-limit or per-cigarette damage claims.']
    ],
    physics: [
      ['Frontier physics', 'I enjoy following fundamental ideas and asking where their applications may reach into everyday life. This is a personal interest, not a claim of completed research.']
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

  function renderSlides({ slides, index, host, dots, current, total, fill, onChange }) {
    const [heading, text] = slides[index];
    const title = document.createElement('h3'); title.textContent = heading;
    const paragraph = document.createElement('p'); paragraph.textContent = text;
    host.replaceChildren(title, paragraph);
    current.textContent = String(index + 1).padStart(2, '0');
    total.textContent = String(slides.length).padStart(2, '0');
    fill.style.width = `${((index + 1) / slides.length) * 100}%`;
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
      fill: document.querySelector('#slide-fill'), onChange: value => { projectSlide = value; renderProjectSlide(); }
    });
  }

  function openProject(key) {
    const data = projects[key]; if (!data) return;
    activeProject = key; projectSlide = 0;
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
      fill: document.querySelector('#profile-fill'), onChange: value => { profileSlide = value; renderProfileSlide(); }
    });
  }
  let activeProfile = 'more';
  function openProfile(key) {
    if (!profileNotes[key]) return;
    activeProfile = key; profileSlide = 0;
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

  const answers = [
    { test: /amar|platform|wildfire lifecycle/, text: 'AMAR is an environmental intelligence platform being built around wildfire risk, detection, prediction, action and recovery. It is the long-term direction; Groot is its focused flagship product.' },
    { test: /groot|firms|live|today|dashboard/, text: 'Groot pulls NASA FIRMS detections, applies a manually weighted score, and shows alerts on a Leaflet map dashboard deployed on Vercel. The trained model and autonomous analyst are future work.' },
    { test: /planned|next|future|model|analyst/, text: 'Training a model on real detections and adding an autonomous analyst are planned next steps for Groot. They are not described as shipped features.' },
    { test: /skill|python|technical|stack/, text: 'Working skills listed are Python, FastAPI, SQL, Git/GitHub, REST APIs, Leaflet and Vercel. JavaScript, HTML/CSS, C/C++ and machine learning fundamentals are listed as basic familiarity.' },
    { test: /education|university|student|study/, text: 'Akshay is currently in the second year of a B.Tech in Computer Science and Engineering at SRM University Sonipat.' },
    { test: /nexus|community/, text: 'Nexus is a student community Akshay founded and leads as Founder and President.' },
    { test: /lungwell|lung|smok|health/, text: 'Lungwell is a concept, not a built product. It explores whether a doctor could see smoking patterns between visits and adjust quit support. It avoids claiming a safe limit or a per-cigarette damage score.' },
    { test: /kyn|write|assignment management|onboard/, text: 'KYN Write is a platform concept for connecting customer onboarding and assignment handling with payment, production queues, handwriting-machine operations, quality checks and delivery tracking.' },
    { test: /llm|writing machine|assignment|handwriting/, text: 'The writing machine pairs a small language model that drafts assignments with a machine that writes in each person’s own handwriting.' },
    { test: /interest|research|space|climate|physics/, text: 'Stated interests include space, climate technology, healthcare and frontier physics applications. The site presents these as interests, not completed research.' },
    { test: /contact|email|phone|reach/, text: 'Use the public GitHub profile linked in the Contact section. A direct email can be added when a public contact address is approved.' },
  ];
  const messageHost = document.querySelector('#assistant-messages');
  const form = document.querySelector('#assistant-form');
  const input = document.querySelector('#assistant-input');
  function addMessage(text, kind) {
    const item = document.createElement('div'); item.className = `chat-message ${kind}`;
    const avatar = document.createElement('span'); avatar.className = 'chat-avatar'; avatar.textContent = kind === 'user' ? 'YOU' : 'ASP';
    const content = document.createElement('p'); content.textContent = text;
    item.append(avatar, content); messageHost.append(item); item.scrollIntoView({ block: 'nearest', behavior: body.classList.contains('motion-off') ? 'auto' : 'smooth' });
  }
  function ask(question) {
    const q = question.trim(); if (!q) return;
    messageHost.querySelector('.suggestions')?.remove();
    addMessage(q, 'user');
    const match = answers.find(item => item.test.test(q));
    addMessage(match ? match.text : 'I don’t have enough information on this page to answer that. Try asking about AMAR, Groot, projects, skills, education or interests.', 'assistant');
  }
  form.addEventListener('submit', event => { event.preventDefault(); ask(input.value); input.value = ''; });
  messageHost.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => ask(button.dataset.question)));

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
