# Old Northman Mead (Old Northmen's Mead)

Static marketing website for **Old Northmen's Meadery** — showcasing the Five Expressions, ingredients and craft, upcoming gatherings/flyers, and past events.

**Live site:** https://wnordmann.github.io/old-northman-mead/

---

## Automatic Deployment (GitHub Pages)

Every time changes are merged or pushed to the `main` branch, GitHub Actions (`.github/workflows/deploy.yml`) automatically:
1. Installs dependencies (`npm ci`)
2. Runs code checks (`npm run lint`)
3. Builds the production site (`npm run build`)
4. Publishes the site live to GitHub Pages (usually within 1–2 minutes)

You can also trigger a manual redeploy anytime from GitHub under **Actions → Deploy to GitHub Pages → Run workflow**.

### One-Time GitHub Setup
To enable automatic deployments on GitHub:
1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions** (instead of *Deploy from a branch*).
3. Merge or push to `main` — no personal access tokens or secret keys are required.

---

## Plain-English Content Update Guide

### Add or Update an Announcement / Flyer
1. Place the flyer image in `public/assets/announcements/` (for example, `spring-tasting.png`).
2. Open `src/data/announcements.js` and add or edit an entry in the `announcements` list (update `title`, `date` in `YYYY-MM-DD`, `displayDate`, `schedule`, `location`, `summary`, and `flyerImg`).
3. Commit and merge to `main` — the site rebuilds and publishes automatically.
   - Events automatically appear on the **Home page** within **30 days** of their `date`, stay visible through the end of the event day, and automatically move to **Past Events** once the date is over.

### Edit Mead Profiles ("The Five Expressions")
1. Open `src/data/profiles.js` to update descriptions, ABV, sweetness, cask info, tasting notes, or pairings.
2. To replace bottle artwork, update the image file in `public/assets/bottles/`.
3. Commit and merge to `main` to publish.

---

## Local Development

```bash
npm install      # First-time setup
npm run dev      # Start local preview server
npm run lint     # Check for code errors
npm run build    # Verify production build
npm run preview  # Preview the production build locally
```

---

## Security Reminder
This is a public static marketing website. Never commit `.env` files, API keys, passwords, or private tokens to this repository, and never place secrets in `VITE_*` variables (they are bundled into public browser code).
