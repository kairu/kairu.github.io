const projects = [
  {
    id: 'rydex',
    visual: 'map',
    title: 'RydeX',
    tagline: 'Peer-to-peer vehicle rental marketplace',
    description: 'RydeX is a mobile-first vehicle rental marketplace built for the Philippine market. Renters discover nearby vehicles on a map, book dates, manage handovers, and leave reviews, while owners register vehicles, set availability, and track earnings. The backend covers escrow payments, rental sessions, disputes, and fraud detection across ten modules.',
    highlights: [
      'Google SSO with RS256 access and refresh tokens plus rate-limited auth endpoints.',
      'PostGIS radius search with map and list discovery, favorites, and filters.',
      'Escrow payments, rental sessions, reviews, disputes, and fraud checks.'
    ],
    tech: ['Angular 22', 'Angular Material', 'Tailwind', 'Capacitor', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Docker'],
    category: 'web',
    featured: true,
    status: 'Production-style build',
    github: 'https://github.com/kairu/rydex',
    badge: 'RX'
  },
  {
    id: 'succentra',
    visual: 'pos',
    title: 'SuccentrA',
    tagline: 'Retail CRM and point-of-sale platform',
    description: 'SuccentrA is an end-to-end retail CRM and point-of-sale system for small businesses. It combines role-based access control, atomic transaction handling, stock management, customer relationships, and business analytics in one Angular and FastAPI platform.',
    highlights: [
      'Role-based access control with dynamic, per-role permissions.',
      'Atomic sales transactions with stock updates and customer records.',
      'Analytics dashboards backed by a mobile-first, WCAG AA interface.'
    ],
    tech: ['Angular 21', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker'],
    category: 'web',
    featured: true,
    status: 'Active build',
    github: 'https://github.com/kairu/succentra',
    badge: 'SA'
  },
  {
    id: 'avida',
    visual: 'ocr',
    title: 'AvidaTrack',
    tagline: 'Condominium tracking system with OCR records',
    description: 'AvidaTrack is my capstone project: a condominium tracking and monitoring system built as an Angular PWA with a Flask REST API. OCR automates record capture, cutting data retrieval time by roughly 90 percent, and the interface works across mobile and desktop.',
    highlights: [
      'OCR-assisted record tracking that improved retrieval efficiency by about 90 percent.',
      'Angular PWA frontend with a Flask-RESTful and SQLAlchemy API.',
      'Cross-platform layouts for mobile and desktop property monitoring.'
    ],
    tech: ['Angular', 'PWA', 'Python', 'Flask', 'SQLAlchemy', 'MySQL', 'PaddleOCR', 'Docker'],
    category: 'web',
    featured: true,
    status: 'Capstone · 2023–2024',
    github: 'https://github.com/kairu/avida',
    badge: 'AT'
  },
  {
    id: 'pastel-planner',
    visual: 'planner',
    title: 'Pastel Planner',
    tagline: 'Offline-first planning and habit app',
    description: 'An offline-first productivity app for planning days, building habits, and journaling. Built with React Native and Expo, it keeps everything in local SQLite so the app stays fast and fully usable without a connection.',
    highlights: [
      'Offline-first data model backed by local SQLite and Drizzle.',
      'Scheduling, habit tracking, goals, and daily journaling in one flow.',
      'Cross-platform Expo build for iOS, Android, and web.'
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Drizzle ORM'],
    category: 'mobile',
    featured: false,
    status: 'Personal project',
    github: 'https://github.com/kairu/pastel_planner',
    badge: 'PP'
  },
  {
    id: 'polymarket-bot',
    visual: 'chart',
    title: 'Polymarket Copy Trading Bot',
    tagline: 'Real-time copy trading on Polymarket',
    description: 'A Node.js bot that mirrors trades from selected Polymarket wallets in real time. It watches positions through the Data API, sizes orders against your balance, and executes through the CLOB client with price protection and a MongoDB-backed trade history.',
    highlights: [
      'Real-time trade detection with configurable polling and tiered multipliers.',
      'Proportional position sizing, trade aggregation, and slippage protection.',
      'MongoDB trade history, health checks, and multi-trader support.'
    ],
    tech: ['Node.js', 'TypeScript', 'Polymarket CLOB', 'MongoDB', 'Polygon'],
    category: 'ai',
    featured: false,
    status: 'Automation project',
    github: 'https://github.com/kairu/polymarket-copy-trading-bot',
    badge: 'PM'
  },
  {
    id: 'Web scraper',
    visual: 'scanner',
    title: 'Web Scraper',
    tagline: 'Automated table data collection',
    description: 'A Python scraper that automates Web property data collection with Selenium and Pandas, replacing manual copy-paste work and improving collection efficiency by about 90 percent.',
    highlights: [
      'Automated navigation and extraction from property listings.',
      'Pandas cleanup and CSV export for downstream analysis.',
      'Reusable scraper structure for repeatable data pulls.'
    ],
    tech: ['Python', 'Selenium', 'Pandas'],
    category: 'ai',
    featured: false,
    status: 'Automation utility',
    github: 'https://github.com/kairu/web-scraper',
    badge: 'PB'
  },
  {
    id: 'deal-or-no-deal',
    visual: 'cases',
    title: 'Deal or No Deal',
    tagline: 'Interactive game-night web game',
    description: 'A browser version of Deal or No Deal built with Next.js. Framer Motion animations, host-driven banker offers, keyboard audio controls, and a responsive case grid make it work for game nights or a shared screen.',
    highlights: [
      'Manual banker offer flow for a human host.',
      'Animated case grid, prize board, and audio shortcuts.',
      'Zustand state machine handles rounds, deals, and resets.'
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Framer Motion'],
    category: 'web',
    featured: false,
    status: 'Game night build',
    github: 'https://github.com/kairu/deal_or_no_deal',
    badge: 'DN'
  },
  {
    id: 'family-feud',
    visual: 'survey',
    title: 'Family Feud',
    tagline: 'Keyboard-controlled game show board',
    description: 'A fully playable, keyboard-controlled Family Feud board for hosting game nights and events. The host drives questions, face-offs, strikes, steals, and scoring while players watch the projected board.',
    highlights: [
      'Keyboard-first host controls for rounds, strikes, and steals.',
      'Team scoring, undo, and reveal-all flows.',
      'Custom question sets and configurable audio.'
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Framer Motion'],
    category: 'web',
    featured: false,
    status: 'Game night build',
    github: 'https://github.com/kairu/family_feud',
    badge: 'FF'
  },
  {
    id: 'automation-toolkit',
    visual: 'terminal',
    title: 'Automation Toolkit',
    tagline: 'Python macros, input tools, and experiments',
    description: 'A collection of Python automation experiments: input interception, threading, and macro tooling built to reduce repetitive hand strain. The repository also holds smaller utilities, server experiments, and prototypes.',
    highlights: [
      'Input interception and threaded macro execution.',
      'Tooling that cut repetitive input strain by roughly 70 percent.',
      'A sandbox for scripts, server experiments, and small utilities.'
    ],
    tech: ['Python', 'Threading', 'Input Interception', 'Windows'],
    category: 'ai',
    featured: false,
    status: 'Toolkit',
    github: 'https://github.com/kairu/python',
    badge: 'PY'
  }
];

const categoryLabels = {
  web: 'Web platform',
  mobile: 'Mobile app',
  ai: 'AI and automation'
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const esc = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[character]));

const techChips = (tech) => tech.map((item) => `<span>${esc(item)}</span>`).join('');

const deckTech = (tech) => {
  const shown = tech.slice(0, 3).map((item) => `<span>${esc(item)}</span>`).join('');
  const extra = tech.length - 3;
  return `${shown}${extra > 0 ? `<span class="is-more">+${extra}</span>` : ''}`;
};

const plannerDays = () => Array.from({ length: 21 }, (_, index) => {
  const day = index + 1;
  const marked = [4, 9, 10, 15, 18].includes(day) ? ' is-marked' : '';
  const current = day === 12 ? ' is-current' : '';
  return `<span class="${(marked + current).trim()}">${day}</span>`;
}).join('');

const visualMarkup = (project) => {
  switch (project.visual) {
    case 'map':
      return `
        <div class="viz-map">
          <div class="viz-map-grid"></div>
          <svg class="viz-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path class="viz-route-halo" d="M12 82 C 27 67 23 46 42 39 S 63 58 86 20"/>
            <path class="viz-route-line" d="M12 82 C 27 67 23 46 42 39 S 63 58 86 20"/>
          </svg>
          <span class="viz-pin viz-pin-start"><i></i></span>
          <span class="viz-pin viz-pin-end"><i></i></span>
          <span class="viz-street viz-street-a">SESSION ROAD</span>
          <span class="viz-street viz-street-b">LEONARD WOOD</span>
          <span class="viz-float viz-search"><i class="viz-dot"></i>Nearby vehicles</span>
          <span class="viz-float viz-count">12 available</span>
        </div>`;
    case 'pos':
      return `
        <div class="viz-pos">
          <div class="viz-window viz-pos-window">
            <div class="viz-window-bar"><span class="viz-lights"><i></i><i></i><i></i></span><span>SuccentrA · POS</span><span class="viz-live">LIVE</span></div>
            <div class="viz-pos-grid">
              <div class="viz-pos-main">
                <span class="viz-kicker">Today</span>
                <strong class="viz-money">PHP 18,420</strong>
                <div class="viz-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              </div>
              <div class="viz-pos-side">
                <div class="viz-mini"><span>Orders</span><b>64</b></div>
                <div class="viz-mini"><span>Avg. sale</span><b>288</b></div>
                <div class="viz-receipt"><i></i><i></i><i></i><i></i></div>
              </div>
            </div>
          </div>
        </div>`;
    case 'ocr':
      return `
        <div class="viz-ocr">
          <div class="viz-doc">
            <div class="viz-doc-head"><span class="viz-doc-mark"></span><span>PROPERTY RECORD</span></div>
            <span class="viz-doc-line is-wide"></span>
            <span class="viz-doc-line"></span>
            <span class="viz-doc-line is-mid"></span>
            <div class="viz-doc-fields"><span></span><span></span><span></span></div>
            <div class="viz-scan"></div>
          </div>
          <span class="viz-float viz-ocr-chip">OCR · 98.4%</span>
          <span class="viz-float viz-ocr-note">0.8s capture</span>
        </div>`;
    case 'planner':
      return `
        <div class="viz-planner">
          <div class="viz-phone">
            <span class="viz-phone-notch"></span>
            <div class="viz-cal-head"><span>March</span><strong>2026</strong></div>
            <div class="viz-week"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
            <div class="viz-cal">${plannerDays()}</div>
            <div class="viz-task"><i>✓</i><span>Morning routine</span><em>7:00</em></div>
          </div>
        </div>`;
    case 'chart':
      return `
        <div class="viz-chart">
          <div class="viz-chart-head"><span>POLY / USDC</span><span class="viz-live"><i></i>LIVE</span></div>
          <svg class="viz-chart-svg" viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="viz-chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#22d3ee" stop-opacity=".32"/>
                <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <path class="viz-chart-area" d="M0 36 L7 33 L14 35 L21 27 L28 30 L35 23 L42 25 L49 18 L56 21 L63 14 L70 17 L77 11 L84 14 L91 8 L100 10 L100 44 L0 44 Z"/>
            <polyline class="viz-chart-line" points="0,36 7,33 14,35 21,27 28,30 35,23 42,25 49,18 56,21 63,14 70,17 77,11 84,14 91,8 100,10"/>
          </svg>
          <div class="viz-chart-ticks"><span>09:00</span><span>13:00</span><span>17:00</span></div>
          <span class="viz-float viz-bot"><i></i>Bot active</span>
          <span class="viz-float viz-pnl">+4.8%</span>
        </div>`;
    case 'scanner':
      return `
        <div class="viz-scanner">
          <div class="viz-window viz-browser">
            <div class="viz-window-bar"><span class="viz-lights"><i></i><i></i><i></i></span><span class="viz-url">pagibig.gov.ph / listings</span></div>
            <div class="viz-scrape-head"><span>PROPERTY</span><span>PRICE</span><span>LOCATION</span></div>
            <div class="viz-scrape-row"><span class="is-wide"></span><span></span><span class="is-short"></span></div>
            <div class="viz-scrape-row"><span class="is-wide"></span><span></span><span class="is-mid"></span></div>
            <div class="viz-scrape-row"><span class="is-mid"></span><span></span><span class="is-short"></span></div>
            <div class="viz-scrape-row"><span class="is-wide"></span><span></span><span class="is-mid"></span></div>
            <div class="viz-progress"><i></i></div>
            <span class="viz-download">CSV · 248 rows</span>
          </div>
        </div>`;
    case 'cases':
      return `
        <div class="viz-cases">
          <div class="viz-case-grid">
            <span>1</span><span>2</span><span>3</span>
            <span>4</span><span>5</span><span>6</span>
            <span>7</span><span>8</span><span>9</span>
          </div>
          <span class="viz-float viz-case-note">Case 7 · $75K</span>
        </div>`;
    case 'survey':
      return `
        <div class="viz-survey">
          <div class="viz-survey-board">
            <div class="viz-survey-head">SURVEY SAYS</div>
            <div class="viz-survey-rows">
              <div class="viz-survey-row"><span>Name a fruit</span><b>42</b></div>
              <div class="viz-survey-row"><span>A beach trip</span><b>31</b></div>
              <div class="viz-survey-row"><span>Something cold</span><b>18</b></div>
              <div class="viz-survey-row"><span>Game night</span><b>9</b></div>
            </div>
            <span class="viz-strike">×</span>
          </div>
        </div>`;
    case 'terminal':
    default:
      return `
        <div class="viz-terminal">
          <div class="viz-window viz-terminal-window">
            <div class="viz-window-bar"><span class="viz-lights"><i></i><i></i><i></i></span><span>automation — python</span></div>
            <div class="viz-term-lines">
              <p><span class="viz-prompt">$</span> python macro.py</p>
              <p class="is-ok">✓ input hook attached</p>
              <p class="is-ok">✓ macro profile loaded</p>
              <p><span class="viz-prompt">$</span> status --all</p>
              <p class="is-cyan">3 jobs running<span class="viz-cursor"></span></p>
            </div>
          </div>
          <span class="viz-key">F8</span>
        </div>`;
  }
};

const deckCardMarkup = (project, index) => {
  const visual = project.visual || 'terminal';
  const featured = project.featured ? '<span class="deck-featured">Featured</span>' : '';
  return `
    <article class="deck-card" data-project-id="${project.id}" data-category="${project.category}" data-index="${index}" data-visual="${visual}" role="group" aria-roledescription="slide" aria-hidden="true">
      <div class="deck-visual deck-visual--${visual}">
        ${visualMarkup(project)}
        <span class="viz-grain" aria-hidden="true"></span>
      </div>
      <div class="deck-side-title" aria-hidden="true">
        <span class="deck-side-index">${String(index + 1).padStart(2, '0')} · ${esc(categoryLabels[project.category])}</span>
        <h3>${esc(project.title)}</h3>
        <p>${esc(project.tagline)}</p>
      </div>
      <div class="deck-body">
        <div class="deck-meta">
          <span class="project-badge" aria-hidden="true">${esc(project.badge)}</span>
          <span class="project-category">${esc(categoryLabels[project.category])}</span>
          ${featured}
        </div>
        <h3>${esc(project.title)}</h3>
        <p class="deck-tagline">${esc(project.tagline)}</p>
        <div class="deck-tech">${deckTech(project.tech)}</div>
        <div class="deck-actions">
          <button class="deck-details" type="button" data-details="${project.id}" aria-label="View details for ${esc(project.title)}">Details <span aria-hidden="true">→</span></button>
          <a class="deck-github" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  `;
};

const filtersContainer = $('#project-filters');

const deckEls = {
  showcase: $('#project-showcase'),
  root: $('#project-deck'),
  stage: $('#deck-stage'),
  prev: $('#deck-prev'),
  next: $('#deck-next'),
  dots: $('#deck-dots'),
  counter: $('#deck-counter'),
  status: $('#deck-status'),
  toggle: $('#deck-toggle'),
  toggleLabel: $('#deck-toggle-label'),
  filterStatus: $('#filter-status'),
  slides: [],
  dotButtons: []
};

const deckState = {
  filter: 'all',
  items: [],
  index: 0,
  userPaused: false,
  focusPaused: false,
  dragPaused: false,
  modalPaused: false,
  inView: false,
  timer: null
};

const AUTOPLAY_MS = 5000;
const padIndex = (value) => String(value).padStart(2, '0');

const isAutoBlocked = () => (
  deckState.userPaused
  || deckState.focusPaused
  || deckState.dragPaused
  || deckState.modalPaused
  || !deckState.inView
  || document.hidden
  || deckState.items.length < 2
);

const clearAuto = () => {
  if (!deckState.timer) return;
  window.clearTimeout(deckState.timer);
  deckState.timer = null;
};

const scheduleAuto = () => {
  clearAuto();
  if (isAutoBlocked()) return;

  deckState.timer = window.setTimeout(() => {
    deckState.timer = null;
    if (isAutoBlocked()) return;
    goTo(deckState.index + 1, { announce: false, restart: false });
    scheduleAuto();
  }, AUTOPLAY_MS);
};

const updateDeck = ({ announce = false } = {}) => {
  const total = deckState.items.length;
  if (!total) return;

  const half = Math.floor(total / 2);
  deckEls.slides.forEach((card, index) => {
    const raw = index - deckState.index;
    const relative = total > 3 ? ((raw + half + total) % total) - half : raw;
    const active = relative === 0;

    card.classList.toggle('is-active', active);
    card.classList.toggle('is-prev', relative === -1);
    card.classList.toggle('is-next', relative === 1);
    card.classList.toggle('is-hidden', Math.abs(relative) > 1);
    card.setAttribute('aria-hidden', String(!active));

    if (active) {
      card.setAttribute('aria-label', `${index + 1} of ${total}: ${deckState.items[index].title}`);
    } else {
      card.removeAttribute('aria-label');
    }
  });

  deckEls.dotButtons.forEach((dot, index) => {
    if (index === deckState.index) {
      dot.setAttribute('aria-current', 'true');
    } else {
      dot.removeAttribute('aria-current');
    }
  });

  deckEls.counter.textContent = `${padIndex(deckState.index + 1)} / ${padIndex(total)}`;

  if (announce) {
    deckEls.status.textContent = `${deckState.index + 1} of ${total}: ${deckState.items[deckState.index].title}`;
  }
};

const goTo = (nextIndex, { announce = true, restart = true } = {}) => {
  const total = deckState.items.length;
  if (!total) return;

  deckState.index = ((nextIndex % total) + total) % total;
  updateDeck({ announce });
  deckEls.stage.style.setProperty('--drag-x', '0px');

  if (restart) scheduleAuto();
};

const syncDeckToggle = () => {
  const canBrowse = deckState.items.length > 1;

  deckEls.toggle.hidden = !canBrowse;
  deckEls.prev.hidden = !canBrowse;
  deckEls.next.hidden = !canBrowse;
  deckEls.dots.hidden = !canBrowse;

  deckEls.toggle.setAttribute('aria-pressed', String(deckState.userPaused));
  deckEls.toggleLabel.textContent = deckState.userPaused ? 'Play' : 'Pause';
  deckEls.toggle.setAttribute('aria-label', deckState.userPaused ? 'Play project showcase' : 'Pause project showcase');
};

const renderDeck = (filter = 'all') => {
  const visible = filter === 'all'
    ? projects
    : projects.filter((project) => project.category === filter);

  deckState.filter = filter;
  deckState.items = visible;
  deckState.index = 0;

  deckEls.stage.innerHTML = visible.map((project, index) => deckCardMarkup(project, index)).join('');
  deckEls.slides = $$('.deck-card', deckEls.stage);

  deckEls.dots.innerHTML = visible.map((project, index) => (
    `<button class="deck-dot" type="button" data-index="${index}" aria-label="Go to ${esc(project.title)}"></button>`
  )).join('');
  deckEls.dotButtons = $$('.deck-dot', deckEls.dots);

  const suffix = filter === 'all' ? '' : ` in ${categoryLabels[filter]}`;
  deckEls.filterStatus.textContent = `Showing ${visible.length} of ${projects.length} projects${suffix}.`;
  deckEls.status.textContent = '';

  $$('.filter-btn', filtersContainer).forEach((button) => {
    const key = button.dataset.filter;
    const count = key === 'all'
      ? projects.length
      : projects.filter((project) => project.category === key).length;
    button.setAttribute('aria-pressed', String(key === filter));
    const counter = $('.filter-count', button);
    if (counter) counter.textContent = String(count);
  });

  updateDeck();
  syncDeckToggle();
  scheduleAuto();
};

const initDeck = () => {
  deckEls.toggle.addEventListener('click', () => {
    deckState.userPaused = !deckState.userPaused;
    syncDeckToggle();
    scheduleAuto();
  });

  deckEls.prev.addEventListener('click', () => goTo(deckState.index - 1));
  deckEls.next.addEventListener('click', () => goTo(deckState.index + 1));

  deckEls.dots.addEventListener('click', (event) => {
    const dot = event.target.closest('.deck-dot');
    if (!dot) return;
    goTo(Number(dot.dataset.index));
  });

  deckEls.root.addEventListener('keydown', (event) => {
    if (event.target !== deckEls.root) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(deckState.index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(deckState.index + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(deckState.items.length - 1);
    }
  });

  deckEls.root.addEventListener('focusin', () => {
    deckState.focusPaused = true;
    scheduleAuto();
  });

  deckEls.root.addEventListener('focusout', (event) => {
    if (deckEls.root.contains(event.relatedTarget)) return;
    deckState.focusPaused = false;
    scheduleAuto();
  });

  let drag = null;
  let suppressClickUntil = 0;

  const clearDrag = (cancelled) => {
    if (!drag) return;
    const { deltaX, moved, pointerId } = drag;
    drag = null;
    deckEls.root.classList.remove('is-dragging');
    deckEls.stage.style.setProperty('--drag-x', '0px');
    deckState.dragPaused = false;
    scheduleAuto();

    if (deckEls.stage.hasPointerCapture?.(pointerId)) {
      deckEls.stage.releasePointerCapture(pointerId);
    }

    if (cancelled || !moved) return;

    suppressClickUntil = performance.now() + 350;
    if (Math.abs(deltaX) > 60) {
      goTo(deckState.index + (deltaX < 0 ? 1 : -1));
    }
  };

  deckEls.stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('a, button')) return;

    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      deltaX: 0,
      moved: false
    };
    deckState.dragPaused = true;
    clearAuto();
    deckEls.root.classList.add('is-dragging');

    try {
      deckEls.stage.setPointerCapture(event.pointerId);
    } catch (error) {
      drag = null;
      deckState.dragPaused = false;
    }
  });

  deckEls.stage.addEventListener('pointermove', (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    if (!drag.moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      drag.moved = true;
    }

    if (!drag.moved) return;

    drag.deltaX = Math.max(-90, Math.min(90, dx));
    deckEls.stage.style.setProperty('--drag-x', `${drag.deltaX}px`);
  });

  deckEls.stage.addEventListener('pointerup', () => clearDrag(false));
  deckEls.stage.addEventListener('pointercancel', () => clearDrag(true));

  deckEls.stage.addEventListener('click', (event) => {
    if (performance.now() < suppressClickUntil) return;
    if (event.target.closest('a, button')) return;

    const card = event.target.closest('.deck-card');
    if (!card) return;

    const index = Number(card.dataset.index);
    if (index !== deckState.index) goTo(index);
  });

  document.addEventListener('visibilitychange', scheduleAuto);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      deckState.inView = entries[0].isIntersecting;
      scheduleAuto();
    }, { rootMargin: '150px 0px' });
    observer.observe(deckEls.showcase);
  } else {
    deckState.inView = true;
  }

  renderDeck('all');
};

const initFilters = () => {
  filtersContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    renderDeck(button.dataset.filter);
  });
};

let lastTrigger = null;

const openModal = (id) => {
  const project = projects.find((item) => item.id === id);
  if (!project) return;

  const modal = $('#project-modal');
  lastTrigger = document.activeElement;

  $('#modal-category').textContent = categoryLabels[project.category];
  $('#modal-title').textContent = project.title;
  $('#modal-tagline').textContent = project.tagline;
  $('#modal-body').innerHTML = `
    <p>${esc(project.description)}</p>
    <ul>${project.highlights.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
    <span class="modal-status">${esc(project.status)}</span>
  `;
  $('#modal-tech').innerHTML = techChips(project.tech);
  $('#modal-link').href = project.github;

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  $$('#site-nav, #main, .site-footer').forEach((region) => { region.inert = true; });
  deckState.modalPaused = true;
  scheduleAuto();

  const closeButton = $('#modal-close');
  window.setTimeout(() => closeButton.focus(), 30);
};

const closeModal = () => {
  const modal = $('#project-modal');
  if (!modal.classList.contains('is-open')) return;

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  $$('#site-nav, #main, .site-footer').forEach((region) => { region.inert = false; });

  if (lastTrigger && typeof lastTrigger.focus === 'function') {
    lastTrigger.focus();
  }
  lastTrigger = null;
  deckState.modalPaused = false;
  scheduleAuto();
};

const initModal = () => {
  const modal = $('#project-modal');
  const panel = $('.modal-panel', modal);

  deckEls.stage.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-details]');
    if (trigger) openModal(trigger.dataset.details);
  });

  $('#modal-close').addEventListener('click', closeModal);
  $('[data-close-modal]', modal).addEventListener('click', closeModal);

  modal.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusable = $$('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])', panel)
      .filter((element) => !element.hasAttribute('disabled'));
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
};

const initNav = () => {
  const toggle = $('#nav-toggle');
  const menu = $('#nav-menu');
  const header = $('#site-nav');

  const closeMenu = () => {
    menu.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  $$('a', menu).forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  const desktopQuery = window.matchMedia('(min-width: 901px)');
  const handleDesktopChange = (event) => {
    if (event.matches) closeMenu();
  };

  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', handleDesktopChange);
  } else {
    desktopQuery.addListener(handleDesktopChange);
  }

  const links = $$('a[href^="#"]', menu);
  const sections = links
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  if (!('IntersectionObserver' in window)) return;

  const visibleSections = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleSections.add(entry.target);
      else visibleSections.delete(entry.target);
    });

    const current = sections.find((section) => visibleSections.has(section));
    if (!current) {
      sections.forEach((section) => section.classList.remove('is-current'));
      return;
    }

    sections.forEach((section) => {
      section.classList.toggle('is-current', section === current);
    });

    const id = current.id;
    links.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach((section) => observer.observe(section));
};

const initHero = () => {
  const role = $('#rotating-role');
  if (!role) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const roles = [
    'AI-Assisted Engineer',
    'Angular + Python Developer',
    'Automation Tinkerer',
    'Prompt-Driven Builder'
  ];
  let index = 0;

  if (reduced.matches) return;

  window.setInterval(() => {
    role.classList.add('is-swapping');
    window.setTimeout(() => {
      index = (index + 1) % roles.length;
      role.textContent = roles[index];
      role.classList.remove('is-swapping');
    }, 300);
  }, 2800);
};

const initReveal = () => {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach((item) => observer.observe(item));
};

const initScrollExperience = () => {
  const progress = $('.scroll-progress span');
  const aura = $('.scroll-aura');
  if (!progress && !aura) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let maxScroll = 0;
  let ticking = false;

  const update = () => {
    const ratio = maxScroll > 0
      ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
      : 0;

    if (progress) {
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (aura) {
      aura.style.transform = reduced.matches
        ? 'none'
        : `translate3d(0, ${(-7 * ratio).toFixed(3)}vh, 0)`;
    }

    ticking = false;
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  const measure = () => {
    maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    requestUpdate();
  };

  const handleMotionChange = () => requestUpdate();

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure, { once: true });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measure).catch(() => {});
  }

  if (reduced.addEventListener) {
    reduced.addEventListener('change', handleMotionChange);
  } else {
    reduced.addListener(handleMotionChange);
  }

  measure();
};

const showToast = (message) => {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2200);
};

const fallbackCopy = (text) => {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch (error) {
    copied = false;
  }
  document.body.removeChild(field);
  return copied;
};

const initCopyEmail = () => {
  const button = $('#copy-email');
  if (!button) return;

  button.addEventListener('click', async () => {
    const email = button.dataset.email;
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      } else {
        copied = fallbackCopy(email);
      }
    } catch (error) {
      copied = fallbackCopy(email);
    }

    showToast(copied ? 'Email copied to clipboard' : 'Copy failed — email is kevindvaguila@gmail.com');
  });
};

const initYear = () => {
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
};

const initHeadshot = () => {
  const image = $('#headshot');
  const fallback = $('#portrait-fallback');
  if (!image || !fallback) return;

  const revealFallback = () => {
    image.style.display = 'none';
    fallback.hidden = false;
  };

  image.addEventListener('error', revealFallback);
  if (image.complete && image.naturalWidth === 0) revealFallback();
};

const skillShortLabels = {
  'Tools & Cloud': 'Tools',
  'AI & Practices': 'AI'
};

const initSkillsOrbit = () => {
  const grid = $('.skills-grid');
  if (!grid) return;

  const groups = $$('.skill-group', grid);
  if (groups.length < 2) return;

  try {
    const orbit = document.createElement('div');
    orbit.className = 'skills-orbit';

    const stage = document.createElement('div');
    stage.className = 'orbit-stage';

    const toggle = document.createElement('button');
    toggle.className = 'orbit-motion-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Pause orbit');
    toggle.innerHTML = `
      <svg class="orbit-icon orbit-icon-pause" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><rect x="2" y="1.5" width="3" height="9" rx="0.6"></rect><rect x="7" y="1.5" width="3" height="9" rx="0.6"></rect></svg>
      <svg class="orbit-icon orbit-icon-play" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3 1.8 10 6 3 10.2Z"></path></svg>
      <span class="orbit-motion-text">Pause</span>
    `;
    const toggleText = $('.orbit-motion-text', toggle);

    const map = document.createElement('div');
    map.className = 'orbit-map';
    map.setAttribute('role', 'group');
    map.setAttribute('aria-label', 'Skill categories');
    map.setAttribute('aria-describedby', 'orbit-hint');

    const outerRing = document.createElement('span');
    outerRing.className = 'orbit-ring orbit-ring-outer';
    outerRing.setAttribute('aria-hidden', 'true');

    const innerRing = document.createElement('span');
    innerRing.className = 'orbit-ring orbit-ring-inner';
    innerRing.setAttribute('aria-hidden', 'true');

    const core = document.createElement('div');
    core.className = 'orbit-core';
    core.setAttribute('aria-hidden', 'true');
    core.innerHTML = '<span><strong>Full</strong>stack</span>';

    const hint = document.createElement('p');
    hint.className = 'sr-only';
    hint.id = 'orbit-hint';
    hint.textContent = 'Choose a category to view its tools in the detail panel.';

    map.append(outerRing, innerRing, core);

    const detail = document.createElement('div');
    detail.className = 'orbit-detail';
    detail.id = 'skills-orbit-detail';
    detail.setAttribute('role', 'region');
    detail.setAttribute('aria-labelledby', 'orbit-detail-title');

    const eyebrow = document.createElement('p');
    eyebrow.className = 'orbit-eyebrow';
    const title = document.createElement('h3');
    title.className = 'orbit-detail-title';
    title.id = 'orbit-detail-title';
    const description = document.createElement('p');
    description.className = 'orbit-description';
    const chips = document.createElement('div');
    chips.className = 'orbit-chips';
    const count = document.createElement('p');
    count.className = 'orbit-count';

    detail.append(eyebrow, title, description, chips, count);

    const entries = groups.map((group) => {
      const heading = $('h3', group);
      const label = heading ? heading.textContent.trim() : '';
      return {
        label,
        shortLabel: skillShortLabels[label] || label,
        description: group.dataset.description || 'Tools and practices in this category.',
        items: $$('.chip', group).map((chip) => chip.textContent.trim())
      };
    }).filter((entry) => entry.label && entry.items.length);

    if (entries.length < 2) return;

    const step = 360 / entries.length;

    const nodes = entries.map((entry, index) => {
      const button = document.createElement('button');
      button.className = 'orbit-node';
      button.type = 'button';
      button.dataset.index = String(index);
      button.setAttribute('aria-controls', detail.id);
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-label', entry.label);
      button.textContent = entry.shortLabel;

      const slot = document.createElement('span');
      slot.className = 'orbit-node-slot';
      slot.append(button);
      map.append(slot);

      return {
        button,
        slot,
        entry,
        baseAngle: -90 + step * index
      };
    });

    const pulse = (button) => {
      map.classList.remove('is-pulsing');
      nodes.forEach(({ button: node }) => node.classList.remove('is-pulsing'));
      void map.offsetWidth;
      map.classList.add('is-pulsing');
      button.classList.add('is-pulsing');
    };

    map.append(hint);

    const status = document.createElement('p');
    status.className = 'sr-only';
    status.id = 'orbit-status';
    status.setAttribute('aria-live', 'polite');

    let activeIndex = -1;
    let lastTopIndex = -1;
    let rotation = 0;
    let mapWidth = 0;
    let mapHeight = 0;
    let inView = false;
    let userPaused = false;
    let hoverPaused = false;
    let focusPaused = false;
    let frameId = 0;
    let lastTime = null;

    const select = (index, { announce = false, animate = false, pulseSelection = false } = {}) => {
      const selected = nodes[index];
      if (!selected) return;
      if (announce && selected.button.getAttribute('aria-pressed') === 'true') return;

      activeIndex = index;

      nodes.forEach(({ button }, nodeIndex) => {
        button.classList.toggle('is-active', nodeIndex === index);
        button.setAttribute('aria-pressed', String(nodeIndex === index));
      });

      eyebrow.textContent = `Selected node \u00b7 ${String(index + 1).padStart(2, '0')}`;
      title.textContent = selected.entry.label;
      description.textContent = selected.entry.description;
      chips.replaceChildren(...selected.entry.items.map((name, chipIndex) => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = name;
        chip.style.animationDelay = `${chipIndex * 18}ms`;
        return chip;
      }));

      const total = selected.entry.items.length;
      count.textContent = `${total} ${total === 1 ? 'tool' : 'tools'}`;

      if (animate) {
        detail.classList.remove('is-updating');
        void detail.offsetWidth;
        detail.classList.add('is-updating');
      }

      if (announce) {
        status.textContent = `${selected.entry.label} selected. ${count.textContent}.`;
      }

      if (pulseSelection) {
        pulse(selected.button);
      }
    };

    const measure = () => {
      mapWidth = map.clientWidth;
      mapHeight = map.clientHeight;
    };

    const render = () => {
      nodes.forEach(({ slot, baseAngle }) => {
        const radians = ((baseAngle + rotation) * Math.PI) / 180;
        const x = mapWidth * 0.36 * Math.cos(radians);
        const y = mapHeight * 0.33 * Math.sin(radians);
        slot.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0)`;
      });
    };

    const topIndex = () => {
      let index = -1;
      nodes.forEach(({ baseAngle }, nodeIndex) => {
        const delta = (((baseAngle + rotation) + 90 + 540) % 360) - 180;
        if (Math.abs(delta) <= 5) index = nodeIndex;
      });
      return index;
    };

    const shouldRun = () => (
      !userPaused
      && !hoverPaused
      && !focusPaused
      && inView
      && !document.hidden
    );

    const frame = (time) => {
      if (!shouldRun()) {
        frameId = 0;
        lastTime = null;
        return;
      }

      if (lastTime === null) lastTime = time;
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      rotation += (360 / 48) * delta;
      if (rotation >= 360) rotation -= 360;

      render();

      const index = topIndex();
      if (index !== lastTopIndex) {
        if (index >= 0 && index !== activeIndex) {
          select(index, { animate: true });
        }
        lastTopIndex = index;
      }

      frameId = requestAnimationFrame(frame);
    };

    const sync = () => {
      const run = shouldRun();
      map.classList.toggle('is-motion-paused', !run);
      toggle.classList.toggle('is-paused', userPaused);
      toggle.setAttribute('aria-label', userPaused ? 'Play orbit' : 'Pause orbit');
      toggleText.textContent = userPaused ? 'Play' : 'Pause';

      if (run && !frameId) {
        lastTime = null;
        frameId = requestAnimationFrame(frame);
      } else if (!run && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
        lastTime = null;
      }
    };

    toggle.addEventListener('click', () => {
      userPaused = !userPaused;
      sync();
    });

    map.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      hoverPaused = true;
      sync();
    });

    map.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      hoverPaused = false;
      sync();
    });

    map.addEventListener('focusin', () => {
      focusPaused = true;
      sync();
    });

    map.addEventListener('focusout', (event) => {
      if (event.relatedTarget && map.contains(event.relatedTarget)) return;
      focusPaused = false;
      sync();
    });

    nodes.forEach(({ button }, index) => {
      button.addEventListener('click', () => {
        select(index, { announce: true, animate: true, pulseSelection: true });
      });
    });

    stage.append(toggle, map);
    orbit.append(stage, detail, status);
    grid.insertAdjacentElement('afterend', orbit);
    grid.hidden = true;

    measure();
    render();
    select(0, {});
    lastTopIndex = topIndex();

    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        measure();
        render();
      }).observe(map);
    } else {
      window.addEventListener('resize', () => {
        measure();
        render();
      });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        sync();
      }, { threshold: 0.15 }).observe(map);
    } else {
      inView = true;
      sync();
    }

    document.addEventListener('visibilitychange', sync);

    sync();
  } catch (error) {
    return;
  }
};

const init = () => {
  initDeck();
  initFilters();
  initModal();
  initNav();
  initHero();
  initSkillsOrbit();
  initReveal();
  initScrollExperience();
  initCopyEmail();
  initYear();
  initHeadshot();
};

init();
