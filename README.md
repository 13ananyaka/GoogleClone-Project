# Google Homepage Clone

A responsive Google homepage clone built with a React.js frontend and Node.js/Express backend.

## Features

- Google-style multicolor logo
- Top navigation with About, Store, Gmail, and Images
- Rounded search bar with microphone, image search, and AI Mode controls
- Google-style buttons and language links
- Footer with India and standard links
- Responsive layout for desktop and mobile
- Express backend prepared for API routes and production static hosting

## Project Structure

```text
GoogleClone/
  backend/
    package.json
    server.js
  frontend/
    index.html
    package.json
    vite.config.js
    src/
      App.jsx
      main.jsx
      styles.css
  .gitignore
  package.json
  README.md
```

## Run Locally

Install dependencies:

```bash
npm run install:all
```

Start both frontend and backend:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## Production

Build the React app:

```bash
npm run build
```

Start Express:

```bash
npm start
```

Express serves the frontend build from `frontend/dist` in production.
