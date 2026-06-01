# Dhruvi Shah — Portfolio

Personal portfolio site. Built from scratch with plain HTML, CSS, and vanilla JavaScript — no build step, no framework.

🔗 **Live:** https://dhruvi002.github.io

## Structure

```
.
├── index.html                 # main single-page portfolio
├── articles/                  # paper breakdowns (RL, etc.)
│   └── sac-soft-actor-critic.html
├── assets/
│   ├── css/style.css          # all styles
│   ├── js/main.js             # nav, filtering, reveal animations
│   └── img/profile.jpg
└── .nojekyll                  # serve folders verbatim on GitHub Pages
```

## Sections

Hero · About & Skills · Experience & Education · Projects (filterable) · Articles · Certifications · Leadership & Achievements · Contact

## Adding a new article

1. Copy `articles/sac-soft-actor-critic.html` to a new file in `articles/`.
2. Replace the title, meta, and body. Math uses [KaTeX](https://katex.org/):
   - Display math: wrap in `$$ ... $$`
   - Inline math: a `<span class="inline-math">...</span>` element
3. Add a matching `<a class="article-card">` to the `#articles` grid in `index.html`.

## Deploy (GitHub Pages)

```bash
git remote add origin https://github.com/dhruvi002/dhruvi002.github.io.git
git add -A && git commit -m "Initial portfolio"
git push -u origin main
```

Then enable **Pages → Deploy from branch → main / root** in the repo settings. The site publishes at `https://dhruvi002.github.io`.

> Note: GitHub user-site repos must be named `dhruvi002.github.io`. For a project repo instead, it will serve from `https://dhruvi002.github.io/<repo-name>/`.
