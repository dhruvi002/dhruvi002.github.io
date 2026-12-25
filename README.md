# Dhruvi Shah — Portfolio

Personal portfolio site built from scratch with HTML, CSS, and vanilla JavaScript — no build step or framework.

🔗 **Live:** https://dhruvi002.github.io

## Structure

```
.
├── index.html                       # main single-page portfolio
├── favicon.ico                      # multi-size browser icon
├── articles/
│   └── sac-soft-actor-critic.html    # paper breakdown
├── assets/
│   ├── css/style.css                # site styles and responsive layout
│   ├── js/main.js                   # nav, project filtering, reveal animations
│   └── img/
│       ├── profile.jpg              # original portrait
│       ├── avatar.png               # navigation and Apple touch icon
│       └── favicon-32.png           # PNG browser icon
└── .nojekyll                        # serve static files verbatim on GitHub Pages
```

## Sections

Hero · About & Skills · Experience & Education · Projects (filterable) · Articles · Leadership & Achievements · Contact

## Local preview

From the repository root, run:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in a browser. No installation or build is required. Google Fonts and the article's KaTeX assets use external CDN links.

## Adding a new article

1. Copy `articles/sac-soft-actor-critic.html` to a new file in `articles/`.
2. Replace the title, metadata, and body. Math uses [KaTeX](https://katex.org/):
   - Display math: wrap in `$$ ... $$`
   - Inline math: a `<span class="inline-math">...</span>` element.
3. Add a matching `<a class="article-card">` to the `#articles` grid in `index.html`.

## Deploy (GitHub Pages)

GitHub Pages deploys from the `main` branch at the repository root. After reviewing changes locally:

```bash
git add -A
git commit -m "Update portfolio"
git push origin main
```

The site publishes at https://dhruvi002.github.io. Check the **pages build and deployment** workflow in the repository's Actions tab.

> GitHub user-site repositories must be named `<username>.github.io`. Project repositories instead publish under `https://<username>.github.io/<repo-name>/`.
