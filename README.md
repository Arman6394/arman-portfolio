# Arman Ahmed Khan — AI & Full-Stack Portfolio

Personal portfolio website built with pure **HTML, CSS, and JavaScript** — zero build step required.

## Quick Preview
Double-click `index.html` (or open it with VS Code's **Live Server** extension).

## Drop-In Additions (Already Wired Up)
- **Profile Photo:** Place your photo at `assets/profile.jpg` — it automatically replaces the glowing `AK` monogram (with automatic fallback if absent).
- **Resume PDF:** Place your PDF at `assets/resume.pdf` and uncomment `resumeUrl: "assets/resume.pdf"` in `data.js`.
- **Certificate PDFs:** Place `oracle-agentic-ai.pdf` and `codewithharry-python.pdf` inside `certificates/` and uncomment their `link` lines in `data.js`. *(SAP already links directly to your live Credly badge.)*
- **Direct Contact Form (Optional):** Sign up free at [formspree.io](https://formspree.io), create a form, and paste its URL into `formspreeEndpoint` in `data.js` so messages send directly without opening an email client.

## Folder Structure
```text
ai-portfolio/
├── index.html
├── data.js
├── style.css
├── script.js
├── assets/         (drop profile.jpg and resume.pdf here)
├── certificates/   (drop oracle-agentic-ai.pdf and codewithharry-python.pdf here)
└── README.md
```

## Publish Free on a Public Link (Vercel — Recommended)
1. Create a **Public** repo on GitHub named `arman-portfolio` (under `Arman6394`).
2. Run inside this folder:
   ```powershell
   git init
   git add .
   git commit -m "Initial AI portfolio"
   git branch -M main
   git remote add origin https://github.com/Arman6394/arman-portfolio.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **Add New → Project**, select `arman-portfolio`, and click **Deploy**.
4. You'll get a live public link in ~20 seconds that auto-updates every time you `git push`.

### Alternative: GitHub Pages
Go to your repo → **Settings → Pages** → Source: `Deploy from a branch` → `main` / `(root)` → **Save**.
Your site will be live at `https://arman6394.github.io/arman-portfolio/`.
