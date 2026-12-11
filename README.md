# Batteries Included

A sandbox game for building electrical circuits — place components (battery, resistor, switch, bulb, and more to come), wire them up, and eventually watch a real Ohm's-law/Kirchhoff's-law circuit solver bring them to life.

Forked from [kate-codes/selina-scada](https://github.com/kate-codes/selina-scada), a Game Mechanic System (GMS) node-graph editor. That original tool is kept intact under `src/gms/` as architectural reference; active development lives in `src/circuit/`.

With deployer GHA!* (*repo must be public for it to run free.)

There is also a pre-commit hook to prevent less experienced... or slightly more experienced but exhausted engineers from shooting themselves in the foot and accidentally commiting secrets in cleartext ([see Privacy Scan script](./scripts/privacy-scan.js)). 

A non-exhaustive list of secrets scanned for:

- AWS access/secret keys
- Google API + OAuth keys
- Azure tokens and storage keys
- GitHub PATs
- GitHub Tokens
- Stripe keys
- JWTs
- SSH/private key blocks
- MongoDB URIs
- password assignments

Created with :heart: by Kate Sprague

![Kate Sprague %C2%A9 All Rights Reserved](https://img.shields.io/badge/license-Kate%20Sprague%20%C2%A9%20All%20Rights%20Reserved-pink)

**Recommended VSCode Markdown Viewer:**  [Techopolis.markdown-live-preview](https://marketplace.visualstudio.com/items?itemName=Techopolis.markdown-live-preview) The only thing it seems not to support is emojis. :laughing:

# Local Setup
Assuming you have rudamentary Node and NPM experience.

Before deploying, install dependencies:
```bash
npm install
```

## Development

To run the app locally:
```bash
npm run dev
```

To build the app locally, and preview:
```bash
npm run build && npm run preview
```

The app will be available at `http://localhost:5173`

# How to Deploy to GitHub Pages
This repo already has a [GitHub Action](./.github/workflows/deploy.yml) that builds and pushes `dist/` to the `gh-pages` branch on every push to `main` — no secrets to configure, it uses the automatically-provided `GITHUB_TOKEN`.

The one manual, one-time step is enabling Pages itself:

Goto --> https://github.com/kate-codes/batteriesincluded/settings/pages

Set Source → "Deploy from a branch" → Branch: `gh-pages` → folder: `/` (root) → Save.

After that, the site is live at https://kate-codes.github.io/batteriesincluded/ within a minute or two of any push to `main`.

You can also deploy straight from your machine instead of waiting on a push:
```bash
npm run deploy
```
This builds the app and pushes `dist/` to `gh-pages` directly via the `gh-pages` package.

If you ever fork this to a different repo name, update both of these to match before deploying:
```json
// package.json
"homepage": "https://your-username.github.io/your-repo-name"
```
```ts
// vite.config.ts
base: '/your-repo-name/',
```

## Project Structure

- **src/gms/** - The original Game Mechanic System node-graph editor (reference only, not actively developed)
- **src/circuit/** - The circuit-building game — palette, settings, canvas, and per-component logic (e.g. `resistor/` for the electronic color-code math)
- **src/App.tsx** - Top-level React component (renders `circuit/CircuitGamePage`)
- **src/index.tsx** - React entry point
- **package.json** - Dependencies and scripts
- **vite.config.ts** - Vite build configuration

See [project architecture](./PROJECT_STRUCTURE.md) for more technical resources.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run deploy` - Build and deploy straight to GitHub Pages from your machine
- `npm test` - Run the test suite
- `npm run privacy-scan` - Scan for tokens and secrets added accidentally manually (not just pre-commit / push)

## Learn More
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
