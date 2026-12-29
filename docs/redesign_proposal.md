# Method Design Construction — Site Audit & Modern Redesign Proposal

> [!NOTE]
> **Audit Scope:** Six of the seven pages on `methoddesignandconstruction.com` were fully audited (`Home`, `Completed Projects`, `Design Concepts`, `Remodels`, `Our Strategy`, and `About Us`). The final page (`/schedule-a-consultation`) triggered a bot-verification check during inspection, so consultation recommendations below are based on the site's entry points and standard design-build conversion patterns.

---

## 1. Current Site Audit: Key Findings

Method Design Construction has **strong real-world credentials**—founded in 2005, licensed in both Oregon and Washington, single-source design-build capability, steep-slope/ADU specialization, Energy Trust & Earth Advantage participation, and a commitment to local minority-owned subcontractors. However, the current GoDaddy Website Builder site hides these strengths behind a sparse, dated layout.

### Top UX, Visual & Structural Gaps
1. **Empty Homepage Funnel:** The homepage contains only a hero image and a 4-line paragraph above the footer—no featured work, no process overview, no credentials, and no social proof.
2. **Header Contrast Failure:** At initial load (`y = 0`), white navigation links and the text-only logo sit directly over a bright white kitchen ceiling and sunlit windows, making navigation nearly illegible until you scroll.
3. **Fragmented, Inconsistent Portfolio:** Work is split across three separate dropdown pages (`Completed Projects`, `Design Concepts`, `Remodels`) using two completely different gallery widgets. `Design Concepts` has only one item, and `N. Swenson St` leads with an unappealing "before" photo instead of the finished remodel.
4. **Missing Trust & Brand Signals:**
   - Footer copyright reads `© 2018 Method Construction Inc.` despite 2024 projects, alongside `Powered by GoDaddy`.
   - No Oregon CCB or Washington contractor license numbers, client testimonials, or social/Houzz links.
   - Phone number (`503-688-8298`) is plain text in the footer rather than a clickable `tel:` link in the header.
5. **Technical, SEO & Copy Issues:**
   - Missing/generic `alt` attributes (`alt=null` on Completed Projects; `alt="image1"`–`"image15"` on Remodels), keyword-stuffed `<title>` tags, and a 404 `/markup/ad` request on every page.
   - Outdated agency reference: `/our-strategy` still cites `"PDC programs"` (Portland Development Commission rebranded to **Prosper Portland** in 2017).
   - Visible typos & formatting glitches: `"Thea  ADU"`, `"N. Delaware, Ave Skinny"`, `"Our Business strategy"` (lowercase `s`), unclosed parenthesis on Bridle Lane, and `© 2023` corner stamps on portfolio photos.

---

## 2. Proposed Modern Direction: Pacific Northwest Architectural Modernism

> [!IMPORTANT]
> **Owner Positioning Update (Larry Cowlishaw):**
> - **Primary Lead Engine:** Focus the site on attracting **qualified leads** for **new construction** and **complex, large-scale remodels** (using project-scope and budget-range qualification in the intake flow to naturally filter out small property-management repairs).
> - **Expanded Showcase Pillars:** Highlight **land development**, **ADUs**, and **Oregon middle housing** (newly approved statewide allowances), anchored by a flagship feature on the **29-lot Lincoln City subdivision** (noting that individual lot sales with Coldwell Banker will live on a dedicated companion site, linked cleanly from here).

Position Method Design Construction like a boutique, editorial design-build studio—grounded, architectural, warm, and transparent.

| Element | Current Site | Proposed Redesign |
| :--- | :--- | :--- |
| **Visual Tone** | Generic monochrome template (GoDaddy) | **PNW Architectural Modernism** — warm, tactile, editorial |
| **Color Palette** | Pure black, flat white, dull grey CTAs | Warm Alabaster `#F6F4F0`, Deep Charcoal `#151514`, Cedar Bronze `#9C7A54` |
| **Typography** | `Ubuntu` + `Lato` (generic tech feel) | Refined Editorial Serif (headings) + Clean Geometric Sans (UI & specs) |
| **Brand Mark** | Centered text-only wordmark | Custom geometric architectural **"M"** monogram + crisp wordmark |
| **Navigation** | 4 top items + 3-item Portfolio dropdown | Streamlined 4-link bar (`Projects`, `Services`, `Process`, `About`) + click-to-call `503-688-8298` + prominent `Schedule Consultation` CTA |

---

## 3. Prototype Visuals

### A. Homepage — Hero, Trust Strip & Selected Work
Fixes the white-on-white header legibility issue with a dark gradient scrim, adds an immediate credibility bar (`Est. 2005 · Licensed in OR & WA · Earth Advantage & Energy Trust · Single-Source Design-Build`), and surfaces featured projects directly below the fold.

![Homepage Redesign Prototype](./mockups/01-homepage-mockup.jpg)

---

### B. Unified Portfolio & Project Case Studies
Consolidates `Completed Projects`, `Design Concepts`, and `Remodels` into a single filterable gallery (`All`, `Custom Homes`, `ADUs`, `Remodels`, `Design Concepts`). Each project opens into a structured architectural case study with square footage, scope, location, floorplans, and an interactive **Before / After** slider for remodels (turning `NW Bridle Lane` and `N. Swenson St` into compelling transformation stories).

![Unified Portfolio and Case Study Prototype](./mockups/02-portfolio-mockup.jpg)

---

### C. The Method Process, Consultation Funnel & Mobile Experience
Transforms the static 6-block `Our Strategy` page into a clear 4-step architectural timeline (`01 Discovery & Feasibility` → `02 Concept & Architecture` → `03 Transparent Budget & Permits` → `04 Precision Build`), paired with a high-contrast consultation section featuring project-type pills and a mobile-first experience with one-tap calling.

![Process, Consultation Funnel, and Mobile Prototype](./mockups/03-process-mobile-mockup.jpg)

---

## 4. Proposed Site Architecture

```mermaid
flowchart TD
    Home["Home (Hero, Trust Bar, Featured Work, Process Teaser, CTA)"]
    Projects["Projects (Filterable: Custom Homes, ADUs, Remodels, Concepts)"]
    CaseStudy["Individual Project Case Studies (Specs, Gallery, Before/After, Floorplans)"]
    Services["Services & Strategy (Design-Build, ADUs, Steep-Slope, Green Building)"]
    Process["The Method Process (4-Step Timeline + Transparent Budgeting)"]
    About["About Us (Larry R. Cowlishaw, OR/WA Licenses, Minority-Owned Trades, Testimonials)"]
    Consult["Schedule a Consultation (Interactive Scope Intake + Direct Call)"]

    Home --> Projects
    Projects --> CaseStudy
    Home --> Services
    Home --> Process
    Home --> About
    Home --> Consult
    CaseStudy --> Consult
    Process --> Consult
    About --> Consult
```

---

## 5. Quick-Win Content & Technical Checklist

- [ ] **Update brand metadata:** Refresh copyright to `© 2026 Method Construction Inc.`, remove `Powered by GoDaddy`, and add Oregon CCB & Washington contractor license numbers to the footer and About page.
- [ ] **Clean up copy & references:** Replace `"PDC programs"` with **Prosper Portland**; fix typos (`"Thea ADU"`, `"N. Delaware Ave"`, `"Our Business Strategy"`, unclosed parentheses); deduplicate Cheltenham ADU and Bridle Lane blurbs.
- [ ] **Upgrade imagery hygiene:** Export clean, unwatermarked originals (removing `© 2023` corner stamps), lead remodel cards with the finished "After" shot, and add descriptive SEO `alt` text to every image.
- [ ] **Add conversion touchpoints:** Make `503-688-8298` a clickable `tel:` link in the header/footer, and place a consistent consultation CTA band at the bottom of every page.
- [ ] **Modern tech stack:** Migrate off GoDaddy Website Builder to a fast static/modern web framework (e.g., Next.js, Astro, or Webflow) for crisp image optimization, clean URLs, structured `LocalBusiness` schema, and zero 404 bloat.
