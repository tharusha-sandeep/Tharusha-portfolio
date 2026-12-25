# Tharusha Sandeep Ranasinghe — Developer Portfolio

Personal developer portfolio for **Tharusha Sandeep Ranasinghe** — 4th-year BSc (Hons) Information Technology undergraduate at SLIIT (Kandy Uni) and Software Engineering Intern at Raxwo (Pvt) Ltd, focused on Software Engineering and Full-Stack Development.

Built with a deep-black (`#080B12`) and electric-blue (`#398BFF`) glassmorphic design system, responsive layouts from `360px` to `1440px+`, WCAG 2.1 AA contrast and keyboard navigation, and a centralized data layer in `src/data/`.

---

## Key Features & Sections

- **Global Navigation & Progress Chrome:** Sticky frosted `Navbar` with `IntersectionObserver` scroll-spy (`useActiveSection`), fixed top `ScrollProgress` reading bar, accessible `SkipToContent` link, and responsive `MobileMenu` drawer (`<= 900px`) with `Tab` focus trapping and `Escape` focus restoration.
- **Hero Section (`#home`):** Status badge, Space Grotesk display heading, `TypingText` role animation (reduced-motion safe), interactive `DeveloperTerminal` CLI (`help`, `whoami`, `about`, `skills`, `experience`, `projects`, `education`, `contact`, `clear`, `ArrowUp`/`ArrowDown` command history, and clickable quick-command chips), viewport-aware `ParticleField` canvas, glowing portrait frame with `TR` monogram fallback, and `Core Stack` strip.
- **About (`#about`) & Technical Skills (`#skills`):** Verified engineering narrative, 2×2 quick-fact cards, and 6 categorized skill groups rendered cleanly without unverified proficiency bars.
- **Experience (`#experience`) & Education (`#education`):** Shared vertical `Timeline` component with scroll-triggered rail draw and staggered entry reveals (rendering immediately when `prefers-reduced-motion` is enabled).
- **Featured Projects (`#projects`):** Scope filter pills (`All`, `Individual`, `Team`), `TiltCard` pointer-tracking 3D cards (disabled on touch/reduced motion), accessible `ProjectModal` separating **Team Context** from **My Contributions**, and `GitHubShowcase` fetching public GitHub repositories with 15-minute `sessionStorage` caching and verified static fallback.
- **Contact (`#contact`), Footer & Back-to-Top:** One-click email copy (`aria-live="polite"`), validated contact form with hidden honeypot and dual submission (`VITE_CONTACT_ENDPOINT` JSON `POST` or URL-encoded `mailto:` fallback), 3-zone `Footer`, and `BackToTop` button.

---

## Technology Stack

- **UI & Motion:** React 19, Motion for React (`motion`), Lucide React
- **Build & Tooling:** Vite 8 (Rolldown vendor chunk splitting), JavaScript (ESM)
- **Styling:** CSS3 Custom Properties (`tokens.css`) + scoped CSS Modules (`*.module.css`)
- **Testing & Linting:** Vitest, React Testing Library, `@testing-library/jest-dom`, jsdom, ESLint 10

---

## Project Structure

```text
Tharusha-portfolio/
├── public/
│   ├── cv/                         # Drop Tharusha_Sandeep_Ranasinghe_CV.pdf here when ready
│   ├── images/
│   │   ├── profile/
│   │   │   └── tharusha-profile.jpg
│   │   └── projects/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── common/                 # BackToTop, GlassCard, Reveal, ScrollProgress, SectionHeader, SkipToContent, SocialIcons, Timeline
│   │   ├── interactive/            # DeveloperTerminal, ParticleField, TiltCard, TypingText
│   │   ├── layout/                 # Footer, MobileMenu, Navbar
│   │   └── projects/               # GitHubShowcase, ProjectCard, ProjectModal
│   ├── data/                       # Single source of truth: profile.js, skills.js, experience.js, projects.js, terminalCommands.js
│   ├── hooks/                      # useActiveSection.js, useGitHubRepos.js, useReducedMotion.js
│   ├── sections/                   # Hero, About, Skills, Experience, Projects, Education, Contact
│   ├── styles/                     # tokens.css, reset.css, global.css, animations.css
│   ├── App.jsx
│   └── main.jsx
├── tests/                          # Unit, accessibility, and integration Vitest suites
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── PROJECT_STATUS.md
├── README.md
├── vercel.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (v22+ recommended) and **npm**

### Local Setup & Scripts

```bash
git clone https://github.com/tharusha-sandeep/Tharusha-portfolio.git
cd Tharusha-portfolio
npm install
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite local development server |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run all Vitest unit, accessibility, and integration tests |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

---

## Configuration & Maintenance

### Updating Portfolio Content

All personal information, skills, timeline entries, project details, and terminal command outputs are driven from `src/data/`:

- `src/data/profile.js` — identity, role titles, bio, email, social links, CV toggle, navigation items
- `src/data/skills.js` — `coreStack` strip and categorized skill groups
- `src/data/experience.js` — `workExperience` and `educationHistory` timeline items
- `src/data/projects.js` — `projectFilters` and featured project entries (automatically reflected in `terminalCommands.js`)

### Enabling the CV Download Button

1. Place your PDF at `public/cv/Tharusha_Sandeep_Ranasinghe_CV.pdf`.
2. In `src/data/profile.js`, set:
   ```js
   showCvDownload: true,
   ```

### Optional Contact Form Endpoint

By default, submitting the contact form opens a pre-filled `mailto:` handoff to `tharusandeep2001@gmail.com`. To submit directly to a form service (such as Formspree or Web3Forms):

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set `VITE_CONTACT_ENDPOINT=https://your-form-endpoint` inside `.env.local`.
3. Never commit `.env` or `.env.local` files (already excluded in `.gitignore`).

---

## Deployment (Vercel)

This repository is configured for zero-config static deployment on Vercel from the `main` branch:

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable (Optional):** `VITE_CONTACT_ENDPOINT`
- **Security Headers:** Configured automatically via `vercel.json` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`).

---

## Author

**Tharusha Sandeep Ranasinghe**

- Email: `tharusandeep2001@gmail.com`
- GitHub: [https://github.com/tharusha-sandeep](https://github.com/tharusha-sandeep)
- LinkedIn: [https://www.linkedin.com/in/tharusha-ranasinghe-/](https://www.linkedin.com/in/tharusha-ranasinghe-/)
