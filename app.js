// Method Design Construction — Clickable Redesign Prototype

const PROJECTS = [
  {
    id: 'lincoln-city-subdivision',
    title: 'Lincoln City 29-Lot Subdivision',
    location: 'Lincoln City, OR',
    category: 'Land & Middle Housing',
    scopeTag: 'Land & Middle Housing',
    badges: ['Flagship Development', '29 Lots'],
    size: '29 Residential Lots · Oregon Coast',
    year: 'Active Development',
    scope: 'Land Development & New Construction',
    image: './assets/lincoln-city-coast.jpg',
    summary:
      'Method Design Construction’s flagship Oregon Coast land development—a 29-lot residential subdivision in Lincoln City showcasing full-scale site planning, infrastructure, and coastal new construction. Individual lot sales will be represented via Coldwell Banker on a dedicated subdivision microsite.',
    highlights: [
      '29-lot master-planned residential subdivision in Lincoln City, Oregon',
      'Full land development, entitlement, and custom coastal build capability',
      'Dedicated Coldwell Banker lot-sales portal launching as a separate companion site',
    ],
    featured: true,
  },
  {
    id: 'cheltenham-main',
    title: '912 SW Cheltenham Street',
    location: 'SW Portland, OR',
    category: 'New Construction',
    scopeTag: 'New Construction',
    badges: ['New Construction', 'Hillside'],
    size: '3,026 SF + 750 SF ADU',
    year: '2023',
    scope: 'Full Design-Build',
    image: './assets/interior-cheltenham.jpg',
    summary:
      'A custom hillside residence and detached accessory dwelling unit in Southwest Portland crafted with warm white oak, matte architectural cabinetry, and expansive glazing tuned to the surrounding evergreens.',
    highlights: [
      '3,026 sq ft main residence paired with a 750 sq ft detached ADU',
      'Daylit open kitchen and living pavilion with seamless indoor-outdoor flow',
      'Single-source architectural design, permitting, and general contracting',
    ],
    featured: true,
  },
  {
    id: 'columbia-cathlamet',
    title: '770 Columbia Street',
    location: 'Cathlamet, WA',
    category: 'New Construction',
    scopeTag: 'New Construction',
    badges: ['Riverfront', 'New Construction'],
    size: '3,600 SF · 6 Bed / 5 Bath',
    year: 'August 2024',
    scope: '3-Level Design-Build',
    image: './assets/riverfront-cathlamet.jpg',
    summary:
      'Completed in August 2024, this three-level Pacific Northwest riverfront home maximizes panoramic Columbia River views with cantilevered glass, warm cedar soffits, and terraced native stonework.',
    highlights: [
      '3,600 sq ft across three light-filled levels (6 bedrooms, 5 bathrooms)',
      'Licensed Washington State design-build execution from site prep to finish',
      'Durable coastal-grade siding and low-maintenance architectural detailing',
    ],
    featured: true,
  },
  {
    id: 'cheltenham-adu',
    title: '912 SW Cheltenham ADU',
    location: 'SW Portland, OR',
    category: 'ADUs',
    scopeTag: 'Custom ADU',
    badges: ['ADU', 'Green Build'],
    size: '750 SF · 1 Bed / 1 Bath',
    year: '2023',
    scope: 'Detached ADU Design-Build',
    image: './assets/adu-portland.jpg',
    summary:
      'An independent 750 sq ft accessory dwelling unit tucked seamlessly into a forested Portland lot—ideal for multi-generational living, guest quarters, or long-term rental income.',
    highlights: [
      'Thoughtful compact layout maximizing daylight and storage',
      'Designed alongside main residence for cohesive architectural language',
      'High-efficiency mechanicals aligned with Energy Trust of Oregon standards',
    ],
    featured: false,
  },
  {
    id: 'bridle-lane',
    title: 'NW Bridle Lane Remodel',
    location: 'NW Portland, OR',
    category: 'Major Remodels',
    scopeTag: 'Major Remodel',
    badges: ['Major Remodel', 'Addition'],
    size: '700 SF Rear Addition',
    year: 'Completed',
    scope: 'Renovation & Addition',
    image: './assets/bridle-lane-remodel.jpg',
    summary:
      'A 700 sq ft rear architectural addition transforming an existing Portland home with an expanded kitchen, open dining area, and a serene primary suite with walk-in closet and spa bath.',
    highlights: [
      'Seamless structural integration between original footprint and new addition',
      'Expanded kitchen & dining core built for modern family entertaining',
      'New primary bedroom, architectural bath, and custom walk-in closet',
    ],
    featured: true,
  },
  {
    id: 'california-concept',
    title: 'California Street Concept',
    location: 'Portland, OR',
    category: 'New Construction',
    scopeTag: 'New Construction',
    badges: ['Steep-Slope', '6,000 SF Concept'],
    size: '6,000 SF + ADU',
    year: 'In Planning & Permitting',
    scope: 'Architectural Concept',
    image: './assets/california-st-steep-slope.jpg',
    summary:
      'A contemporary steep-slope residence engineered for panoramic Mt. Hood views—featuring an elevated driveway, eco-rooftop deck, integrated ADU, sauna, theater, and residential elevator.',
    highlights: [
      'Specialized steep-slope feasibility and structural site engineering',
      'Rooftop eco-deck, private sauna, home theater, and elevator access',
      '3D architectural modeling developed in-house prior to permitting',
    ],
    featured: false,
  },
  {
    id: 'delaware-skinny',
    title: 'N. Delaware Ave Middle Housing & ADU',
    location: 'N. Portland, OR',
    category: 'Land & Middle Housing',
    scopeTag: 'Land & Middle Housing',
    badges: ['Middle Housing', 'ADU'],
    size: '4-Story Home + Unit B ADU',
    year: '2016',
    scope: 'Urban Infill Development',
    image: './assets/delaware-middle-housing.jpg',
    summary:
      'Smart urban infill maximizing a narrow North Portland lot with a four-story contemporary single-family residence and an independent Unit B accessory dwelling unit.',
    highlights: [
      'Narrow-lot vertical design optimizing natural light on all four levels',
      'Dual-unit site strategy increasing long-term property value',
      'Completed on a lean budget with dedicated project scheduling',
    ],
    featured: false,
  },
];

// --- Elements ---
const header = document.getElementById('site-header');
const views = document.querySelectorAll('.page-view');
const navLinks = document.querySelectorAll('[data-route]');
const mobileDrawer = document.getElementById('mobile-drawer');
const menuToggle = document.getElementById('menu-toggle');
const featuredGrid = document.getElementById('featured-projects-grid');
const projectsGrid = document.getElementById('all-projects-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const caseDialog = document.getElementById('case-study-dialog');
const protoDialog = document.getElementById('prototype-notes-dialog');
const consultForm = document.getElementById('consultation-form');
const formConfirmation = document.getElementById('form-confirmation');
const scopePills = document.querySelectorAll('.scope-pill');
const scopeHiddenInput = document.getElementById('project-scope-input');

let activeRoute = 'home';
let activeFilter = 'All';

// --- Routing ---
function navigateTo(route, options = {}) {
  const validRoutes = ['home', 'projects', 'process', 'about', 'consultation'];
  const target = validRoutes.includes(route) ? route : 'home';
  activeRoute = target;

  views.forEach((v) => {
    v.classList.toggle('is-active', v.dataset.view === target);
  });

  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.dataset.route === target);
  });

  if (options.scope) {
    selectScopePill(options.scope);
  }

  if (options.updateHash !== false) {
    history.pushState({ route: target }, '', `#${target}`);
  }

  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: 'instant' });
  updateHeaderStyle();
}

function updateHeaderStyle() {
  const onHomeTop = activeRoute === 'home' && window.scrollY < 60;
  header.classList.toggle('is-hero-overlay', onHomeTop);
  header.classList.toggle('is-solid', !onHomeTop);
}

window.addEventListener('scroll', updateHeaderStyle, { passive: true });
window.addEventListener('popstate', () => {
  const hash = location.hash.replace('#', '') || 'home';
  navigateTo(hash, { updateHash: false });
});

document.addEventListener('click', (e) => {
  const routeEl = e.target.closest('[data-route]');
  if (routeEl) {
    e.preventDefault();
    const target = routeEl.dataset.route;
    const scope = routeEl.dataset.scope;
    navigateTo(target, { scope });
  }
});

// --- Mobile Drawer ---
function closeMobileMenu() {
  mobileDrawer.classList.remove('is-open');
  mobileDrawer.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isOpen = !mobileDrawer.hidden;
  if (isOpen) {
    closeMobileMenu();
  } else {
    mobileDrawer.hidden = false;
    requestAnimationFrame(() => mobileDrawer.classList.add('is-open'));
    menuToggle.setAttribute('aria-expanded', 'true');
  }
});

// --- Project Card Rendering ---
function createProjectCard(project) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'project-card';
  btn.setAttribute('aria-label', `View case study for ${project.title}`);
  btn.innerHTML = `
    <div class="card-media-wrap">
      <img src="${project.image}" alt="${project.title} in ${project.location}" loading="lazy" width="800" height="500">
    </div>
    <div class="card-body">
      <div class="pill-row">
        ${project.badges.map((b, i) => `<span class="pill ${i === 0 ? 'pill-accent' : ''}">${b}</span>`).join('')}
      </div>
      <h3 class="card-title">${project.title}</h3>
      <p class="card-meta">${project.location} &middot; ${project.size}</p>
      <span class="card-link-hint">View Case Study &rarr;</span>
    </div>
  `;
  btn.addEventListener('click', () => openCaseStudy(project));
  return btn;
}

function renderProjects() {
  featuredGrid.innerHTML = '';
  PROJECTS.filter((p) => p.featured).forEach((p) => {
    featuredGrid.appendChild(createProjectCard(p));
  });

  renderFilteredProjects();
}

function renderFilteredProjects() {
  projectsGrid.innerHTML = '';
  const list =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  list.forEach((p) => projectsGrid.appendChild(createProjectCard(p)));
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    renderFilteredProjects();
  });
});

// --- Native <dialog> Case Study Modal ---
function openCaseStudy(project) {
  document.getElementById('dialog-title').textContent = project.title;
  document.getElementById('dialog-image').src = project.image;
  document.getElementById('dialog-image').alt = `${project.title} — ${project.location}`;
  document.getElementById('dialog-type').textContent = project.category;
  document.getElementById('dialog-size').textContent = project.size;
  document.getElementById('dialog-location').textContent = project.location;
  document.getElementById('dialog-scope').textContent = project.scope;
  document.getElementById('dialog-summary').textContent = project.summary;

  const ul = document.getElementById('dialog-highlights');
  ul.innerHTML = project.highlights.map((item) => `<li>${item}</li>`).join('');

  const cta = document.getElementById('dialog-consult-btn');
  cta.dataset.scope = project.scopeTag;
  cta.onclick = () => {
    caseDialog.close();
    navigateTo('consultation', { scope: project.scopeTag });
  };

  caseDialog.showModal();
}

document.getElementById('dialog-close').addEventListener('click', () => caseDialog.close());
document.getElementById('proto-fab').addEventListener('click', () => protoDialog.showModal());
document.getElementById('proto-close').addEventListener('click', () => protoDialog.close());

// Light-dismiss fallback for browsers without native dialog closedby="any"
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

// --- Interactive Before / After Slider ---
const baRange = document.getElementById('ba-range');
const baBeforeLayer = document.getElementById('ba-before-layer');
const baDivider = document.getElementById('ba-divider');

if (baRange) {
  const updateSlider = (val) => {
    const pct = Number(val);
    baBeforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    baDivider.style.left = `${pct}%`;
  };
  baRange.addEventListener('input', (e) => updateSlider(e.target.value));
  updateSlider(baRange.value);
}

// --- Consultation Scope Pills & Accessible Post-Interaction Validation ---
function selectScopePill(scopeName) {
  scopePills.forEach((pill) => {
    const match = pill.dataset.value === scopeName;
    pill.classList.toggle('is-selected', match);
    pill.setAttribute('aria-pressed', match ? 'true' : 'false');
  });
  if (scopeHiddenInput) scopeHiddenInput.value = scopeName;
}

scopePills.forEach((pill) => {
  pill.addEventListener('click', () => selectScopePill(pill.dataset.value));
});

// Sync aria-invalid with :user-invalid (Modern Web Guidance)
const linkError = (el, shown) => {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
};

const syncAria = (el) => {
  if (!el.matches?.('input, textarea')) return;
  const invalid = el.matches(':user-invalid');
  el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
  linkError(el, invalid);
};

if (consultForm) {
  consultForm.querySelectorAll('input, textarea').forEach((el) => {
    el.setAttribute('aria-invalid', 'false');
  });
  consultForm.addEventListener('blur', (e) => syncAria(e.target), true);
  consultForm.addEventListener('input', (e) => syncAria(e.target));
  consultForm.addEventListener('invalid', (e) => syncAria(e.target), true);

  consultForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!consultForm.checkValidity()) {
      const firstInvalid = consultForm.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = document.getElementById('consult-name').value.trim();
    const scope = scopeHiddenInput.value || 'New Construction';
    document.getElementById('confirm-name').textContent = name || 'there';
    document.getElementById('confirm-scope').textContent = scope;

    consultForm.hidden = true;
    formConfirmation.hidden = false;
  });

  document.getElementById('reset-form-btn').addEventListener('click', () => {
    consultForm.reset();
    consultForm.querySelectorAll('input, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
    });
    selectScopePill('New Construction');
    formConfirmation.hidden = true;
    consultForm.hidden = false;
  });
}

// --- Init ---
renderProjects();
const initialRoute = location.hash.replace('#', '') || 'home';
navigateTo(initialRoute, { updateHash: false });
