// =========================================================
// SAKSHI GANESHKAR — PORTFOLIO INTERACTIONS
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- MOBILE NAV TOGGLE ---------- */
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  navToggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });
  navList.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- SCROLLSPY: active nav highlighting ---------- */
  const sections = document.querySelectorAll('main .section');
  const navLinks = document.querySelectorAll('.nav-list a');
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(l => l.classList.toggle('active', l.dataset.nav === id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
  sections.forEach(s => spyObserver.observe(s));

  /* ---------- SECTION HEADING REVEALS ---------- */
  const headingEls = document.querySelectorAll('.section > .wrap > .section-eyebrow, .section > .wrap > .section-title, .section > .wrap > .section-sub');
  headingEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    if (el.classList.contains('section-title')) el.style.transitionDelay = '80ms';
    if (el.classList.contains('section-sub')) el.style.transitionDelay = '150ms';
  });
  const headingObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  headingEls.forEach(el => headingObserver.observe(el));

  /* ---------- SKILL TAG STAGGER ---------- */
  document.querySelectorAll('.skill-group').forEach((group, gi) => {
    group.style.opacity = '0';
    group.style.transform = 'translateY(12px)';
    group.style.transition = 'opacity .5s ease, transform .5s ease';
    group.style.transitionDelay = `${gi * 60}ms`;
  });
  const skillGroupObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.skill-group').forEach(el => skillGroupObserver.observe(el));

  /* ---------- SCROLL-TRIGGERED FADE-IN for timeline & cards (staggered) ---------- */
  const revealGroups = [
    '.timeline .tl-item',
    '.mini-grid .mini-card',
    '.achv-grid .achv-card',
    '#certGrid .cert-card',
    '.connect-grid .connect-card',
    '.why-grid .why-item',
  ];
  revealGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i * 70, 420)}ms`;
    });
  });
  const revealTargets = document.querySelectorAll('.tl-item, .mini-card, .achv-card, .cert-card, .connect-card, .flagship, .why-item');
  revealTargets.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(16px)'; el.style.transition = 'opacity .6s ease, transform .6s ease'; });
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.03 });
  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- TIMELINE SCROLL PROGRESS ---------- */
  const timelineEl = document.getElementById('timeline');
  if (timelineEl) {
    const progressBar = document.createElement('div');
    progressBar.className = 'timeline-progress';
    timelineEl.appendChild(progressBar);

    let ticking = false;
    function updateTimelineProgress() {
      const rect = timelineEl.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const total = rect.height;
      const visibleStart = viewportH * 0.75;
      let progressPx = visibleStart - rect.top;
      progressPx = Math.max(0, Math.min(progressPx, total));
      progressBar.style.height = progressPx + 'px';
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateTimelineProgress);
        ticking = true;
      }
    }, { passive: true });
    updateTimelineProgress();
  }

  /* ---------- COPY EMAIL ---------- */
  function setupCopyEmail(btn) {
    if (!btn) return;
    const email = btn.dataset.email;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        const valueEl = btn.querySelector('.connect-value') || btn;
        const original = valueEl.textContent;
        valueEl.textContent = 'Copied to clipboard ✓';
        setTimeout(() => { valueEl.textContent = original; }, 1800);
      } catch (e) {
        window.location.href = `mailto:${email}`;
      }
    });
  }
  setupCopyEmail(document.getElementById('copyEmailHero'));
  setupCopyEmail(document.getElementById('copyEmailConnect'));

  /* ---------- SKILLS → PROJECT READOUT ---------- */
  const skillMap = {
    java: { title: 'Java', items: [{ name: 'SentinelCore', desc: 'Java 21 backend: detection, correlation, ingestion and reports.' }] },
    springboot: { title: 'Spring Boot', items: [{ name: 'SentinelCore', desc: 'REST API and event-processing backend.' }] },
    typescript: { title: 'TypeScript', items: [{ name: 'SentinelCore', desc: 'React front end.' }] },
    sql: { title: 'SQL', items: [{ name: 'SentinelCore', desc: 'Relational data in PostgreSQL.' }] },
    springsecurity: { title: 'Spring Security', items: [{ name: 'SentinelCore', desc: 'JWT authentication and 3-role access control.' }] },
    jpa: { title: 'Spring Data JPA', items: [{ name: 'SentinelCore', desc: 'Data access to PostgreSQL.' }] },
    kafka: { title: 'Apache Kafka', items: [{ name: 'SentinelCore', desc: '3-stage event pipeline with dead-letter handling.' }] },
    socketio: { title: 'Socket.IO', items: [{ name: 'SmartDine Pro', desc: 'Live kitchen and waiter updates.' }] },
    tailwind: { title: 'Tailwind CSS', items: [{ name: 'SentinelCore', desc: 'Styling for the React interface.' }, { name: 'SmartDine Pro', desc: 'Styling across the role-based views.' }] },
    bootstrap: { title: 'Bootstrap', items: [{ name: 'Frontend toolkit', desc: 'CSS framework for responsive layouts.' }] },
    postgresql: { title: 'PostgreSQL', items: [{ name: 'SentinelCore', desc: 'Source of truth for events, alerts, incidents and audit logs.' }] },
    redis: { title: 'Redis', items: [{ name: 'SentinelCore', desc: 'Rate limiting and short-lived state.' }] },
    docker: { title: 'Docker', items: [{ name: 'SentinelCore', desc: 'Docker Compose setup with 7 services.' }] },
    actions: { title: 'GitHub Actions', items: [{ name: 'SentinelCore', desc: 'Continuous integration.' }] },
    aws: { title: 'AWS', items: [{ name: 'Certification', desc: 'AWS Academy Cloud Foundations, March 2026.' }] },
    junit: { title: 'JUnit', items: [{ name: 'SentinelCore', desc: 'Backend automated tests.' }] },
    testcontainers: { title: 'Testcontainers', items: [{ name: 'SentinelCore', desc: 'Integration tests with real PostgreSQL and Kafka.' }] },
    vitest: { title: 'Vitest', items: [{ name: 'SentinelCore', desc: 'Frontend tests.' }] },
    postman: { title: 'Postman', items: [{ name: 'API testing', desc: 'Tool for testing REST APIs.' }] },
    swagger: { title: 'Swagger/OpenAPI', items: [{ name: 'SentinelCore', desc: 'Interactive API documentation.' }] },
    maven: { title: 'Maven', items: [{ name: 'SentinelCore', desc: 'Backend build and dependency management.' }] },
    networks: { title: 'Computer Networks', items: [{ name: 'Certification', desc: 'NPTEL Computer Networks (Elite), IIT Indore, 2026.' }] },
    eda: { title: 'Event-Driven Architecture', items: [{ name: 'SentinelCore', desc: 'Kafka-based pipeline from event to incident.' }] },
    javascript: { title: 'JavaScript', items: [
      { name: 'SmartDine Pro', desc: 'Core logic across the full-stack platform.' },
      { name: 'Smart Study Planner', desc: 'Scheduling engine and interactive UI.' },
      { name: 'All Foundation Builds', desc: 'Weather App, To-Do List, Stopwatch, Reverse Timer.' }
    ]},
    html: { title: 'HTML', items: [{ name: 'Foundation Builds', desc: 'Structural markup for all vanilla-JS mini projects.' }]},
    css: { title: 'CSS', items: [{ name: 'Foundation Builds', desc: 'Styling for early practice projects before moving to React.' }]},
    react: { title: 'React.js', items: [{ name: 'SentinelCore', desc: 'Role-based security operations interface.' },
      { name: 'SmartDine Pro', desc: 'Multi-role frontend — Admin, Manager, Waiter, Kitchen, Cashier views.' },
      { name: 'Smart Study Planner', desc: 'Interactive scheduling UI and analytics dashboard.' }
    ]},
    angular: { title: 'Angular', items: [
      { name: 'Core Frontend Skill', desc: 'Component-based frontend framework, part of the broader frontend toolkit alongside React.' }
    ]},
    nodejs: { title: 'Node.js', items: [
      { name: 'SmartDine Pro', desc: 'Backend runtime for the REST API and Socket.IO server.' },
      { name: 'Smart Study Planner', desc: 'Backend runtime for scheduling and analytics APIs.' }
    ]},
    express: { title: 'Express.js', items: [
      { name: 'SmartDine Pro', desc: 'REST API framework handling role-based routes.' },
      { name: 'Smart Study Planner', desc: 'RESTful APIs for task, session, and habit modules.' }
    ]},
    restapi: { title: 'REST APIs', items: [{ name: 'SentinelCore', desc: 'Secured Spring Boot REST API.' },
      { name: 'SmartDine Pro', desc: 'Secure REST API with JWT auth and role-based authorization.' },
      { name: 'Smart Study Planner', desc: 'RESTful APIs across task, study-session, and habit-tracking modules.' }
    ]},
    jwt: { title: 'JWT Authentication', items: [{ name: 'SentinelCore', desc: 'Access and refresh token authentication.' },
      { name: 'SmartDine Pro', desc: 'JWT auth with single-active-session enforcement across 5 roles.' },
      { name: 'Smart Study Planner', desc: 'Secure JWT-authenticated user sessions.' }
    ]},
    mongodb: { title: 'MongoDB', items: [
      { name: 'SmartDine Pro', desc: 'Primary database for orders, staff, and billing records.' },
      { name: 'Smart Study Planner', desc: 'Stores tasks, study sessions, and habit-tracking data.' }
    ]},
    mysql: { title: 'MySQL', items: [{ name: 'Listed technical skill', desc: 'Relational database experience from coursework and practice.' }]},
    git: { title: 'Git', items: [{ name: 'All Projects', desc: 'Version control across every repository on GitHub.' }]},
    github: { title: 'GitHub', items: [{ name: 'All Projects', desc: 'Every project — flagship and foundation — is hosted and public.' }]},
    vscode: { title: 'VS Code', items: [{ name: 'Primary Editor', desc: 'Used across all development work.' }]},
    vercel: { title: 'Vercel', items: [{ name: 'Deployment', desc: 'Listed tool for frontend deployment workflows.' }]},
    oop: { title: 'Object-Oriented Programming', items: [{ name: 'Java & JavaScript', desc: 'Core programming paradigm applied across languages.' }]},
    authn: { title: 'Authentication', items: [{ name: 'SentinelCore', desc: 'JWT sign-in with sign-in throttling.' },
      { name: 'SmartDine Pro', desc: 'JWT-based login with single-active-session enforcement.' },
      { name: 'Smart Study Planner', desc: 'Secure user authentication for personalized plans.' }
    ]},
    authz: { title: 'Authorization', items: [{ name: 'SentinelCore', desc: '3-role access control enforced on the backend.' },{ name: 'SmartDine Pro', desc: 'Role-based authorization across 5 distinct roles.' }]},
    debugging: { title: 'Debugging', items: [{ name: 'Applied throughout', desc: 'Core skill used across every full-stack build.' }]},
    presentation: { title: 'Presentation', type: 'soft', desc: 'I have given several academic and technical presentations during my engineering journey, including explaining project ideas and technical concepts in front of faculty and audiences. These experiences have helped me become more confident in presenting my work.' },
    teamwork: { title: 'Team Collaboration', type: 'soft', desc: 'I have worked with teams during hackathons and project activities, including participating in a hackathon in Pune where we collaborated on ideas, divided tasks, solved problems together, and presented our solution.' },
    timemgmt: { title: 'Time Management', type: 'soft', desc: 'Managing engineering studies alongside building projects, learning new technologies, certifications, and technical activities has helped me improve how I prioritize tasks and manage my time.' },
  };

  const readout = document.getElementById('skillsReadout');
  document.querySelectorAll('.skill-tag[data-skill]').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('.skill-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      const data = skillMap[tag.dataset.skill];
      if (!data) return;
      if (data.type === 'soft') {
        readout.innerHTML = `
          <p class="readout-title">${data.title}</p>
          <div class="readout-proj">
            <p>${data.desc}</p>
          </div>
        `;
      } else {
        readout.innerHTML = `
          <p class="readout-title">${data.title} — used in</p>
          ${data.items.map(i => `
            <div class="readout-proj">
              <h5>${i.name}</h5>
              <p>${i.desc}</p>
            </div>
          `).join('')}
        `;
      }
    });
  });

  /* ---------- ROLE EXPLORER (SmartDine Pro) ---------- */
  const roleData = {
    admin: 'Full system oversight — manages staff accounts, shift access, and views financial and expense-anomaly reports across the platform.',
    manager: 'Oversees daily operations — table assignments, staff shifts, and order flow across the restaurant floor.',
    waiter: 'Takes and manages table orders, sends them live to the kitchen, and tracks order status in real time via Socket.IO.',
    kitchen: 'Receives live order updates, manages preparation status, and communicates readiness back to waiters instantly.',
    cashier: 'Handles GST-itemized PDF billing and split payments at checkout, with single-active-session enforcement per shift.',
  };
  const roleTabs = document.querySelectorAll('.role-tab');
  const roleDesc = document.getElementById('roleDesc');
  roleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      roleTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      roleDesc.textContent = roleData[tab.dataset.role];
    });
  });

  /* ---------- CERTIFICATE LIGHTBOX ---------- */
  const certData = {
    java: { src: 'assets/certs/full-stack-java.jpg', caption: 'Full Stack Java Training — Digital Academy' },
    networks: { src: 'assets/certs/nptel-computer-networks.jpg', caption: 'NPTEL — Computer Networks (Elite) — IIT Indore, Jul–Oct 2026' },
    infosys: { src: 'assets/certs/infosys-time-management.jpg', caption: 'Effective Time Management — Infosys Springboard, May 2025' },
    aws: { src: 'assets/certs/aws-academy-cloud-foundations.jpg', caption: 'AWS Academy Cloud Foundations — AWS Academy · 20 hours', verify: 'https://www.credly.com/go/Y8a1PT7I' },
    oracle: { src: 'assets/certs/oracle-cloud-infrastructure.jpg', caption: 'Oracle Cloud Infrastructure Foundations I — Oracle Academy, May 2026' },
    nptel: { src: 'assets/certs/nptel-soft-skill-development.jpg', caption: 'NPTEL — Soft Skill Development (Elite) — IIT Kharagpur, Jul–Sep 2024' },
    mahindra: { src: 'assets/certs/mahindra-employability-skill-training.jpg', caption: 'Employability Skill Training Programme — Mahindra Pride Classroom, Naandi Foundation, 7–14 Aug 2026' },
    etesa: { src: 'assets/certs/etesa-ecocraft-carnival.jpg', caption: 'Runner-up, EcoCraft Carnival (GenAI) — ETESA Students Association' },
    zensar: { src: 'assets/certs/zensar-sheinspires-hackathon.jpg', caption: 'SheInspires 2.0 AI Hackathon — Zensar Learning Academy' },
    technokrest: { src: 'assets/certs/technokrest-2k26.jpg', caption: 'Web Crafter — Technokrest 2K26, National Level Technical Symposium' },
  };

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(key) {
    const data = certData[key];
    if (!data) return;
    lightboxImg.src = data.src;
    lightboxImg.alt = data.caption;
    lightboxCaption.innerHTML = data.caption + (data.verify ? ` &nbsp;·&nbsp; <a href="${data.verify}" target="_blank" rel="noopener" style="color:var(--accent)">Verify Credential ↗</a>` : '');
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-cert]').forEach(el => {
    el.addEventListener('click', () => openLightbox(el.dataset.cert));
  });
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeLightbox));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });

  /* ---------- COMMAND PALETTE ---------- */
  const cmdk = document.getElementById('cmdk');
  const cmdkInput = document.getElementById('cmdkInput');
  const cmdkList = document.getElementById('cmdkList');
  const cmdTrigger = document.getElementById('cmdTrigger');

  const commands = [
    { group: 'Navigate', label: 'Profile', action: () => scrollToId('profile') },
    { group: 'Navigate', label: 'About', action: () => scrollToId('story') },
    { group: 'Navigate', label: 'Skills', action: () => scrollToId('engineering') },
    { group: 'Navigate', label: 'Projects', action: () => scrollToId('builds') },
    { group: 'Navigate', label: 'Journey', action: () => scrollToId('journey') },
    { group: 'Navigate', label: 'Credentials', action: () => scrollToId('credentials') },
    { group: 'Navigate', label: 'Connect', action: () => scrollToId('connect') },
    { group: 'Project', label: 'SentinelCore', action: () => scrollToId('proj-sentinel') },
    { group: 'Project', label: 'SmartDine Pro', action: () => scrollToId('proj-smartdine') },
    { group: 'Project', label: 'Smart Study Planner', action: () => scrollToId('proj-planner') },
    { group: 'Link', label: 'GitHub', action: () => window.open('https://github.com/SakshiGaneshkar', '_blank') },
    { group: 'Link', label: 'LinkedIn', action: () => window.open('https://www.linkedin.com/in/sakshi-ganeshkar-267024301', '_blank') },
    { group: 'Link', label: 'Download Resume', action: () => { const a = document.createElement('a'); a.href = 'assets/resume/Sakshi_Ganeshkar_Resume.pdf?v=3'; a.download = 'Sakshi_Ganeshkar_Resume.pdf'; a.click(); } },
    { group: 'Link', label: 'Email Sakshi', action: () => window.location.href = 'mailto:sakshiganeshkar21@gmail.com' },
  ];

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  let activeIndex = 0;
  function renderCommands(filter = '') {
    const filtered = commands.filter(c => c.label.toLowerCase().includes(filter.toLowerCase()));
    cmdkList.innerHTML = filtered.map((c, i) => `
      <li><button class="cmdk-item ${i === activeIndex ? 'active' : ''}" data-index="${i}">
        ${c.label} <span class="grp">${c.group}</span>
      </button></li>
    `).join('') || `<li style="padding:14px;color:var(--text-faint);font-size:13px;">No results</li>`;

    cmdkList.querySelectorAll('.cmdk-item').forEach(btn => {
      btn.addEventListener('click', () => {
        filtered[Number(btn.dataset.index)].action();
        closeCmdk();
      });
    });
    return filtered;
  }

  let currentFiltered = commands;
  function openCmdk() {
    cmdk.hidden = false;
    document.body.style.overflow = 'hidden';
    cmdkInput.value = '';
    activeIndex = 0;
    currentFiltered = renderCommands('');
    setTimeout(() => cmdkInput.focus(), 30);
  }
  function closeCmdk() {
    cmdk.hidden = true;
    document.body.style.overflow = '';
  }

  cmdTrigger.addEventListener('click', openCmdk);
  cmdk.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeCmdk));
  cmdkInput.addEventListener('input', (e) => {
    activeIndex = 0;
    currentFiltered = renderCommands(e.target.value);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdk.hidden ? openCmdk() : closeCmdk();
    }
    if (!cmdk.hidden) {
      if (e.key === 'Escape') closeCmdk();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = Math.min(activeIndex + 1, currentFiltered.length - 1);
        renderCommands(cmdkInput.value);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = Math.max(activeIndex - 1, 0);
        renderCommands(cmdkInput.value);
      }
      if (e.key === 'Enter' && currentFiltered[activeIndex]) {
        currentFiltered[activeIndex].action();
        closeCmdk();
      }
    }
  });

});
