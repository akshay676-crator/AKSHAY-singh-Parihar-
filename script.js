(() => {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const themeButton = document.querySelector('.theme-toggle');
  const motionButton = document.querySelector('.motion-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const dialog = document.querySelector('#project-dialog');
  const projects = {
    amar: {
      title: 'AMAR', category: 'ENVIRONMENTAL INTELLIGENCE / LONG-TERM VISION',
      description: 'AMAR is an environmental intelligence platform being built around the wildfire lifecycle. The vision spans risk, detection, prediction, action and recovery.',
      details: [['Role', 'Solo founder: product, engineering and business.'], ['Today', 'The platform direction is being developed around a narrower, focused starting point.'], ['Next', 'Groot is the flagship product and first focused step. Accelerator applications to Y Combinator (Winter 2027) and Techstars are in progress.']]
    },
    groot: {
      title: 'Groot', category: 'SATELLITE WILDFIRE DETECTION / LIVE DASHBOARD',
      description: 'A live Vercel dashboard showing NASA FIRMS satellite detections on an interactive map. The product is early stage, with no paying users yet.',
      details: [['Stack', 'FastAPI, Supabase/Postgres, NASA FIRMS API and Leaflet.'], ['Today', 'Detection mapping with rule-based alert scoring.'], ['Next', 'Training a model on real detections and adding an autonomous analyst are planned, not shipped.'], ['Stage', 'Currently talking to prospective customers to understand where the need is.']]
    },
    nexus: {
      title: 'Nexus', category: 'STUDENT COMMUNITY / COMMUNITY BUILDING',
      description: 'A student community Akshay founded and leads as Founder and President.',
      details: [['Role', 'Founder and President.'], ['Focus', 'Building a student community. Additional details are not included in the public source material.']]
    },
    health: {
      title: 'Lung monitoring', category: 'HEALTHCARE / IN DEVELOPMENT',
      description: 'An early project exploring lung monitoring. The project is still being built.',
      details: [['Stage', 'In development.'], ['Scope', 'Further technical details and outcomes have not been published.']]
    },
    llm: {
      title: 'Writing machine', category: 'SMALL LANGUAGE MODEL / BUILT EXPERIMENT',
      description: 'A small language model that drafts assignments, paired with a machine that writes in each person’s own handwriting.',
      details: [['Concept', 'Language generation paired with a handwriting machine.'], ['Claims', 'No performance or deployment results are stated.']]
    }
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

  function openProject(key) {
    const data = projects[key];
    if (!data) return;
    document.querySelector('#dialog-category').textContent = data.category;
    document.querySelector('#dialog-title').textContent = data.title;
    document.querySelector('#dialog-description').textContent = data.description;
    const detailHost = document.querySelector('#dialog-details');
    detailHost.replaceChildren(...data.details.map(([label, value]) => {
      const row = document.createElement('div'); row.className = 'detail-row';
      const left = document.createElement('span'); left.textContent = label;
      const right = document.createElement('span'); right.textContent = value;
      row.append(left, right); return row;
    }));
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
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

  const answers = [
    { test: /amar|platform|wildfire lifecycle/, text: 'AMAR is an environmental intelligence platform being built around wildfire risk, detection, prediction, action and recovery. It is the long-term direction; Groot is its focused flagship product.' },
    { test: /groot|firms|live|today|dashboard/, text: 'Groot is a live dashboard on Vercel that maps NASA FIRMS satellite detections using FastAPI, Supabase/Postgres and Leaflet. Alert scoring is rule-based today. It is early stage, with no paying users yet.' },
    { test: /planned|next|future|model|analyst/, text: 'Training a model on real detections and adding an autonomous analyst are planned next steps for Groot. They are not described as shipped features.' },
    { test: /skill|python|technical|stack/, text: 'Working skills listed are Python, FastAPI, SQL, Git/GitHub, REST APIs, Leaflet and Vercel. JavaScript, HTML/CSS, C/C++ and machine learning fundamentals are listed as basic familiarity.' },
    { test: /education|university|student|study/, text: 'Akshay is currently in the second year of a B.Tech in Computer Science and Engineering at SRM University Sonipat.' },
    { test: /nexus|community/, text: 'Nexus is a student community Akshay founded and leads as Founder and President.' },
    { test: /lung|health/, text: 'The lung monitoring project is in development. The public source does not provide more technical details.' },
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
