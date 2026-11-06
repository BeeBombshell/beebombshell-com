# beebombshell.com

Personal portfolio of [Bhavya Verma](https://beebombshell.com) — built with Next.js 16, Firebase, and a lot of physics.

Live at **[beebombshell.com](https://beebombshell.com)** · Resume at **[beebombshell.com/resume](https://beebombshell.com/resume)**

---

## What's inside

| Feature | Notes |
|---|---|
| **Notch nav** | macOS-inspired notch that collapses into a floating pill on scroll |
| **Badge hero** | Physical lanyard and ID card with rope simulation, drag-to-fling, and a holographic mascot |
| **Particle canvas** | Section-aware particle field that morphs between burst / lattice / contours / dashes |
| **Resume page** | `/resume` — static, monochrome, blueprint-inspired, with the [Swarm Cursors](https://califa.github.io/swarm-site/) effect |
| **Ping page** | `/ping` — anonymous message pad; zero IPs stored |
| **Work / Writing** | Firestore-backed CMS; seeds provided for local dev |
| **Dark / light mode** | `next-themes`, system preference, no flash |
| **Smooth scroll** | Lenis |
| **RSS + llms.txt** | Machine-readable feeds |

---

## Make it yours

### 1. Clone and install

```bash
git clone https://github.com/BeeBombshell/beebombshell-com.git
cd beebombshell-com
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
|---|---|
| `FIREBASE_PROJECT_ID` | Firebase Admin SDK — your project ID |
| `FIREBASE_CLIENT_EMAIL` | Firebase service account email |
| `FIREBASE_PRIVATE_KEY` | Firebase service account private key |
| `REVALIDATION_SECRET` | Secret for ISR on-demand revalidation (`/api/revalidate`) |
| `NEXT_PUBLIC_SITE_URL` | Your site's base URL (`http://localhost:3000` for local dev) |
| `WHODUNIT_PING_URL` | Whodunit worker endpoint for the `/ping` page (optional) |

> **Note:** `FIREBASE_PRIVATE_KEY` often contains literal `\n` characters. In `.env.local` wrap the value in double-quotes: `FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."`.

### 3. Set up Firebase

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Firestore** (Native mode).
3. Enable **Firebase Admin SDK** → generate a service account key and paste its values into `.env.local`.
4. Deploy the security rules:
   ```bash
   firebase deploy --only firestore:rules
   ```

### 4. Seed local data

```bash
npm run seed
```

This writes the seed data from `content/seed/` into your Firestore database (profile, config, projects, posts, takes).

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Customise the resume

All resume content lives in one typed file: [`content/resume.ts`](content/resume.ts).

Edit the exported `resume` object — the page renders entirely from that data, so no JSX needs to change.

```ts
// content/resume.ts
export const resume: ResumeData = {
  name: "Your Name",
  role: "Your Role",
  lede: "One punchy sentence.",
  links: [ /* email, twitter, github, site */ ],
  about: [ /* 2–3 paragraphs */ ],
  // …experience, projects, launches, community, skills, education, contact
};
```

The resume page is at `/resume`. It is fully static (SSG), prints cleanly, and has the **Swarm Cursors** easter egg — press `Alt+Shift+S` or click "Rebuild this page" (bottom-right).

---

## Personalise the rest of the site

| What | Where |
|---|---|
| **Profile, links, status text** | Firestore `config` and `profile` documents (or `content/seed/profile.json` → re-seed) |
| **Projects** | Firestore `projects` collection (or `content/seed/projects.json` → re-seed) |
| **Blog posts** | Firestore `posts` collection; import from markdown with `npm run seed` after editing `content/blogs/` |
| **Takes / opinions** | Firestore `takes` collection (or `content/seed/takes.json` → re-seed) |
| **Copy strings** | [`lib/copy.ts`](lib/copy.ts) |
| **Design tokens** | [`app/globals.css`](app/globals.css) |
| **Nav items** | [`components/notch/notch-nav.tsx`](components/notch/notch-nav.tsx) |
| **Sitemap** | [`app/sitemap.ts`](app/sitemap.ts) — update `baseUrl` |
| **OG / metadata** | [`app/layout.tsx`](app/layout.tsx) |

---

## Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + plain CSS for the resume and ping pages
- **Database:** Cloud Firestore (Firebase Admin SDK on the server)
- **Animation:** Motion (Framer Motion), Lenis smooth scroll, Canvas 2D (particles + badge physics)
- **Fonts:** Geist, Geist Mono, Instrument Serif — all via `next/font/google`
- **Deployment:** Vercel (recommended) or any Node-compatible host

---

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run seed` | Write seed data to Firestore |

---

## Design docs

- [`design.md`](design.md) — tokens, type scale, layout, motion, particle system
- [`plan.md`](plan.md) — build plan and component map for the main portfolio
- [`copy.md`](copy.md) — all UI strings

---

## Credits

- **Swarm Cursors** effect on `/resume`: adapted from [Joel Califa's Swarm](https://califa.github.io/swarm-site/) via [harshit403-pixel/reveal-cursors](https://github.com/harshit403-pixel/reveal-cursors). License: pending (see footer credit on the resume page).
- **Lenis** smooth scroll by [Studio Freight](https://github.com/darkroomengineering/lenis).
- **Motion** animation by [Framer](https://motion.dev/).

---

## License

The source code of this portfolio is open for reference and learning. If you fork it to build your own portfolio, please update the copy, branding, and content to your own. Attribution appreciated but not required.
