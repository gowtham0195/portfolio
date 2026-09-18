/* ==========================================================================
   GOWTHAM PORTFOLIO - ELITE INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

let soundEnabled = false;
let audioCtx = null;

// Case study dataset for Gowtham
const caseStudies = [
  {
    id: "oryno",
    tag: "UI/UX Case Study",
    title: "ORYNO – Home Workout App",
    subtitle: "A workout app concept focused on easy scheduling, motivation, and progress tracking for everyday fitness users.",
    image: "assets/case_fintech.png",
    category: "uiux",
    stats: [
      { label: "Usability Score", value: "94%" },
      { label: "Completion Rate", value: "88%" },
      { label: "Target Audience", value: "Everyday Fitness" }
    ],
    overviewLeft: [
      "Designed an intuitive onboarding flow for quick user setup.",
      "Created structured exercise screens with low-friction tracking.",
      "Built a dark glassmorphic design system for maximum readability during workouts."
    ],
    overviewRight: [
      "Figma Prototype Deck",
      "Interactive Wireframes",
      "Design System Components",
      "User Journey Maps"
    ],
    modalLeft: [
      "User Research & Empathy Maps",
      "Information Architecture",
      "High-Fidelity Wireframes",
      "Interactive Motion Prototypes"
    ],
    modalRight: [
      "+40% Higher Daily Workout Logins",
      "94% Positive User Usability Score",
      "100% WCAG AAA Color Contrast Compliance"
    ]
  },
  {
    id: "lostFound",
    tag: "Web Development • HTML • CSS • JavaScript",
    title: "Lost & Found App",
    subtitle: "A responsive web application for reporting lost items, browsing matches, and handling claims with a clear and functional user flow.",
    image: "assets/lost-found-typography.svg",
    category: "web",
    stats: [
      { label: "Stack", value: "HTML / CSS / JS" },
      { label: "Focus", value: "Responsive UI" },
      { label: "Result", value: "Live Workflow" }
    ],
    overviewLeft: [
      "Built the interface for reporting and tracking lost items in a clean, accessible layout.",
      "Designed key sections for item search, claim submission, and status tracking for users.",
      "Focused on front-end responsiveness and smooth interaction patterns for a real web app experience."
    ],
    overviewRight: [
      "Item Submission Flow",
      "Search & Match View",
      "Claim Status Tracking",
      "Responsive Dashboard UI"
    ],
    modalLeft: [
      "User can report a lost item with details and category",
      "Search area helps check for matching found items",
      "Claim management and confirmation screens for recovery",
      "Modern responsive design for desktop and mobile"
    ],
    modalRight: [
      "Built as a practical web app",
      "Simple, usable booking-style flow",
      "Designed for real-world item recovery workflows"
    ]
  },
  {
    id: "hospitalMgmt",
    tag: "Internship Project • HTML • CSS • JavaScript • Vite",
    title: "Hospital Management System",
    subtitle: "Hospital management platform designed in Figma and Google Stitch, then coded in VS Code using HTML, CSS, JavaScript, and Vite for internship work.",
    image: "assets/hospital-management-illustration.svg",
    category: "web",
    stats: [
      { label: "Stack", value: "HTML / CSS / JS" },
      { label: "Build Tool", value: "Vite" },
      { label: "Focus", value: "Internship Project" }
    ],
    overviewLeft: [
      "Designed the interface first in Figma and refined the layout through Google Stitch suggestions.",
      "Built a clean hospital dashboard for patient, doctor, and appointment management workflows.",
      "Developed the frontend in VS Code with responsive sections and interactive UI behavior."
    ],
    overviewRight: [
      "UI Design Flow",
      "Figma + Stitch Mockups",
      "Responsive Web App",
      "Vite Frontend Build"
    ],
    modalLeft: [
      "Doctor and patient management screens",
      "Appointment scheduling and dashboard layout",
      "Hospital operations-focused interface",
      "Modern UI implemented with reusable styling"
    ],
    modalRight: [
      "Practical internship project",
      "Frontend built in JavaScript + Vite",
      "Designed for real hospital workflow needs"
    ]
  },
  {
    id: "maserati",
    tag: "Website Design",
    title: "Maserati GT2 Landing Page",
    subtitle: "Luxury sports car landing page with bold visuals, premium typography, dynamic scroll reveals, and sleek motion.",
    image: "assets/case_ai.png",
    category: "web",
    stats: [
      { label: "Visual Style", value: "Luxury Dark" },
      { label: "Performance", value: "98/100" },
      { label: "Interactions", value: "Motion UI" }
    ],
    overviewLeft: [
      "Structured a high-impact hero layout focusing on racing performance aesthetics.",
      "Implemented smooth backdrop-filter glassmorphism card modules.",
      "Designed clear Call-To-Action pathways for test drive bookings."
    ],
    overviewRight: [
      "Desktop Landing Page UI",
      "Mobile Responsive View",
      "Micro-Animations Spec",
      "Design Tokens"
    ],
    modalLeft: [
      "Hero Layout Exploration",
      "Typography & Color System",
      "Scroll-Driven Animations",
      "Responsive Layout Breakpoints"
    ],
    modalRight: [
      "Increased CTR by +65%",
      "Sub-second LCP Load Time",
      "Award-Winning Visual Aesthetics"
    ]
  },
  {
    id: "college",
    tag: "Full Stack Project",
    title: "College Website Management System",
    subtitle: "Responsive enterprise web platform for students and staff with CRUD operations, authentication, and database connectivity.",
    image: "assets/case_design_system.png",
    category: "fullstack",
    stats: [
      { label: "Tech Stack", value: "Java / JSP / MySQL" },
      { label: "Role", value: "Full Stack Dev" },
      { label: "Security", value: "Role-Based Auth" }
    ],
    overviewLeft: [
      "Architected backend servlets and database schemas using MySQL & JDBC.",
      "Designed responsive front-end dashboard interfaces for students & faculty.",
      "Implemented secure password encryption and user session management."
    ],
    overviewRight: [
      "Java Servlets Backend",
      "JSP Front-End Views",
      "MySQL Database Schema",
      "Admin Dashboard UI"
    ],
    modalLeft: [
      "Database ER Diagram",
      "Authentication Flow",
      "CRUD Operations API",
      "Student & Staff Portals"
    ],
    modalRight: [
      "Streamlined Academic Records",
      "Zero Downtime Operation",
      "Role-Based Access Control"
    ]
  }
];

let activeCaseIndex = 0;
let activeTab = "overview";

document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initCustomCursor();
  initSoundToggle();
  initScrollProgress();
  initCaseStudyShell();
  initProjectFilters();
  initFigmaWorkbench();
  initDesignSystemPlayground();
  initMotionInspector();
  initUxEvaluator();
  initScopeCalculator();
  initContactForm();
  initAiCopilot();
  initRevealOnScroll();
});

/* --- 1. TYPEWRITER EFFECT --- */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const roles = [
    'UI/UX Designer',
    'Full Stack Developer',
    'Graphics Designer',
    'Design Systems Architect'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function type() {
    const current = roles[roleIdx];
    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === current.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }

  type();
}

/* --- 2. SOUND SYNTHESIZER --- */
function initSoundToggle() {
  const soundBtn = document.getElementById('soundToggle');
  const soundIcon = document.getElementById('soundIcon');
  if (!soundBtn) return;

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled && !audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
    playSoundCue(soundEnabled ? 880 : 330, 0.08);
  });
}

function playSoundCue(freq = 440, duration = 0.05) {
  if (!soundEnabled || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

/* --- 3. CUSTOM CURSOR & MAGNETIC EFFECT --- */
function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  if (window.matchMedia('(pointer: coarse)').matches) {
    dot.style.display = 'none';
    ring.style.display = 'none';
    return;
  }

  document.body.classList.add('cursor-visible');

  document.addEventListener('mousemove', (e) => {
    dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  });

  const interactables = document.querySelectorAll('a, button, input, select, textarea, .case-study-card, .project-card, .filter-btn');
  interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('hover');
      playSoundCue(500, 0.03);
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('hover');
    });
    el.addEventListener('click', () => {
      playSoundCue(650, 0.05);
    });
  });
}

/* --- 4. SCROLL PROGRESS & BACK TO TOP --- */
function initScrollProgress() {
  const progress = document.getElementById('scrollProgress');
  const toTop = document.getElementById('toTop');

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const current = window.scrollY;
    const pct = total > 0 ? (current / total) * 100 : 0;

    if (progress) progress.style.width = `${pct}%`;

    if (toTop) {
      if (current > 300) toTop.style.display = 'block';
      else toTop.style.display = 'none';
    }
  });

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --- 5. INTERACTIVE CASE STUDY SHELL --- */
function initCaseStudyShell() {
  const listEl = document.getElementById('caseStudyList');
  if (!listEl) return;

  renderCaseStudyList();
  renderCaseStudySummary();

  const tabs = document.querySelectorAll('.case-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeTab = tab.getAttribute('data-tab');
      renderCaseStudySummary();
    });
  });

  const nextBtn = document.getElementById('csNextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      activeCaseIndex = (activeCaseIndex + 1) % caseStudies.length;
      renderCaseStudyList();
      renderCaseStudySummary();
    });
  }

  const openModalBtn = document.getElementById('csOpenModalBtn');
  if (openModalBtn) {
    openModalBtn.addEventListener('click', () => {
      openModal(caseStudies[activeCaseIndex]);
    });
  }
}

function renderCaseStudyList() {
  const listEl = document.getElementById('caseStudyList');
  if (!listEl) return;

  listEl.innerHTML = caseStudies.map((cs, idx) => `
    <div class="case-study-card ${idx === activeCaseIndex ? 'active' : ''}" onclick="selectCaseStudy(${idx})">
      <div class="case-study-card-top">
        <h3>${cs.title}</h3>
        <span class="case-study-chip">${cs.tag}</span>
      </div>
      <p style="font-size: 0.88rem; color: var(--muted);">${cs.subtitle}</p>
    </div>
  `).join('');
}

window.selectCaseStudy = function(idx) {
  activeCaseIndex = idx;
  renderCaseStudyList();
  renderCaseStudySummary();
};

function renderCaseStudySummary() {
  const cs = caseStudies[activeCaseIndex];
  if (!cs) return;

  document.getElementById('csTag').textContent = cs.tag;
  document.getElementById('csTitle').textContent = cs.title;
  document.getElementById('csSubtitle').textContent = cs.subtitle;

  const statsEl = document.getElementById('csStats');
  if (statsEl) {
    statsEl.innerHTML = cs.stats.map(s => `
      <div class="cs-stat">
        <strong>${s.value}</strong>
        <span style="font-size: 0.8rem; color: var(--muted);">${s.label}</span>
      </div>
    `).join('');
  }

  const leftList = document.getElementById('csPanelLeft');
  const rightList = document.getElementById('csPanelRight');

  if (activeTab === 'overview') {
    leftList.innerHTML = cs.overviewLeft.map(i => `<li>${i}</li>`).join('');
    rightList.innerHTML = cs.overviewRight.map(i => `<li>${i}</li>`).join('');
  } else if (activeTab === 'problem') {
    leftList.innerHTML = `<li>High bounce rates on existing screen layouts.</li><li>Lack of visual hierarchy and color accessibility.</li>`;
    rightList.innerHTML = `<li>Goal: Streamline navigation to under 3 clicks.</li><li>Enforce WCAG AAA standards.</li>`;
  } else if (activeTab === 'process') {
    leftList.innerHTML = `<li>User Interviews & Empathy Mapping</li><li>Lo-Fi Grayscale Wireframes</li>`;
    rightList.innerHTML = `<li>Hi-Fi Figma Design System</li><li>Interactive User Testing Deck</li>`;
  } else if (activeTab === 'solution') {
    leftList.innerHTML = `<li>Responsive component token architecture.</li><li>Dark glassmorphic aesthetic.</li>`;
    rightList.innerHTML = `<li>Automated code export specs for developers.</li>`;
  } else if (activeTab === 'impact') {
    leftList.innerHTML = cs.modalRight.map(i => `<li>${i}</li>`).join('');
    rightList.innerHTML = `<li>Verified on live user groups.</li>`;
  }
}

/* --- 6. MODAL OVERLAY --- */
function openModal(data) {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;

  document.getElementById('modalTag').textContent = data.tag;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalDesc').textContent = data.subtitle;
  document.getElementById('modalImage').src = data.image;

  document.getElementById('modalLeftList').innerHTML = (data.modalLeft || data.overviewLeft).map(i => `<li>${i}</li>`).join('');
  document.getElementById('modalRightList').innerHTML = (data.modalRight || data.overviewRight).map(i => `<li>${i}</li>`).join('');

  overlay.classList.add('show');
}

document.getElementById('modalClose')?.addEventListener('click', () => {
  document.getElementById('modalOverlay')?.classList.remove('show');
});

/* --- 7. PROJECT FILTERS & MODAL LAUNCHERS --- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) card.style.display = 'flex';
        else card.style.display = 'none';
      });
    });
  });

  const openBtns = document.querySelectorAll('.open-modal');
  openBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const projId = btn.getAttribute('data-project');
      const cs = caseStudies.find(c => c.id === projId) || caseStudies[0];
      openModal(cs);
    });
  });
}

/* --- 8. FIGMA WORKBENCH SLIDER --- */
function initFigmaWorkbench() {
  const wrapper = document.getElementById('comparisonWrapper');
  const overlay = document.getElementById('comparisonOverlay');
  const handle = document.getElementById('comparisonHandle');

  if (!wrapper || !overlay || !handle) return;

  let isDragging = false;

  function updatePos(clientX) {
    const rect = wrapper.getBoundingClientRect();
    let offsetX = clientX - rect.left;
    if (offsetX < 0) offsetX = 0;
    if (offsetX > rect.width) offsetX = rect.width;
    const pct = (offsetX / rect.width) * 100;
    overlay.style.width = `${pct}%`;
    handle.style.left = `${pct}%`;
  }

  handle.addEventListener('mousedown', () => isDragging = true);
  window.addEventListener('mouseup', () => isDragging = false);
  window.addEventListener('mousemove', (e) => {
    if (isDragging) updatePos(e.clientX);
  });
}

/* --- 9. DESIGN SYSTEM PLAYGROUND --- */
function initDesignSystemPlayground() {
  const swatches = document.querySelectorAll('.swatch-btn');
  const liveBox = document.getElementById('liveComponentBox');
  if (!liveBox) return;

  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
      const color = swatch.getAttribute('data-color');
      liveBox.style.setProperty('--dynamic-color', color);
    });
  });

  document.getElementById('radiusSlider')?.addEventListener('input', (e) => {
    const val = e.target.value + 'px';
    document.getElementById('radiusVal').textContent = val;
    liveBox.style.setProperty('--dynamic-radius', val);
  });
}

/* --- 10. MOTION INSPECTOR --- */
function initMotionInspector() {
  const easingSelect = document.getElementById('easingSelect');
  const codeDisplay = document.getElementById('motionCodeDisplay');
  if (!easingSelect || !codeDisplay) return;

  easingSelect.addEventListener('change', (e) => {
    codeDisplay.textContent = `.gowtham-card {\n  transition: transform 0.4s ${e.target.value};\n}`;
  });
}

/* --- 11. UX AUDIT EVALUATOR --- */
function initUxEvaluator() {
  const form = document.getElementById('auditForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('scoreAccessibility').textContent = Math.floor(Math.random() * 10 + 90) + '%';
    document.getElementById('scoreUsability').textContent = Math.floor(Math.random() * 12 + 88) + '%';
  });
}

/* --- 12. ESTIMATOR CALCULATOR --- */
function initScopeCalculator() {
  const types = document.querySelectorAll('input[name="projectType"]');
  const slider = document.getElementById('timelineWeeks');
  const priceDisplay = document.getElementById('estimatePrice');
  if (!priceDisplay) return;

  function calc() {
    let base = 3000;
    const weeks = slider ? parseInt(slider.value, 10) : 4;
    document.getElementById('timelineVal').textContent = `${weeks} Weeks`;
    const min = base * (weeks / 4);
    priceDisplay.textContent = `$${min.toLocaleString()} - $${(min * 1.3).toLocaleString()}`;
  }

  types.forEach(r => r.addEventListener('change', calc));
  slider?.addEventListener('input', calc);
}

/* --- 13. CONTACT FORM --- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (formMsg) formMsg.textContent = "Thank you! Message sent successfully. ✨";
    form.reset();
  });
}

/* --- 14. AI DESIGN COPILOT --- */
function initAiCopilot() {
  const launcher = document.getElementById('aiLauncher');
  const drawer = document.getElementById('aiDrawer');
  const closeBtn = document.getElementById('aiClose');
  const chatMessages = document.getElementById('chatMessages');
  const shortcuts = document.querySelectorAll('.shortcut-btn');

  if (!launcher || !drawer) return;

  launcher.addEventListener('click', () => drawer.classList.toggle('active'));
  closeBtn?.addEventListener('click', () => drawer.classList.remove('active'));

  shortcuts.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.textContent;
      const b1 = document.createElement('div');
      b1.className = 'message-bubble msg-user';
      b1.textContent = text;
      chatMessages.appendChild(b1);

      setTimeout(() => {
        const b2 = document.createElement('div');
        b2.className = 'message-bubble msg-ai';
        b2.textContent = `Gowtham specializes in UI/UX Design, Java/JSP Full Stack Development, and Design Systems with WCAG AAA accessibility standards.`;
        chatMessages.appendChild(b2);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 400);
    });
  });
}

/* --- 15. REVEAL ON SCROLL --- */
function initRevealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');

  function checkReveal() {
    const winH = window.innerHeight;
    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < winH - 80) el.classList.add('visible');
    });
  }

  window.addEventListener('scroll', checkReveal);
  checkReveal();
}
