# vltanh.me

Source of [vltanh.me](https://vltanh.me), the personal website of The-Anh Vu-Le: an about page, a blog, publications, projects, a CV, and the interactive pages that accompany some of the projects.

The site is built with [Jekyll](https://jekyllrb.com/) on the [al-folio](https://github.com/alshedivat/al-folio) v1 starter. Layouts, includes, styles and Liquid tags come from the `al-*` gems pinned in the [`Gemfile`](Gemfile). The files under `_layouts/`, `_includes/` and `_sass/` override the gems' copies and carry the site's own look; [`.al-folio-overrides.yml`](.al-folio-overrides.yml) records them.

## Preview

```bash
docker compose up -d      # then open http://localhost:8080
docker compose logs -f    # follow the rebuilds
docker compose down
```

The container rebuilds the site when a file changes and restarts Jekyll when `_config.yml` changes.

## Where things live

| Path                                | Contents                                                                                                                                                                                        |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `_pages/`                           | The top-level pages (about, blog, publications, projects, CV, …)                                                                                                                                |
| `_posts/`, `_news/`, `_projects/`   | Blog posts, news items and project pages                                                                                                                                                        |
| `_bibliography/`, `_data/`          | Publications in BibTeX, and the data behind the CV and other pages                                                                                                                              |
| `_layouts/`, `_includes/`, `_sass/` | Templates and styles that override the gems                                                                                                                                                     |
| `assets/`                           | Images, stylesheets, scripts and PDFs                                                                                                                                                           |
| `standalone/`                       | Standalone interactive pages, one folder each, published at the root of the site: `standalone/netgen/` is served at `/netgen/` ([`_plugins/standalone_pages.rb`](_plugins/standalone_pages.rb)) |
| `functions/`                        | Cloudflare Pages Function that verifies Turnstile tokens                                                                                                                                        |
| `_plugins/`, `_scripts/`, `bin/`    | Jekyll plugins, scripts rendered by Jekyll, and helper scripts                                                                                                                                  |
| `test/`                             | Integration and visual tests                                                                                                                                                                    |
| `docs/`                             | The al-folio guides: installation, customization, architecture                                                                                                                                  |
| `lighthouse_results/`               | Lighthouse reports written by the `lighthouse-badger` workflow                                                                                                                                  |

## Design

The look is a flat pastel sky, light by day and starlit at night.

- [`_sass/_themes.scss`](_sass/_themes.scss) holds the colours, one set per theme.
- [`_sass/_anime.scss`](_sass/_anime.scss) holds the type, lists, cards and other components.
- [`_sass/_sky.scss`](_sass/_sky.scss), [`_includes/sky.liquid`](_includes/sky.liquid) and [`assets/js/sky.js`](assets/js/sky.js) draw the band of sky behind each page header (a sun or a crescent moon, capsule clouds, stars, and the mounds where the sky meets the page) and the night-sky footer.
- [`_layouts/post.liquid`](_layouts/post.liquid) and [`_sass/_post.scss`](_sass/_post.scss) lay out and style blog posts, and [`assets/js/post.js`](assets/js/post.js) marks the section being read in a post's contents list.
- [`_sass/_fonts.scss`](_sass/_fonts.scss) declares the typefaces, whose files are in [`assets/fonts/`](assets/fonts/). The site serves them itself.
- [`_sass/_icon-subsets.scss`](_sass/_icon-subsets.scss) and the `*.subset.woff2` files hold only the icons in use, so that a page does not download the full icon fonts. [`bin/subset_icon_fonts.py`](bin/subset_icon_fonts.py) writes them again after icons are added or removed; an icon that is not in them still shows, from the full font.

## Writing a post

A post is a Markdown file in `_posts/` with `layout: post`.

- **Contents.** The contents list is built from the sections (`##`) and subsections (`###`) of the post. `toc: false` in the front matter leaves it out.
- **Math.** MathJax draws math in every post, inline between `$…$` and displayed between `$$…$$`. `math: false` turns it off for a post.
- **References.** `references` in the front matter lists the sources of the post, each with an `id` and a `text` written in Markdown. They are set as one numbered list under a "Tham khảo" or "References" heading, by the language of the post.

```yaml
references:
  - id: sipser
    text: "Introduction to the Theory of Computation, 3rd Edition, Michael Sipser."
```

In the text, `[@sipser]` becomes the number of that entry, linked to it. The list goes at the end of the post, or where the text has a `<!-- references -->` line.

## Before pushing

```bash
npm ci
npm run lint:prettier
```

A push to `main` builds the site and deploys it through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Secrets such as the Cloudflare token and the Turnstile secret are held by the hosting services and never belong in this repository.

## License

MIT, inherited from al-folio. See [LICENSE](LICENSE).
