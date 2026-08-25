# Shrishail Khot — Portfolio

A modern, premium, responsive personal portfolio website built with React, Vite, SCSS, and Framer Motion.

## Tech Stack

- **React** + **Vite** — Fast development and optimized builds
- **SCSS** — Clean, maintainable styling with variables and mixins
- **Framer Motion** — Smooth, performant animations
- **React Icons** — Consistent iconography
- **React Intersection Observer** — Scroll-triggered animations

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
git clone https://github.com/shrishailkhot/portfolio.git
cd portfolio
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
```

The output will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Deployment (Vercel)

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"** and import your repository
4. Vercel auto-detects the framework — keep default settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**
6. Your site is live at `https://your-project.vercel.app`

No environment variables needed.

## Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/         # React components (Navbar, Hero, About, etc.)
│   ├── data/               # Portfolio data (personal, skills, projects, etc.)
│   ├── styles/             # SCSS variables, mixins, global styles
│   ├── App.jsx             # Root component
│   └── main.jsx            # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Customization

### Update Your Information

Edit the files in `src/data/`:

- `personal.js` — Name, title, email, social links, bio
- `skills.js` — Skill categories and proficiency levels
- `experience.js` — Work experience, education, certifications
- `projects.js` — Project details, tags, links

### Add Your Resume

Place your `resume.pdf` in the `public/` folder.

### Update SEO Metadata

Edit `<head>` tags in `index.html` with your domain and social links.

## License

MIT
