# Guider — AI part

The AI pieces of the Guider project in one repository: the trip planner, the assistant, and the small server that talks to the model for both of them. The rest of the Guider app (home, explore, trips, guides, booking, account) is here too, because the planner and the assistant are pages inside it and cannot be shown without it.

- **App (GitHub Pages):** https://depi-react-tasks.github.io/guider-ai/
- **Planner:** https://depi-react-tasks.github.io/guider-ai/#/planner
- **Server:** https://guider-chatbot.onrender.com

## Layout

```
src/                        the React app (Vite + Tailwind 4)
  pages/Planner/            the four-screen planner and the plan page
  components/AssistantWidget.jsx   the assistant panel on every page
  lib/planner/questions.js  every planner question, as data
  lib/planner/places*.js    the place pool: governorate, area, category for each place
  lib/planner/engine.js     the offline planner, used when the model is not available
  lib/planner/client.js     calls the server, then reconciles the plan with the pool
  lib/chatBrain.js          the offline assistant, used when the model is not available
  data/                     the demo content the rest of the app uses
chatbot/                    the standalone assistant page and its data
  index.html, style.css     the page the server serves at its own URL
  js/data.js                cities, FAQs, contact details: the facts the model is given
  js/bot.js                 keyword matching, the offline brain of the assistant
server/
  index.js                  the API: /api/chat, /api/plan, /api/plan/edit, /api/health
  prompt.js                 the assistant's instructions and the facts block
docs/                       the built app, which is what GitHub Pages serves
```

## Running it on your laptop

```bash
npm install
cp server/.env.example server/.env     # put the key after GEMINI_API_KEY=
npm run server                          # API on http://localhost:4000
npm run dev                             # app on http://localhost:5173
```

Open http://localhost:5173/#/planner. The app talks to `http://localhost:4000` only if you build it that way; in development it uses the deployed server unless you set the two variables below.

```bash
VITE_PLANNER_API=http://localhost:4000 VITE_CHAT_URL=http://localhost:4000 npm run dev
```

`GET http://localhost:4000/api/health` answers `{"ok":true,"ai":true}` when the key is picked up, and `{"ok":true,"ai":false}` when it is not.

The key stays in `server/.env`, which is git-ignored, or in the host's environment. The browser never sees it.

## What is real and what falls back

| Piece | Real | Falls back to |
| --- | --- | --- |
| Planner | Gemini writes the plan, from the answers | `lib/planner/engine.js` builds the plan locally |
| Assistant | Gemini answers, given our own facts | `lib/chatBrain.js` answers from the same data |
| The rest of the app | demo data in the browser | there is no backend for accounts or bookings |

The plan page says which one produced the plan it is showing, and the assistant says when an answer came from the offline helper. Nothing claims a model wrote something it did not.

Every plan, model or offline, goes through the same check before it is shown: each place named in it is looked up in our own pool, and the governorate and area come from that record instead of from the answer. A day that loses its stops is refilled from the pool, and the route panel, the cards and the day tabs all read from that corrected set.

A place the model names that is not in the pool stays in the plan only when the traveller's request calls for something the pool does not carry: it is shown as an "AI suggestion", keeps the model's own sentence instead of a reason we did not check, gets no borrowed photograph, and the page says that some places came from the model rather than our list.

A request that leaves a kind of place out ("no archaeological places", "شيل الأماكن الأثرية") is read by the page itself, in Arabic and English, and applied before the plan is shown: those places are dropped and the day is refilled without them, whether or not the model obeyed. The request is remembered in the plan's answers, so "Show me another plan" keeps to it too.

"Show me another plan" sends the places already shown back as an "avoid" list and a higher variation number, so the next plan differs in the places and their order rather than only in the wording.

## The API

| Route | Body | Answer |
| --- | --- | --- |
| `GET /api/health` | | `{ok, ai, model}` |
| `POST /api/chat` | `{history: [{who, text}], lang}` | `{text}` or `{fallback: true}` |
| `GET /api/plan/session` | | `{token, expires}` |
| `POST /api/plan` | `{answers}` | `{plan, source}` |
| `POST /api/plan/edit` | `{plan, instruction}` | `{plan, reply, source}` |

The planner routes need the pass from `/api/plan/session` in an `X-Planner-Token` header, and they answer only requests that come from the app's own origin: `https://depi-react-tasks.github.io`, or localhost on ports 5173 and 4173. A request from another site, or with no origin at all, is refused before it reaches the model. On top of that there is a per-IP limit and a per-session cap (six plans and fifteen edits per ten-minute session), so one visitor cannot spend the day's model allowance.

When the model reports that its quota is used up, the request is not retried: the page says the AI has used its daily allowance and shows the offline plan.

## Build and deploy

```bash
npm run build      # writes the app to docs/
```

GitHub Pages serves the `docs/` folder of this repository on `main`. The server is a single Node file with no dependencies. It reads `GEMINI_API_KEY` from the environment and starts with `node server/index.js`; on a host it is started as `HOST=0.0.0.0 node server/index.js` so it accepts connections from outside, and on a laptop the default keeps it on localhost.
