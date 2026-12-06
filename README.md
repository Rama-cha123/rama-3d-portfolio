# B. Rama Chandra — Interactive 3D Data Analytics & AI/ML Portfolio

An interactive 3D personal portfolio for **B. Rama Chandra**, showcasing **Data Analytics**, **Artificial Intelligence & Machine Learning Engineering**, **Generative AI**, **Professional Experience**, **Certifications**, and **Creative AI Video Production**.

---

## Key Features

- **Interactive 3D Experience**: Lightweight Three.js / React Three Fiber (`HeroScene.tsx`) particle sphere morphing across *Data Sphere*, *Network Graph*, and *Neural Manifold* topologies with gentle cursor/scroll parallax, reduced-motion support, off-screen/hidden-tab pause, and a graceful WebGL fallback.
- **Cinematic Analytical UI**: Restrained dark-mode observatory palette (`#050816` / `#0B1224` / `#00D9FF` / `#8B5CF6`), `Space Grotesk` + `Inter` + `JetBrains Mono` typography, accessible keyboard navigation, and mobile drawer.
- **Data Analytics Lab**:
  - Interactive Business Intelligence dashboard (`DataAnalyticsLab.tsx`) with Revenue, Order Count, Customer Count, and Coverage KPIs, monthly/category/regional Recharts visualizations, cross-filters (date range, category, region), live insight summaries, and CSV export.
  - 6-stage interactive analytical workflow (*Raw Data → Data Cleaning → Exploratory Data Analysis → SQL Queries → Visualization → Business Insights*).
  - Isolated, read-only in-memory SQL Playground (`src/lib/sql-engine.ts`) supporting `SELECT`, `INNER`/`LEFT JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`, CTEs (`WITH ... AS`), and window functions (`ROW_NUMBER()`, `RANK()`, `SUM() OVER`).
- **Analytics Case Studies**: Expandable templates for E-Commerce Sales Analytics, Customer Churn Analysis, HR Workforce Analytics, and Satellite Telemetry Analytics.
- **AI/ML Engineering Projects & Dedicated Detail Views**:
  - **SmartSat Guardian** (`/projects/smartsat-guardian`) — Lightweight 3D orbital satellite visual, conceptual LSTM autoencoder reconstruction error, Transformer forecast, and SHAP feature attribution charts.
  - **NLP Chatbot with File Parsing** (`/projects/nlp-chatbot-file-parsing`) — PDF extraction, spaCy, NLTK, TF-IDF, and Streamlit architecture linked to `Rama-cha123/FILE-ACCESSING-BOT`.
  - **SZ Ventures AI & Digital Infrastructure** (`/projects/sz-ventures-ai-infrastructure`) — Gemini API workflows, REST integrations, and multi-venture engineering support linked to `Rama-cha123/SZ-VENTURES`.
  - Additional verified ML repositories (`TB & MS Medical Diagnosis System`, `Employee Salary Prediction`).
- **Professional Experience & Academic Timeline**: Animated timeline featuring **SZ Ventures — AI Engineer Intern** (`August 2026 – Present`), prior 2024 internships from GitHub Resume, and 2019–2026 education including **B.Tech in Artificial Intelligence and Machine Learning** at Acharya Nagarjuna University (`2022–2026`, `CGPA 8.00 / 10`).
- **Technical Skills**: Interactive 3D Skills Constellation + readable Grid View toggle across *Data Analytics*, *Artificial Intelligence*, *Application Engineering*, *Cloud*, and *Security Fundamentals* (no fabricated proficiency percentages).
- **Certification Vault**: Category-filtered credential gallery (`All`, `Data Analytics`, `Artificial Intelligence`, `Cloud Computing`, `Machine Learning`) with prominent Deloitte Data Analytics Job Simulation framing and a full-screen preview modal.
- **Creative AI Studio**: Secondary showcase preserving existing 16:9 and 9:16 Google Drive AI films with lazy-loaded `.webp` thumbnails and on-demand modal playback.
- **Resume & Contact**: Printable / PDF-exportable resume view (`/resume`) and a Zod-validated contact form with transparent `mailto:` handoff (personal phone number intentionally withheld from public UI).

---

## Technology Stack

- **Framework & Routing**: TanStack Start, TanStack Router, Vite 8, React 19, TypeScript
- **Styling & Animation**: Tailwind CSS v4, Framer Motion, tw-animate-css
- **3D & Data Visualization**: Three.js, `@react-three/fiber`, `@react-three/drei`, Recharts
- **Icons, Forms & Validation**: Lucide React, React Hook Form, Zod
- **Testing & Quality**: Vitest, Testing Library, ESLint, Prettier

---

## Project Screenshots

| Homepage (3D Hero) | Data Analytics Lab |
| --- | --- |
| ![Homepage 3D Hero](docs/screenshots/hero.png) | ![Data Analytics Lab](docs/screenshots/analytics-lab.png) |

| AI/ML Projects | Certification Vault |
| --- | --- |
| ![AI/ML Projects](docs/screenshots/aiml-projects.png) | ![Certification Vault](docs/screenshots/certifications.png) |

| Creative AI Studio | Mobile Layout (390px) |
| --- | --- |
| ![Creative AI Studio](docs/screenshots/creative-studio.png) | ![Mobile Hero](docs/screenshots/mobile-hero.png) |

---

## Installation & Local Development

Requires **Node.js 20+** (or **Bun** — `bun.lock` is included in the repository).

```sh
# 1. Clone the repository
git clone https://github.com/Rama-cha123/rama-3d-portfolio.git
cd rama-3d-portfolio

# 2. Install dependencies
# If using Bun (matches bun.lock):
bun install
# Or using npm:
npm install --legacy-peer-deps

# 3. Optional environment configuration (no credentials required)
cp .env.example .env

# 4. Run the development server (http://localhost:8080)
npm run dev

# 5. Run tests, linting, and production build
npm run test
npm run lint
npm run build
```

### Environment Variables

No paid APIs, database credentials, or required secrets are needed to run the application. Optional variables documented in `.env.example`:

| Variable | Required | Scope | Purpose |
| --- | --- | --- | --- |
| `VITE_SITE_URL` | Optional | Client / SSR | Overrides canonical site metadata if hosting under a custom domain. |
| `VITE_CONTACT_EMAIL` | Optional | Client | Overrides the target email used by the client-side `mailto:` handoff. |

---

## Project Architecture

```text
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── docs/
│   └── screenshots/              # Verified UI screenshots referenced in README
├── src/
│   ├── assets/showreel/          # Bundled .webp thumbnails for Google Drive videos
│   ├── components/
│   │   ├── portfolio/            # Feature sections (Hero, About, DataAnalyticsLab, Projects, etc.)
│   │   └── ui/                   # Reusable Radix / shadcn primitives
│   ├── data/                     # Typed content & synthetic datasets (edit content here)
│   │   ├── analytics.ts          # Synthetic BI dataset, aggregations & SQL presets
│   │   ├── caseStudies.ts        # Expandable case study templates
│   │   ├── certifications.ts     # Centralized Certification Vault entries
│   │   ├── profile.ts            # Profile, navigation, experience & education
│   │   ├── projects.ts           # AI/ML engineering projects & architecture steps
│   │   ├── skills.ts             # Grouped technical skills
│   │   └── videos.ts             # Google Drive showreel metadata
│   ├── lib/
│   │   ├── sql-engine.ts         # Isolated read-only SQL query evaluator
│   │   └── utils.ts
│   ├── routes/
│   │   ├── __root.tsx            # Document shell, fonts, SEO & Open Graph tags
│   │   ├── index.tsx             # Primary single-page portfolio route
│   │   ├── projects.$slug.tsx    # Dedicated AI/ML project detail route
│   │   └── resume.tsx            # Printable / PDF-exportable resume route
│   └── styles.css                # Analytical Observatory theme tokens & utilities
├── .env.example
├── package.json
├── bun.lock
└── vite.config.ts
```

---

## Data Analytics Demonstrations & Transparency

- **Interactive BI Dashboard & SQL Playground (`src/data/analytics.ts`)**: Powered by a clearly labeled **synthetic 48-order demonstration dataset** (`ordersTable`, `customersTable`, `productsTable`) to demonstrate real client-side filtering, aggregation, CSV export, and read-only SQL querying without misrepresenting proprietary employer data.
- **Verified Engineering Projects (`src/data/projects.ts`)**: `NLP Chatbot with File Parsing`, `SZ Ventures AI & Digital Infrastructure`, `TB & MS Medical Diagnosis System`, and `Employee Salary Prediction` link directly to their verified public GitHub repositories.
- **In-Development & Planned Work**: `SmartSat Guardian` and the `Satellite Telemetry` case study are marked as architectural/conceptual prototypes; `HR Workforce Analytics` is marked as a planned template.

---

## Managing Certifications

All credentials live in `src/data/certifications.ts`. To add a new certification without modifying UI components, append an entry with `id`, `title`, `issuer`, `category`, `skills`, `source`, and `verificationStatus`. Optional fields (`issueDate`, `expiryDate`, `credentialId`, `verificationUrl`, `certificateImage`, `certificatePdf`, `isSimulation`) are hidden gracefully when omitted.

---

## Deployment

The project is built with **TanStack Start + Vite + Nitro** (defaulting to Cloudflare Workers compatibility via `.output/`, and deployable to Cloudflare, Netlify, or Vercel via Nitro):

```sh
npm run build
```

Refer to your chosen hosting provider's TanStack Start / Nitro deployment instructions. No live deployment is configured or triggered automatically from this repository.

---

## Author

- **B. Rama Chandra**
- GitHub: [https://github.com/Rama-cha123](https://github.com/Rama-cha123)
- LinkedIn: [https://www.linkedin.com/in/b-rama-chandra-646a1b293/](https://www.linkedin.com/in/b-rama-chandra-646a1b293/)

## License & Rights

© B. Rama Chandra. All rights reserved. Personal portfolio content, custom architecture, creative AI media, and certificate records are not released under an open-source license without explicit owner authorization. Third-party open-source dependencies retain their respective licenses in `package.json`.
