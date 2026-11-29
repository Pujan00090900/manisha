# For Manisha Sunar ♡

A responsive romantic one-page React website with a soft editorial look, animated heart illustration, interactive letter envelope, theme toggle, and a small kindness-note interaction.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal inside the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Build for hosting

```bash
npm run build
```

The production website will be created in the `dist` folder. Upload the contents of `dist` to a static host such as GitHub Pages, Netlify, or Vercel.

## Personalize the letter

Open `src/App.jsx` and edit the text inside the `letter-paper` section. You can also change the three messages in the `memories` array.

This is a front-end-only website. The wish form displays the entered note locally; it does not send or store messages on a server.