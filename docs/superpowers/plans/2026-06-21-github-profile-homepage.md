# GitHub Profile Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished GitHub Profile style static homepage for `lenglinxiao.github.io`.

**Architecture:** Replace the generated default Hexo homepage with a standalone static HTML landing page. Keep all styling in `css/style.css` and small navigation behavior in `js/script.js` so GitHub Pages can serve the site without a build step.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js static verification script.

---

### Task 1: Static Homepage Contract

**Files:**
- Create: `test/verify-homepage.js`

- [ ] **Step 1: Write the failing test**

Create `test/verify-homepage.js` with checks that `index.html` contains the required sections, navigation links, project cards, blog cards, and local assets.

- [ ] **Step 2: Run test to verify it fails**

Run: `node test/verify-homepage.js`
Expected: FAIL while the default Hexo page is still present.

### Task 2: Homepage Markup

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Replace default markup**

Write a single-page homepage with header navigation, README hero, stack section, project section, writing section, and about/contact section.

- [ ] **Step 2: Run contract test**

Run: `node test/verify-homepage.js`
Expected: still FAIL until CSS and JS assets match the expected local references.

### Task 3: Styling and Interaction

**Files:**
- Modify: `css/style.css`
- Modify: `js/script.js`

- [ ] **Step 1: Replace default CSS**

Write responsive GitHub Profile inspired styling with dark header, light content, compact cards, accessible focus states, and mobile layout.

- [ ] **Step 2: Simplify JavaScript**

Add mobile menu toggling, close-on-link-click behavior, and active navigation highlighting via `IntersectionObserver`.

- [ ] **Step 3: Run verification**

Run: `node test/verify-homepage.js`
Expected: PASS.

### Task 4: Local Preview

**Files:**
- Read: `index.html`
- Read: `css/style.css`
- Read: `js/script.js`

- [ ] **Step 1: Serve locally**

Run: `python3 -m http.server 8000`
Expected: page is available at `http://localhost:8000`.

- [ ] **Step 2: Inspect changed files**

Run: `git diff -- index.html css/style.css js/script.js test/verify-homepage.js`
Expected: diff only contains the homepage redesign and verification script.
