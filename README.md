# mfarizthufeila.base.eth

A focused, accessible landing page for the `mfarizthufeila.base.eth` onchain identity.

## Development

The site is static and requires no build step. Open `index.html` directly or serve the
repository locally:

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Deployment

Every push to `main` publishes the repository with GitHub Pages through
`.github/workflows/pages.yml`.
