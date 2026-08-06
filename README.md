# Sudharsun A | Recruiter-Focused Software Engineer Portfolio

A premium, modern, recruiter-focused portfolio website for **Sudharsun A**, Software Engineer @ Stackly. Designed with Vercel, Stripe, Linear, and Framer aesthetics, optimized for maximum visual impact and deployable directly to **Netlify**.

![Portfolio Banner](/public/favicon.svg)

---

## 🌟 Highlights & Key Features

- **Recruiter-First Focus**: Highlights full-stack capabilities, REST API architectures, SASTRA CSBS degree background, and real-world impact at Stackly.
- **Luxury Aesthetic**: 80% Royal/Electric Blue primary focus, 15% Magenta glow accents, and 5% Pink highlight touches.
- **Glassmorphism & Interactive FX**: Dynamic backdrop-blur glass cards, canvas particle network, glowing aurora ambient lights, and mouse spotlight cursor.
- **Live GitHub Integration**: Direct API integration fetching user statistics, star counts, primary languages breakdown, and repository showcases for `@Sudharsun12`.
- **Interactive Project Showcase**: Filterable project gallery (9 detailed projects) with search bar and technical modal popups.
- **EmailJS Contact Form**: Form validation, status toasts, clear form capability, and direct email triggers.
- **Instant Netlify Deployment**: Includes `netlify.toml` and `_redirects` for 1-click SPA deployment.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 18 + Vite
- **Styling**: Tailwind CSS + Custom CSS Design Tokens
- **Animations**: Framer Motion
- **Icons**: React Icons (Feather Icons collection)
- **Routing**: React Router DOM v6
- **Integrations**: GitHub REST API, EmailJS (`@emailjs/browser`), Canvas Confetti

---

## 📂 Folder Architecture

```
sudharsun-portfolio/
├── public/
│   ├── favicon.svg          # Custom SVG Brand Icon
│   ├── robots.txt           # Search Engine Rules
│   ├── sitemap.xml          # SEO Sitemap
│   └── _redirects           # Netlify SPA Router Rewrite
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── BackgroundEffects.jsx   # Canvas Particles & Aurora Lights
│   │   │   ├── CustomCursor.jsx        # Mouse Spotlight Glow
│   │   │   ├── Footer.jsx              # Glass Footer & Back-to-Top
│   │   │   ├── LoadingScreen.jsx       # Luxury Brand Intro Loader
│   │   │   ├── Navbar.jsx              # Sticky Header & Mobile Drawer
│   │   │   ├── NotFound.jsx            # 404 Route Fallback
│   │   │   └── ResumeModal.jsx         # Interactive Resume & Download
│   │   └── home/
│   │       ├── About.jsx               # Summary, SASTRA Degree, Certs
│   │       ├── Achievements.jsx        # Career Milestones
│   │       ├── Contact.jsx             # EmailJS Form & Info Cards
│   │       ├── Education.jsx           # SASTRA CSBS Academic Breakdown
│   │       ├── Experience.jsx          # Stackly & MANASIO Vertical Timeline
│   │       ├── GitHubSection.jsx       # Live GitHub API Profile & Repos
│   │       ├── Hero.jsx                # Typing Animation & Code Card
│   │       ├── ProjectModal.jsx        # Detailed Project Popup
│   │       ├── Projects.jsx            # 9 Filterable Featured Projects
│   │       ├── Services.jsx            # 6 Core Engineering Offerings
│   │       └── Skills.jsx              # Categorized Tech Capabilities
│   ├── data/
│   │   ├── githubDataFallback.js       # Offline API Fallback Dataset
│   │   └── portfolioData.js            # Master Information Dataset
│   ├── hooks/
│   │   └── useGitHubData.js            # GitHub API React Custom Hook
│   ├── styles/
│   │   └── index.css                   # Glassmorphism & Custom CSS
│   ├── App.jsx                         # Master Portfolio Router & Shell
│   └── main.jsx                        # Vite React Mounting Point
├── index.html                          # SEO Meta Tags & Google Fonts
├── netlify.toml                        # Netlify Build Configuration
├── package.json                        # Dependencies & Build Scripts
├── postcss.config.js                   # Tailwind PostCSS Plugin
├── tailwind.config.js                  # Custom Palette & Keyframes Config
└── vite.config.js                      # Build Optimization & Rollup Chunks
```

---

## 🚀 Local Installation & Development

1. **Clone or Navigate to Project Directory**:
   ```bash
   cd D:\sudharsun-portfolio
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Launch Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173`.

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

---

## 🌐 Netlify Deployment Steps

### Option A: Netlify CLI (Recommended)
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

### Option B: Drag & Drop / Git Integration
1. Run `npm run build` locally to generate the `dist` folder.
2. Push your codebase to GitHub (`https://github.com/Sudharsun12/sudharsun-portfolio`).
3. Connect your repository to Netlify:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. Netlify will automatically detect `netlify.toml` and deploy your portfolio live with custom SSL!

---

## 👤 Personal Details Summary

- **Name**: Sudharsun A
- **Current Role**: Software Engineer @ Stackly (Bengaluru)
- **Education**: B.Tech in Computer Science and Business Systems, SASTRA Deemed University
- **Email**: `srisudhan1974@gmail.com`
- **GitHub**: [https://github.com/Sudharsun12](https://github.com/Sudharsun12)
