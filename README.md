# Ziyu Liu — personal homepage

Static site for <https://liuziyu77.github.io>, served by GitHub Pages with no build step
(`.nojekyll` is present, so Pages serves the files exactly as committed).

## Pages

| File | Content |
| --- | --- |
| `index.html` | Short bio, portrait, contact links, news |
| `publications.html` | Selected / first-author / full papers, technical reports |
| `opensource.html` | Popular projects, Valen Team, paper code, tools |
| `awards.html` | Education, experience, honours, academic service |

`RAR/`, `MMDU/`, `MIA-DPO/`, `ClaudeScope/`, `gene-skill/` and `Odyssey/` are standalone
project pages and are not part of the shared layout.

## Assets

- `style.css` — the whole design system: colour tokens, typography, components, dark mode
- `site.js` — theme toggle, publication filters and sorting, BibTeX copy
- `images/portrait.jpg` — portrait, 440 × 440
- `images/logos/` — project logos on the Open Source page

## Editing

Content lives directly in the HTML. A publication entry is one `<article class="paper-card">`
block; the attributes drive the filters and sorting:

```html
<article class="paper-card" data-first="true" data-selected="true"
         data-year="2025" data-venue="ICCV" data-cite="687" data-sorder="1">
```

- `data-first` — I am the first author (shows under **First author**)
- `data-selected` — included in the curated **Selected** list
- `data-sorder` — position inside the Selected list
- `data-year`, `data-venue`, `data-cite` — used by the sort buttons

News entries are `<li>` rows inside `.news-list`; add `<span class="fa-chip">first author</span>`
after the text when the paper is first-authored.

## Local preview

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. There is nothing to install or compile.

## Credits

Design follows the layout language of [yuhangzang.github.io](https://yuhangzang.github.io/),
rebuilt from scratch as static HTML.
