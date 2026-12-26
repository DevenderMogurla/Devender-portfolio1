/* =========================================================
   Mogurla Devender — Portfolio Data & Interactions
   Edit the PROJECTS array below to update repo or live URLs.
   ========================================================= */

const PROJECTS = [
  {
    id: 'nexgile-factoryiq',
    title: 'Nexgile FactoryIQ — Manufacturing Management Portal',
    category: 'fullstack',
    categoryLabel: 'Full Stack Portal',
    featured: true,
    previewClass: 'preview-factory',
    summary:
      'A centralized full stack manufacturing operations portal covering project tracking, work orders, inventory, quality issues, shipments, returns (RMAs), and document management.',
    highlights: [
      'Designed React.js dashboards and operational views for tracking manufacturing workflows end to end.',
      'Built Flask REST API endpoints serving live dashboard summaries and record operations backed by MySQL.',
      'Implemented user authentication, session persistence, and structured relational database schemas across 7 core modules.'
    ],
    problem:
      'Manufacturing teams often juggle work orders, inventory records, quality issues, shipments, and return authorizations across disconnected sheets and tools.',
    solution:
      'Centralized all operational workflows into a single React.js + Flask + MySQL portal with unified navigation, RESTful APIs, relational tables, and session-backed login.',
    modules: [
      'Project Tracking',
      'Work Orders',
      'Inventory Control',
      'Quality Issues',
      'Shipments',
      'Returns (RMAs)',
      'Documents'
    ],
    tech: ['React.js', 'Python', 'Flask', 'MySQL', 'REST APIs', 'JavaScript', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/DevenderMogurla',
    repoLabel: 'View GitHub',
    previewHtml: `
      <div class="mock-ui">
        <div class="mock-top">
          <span>FactoryIQ · Operations Portal</span>
          <span class="mock-badge">● MySQL Synced</span>
        </div>
        <div class="mock-kpis">
          <div class="mock-kpi"><span>Projects</span><strong>Active</strong></div>
          <div class="mock-kpi"><span>Work Orders</span><strong>Tracked</strong></div>
          <div class="mock-kpi"><span>Quality / RMA</span><strong>Logged</strong></div>
        </div>
        <div class="mock-modules">
          <span class="mock-pill">Dashboard</span>
          <span class="mock-pill">Inventory</span>
          <span class="mock-pill">Shipments</span>
          <span class="mock-pill">Returns</span>
          <span class="mock-pill">Documents</span>
          <span class="mock-pill">Auth &amp; Sessions</span>
        </div>
      </div>
    `
  },
  {
    id: 'shopzoneai-pro',
    title: 'ShopZoneAI Pro — E-commerce Web Application',
    category: 'fullstack',
    categoryLabel: 'Full Stack E-commerce',
    featured: false,
    previewClass: 'preview-shop',
    summary:
      'Database-backed e-commerce platform built with Flask and MySQL featuring user authentication, product management, shopping cart workflows, and order processing.',
    highlights: [
      'Implemented secure user authentication and full CRUD product management workflows.',
      'Connected Flask backend logic to MySQL to persist products, users, carts, and customer orders.',
      'Built responsive cart and order-processing flows for smooth end-to-end shopping.'
    ],
    problem:
      'Small online storefronts need a reliable, database-driven system to manage user accounts, catalogs, shopping carts, and order histories consistently.',
    solution:
      'Developed ShopZoneAI Pro using Flask and MySQL with clean server-side logic, relational persistence for orders and cart items, and straightforward user flows.',
    modules: ['User Auth', 'Product Catalog', 'Cart Management', 'Order Processing', 'MySQL CRUD'],
    tech: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/DevenderMogurla/ShopZoneAI-Pro-full-stack-Project/tree/main/ShopZoneAI_Pro',
    repoLabel: 'Source Code',
    previewHtml: `
      <div class="mock-ui">
        <div class="mock-top">
          <span>ShopZoneAI Pro · Storefront</span>
          <span class="mock-badge">Cart Ready</span>
        </div>
        <div class="mock-line"><span>GET /products</span><span style="color:#34d399">200 OK</span></div>
        <div class="mock-line"><span>POST /cart/add</span><span style="color:#38bdf8">MySQL Saved</span></div>
        <div class="mock-line"><span>POST /orders/checkout</span><span style="color:#c084fc">Processed</span></div>
      </div>
    `
  },
  {
    id: 'malicious-url-detection',
    title: 'Malicious URL Detection',
    category: 'ml',
    categoryLabel: 'Python · Machine Learning',
    featured: false,
    previewClass: 'preview-ml',
    summary:
      'Python and Flask web application that analyzes URL structure and characteristics to classify potentially malicious or phishing links.',
    highlights: [
      'Applies URL feature inspection and machine learning classification in Python.',
      'Exposes the detection workflow through a Flask web interface for instant link checks.',
      'Demonstrates practical integration between backend engineering and applied ML.'
    ],
    problem:
      'Users frequently encounter suspicious links where manual inspection alone cannot quickly distinguish phishing or malicious URLs from legitimate sites.',
    solution:
      'Built a Flask-powered classifier in Python that evaluates structural URL signals and flags potentially risky links through an accessible web workflow.',
    modules: ['URL Feature Extraction', 'ML Classification', 'Flask Web Interface', 'Risk Screening'],
    tech: ['Python', 'Machine Learning', 'Flask'],
    repoUrl: 'https://github.com/DevenderMogurla/Malicious-Url-Detection',
    repoLabel: 'Source Code',
    previewHtml: `
      <div class="mock-ui">
        <div class="mock-top">
          <span>URL Security Scanner</span>
          <span class="mock-badge">Flask · ML</span>
        </div>
        <div class="mock-line"><span>Input: url_features[]</span><span style="color:#7dd3fc">Parsed</span></div>
        <div class="mock-line"><span>Model Inference</span><span style="color:#c084fc">Running</span></div>
        <div class="mock-line"><span>Classification Output</span><span style="color:#34d399">Safe / Flagged</span></div>
      </div>
    `
  },
  {
    id: 'gym-management-system',
    title: 'Gym Management System',
    category: 'fullstack',
    categoryLabel: 'Full Stack CRUD App',
    featured: false,
    previewClass: 'preview-gym',
    summary:
      'Member record and gym administration web application supporting add, view, update, and delete workflows backed by a persistent MySQL database.',
    highlights: [
      'Organized member records and administrative workflows for easy daily access and maintenance.',
      'Implemented full CRUD operations connected to structured MySQL tables.',
      'Structured frontend state and navigation for reliable data management.'
    ],
    problem:
      'Managing member profiles and day-to-day administrative records manually makes updates slow and error-prone.',
    solution:
      'Created a database-backed web portal with clean React.js / Redux views and MySQL persistence to streamline adding, viewing, updating, and removing member records.',
    modules: ['Member Directory', 'Add / Edit Profiles', 'CRUD Operations', 'MySQL Persistence'],
    tech: ['React.js', 'Redux', 'PHP', 'MySQL'],
    repoUrl: 'https://github.com/DevenderMogurla/Gym-Management-system',
    repoLabel: 'Source Code',
    previewHtml: `
      <div class="mock-ui">
        <div class="mock-top">
          <span>Gym Manager · Members</span>
          <span class="mock-badge">CRUD Active</span>
        </div>
        <div class="mock-line"><span>Member Records</span><span style="color:#38bdf8">MySQL Table</span></div>
        <div class="mock-line"><span>State Store</span><span style="color:#c084fc">Redux</span></div>
        <div class="mock-line"><span>Operations</span><span style="color:#34d399">C · R · U · D</span></div>
      </div>
    `
  },
  {
    id: 'sns-management-system',
    title: 'SNS Management System',
    category: 'backend',
    categoryLabel: 'REST API Backend',
    featured: false,
    previewClass: 'preview-api',
    summary:
      'Node.js and Express.js REST API application designed to manage records through structured HTTP routes, separated request handling, and verified endpoint responses.',
    highlights: [
      'Implemented GET, POST, PUT, and DELETE endpoints following RESTful conventions.',
      'Separated route handlers from data-management logic for cleaner maintainability.',
      'Tested request payloads, status codes, and response behavior during development using Postman.'
    ],
    problem:
      'Backend services require predictable HTTP endpoints and clean separation of routing logic from data operations to stay maintainable.',
    solution:
      'Built a structured Express.js REST API supporting full record lifecycle operations with clear routing and Postman-verified response handling.',
    modules: ['RESTful Endpoints', 'Route Separation', 'HTTP Methods', 'Postman Testing'],
    tech: ['Node.js', 'Express.js', 'JavaScript', 'REST APIs', 'Postman'],
    repoUrl: 'https://github.com/DevenderMogurla',
    repoLabel: 'View GitHub',
    previewHtml: `
      <div class="mock-ui">
        <div class="mock-top">
          <span>Express REST Endpoints</span>
          <span class="mock-badge">Postman Tested</span>
        </div>
        <div class="mock-line"><span><span class="method-badge m-get">GET</span>/api/records</span><span style="color:#34d399">200</span></div>
        <div class="mock-line"><span><span class="method-badge m-post">POST</span>/api/records</span><span style="color:#38bdf8">201</span></div>
        <div class="mock-line"><span><span class="method-badge m-put">PUT</span>/api/records/:id</span><span style="color:#fbbf24">200</span></div>
        <div class="mock-line"><span><span class="method-badge m-del">DEL</span>/api/records/:id</span><span style="color:#fca5a5">204</span></div>
      </div>
    `
  }
];

/* ---------- Render Projects ---------- */
const projectsGrid = document.getElementById('projectsGrid');

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  projectsGrid.innerHTML = list
    .map(
      (project) => `
      <article class="project-card ${project.featured && filter === 'all' ? 'featured' : ''}">
        <div class="project-preview ${project.previewClass}">
          ${project.previewHtml}
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span class="meta-tag">${project.categoryLabel}</span>
            ${project.featured ? '<span class="featured-badge">★ Featured Project</span>' : ''}
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <ul class="project-points">
            ${project.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <div class="tech-row">
            ${project.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
          <div class="project-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-case-study="${project.id}">
              Case Study
            </button>
            <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              ${project.repoLabel} ↗
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  projectsGrid.querySelectorAll('[data-case-study]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.caseStudy));
  });
}

renderProjects();

/* ---------- Project Filter Tabs ---------- */
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

/* ---------- Project Case Study Modal ---------- */
const projectModal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalBody = document.getElementById('modalBody');

function openProjectModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;

  modalCategory.textContent = p.categoryLabel;
  modalTitle.textContent = p.title;
  modalBody.innerHTML = `
    <div class="modal-section">
      <h4>Problem</h4>
      <p>${p.problem}</p>
    </div>
    <div class="modal-section">
      <h4>Solution &amp; Architecture</h4>
      <p>${p.solution}</p>
    </div>
    <div class="modal-section">
      <h4>Key Modules</h4>
      <div class="chip-group">
        ${p.modules.map((m) => `<span class="chip">${m}</span>`).join('')}
      </div>
    </div>
    <div class="modal-section">
      <h4>What I Built</h4>
      <ul>
        ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
    </div>
    <div class="modal-section">
      <h4>Tech Stack</h4>
      <div class="chip-group">
        ${p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
    </div>
    <div class="modal-footer-actions">
      <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
        ${p.repoLabel === 'View GitHub' ? 'View on GitHub ↗' : `${p.repoLabel} on GitHub ↗`}
      </a>
      <button type="button" class="btn btn-secondary btn-sm" id="modalCloseInner">Close</button>
    </div>
  `;

  projectModal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('modalCloseInner').addEventListener('click', closeModals);
}

/* ---------- Resume Modal ---------- */
const resumeModal = document.getElementById('resumeModal');

document.querySelectorAll('[data-open-resume]').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeMobileMenu();
    resumeModal.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});

document.getElementById('printResumeBtn').addEventListener('click', () => {
  window.print();
});

function closeModals() {
  projectModal.hidden = true;
  resumeModal.hidden = true;
  document.body.style.overflow = '';
}

document.getElementById('closeProjectModal').addEventListener('click', closeModals);
document.getElementById('closeResumeModal').addEventListener('click', closeModals);

[projectModal, resumeModal].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModals();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModals();
});

/* ---------- Code Card Tabs ---------- */
document.querySelectorAll('.code-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.code-tab').forEach((t) => {
      const isMatch = t === tab;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', String(isMatch));
    });
    document.querySelectorAll('.code-panel').forEach((panel) => {
      panel.hidden = panel.id !== `tab-${target}`;
      panel.classList.toggle('active', panel.id === `tab-${target}`);
    });
  });
});

/* ---------- Theme Toggle ---------- */
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('devender-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', savedTheme);
}

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('devender-theme', next);
});

/* ---------- Mobile Menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  mobileMenu.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const open = mobileMenu.hidden;
  mobileMenu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

/* ---------- Scroll Progress & Active Nav Link ---------- */
const scrollProgress = document.getElementById('scrollProgress');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
  scrollProgress.style.width = `${pct}%`;

  let currentId = '';
  for (const section of sections) {
    if (section.offsetTop - 130 <= scrollTop) {
      currentId = section.id;
    }
  }
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

/* ---------- Copy Email & Toast ---------- */
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied: ${value}`);
    } catch {
      showToast(value);
    }
  });
});

/* ---------- Quick Contact Form -> Prefilled Email Draft ---------- */
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const message = document.getElementById('senderMessage').value.trim();
  const subject = encodeURIComponent(`Opportunity for Devender — from ${name}`);
  const body = encodeURIComponent(`${message}\n\nBest regards,\n${name}\n${email}`);
  window.location.href = `mailto:devender8008277974@gmail.com?subject=${subject}&body=${body}`;
  showToast('Opening your email client with the draft...');
});
