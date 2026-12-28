# Old Northman Mead — Agent Guidelines

## 1. Mission & Product Scope

**Old Northman Mead** (branded on-site as **Old Northmen's Mead**) is a static, marketing-focused web application for a craft meadery. Its purpose is to communicate clearly with customers and prospective customers through an inviting, easy-to-follow digital presence.

### Core Content Areas
- **Mead Profiles ("The Five Expressions")**: `Oak-N-Orange`, `Óðrerir`, `Herbal`, `Apple-Spiced`, and `Holiday-Spiced` — covering tasting notes, ABV, sweetness, oak cask aging, sensory characteristics, and feast pairings.
- **Ingredients & Craft**: Raw honey, pure water, yeast, **Meadowsweet** at the core, and patient, time-honored fermentation.
- **Heritage & Story**: Brand history, Nordic-inspired ethos, fellowship, and the Founder's Credo.
- **Upcoming Events & Announcements**: Tastings, festivals, seasonal releases, taproom/hall gatherings, and community updates.
- **Future Marketing Pages**: New pages (e.g., Events, About/History, Where to Find Us, FAQ, Contact) are added as static routes and published via clean rebuilds and redeploys.

### Marketing-Only Boundary (Zero Sensitive Data)
This site is **strictly public marketing content**. Never introduce or store:
- Customer accounts, authentication, passwords, or session tokens.
- Payment processing, credit card handling, or checkout backends inside this repo.
- Personal/sensitive customer data (PII), internal pricing sheets, or private business operations.
- Admin dashboards or hidden production endpoints.

If customer inquiries, newsletter sign-ups, or event RSVPs are needed later, link out to a trusted hosted service or use a public, no-secret form provider rather than building custom backend handling into this static site.

---

## 2. Mobile-First Design & User Flow

Most visitors access this site from **mobile phones**. Design, build, and verify every feature for mobile first, then scale up cleanly to tablet and desktop.

### Mobile UX Rules
- **Navigation**: Keep the navigation drawer closed by default on mobile viewports, easy to open/close with one thumb, and auto-close it after a route link is tapped.
- **Tap Targets & Spacing**: Interactive buttons, tabs, and nav links should have generous touch targets (at least `44×44px`) and comfortable spacing so taps never collide.
- **Readable Typography**: Scale display headings down gracefully on small screens (`text-4xl sm:text-6xl md:text-8xl`) so words never overflow horizontally or wrap awkwardly. Keep body copy legible without zooming (`text-base` / `16px+`).
- **No Horizontal Overflow**: Every section, sticky bar, image, and card must fit cleanly within `360px–430px` mobile viewports with zero unintended horizontal scrolling.
- **Clear Narrative Flow**: Structure every page as an effortless vertical scroll with a clear visual hierarchy and obvious next step (e.g., Hero → Story/Details → Next Expression or CTA). Avoid dead `#` placeholder links in production.
- **Performance on Cellular Networks**: Compress and appropriately size images in `public/assets/` so pages load quickly on mobile connections. Keep animations lightweight (`framer-motion`) and avoid blocking content visibility.

---

## 3. Brand Identity & Visual System

Maintain visual consistency across all existing and new pages (defined in `src/index.css` and `imageGeneration/referance/homePageFewColors/imageDescription.md`):

- **Color Palette**:
  - Background Charcoal: `#1c1a17` (`--color-brand-bg`) and deep surface `#161412`
  - Brand Gold Accent: `#c69f69` (`--color-brand-gold`)
  - Parchment Cream: `#e6dfcc` (`--color-brand-cream`)
  - Aged Parchment: `#d8cfaa` (`--color-brand-cream-dark`)
  - Dark Ink Text: `#2c2a27` (`--color-brand-dark-text`)
- **Typography**:
  - Headings & UI labels: `'Oswald', 'Cinzel', serif` (uppercase, tracked)
  - Body copy: `'Inter', sans-serif`
- **Artwork Direction**: Vintage Nordic woodcut / linocut illustration, fine cross-hatching, aged parchment texture, deep black ink, muted ochre/amber accents, and chiaroscuro lighting. Avoid glossy 3D renders, neon colors, or generic modern corporate stock styles.

---

## 4. Technical Architecture & Conventions

### Current Stack
- **Framework**: React 19 + Vite 8 (`package.json`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing**: `react-router-dom` v7 using `HashRouter` (`src/App.jsx`) for reliable static hosting under subpaths
- **Motion**: `framer-motion`
- **Linting**: Oxlint (`npm run lint`)
- **Static Deployment**: `gh-pages` (`npm run deploy`, publishing `dist/` with Vite `base: '/old-northman-mead/'`)

### Codebase Map
- `src/App.jsx` — Route definitions (`/`, `/craft`, `/profiles`, `/profile/:flavor`, `/announcements`, `/announcements/upcoming`, `/announcements/past`, `/announcements/:id`, dev-only `/review`).
- `src/components/Layout.jsx` — Page shell, navigation toggle, and footer.
- `src/components/Sidebar.jsx` — Primary site navigation and social links.
- `src/components/NorseSectionDivider.jsx` — Branded dark-to-parchment section transition.
- `src/pages/Home.jsx` — Landing page (Hero, Craft, Nature's Gift, Five Expressions, Fellowship, Founder's Credo).
- `src/pages/Craft.jsx` — Ingredients, Meadowsweet, and fermentation story.
- `src/pages/Profiles.jsx` & `src/data/profiles.js` — Five Profiles overview page and shared mead profile data.
- `src/pages/Profile.jsx` — Individual mead expression showcase, sensory bars, and feast pairings.
- `src/pages/Announcements.jsx`, `src/pages/AnnouncementDetail.jsx` & `src/data/announcements.js` — Announcements overview, Upcoming/Past Event views, individual flyer detail page, and shared event data.
- `src/pages/Review.jsx` — **Dev-only** candidate image picker (must remain gated behind `import.meta.env.DEV` so working assets never ship in production).
- `public/assets/` — Published images and bottle art (`public/assets/bottles/`).

### Adding New Pages or Updating Content
1. **Keep Content Easy to Edit**: Store repeatable content (mead profiles, upcoming events, FAQs, tasting locations) in clean, well-commented data structures (`src/data/` or top-of-file config objects) so non-technical maintainers or lightweight edits do not require touching layout logic.
2. **Use `BASE_URL` for All Static Assets**: Always reference files in `public/` via `` `${import.meta.env.BASE_URL}assets/...` `` so images work both locally and when hosted under a subpath (such as GitHub Pages).
3. **Register New Routes Cleanly**:
   - Create the page component in `src/pages/<PageName>.jsx`.
   - Add the `<Route>` in `src/App.jsx`.
   - Link it in `src/components/Sidebar.jsx` (and relevant page CTAs).
4. **Never Ship Working/Draft Directories**: Keep raw storyboards (`Drive-files/`), prompt/generation scratch folders (`imageGeneration/`), and candidate review images (`public/assets/candidates/` if unused in prod) out of production bundles.

---

## 5. Easy Deployment & Non-Technical Handoff

The deployment workflow is designed to be simple enough to hand off to a **non-technical operator** without managing servers, databases, or complex infrastructure.

### Principles for Handoff Readiness
- **Zero-Server Static Hosting**: Output is a pure static `dist/` folder deployable to GitHub Pages, Cloudflare Pages, Netlify, or Vercel.
- **One-Step or Push-to-Deploy**:
  - Primary automated deploy: **GitHub Actions** (`.github/workflows/deploy.yml`) automatically runs `npm ci`, `npm run lint`, `npm run build`, and deploys `dist/` to GitHub Pages on every push/merge to `main` (plus manual `workflow_dispatch` trigger) using least-privilege OIDC/Pages permissions with no custom secrets.
  - Fallback manual deploy: `npm run deploy` (runs `npm run build` via `predeploy`, then publishes `dist/` via `gh-pages`).
- **Plain-English Documentation**: Whenever a new content section (like Upcoming Events) or deployment step is added, keep step-by-step plain-English update instructions in `README.md` (how to edit an event, swap an image, and publish).
- **Predictable Re-Deploys**: Every page addition or content change goes through a standard build + redeploy cycle so the live site always matches what is committed in git.

---

## 6. Secret & Deployment Key Security

All API keys, deployment tokens, SSH keys, and hosting credentials **must be strictly protected**.

### Mandatory Security Rules
1. **Never Commit Secrets**: Never place API keys, GitHub PATs, deploy tokens, webhook secrets, or `.env` files in the repository, commit history, `package.json`, `vite.config.js`, or source files.
2. **No Secrets in Frontend Code (`VITE_*`)**: Anything prefixed with `VITE_` (or imported into `src/`) is bundled directly into public client-side JavaScript and visible to everyone. Only store non-sensitive public configuration there (e.g., public site URL or base path).
3. **Use Platform Secret Stores**: Keep all deployment keys and CI/CD credentials (e.g., `GITHUB_TOKEN`, hosting deploy keys, custom domain/DNS API keys) exclusively inside encrypted CI/host secret managers (such as GitHub Repository Secrets, Cloudflare/Netlify/Vercel environment settings).
4. **Ignore Local Secret Files**: Keep `.env`, `.env.*` (excluding `.env.example`), `*.pem`, `*.key`, `*.p12`, and `*.pfx` in `.gitignore`.
5. **Least Privilege & Rotation**: Grant deployment tokens the minimum scope required (e.g., pages deploy only), and document how the non-technical owner can rotate or revoke access during handoff.

---

## 7. Pre-Deploy Verification Checklist

Before committing or deploying any change:

1. **Lint**: Run `npm run lint` and fix all errors.
2. **Production Build**: Run `npm run build` and verify it completes cleanly with no missing assets.
3. **Mobile & Desktop Preview**: Run `npm run preview` and verify layout, navigation drawer behavior, image loading, and readability at mobile width (~375px–390px) and desktop width.
4. **Link & Asset Audit**: Confirm all images load under the configured Vite `base` path and no broken or placeholder links remain on shipped pages.
5. **Security Check**: Run `git status` and `git diff` to verify no `.env` files, API keys, tokens, or sensitive information are staged.
