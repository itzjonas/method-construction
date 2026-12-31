// Method Design Construction — Clickable Redesign Prototype

const PROJECTS = [
  {
    id: 'lincoln-city-subdivision',
    title: 'Pine Village — 29-Lot Subdivision',
    location: 'Lincoln City, OR · Devils Lake & Coast',
    category: 'Land & Middle Housing',
    scopeTag: 'Land & Middle Housing',
    badges: ['Flagship Development', '29 Lots · 11.25 Acres'],
    size: '27 SF Lots + 2 Cottage Clusters',
    year: 'Plat Submitted Nov 2026',
    scope: 'Land Development & Coastal Builds',
    image: './assets/lincoln-city-coast.jpg',
    summary:
      'Method Design Construction’s flagship Oregon Coast land development—an 11.25-acre forested residential subdivision in Lincoln City positioned between Devils Lake and the Pacific Ocean, adjacent to the Friends of the Wildwood Open Space. Combining 27 single-family residential lots with 2 larger middle-housing cottage-cluster parcels (planned for 7-unit and 8-unit modern coastal cottage clusters) and preserved wetland areas. Individual lot sales will be represented via Coldwell Banker on a dedicated companion site.',
    highlights: [
      'Preliminary Plat & full engineering package (stormwater, geotechnical, wetland delineation) submitted to the City of Lincoln City (Nov 2026)',
      '27 detached single-family lots (7,500–20,900 SF) plus 2 middle-housing cottage-cluster lots (15 planned coastal cottages)',
      'Architectural cottage concepts in development featuring standing-seam metal, warm cedar accents, and daylit vaulted interiors',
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
    size: '4,000 SF · 5 Bed / 4 Fireplaces',
    year: '2024',
    scope: 'Multi-Level Design-Build',
    image: './assets/riverfront-cathlamet.jpg',
    summary:
      'This multi-level Pacific Northwest riverfront home maximizes panoramic Columbia River views with expansive decking on every level, four fireplaces, fire sprinklers, and flexible multi-generational suites.',
    highlights: [
      '4,000 sq ft custom residence with 5 bedrooms, 4 fireplaces, and two-car garage',
      'Includes two independent bedroom suites each equipped with a private kitchen, bath, and heat pump',
      'Licensed Washington State design-build execution with full fire-sprinkler integration',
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
    id: 'canby-estate-addition',
    title: 'Canby Estate Architectural Addition',
    location: 'Canby, OR',
    category: 'Major Remodels',
    scopeTag: 'Major Remodel',
    badges: ['Flagship Addition', 'Completed 2026'],
    size: '5,000 SF Addition (15,000 SF Estate)',
    year: 'June 2026',
    scope: 'Design-Build Addition & Remodel',
    image: './assets/bridle-lane-remodel.jpg',
    summary:
      'Designed and built a 5,000 sq ft architectural expansion onto an existing 10,000 sq ft Canby residence—integrating new living, entertaining, and life-safety infrastructure alongside a remodel of existing interior spaces.',
    highlights: [
      '5,000 sq ft ground-up addition featuring 3 bedrooms, 2.5 baths, media room, kitchen, dining, and custom bar',
      'Whole-house fire sprinkler system, upgraded septic system, and full-home backup generator',
      'Seamless architectural tie-in and renovation of existing residence spaces (placeholder photo — real photos pending)',
    ],
    featured: false,
  },
  {
    id: 'woodstock-middle-housing',
    title: 'SE Woodstock Townhome Duplex & ADU',
    location: 'SE Portland, OR',
    category: 'Land & Middle Housing',
    scopeTag: 'Land & Middle Housing',
    badges: ['Oregon Middle Housing', 'Completed 2024'],
    size: '2 Townhomes + Detached Garage ADU',
    year: '2024',
    scope: 'Middle Housing New Construction',
    image: './assets/delaware-middle-housing.jpg',
    summary:
      'A multi-unit Oregon middle-housing development in Southeast Portland pairing a duplex of two full-featured townhomes with a detached garage and upper-level accessory dwelling unit.',
    highlights: [
      'Two 3-bedroom, 2.5-bathroom townhomes with fireplaces, heat pumps, and tankless hot water',
      'Detached garage structure with an independent ADU above for maximum lot utility',
      'Single-source execution showcasing Oregon’s expanded middle-housing allowances (placeholder photo)',
    ],
    featured: false,
  },
  {
    id: 'st-johns-townhomes',
    title: 'St. Johns 8-Townhouse Development',
    location: 'St. Johns · Portland, OR',
    category: 'Land & Middle Housing',
    scopeTag: 'Land & Middle Housing',
    badges: ['Land Division', '20,000 SF Build-Out'],
    size: '8 Four-Level Elevator Townhomes',
    year: 'Completed',
    scope: 'Land Division, Street Eng. & Build',
    image: './assets/california-st-steep-slope.jpg',
    summary:
      'Transformed two 5,000 sq ft lots through full land division, neighborhood association review, and municipal street engineering into eight 4-level townhomes overlooking the St. Johns Bridge and Willamette River.',
    highlights: [
      '20,000 sq ft total build-out across 8 newly platted lots wrapping a St. Johns corner',
      'Every four-level residence includes a private elevator, double-deep shop garage, 3 beds, 3 baths, and river/bridge views',
      'Managed full civil street design, excavation (400 loads), and municipal plat approval (placeholder photo)',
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
