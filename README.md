# 💻 DevTech Compass

> **The Ultimate Computer Science, DevOps, Cloud & AI Fundamentals Guide**

🌐 **Live Site:** [https://pcbzmaniinfo.netlify.app/](https://pcbzmaniinfo.netlify.app/)  
👤 **Author:** [Manikandan Muthiah](https://manikandanmuthiah.com/)

DevTech Compass is a comprehensive, interactive learning platform and developer reference built with React and Vite to master core technology essentials — featuring global cross-section search, an interactive CLI terminal simulator, a DevOps & CS knowledge quiz, dark/light theme persistence, and a step-by-step GitHub & Netlify deployment guide.

---

## 📚 Topics Covered

1. **🌐 Networking & CLI Tools**: Deep-dive into `nslookup`, `curl`, `telnet`, `net group /domain`, `ping`, `traceroute`, `dig`, `nmap`, `netstat`, and `ipconfig` (*What it is*, *Why use it*, *Syntax*, *Expected Outcome*, and *Real-world scenarios*).
2. **🐙 Git Command Cheat Sheet**: `git init`, `clone`, `status`, `add`, `commit`, `push`, `pull`, `branch`, `merge`, `rebase`, `stash`, `cherry-pick`, `reset`, `reflog`, and `.gitignore`.
3. **🚀 CI/CD Pipelines**: Architecture principles, GitHub Actions YAML workflows, GitLab CI scripts, matrix builds, and secrets management.
4. **🤖 AI & Machine Learning**: ML/DL foundations, Transformers, LLMs, RAG (Retrieval-Augmented Generation), Prompt Engineering, and Python code samples.
5. **✨ Google Agent Development Kit (ADK)**: Code-first multi-agent architecture, Python & TypeScript ADK setup, tool integration, MCP support, session state, evaluation, and Vertex AI deployment.
6. **🐍 Python Essentials**: Variables, Data Structures, OOP, Virtual Environments (`venv`), AsyncIO, and REST API integrations.
7. **🗄️ Database Fundamentals**: SQL vs NoSQL, ACID properties, essential SQL statements (`SELECT`, `JOIN`s, `GROUP BY`, Indexing), MongoDB, Redis, and PostgreSQL.
8. **☁️ Google Cloud Platform (GCP)**: Compute Engine, Cloud Run, GKE, Dataproc, Cloud Composer, Cloud Storage, BigQuery, IAM roles, VPC networking, and `gcloud` CLI cheat sheet.
9. **🚢 Step-by-Step GitHub & Netlify Deployment Guide**: Built-in interactive checklist to host this project on GitHub and Netlify.

---

## 🏗️ Architecture

```text
allinall/
├── index.html                  # SPA entry point & Google Fonts
├── netlify.toml                # Netlify build config, SPA redirects, security & cache headers
├── vite.config.js              # Vite + React plugin configuration
├── eslint.config.js            # ESLint 9 flat config + react-hooks rules
└── src/
    ├── main.jsx                # React 18 root mount
    ├── App.jsx                 # Global search, theme persistence, lazy-loaded routes/modals
    ├── index.css               # Design system, dark/light themes, responsive drawer & focus styles
    ├── components/
    │   ├── Navbar.jsx          # Responsive top bar, global search, quick actions
    │   ├── Sidebar.jsx         # Dynamic-count navigation & collapsible mobile drawer
    │   ├── TopicView.jsx       # Tabbed knowledge cards with clipboard copy & quick-jump badges
    │   ├── Card3D.jsx          # Pointer-aware tilt cards (disabled on touch & reduced motion)
    │   ├── Background3D.jsx    # Visibility- & reduced-motion-aware Canvas background
    │   ├── TerminalSimulator.jsx # Lazy-loaded interactive CLI sandbox modal
    │   ├── QuizSection.jsx     # Lazy-loaded interactive self-test modal
    │   └── DeploymentGuideView.jsx # Lazy-loaded interactive deployment walkthrough
    └── data/                   # Structured knowledge datasets per domain
```

### Key Engineering Highlights
- **Code Splitting**: `TerminalSimulator`, `QuizSection`, and `DeploymentGuideView` are lazy-loaded with `React.lazy` + `<Suspense>` to keep initial load fast.
- **Global Search**: Searches across all knowledge sections simultaneously with quick-jump badges to navigate straight to any matching module.
- **Performance & Accessibility**: Motion-aware Canvas/tilt effects (`prefers-reduced-motion`, touch/coarse-pointer detection, `document.hidden` pause), semantic `<button>` controls, `:focus-visible` outlines, and ARIA modal dialogs (`Escape` & backdrop dismiss).
- **Netlify Production Config**: SPA fallback routing, modern security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), and immutable caching for `/assets/*`.

---

## ⚡ Quick Start (Local Development)

```bash
# 1. Clone the repository
git clone https://github.com/pcbzmani/allinall.git
cd allinall

# 2. Install dependencies
npm install

# 3. Start local development server (http://localhost:3000)
npm run dev

# 4. Run linter
npm run lint

# 5. Build production bundle
npm run build

# 6. Preview production build locally
npm run preview
```

---

## 🚀 Deploying to GitHub & Netlify

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - DevTech Compass application"
git branch -M main
git remote add origin https://github.com/pcbzmani/allinall.git
git push -u origin main
```

### Step 2: Deploy to Netlify

1. Log into your **[Netlify Account](https://app.netlify.com)**.
2. Click **"Add new site"** → **"Import an existing project"**.
3. Select **GitHub** as your Git provider and authorize Netlify.
4. Search for and select your `allinall` repository.
5. Netlify automatically detects `netlify.toml` settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click **"Deploy allinall"**.
7. Your site is live! Netlify automatically redeploys whenever you push changes to the `main` branch.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite 5
- **Styling**: Modern CSS3 (Custom Properties, Glassmorphism, Dark/Light Modes, Responsive Grid & Drawer)
- **Icons**: Lucide React
- **Linting**: ESLint 9 + `eslint-plugin-react-hooks`
- **Hosting**: Netlify Static SPA (`netlify.toml`)
