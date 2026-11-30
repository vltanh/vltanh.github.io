# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The site serves four audiences, and none of them ranks above the others.

- **Researchers.** People in network science, community detection or formalized mathematics who want to see the work or to collaborate.
- **Recruiters.** People evaluating The-Anh for a role or a program, who look at the CV, the publications and the projects.
- **Blog readers.** Readers of the math posts, mostly Vietnamese-speaking students and enthusiasts.
- **Friends and family.** People who know him personally and visit for news, photos and the lighter pages.

## Product Purpose

vltanh.me is the personal website of The-Anh Vu-Le, a Ph.D. student at the University of Illinois Urbana-Champaign. It does two jobs with equal weight:

- **A profile.** Who he is, what he researches, his papers and his CV.
- **A home for what he makes and writes.** Research software, Lean 4 formalizations, interactive pages, and a blog.

The site succeeds when a visitor from any of the four audiences finds the part meant for them and leaves knowing who he is or having explored his work.

## Positioning

The site is one person's own record: research on community detection in large networks, formalizations of mathematics in Lean 4, interactive explainers that accompany some of the projects, and a math blog written mostly in Vietnamese. Its content is first-hand and is the reason to visit.

## Operating Context

- **Pages.** About (the home page), blog, publications, projects (grouped as work, math and fun) and CV. Some projects have standalone interactive pages served at their own paths.
- **Reading conditions.** Phones and desktops, in a light and a dark theme. Posts are long and carry math, code and figures.
- **Authoring.** Pages, posts, projects and news are Markdown files. Publications come from a BibTeX file. The CV page and the CV PDF come from RenderCV data.
- **Publishing.** A push to `main` builds the site and deploys it to GitHub Pages and to Cloudflare Pages. A local preview runs in Docker at `localhost:8080`.
- **Services.** Comments use giscus. Citation counts are fetched from Google Scholar by a scheduled workflow. The numbers and languages at the head of the projects page are images drawn by a third-party GitHub stats service.

## Capabilities and Constraints

- The site is built with Jekyll on the al-folio v1 starter. Layouts, includes and styles come from the `al-*` gems; the files under `_layouts/`, `_includes/` and `_sass/` override them, and `.al-folio-overrides.yml` records the overrides.
- Blog posts use the site's own `post` layout. Math is drawn by MathJax, on the pages that set `math: true`.
- Each post declares its language (`lang: vi` or `lang: en`).
- The standalone interactive pages are kept in `standalone/`, one folder each, and are published at the root of the site, so `standalone/netgen/` is served at `/netgen/`.
- Secrets (the Cloudflare token, the Turnstile secret) are held by the hosting services and stay out of the repository.

## Brand Commitments

- **Name.** The-Anh Vu-Le, with the nickname "(Nah)" shown next to it in the title and the navigation.
- **The pig.** The pig is the site's mark: the browser tab icon, under page titles, in the footer.
- **Voice.** First person and informal, as in "Greetings" and "Shoot me an email if you want to talk!".
- **Language of posts.** Posts stay in the language they were written in. No translations or English summaries are added.
- **The owner's words.** The wording on the pages is The-Anh's own. New sentences, cross-links and rewordings are his to request.
- **Look.** Minimal and flat.

## Evidence on Hand

- Publications: `_bibliography/papers.bib`, with citation counts in `_data/citations.yml`.
- CV: `_data/cv.yml` and `assets/pdf/TheAnh-VuLe-CV.pdf`.
- Projects: `_projects/`, and the standalone pages in `standalone/`.
- Blog posts: `_posts/`. News: `_news/`.
- Photos: `assets/img/prof_pic.jpg` and `assets/img/engaged_cropped.jpg`.

The site has no testimonials, press coverage or usage figures. Future work must not invent any.

## Product Principles

1. **Two jobs, equal weight.** The profile and the home for his work both stay easy to reach. Neither is buried under the other.
2. **Every audience finds its part.** A researcher reaches the papers and projects, a recruiter the CV, a blog reader the posts, a friend the news and photos, each without hunting.
3. **His words, his voice.** The site says what he wrote, in the way he wrote it.
4. **Personality is part of the product.** The pig, the nickname and the casual voice are kept, not smoothed away.
5. **Posts are read as written.** A post in Vietnamese is presented in Vietnamese.
