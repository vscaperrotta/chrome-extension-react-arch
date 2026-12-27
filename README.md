# React Chrome Extension Starter

A starting point for a Chrome extension built with React, Vite and Sass. It includes a popup, an options page, a background service worker and a content script. Adapt the entry points and permissions to the needs of your extension.

## Requirements

- Node.js 24.24.0 or later (see `.nvmrc`)
- npm 11.21.3

## Getting started

```bash
npm install
npm run build
```

Open `chrome://extensions/`, enable **Developer mode**, select **Load unpacked** and choose the generated `dist` directory. Reload the extension after rebuilding it.

Update the name, description and version in `package.json`, the permissions and entry points in `src/manifest.js`, and the icons in `public/` before distributing your extension.

## Scripts

- `npm run dev`: start the Vite development server.
- `npm run build`: build the extension, generate its manifest and create a ZIP archive.
- `npm run build:watch`: build immediately and repeat every minute; reload the extension in Chrome after each build.
- `npm run zip`: run the full build and create the ZIP archive.
- `npm run lint`: check the source with ESLint.
- `npm run preview`: serve the production build locally.

The Vite development server is useful for developing the UI; extension APIs and content scripts must be tested in Chrome with an unpacked build.

## Project structure

- `src/popup/`: extension popup.
- `src/options/`: options page.
- `src/background/`: background service worker.
- `src/content/`: content script and injected UI.
- `src/styles/` and `src/utils/`: shared styles and utilities.
- `src/manifest.js`: manifest definition.
- `public/`: files copied into the build.
- `config/` and `scripts/`: build configuration and packaging scripts.

The project is distributed under the [MIT license](LICENSE.md).
