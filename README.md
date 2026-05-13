# Modern Tic Tac Toe

A polished single-page Tic Tac Toe game built with React and Tailwind CSS.

## Features

- Player vs Player mode
- Player vs AI mode with Easy and Hard difficulty
- Animated 3x3 game board
- Turn indicator and win/draw detection
- Winning line animation and confetti celebration
- Score tracking with localStorage persistence
- Restart game and reset scores controls
- Dark/light theme toggle
- Sound effect toggle
- Undo last move
- Responsive mobile-friendly layout
- Modern rounded UI with smooth transitions and shadows

## Setup

From the workspace root (`c:\Users\sankar reddy\Downloads\DEMO`):

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Build

```bash
npm run build
```

## Mobile / PWA Install

This app now supports Progressive Web App install on mobile browsers.

1. Run the app locally:
   ```bash
   npm run dev -- --host 0.0.0.0
   ```
2. Find your PC's local IP address and open `http://<PC_IP>:4173/` on your phone (same Wi-Fi network).
3. In the browser, choose "Add to Home Screen" or "Install app".

If you want a public download URL, host the built `dist` folder on a static site host such as Netlify, Vercel, GitHub Pages, or Cloudflare Pages.

## Publish on GitHub

This repository is ready for GitHub Pages deployment via GitHub Actions.

1. Create a repository on GitHub and push this project to it.
2. Make sure the default branch is `main` or `master`.
3. The workflow at `.github/workflows/pages.yml` will automatically build and deploy to GitHub Pages when you push.
4. If this is a project page, GitHub Actions will set the correct asset base path automatically.

Your published site will be available at one of these URLs:

- For a user/org page: `https://<username>.github.io/`
- For a project page: `https://<username>.github.io/<repo-name>/`

## Project Structure

- `src/App.jsx` — main application state and layout
- `src/components/Board.jsx` — board UI and tile interactions
- `src/components/Scoreboard.jsx` — scores display
- `src/components/Modal.jsx` — round result modal
- `src/components/Confetti.jsx` — win celebration animation
- `src/lib/gameLogic.js` — game rules and AI logic
- `src/index.css` — Tailwind base styles and custom utilities

## Notes

- The hard AI uses the Minimax algorithm for unbeatable play.
- Scores and preferences are stored in `localStorage` so they persist between sessions.
