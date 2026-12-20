# From CPU to Real Product

Static website for the software engineering study guide **From CPU to Real Product** by Aram Minasyan.

The site is written in HTML, CSS, and vanilla JavaScript. It needs no build step, server, or database. Default language is Armenian. English and Russian are available from the language switcher.

## Folder structure

```
book_guide/
├── index.html
├── book.html
├── contents.html
├── author.html
├── downloads.html
├── 404.html
├── css/
├── js/
│   ├── data/contents-data.js
│   └── data/i18n.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── downloads/
│   ├── From_CPU_to_Real_Product_EN.pdf
│   └── From_CPU_to_Real_Product_RU.pdf
├── netlify.toml
├── _headers
├── robots.txt
├── sitemap.xml
├── favicon.svg
└── README.md
```

The original PDFs also remain in the project root. Do not overwrite those originals. The site reads the copies in `downloads/`.

The author portrait source is `Author_image.jpg` in the project root. The site uses `assets/images/author.webp`.

## Open the website

You can open `index.html` directly in a browser. Navigation and PDF downloads work without a server. Language switching, contents search, and the page lightbox need JavaScript.

For local testing, run a static server from this directory:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Replace the PDFs

1. Keep a backup of the current files.
2. Put the new English file at `downloads/From_CPU_to_Real_Product_EN.pdf`.
3. Put the new Russian file at `downloads/From_CPU_to_Real_Product_RU.pdf`.
4. If page numbers change, update `js/data/contents-data.js`.
5. Update the file sizes on `downloads.html` from the real byte size. Do not invent sizes.

If a PDF is missing, the downloads page shows a warning when the site is served over HTTP. Direct `file://` opening cannot always check the file.

There is no Armenian PDF. The Armenian pages of the site still link to the English and Russian editions.

## Replace cover images

The covers were rendered from page 1 of each PDF:

- `assets/images/cover-en.webp`
- `assets/images/cover-ru.webp`
- `assets/images/og-cover.png`

If you replace a cover, keep the same filenames or update the HTML `src` values. Keep width and height attributes in sync with the new image.

Page thumbnails in `assets/images/page-*.webp` are real pages from the English PDF. Replace them only with new renders of the same book.

The author portrait is `assets/images/author.webp`. If you replace it, keep the filename or update `author.html`, and keep the width and height attributes in sync.

## Edit English, Russian, and Armenian text

Interface copy lives in `js/data/i18n.js`. Each language object uses the same keys.

The HTML files contain the Armenian default text, so the site still reads correctly if JavaScript is off. After changing a default string, update both the HTML and the matching key in `i18n.js`.

Do not translate the book title `From CPU to Real Product` or the author name `Aram Minasyan`.

## Update chapter data

`js/data/contents-data.js` stores parts, chapters, subsections, week plans, and PDF paths.

Each chapter has:

- `id`
- `partId`
- `pageStart` and `pageEnd` from the PDF
- titles in English, Russian, and Armenian

PDF page links use `#page=NUMBER`. In the current editions, the printed page number matches the PDF page number. Check this again after replacing a PDF.

## Customize colors

Edit the custom properties in `css/variables.css`. The cover uses deep navy and mint. Copper is used for physical controls and rules.

## Deploy on Netlify

No build command is required. Publish directory: `.`

### Drag and drop

1. Open [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Upload this project directory.
3. Wait for the deploy to finish and open the generated URL.

### Git deploy

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, create a site from that repository.
3. Leave the build command empty.
4. Set the publish directory to `.` or leave the default from `netlify.toml`.

## Production domain

The live site is `https://from-cpu-to-real-product.netlify.app`.

`sitemap.xml`, `robots.txt`, canonical tags, Open Graph URLs, and JSON-LD use that address.

If the domain changes:

1. Replace every `https://from-cpu-to-real-product.netlify.app` value with the new domain.
2. If the JSON-LD block changes, update the CSP hash in `_headers`.
3. Redeploy.

## Known limitations

- Without JavaScript the site stays in Armenian. Language switching, search, and the lightbox need JavaScript.
- Contents search and expand/collapse need JavaScript. Without it, the contents page still lists every chapter and links to the PDF pages.
- `fetch()` checks for missing PDFs only when the site is served over HTTP.
- There is no Armenian PDF edition.
- Author facts on the site are limited to currently confirmable public sources: LinkedIn, [aygenai.com/about](https://aygenai.com/about), and [rocketsystems.net/team](https://rocketsystems.net/team).
