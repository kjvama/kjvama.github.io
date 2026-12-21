# KJVAMA Documentation

Source repository for the KJVAMA English-language Bible reading and study website.

KJVAMA provides resources for reading, studying, and understanding the King James Bible through Scripture reading, in-depth Bible study, verse-by-verse teaching, and biblical resources.

## Project structure

- `mkdocs.yml` — site configuration, theme, and navigation
- `docs/` — Markdown source files published on the website
- `requirements.txt` — Python build dependencies
- `.github/workflows/deploy.yml` — automatic GitHub Pages build and deployment
- `CNAME` — custom domain configuration for `kjvama.com`

## Local preview

Install the project dependencies:

```bash
python -m pip install -r requirements.txt
```

Start the local documentation server:

```bash
python -m mkdocs serve
```

Open the local address shown in the terminal to preview the documentation while editing.

## Build

Build the documentation locally:

```bash
python -m mkdocs build --strict
```

The generated website is written to the `site/` directory. Edit the Markdown source files in `docs/` and the site configuration in `mkdocs.yml`; do not edit generated files directly.

## Publishing

Every push to the `main` branch automatically builds the MkDocs site and deploys the generated website to GitHub Pages through GitHub Actions.

The Markdown files in this repository remain the source of truth. The published website is generated from those files during each deployment.

## Custom domain

The repository uses `kjvama.com` as its custom domain. The `CNAME` file records this domain for GitHub Pages.

Configure the domain's DNS records to point to GitHub Pages, then verify the custom domain and HTTPS status under **Settings → Pages**.
