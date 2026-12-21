# KJVAMA

KJVAMA provides English-language resources for reading, studying, and understanding the King James Bible.

## Local development

1. Install Python 3.11 or later.
2. Create and activate a virtual environment.
3. Install dependencies:

```bash
python -m pip install -r requirements.txt
```

4. Start the local documentation server:

```bash
python -m mkdocs serve
```

5. Build the site:

```bash
python -m mkdocs build --strict
```

The generated website is written to `site/`. Do not edit generated files directly; edit Markdown files in `docs/`.

## Publishing

GitHub Actions builds the MkDocs site and publishes it to GitHub Pages whenever changes are pushed to `main`.
