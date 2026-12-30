# Arman Ahmed Khan — Portfolio

My personal portfolio website: **[arman-portfolio-website-mu.vercel.app](https://arman-portfolio-website-mu.vercel.app/)**

I'm a final-year B.Tech student in Computer Science and Engineering (AI) at GL Bajaj Institute of Technology and Management (AKTU), graduating in 2027. I built this site with plain HTML, CSS, and JavaScript to keep my projects, certifications, resume, and links in one place without relying on a heavy framework.

## What's on the site

- About section with a small interactive terminal (`whoami`, `skills`, `projects`, `certs`, `contact`)
- Education, CGPA, and coursework
- Technical skills grouped by category
- Projects with category filters and a detail modal for each repo
- Live GitHub stats (repos, stars, followers, language breakdown) pulled from the GitHub API, plus a LeetCode link/stats card
- Certifications with direct verify links (Credly for SAP, embedded PDFs for Oracle and CodeWithHarry)
- Resume preview modal and PDF download
- Contact form connected to Formspree, plus one-click copy for my email
- Dark/light theme toggle, `Ctrl + K` quick jump palette, and responsive layout for mobile

## Stack

- HTML5, CSS3, Vanilla JavaScript
- Formspree (contact form)
- GitHub REST API (live repo stats)
- Vercel (hosting)

## Project structure

```text
├── index.html      # layout and sections
├── style.css       # styling, themes, and responsive rules
├── data.js         # bio, links, education, projects, and certs
├── script.js       # rendering, filters, modals, terminal, and API calls
├── vercel.json     # clean URLs and PDF headers
├── assets/         # profile photo and resume PDF
└── certificates/   # certificate PDFs
```

## Running locally

No build step or install is needed. Clone the repo and open `index.html` in a browser (or run it with the Live Server extension in VS Code). All content lives in `data.js`.

## Links

- Live site: https://arman-portfolio-website-mu.vercel.app/
- GitHub: https://github.com/Arman6394
- LinkedIn: https://www.linkedin.com/in/armankhan2406/
- LeetCode: https://leetcode.com/u/ArmanKhan111104/
- Email: pathanarman111104@gmail.com


