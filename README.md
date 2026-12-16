<div align="center">

# Md. Shefatullah Bin Sadik

**Computer Science & Engineering Undergraduate · AI / ML Enthusiast · Full-Stack Developer**

Personal portfolio built with Next.js, TypeScript and Framer Motion.

[![Live Site](https://img.shields.io/badge/Live_Site-shefatullah--portfolio.vercel.app-8b6cff?style=for-the-badge&logo=vercel&logoColor=white)](https://shefatullah-portfolio.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## Demo

<div align="center">

![Portfolio walkthrough](docs/demo.gif)

▶ **[Watch the full walkthrough (MP4, 46 s)](docs/demo.mp4)**

</div>

## Overview

A single-page portfolio presenting my projects, skills, experience, leadership roles, community work and education. The site is statically generated, fully responsive and designed around a dark, glass-style interface with motion throughout.

## Features

| Area | Details |
| --- | --- |
| **Hero** | Letter-by-letter name reveal, rotating role titles, 3D tilting portrait with an animated gradient border |
| **Projects** | Filterable project grid (AI / ML, Web, Algorithms) with animated re-layout, 3D tilt cards and links to source and live demos |
| **Command menu** | `Ctrl + K` / `⌘ K` palette to jump to any section, open a project, copy the email address or download the CV |
| **Scroll experience** | Section reveals, counting statistics, a self-drawing experience timeline, scroll progress bar and active-section navigation |
| **Interaction details** | Pointer-tracking spotlight on cards, tech-stack marquee, copy-to-clipboard with toast feedback, back-to-top control |
| **Accessibility** | Keyboard-navigable command menu, semantic sections, visible focus states and full support for reduced-motion preferences |
| **SEO** | Open Graph and Twitter metadata, canonical URL, generated `sitemap.xml` and `robots.txt` |

## Featured Projects

| Project | Description | Stack |
| --- | --- | --- |
| [Khala Lagbe](https://khala-lagbe.vercel.app) | Home-helper booking platform for Bangladesh with OTP login, verified helpers, payments and live job tracking | JavaScript, Supabase, PostgreSQL, Expo |
| [MedHelp Chatbot](https://github.com/sifat2200/Med_Help_Chatbot) | Retrieval-augmented medical question-answering chatbot | Python, Llama 2, LangChain, Pinecone, Flask |
| [PCOS Detection & Suggestion System](https://github.com/sifat2200/PCOS-Detection-and-Suggestion-System) | Interpretable PCOS classification with NiWo-based LLM data augmentation | Python, scikit-learn, NLP, LLMs |
| [PCOSense](https://github.com/sifat2200/PCOSense) | Full-stack PCOS screening dashboard with batch CSV analysis | FastAPI, scikit-learn, JavaScript, Docker |
| [Adaptive City Routing](https://github.com/sifat2200/adaptive-city-routing) | Constraint-aware route planner built on Dijkstra's algorithm | C++17 |
| [Sirius Student Management](https://github.com/sifat2200/Sirius-Student-Management-System) | Admin, teacher and student portals for a school database | PHP, MySQL |

## Tech Stack

- **Framework:** Next.js 14 (App Router) with static generation
- **Language:** TypeScript
- **UI:** React 18, custom CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Hosting:** Vercel

## Project Structure

```text
.
├── app/
│   ├── components/      # Hero, Navbar, Projects, Timeline, CommandPalette, motion utilities
│   ├── data.ts          # All portfolio content
│   ├── globals.css      # Theme, layout and animation styles
│   ├── layout.tsx       # Root layout and site metadata
│   ├── page.tsx         # Page composition
│   ├── icon.svg         # Favicon
│   ├── robots.ts
│   └── sitemap.ts
├── cv/
│   └── cv.html          # Source of the downloadable CV
├── docs/                # Demo recording
└── public/              # Profile photo and CV (PDF)
```

## Running Locally

Requires Node.js 18.17 or later.

```bash
git clone https://github.com/sifat2200/shefatullah-portfolio.git
cd shefatullah-portfolio
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## License

The source code is released under the [MIT License](LICENSE). The photo, CV and personal content are not covered by it; see the LICENSE file.

## Contact

- **Email:** [shefatullah16@gmail.com](mailto:shefatullah16@gmail.com)
- **LinkedIn:** [Md. Shefatullah Bin Sadik](https://www.linkedin.com/in/md-shefatullah-bin-sadik-6711ba274)
- **GitHub:** [@sifat2200](https://github.com/sifat2200)
- **Portfolio:** [shefatullah-portfolio.vercel.app](https://shefatullah-portfolio.vercel.app)

---

<div align="center">

© 2026 Md. Shefatullah Bin Sadik

</div>
