# The Guider assistant, on its own

This folder is the assistant as a standalone page: `index.html` plus its styles and `js/`. It works without a server, because `js/bot.js` answers from `js/data.js` with keyword matching.

Open the server URL and the same page is served from there, with the model answering instead: the server sends the question to Gemini together with the facts in `js/data.js`, so answers about the platform stay true.

To run it locally, start the server from the repository root:

```bash
node server/index.js
```

Then open http://localhost:4000. `js/` is the only folder the server serves publicly, so the key in `server/.env` cannot be read from the browser.
