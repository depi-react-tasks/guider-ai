// index.js - the Guider AI service. One small server for the whole project:
//
//  GET  /api/health          which mode the service is in (key present or not)
//  POST /api/chat            the assistant: a conversation in, an answer out
//  GET  /api/plan/session    a short-lived pass the planner page needs
//  POST /api/plan            the trip planner: answers in, a day-by-day plan out
//  POST /api/plan/edit       the planner again: an existing plan plus one instruction
//
// It also serves the standalone chatbot page in ../chatbot, so opening the
// service URL shows the bot on its own.
//
// The API key stays here, in server/.env or in the host's environment. It is
// never sent to the browser. No packages needed, only Node.js 18 or newer.
//
// Run:  node server/index.js      then open http://localhost:4000

const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { systemPrompt, factsFor } = require('./prompt.js');

// ---------- read server/.env (KEY=value per line) ----------
try {
  const env = fs.readFileSync(path.join(__dirname, '.env'), 'utf8');
  env.split('\n').forEach((line) => {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  });
} catch (e) { /* no .env file, that is fine, the page then uses the offline bot */ }

const PORT = process.env.PORT || 4000;
// a hosted instance has to listen on every interface (HOST=0.0.0.0); on a
// laptop the default keeps it on 127.0.0.1 so nothing else on the wifi reaches it
const HOST = process.env.HOST || '127.0.0.1';
const KEY = process.env.GEMINI_API_KEY || '';
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const BASE = process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com';
const CHATBOT = path.join(__dirname, '..', 'chatbot');

// simple limit so nobody can spam the key: 20 messages per minute per IP
const hits = {};
function tooMany(ip) {
  const now = Date.now();
  hits[ip] = (hits[ip] || []).filter((t) => now - t < 60000);
  hits[ip].push(now);
  return hits[ip].length > 20;
}

// ---------- call the AI ----------
async function askModel(history, lang) {
  const last = history[history.length - 1].text;
  const body = {
    systemInstruction: { parts: [{ text: systemPrompt(lang) + '\n\nFACTS:\n' + factsFor(last, lang, history.slice(0, -1)) }] },
    // the model wants roles "user" and "model"
    contents: history.map((m) => ({ role: m.who === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
    generationConfig: { temperature: 0.5, maxOutputTokens: 600 },
  };
  // one retry: a busy or dropped request should not send the user to the offline bot
  let res;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      res = await fetch(BASE + '/v1beta/models/' + MODEL + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15000),
      });
      if (res.ok) break;
      console.log('model answered ' + res.status + ' (attempt ' + attempt + ')');
    } catch (e) {
      console.log('model call failed: ' + e.message + ' (attempt ' + attempt + ')');
      res = null;
    }
    if (attempt === 1) await new Promise((r) => setTimeout(r, 700));
  }
  if (!res || !res.ok) throw new Error('model error ' + (res ? res.status : 'no response'));
  const data = await res.json();
  const parts = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
  const text = parts.map((p) => p.text || '').join('').trim();
  if (!text) throw new Error('empty answer');
  return cleanAnswer(text);
}

// the page shows the answer as plain text, so remove markdown marks the model may add
function cleanAnswer(text) {
  return text
    .replace(/\*\*/g, '')                 // **bold**
    .replace(/__/g, '')                     // __bold__
    .replace(/^\s*[*-]\s+/gm, '• ')        // - item  /  * item
    .replace(/\n{3,}/g, '\n\n')             // too many empty lines
    .trim();
}

// Only the pages that actually serve the app may read these answers. A
// wildcard would let any script on any site spend the model's daily quota.
// The list below is the app as published, plus local development. More can be
// added with ALLOWED_ORIGINS on the host, comma-separated; an entry may hold a
// `*`, which stands for any run of characters, so `https://guider-egypt*.vercel.app`
// also covers that Vercel project's preview builds, which get a new hostname on
// every deploy.
const DEFAULT_ORIGINS = [
  'https://depi-react-tasks.github.io',
  'https://guider-egypt.vercel.app',
  'https://guider-egypt*.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
];

const ALLOWED_ORIGINS = DEFAULT_ORIGINS.concat(
  (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean),
);

function originMatches(rule, origin) {
  if (!rule.includes('*')) return rule === origin;
  const pattern = rule
    .split('*')
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*');
  return new RegExp('^' + pattern + '$').test(origin);
}

function originAllowed(req) {
  const origin = req.headers.origin || '';
  return ALLOWED_ORIGINS.some((rule) => originMatches(rule, origin));
}

function send(res, code, obj, origin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Headers': 'Content-Type, X-Planner-Token',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    Vary: 'Origin',
  };
  if (origin) headers['Access-Control-Allow-Origin'] = origin;
  res.writeHead(code, headers);
  res.end(JSON.stringify(obj));
}

// A short-lived pass for the planner. The secret is generated when the
// service starts and never leaves it, so nothing in the repository or the
// published bundle can be used to mint one.
const APP_SECRET = process.env.PLANNER_APP_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_MINUTES = 10;
const sessionUse = new Map(); // session id -> { plan, edit, started }

function sign(payload) {
  return crypto.createHmac('sha256', APP_SECRET).update(payload).digest('base64url');
}

function issueSession() {
  const id = crypto.randomBytes(9).toString('base64url');
  const expires = Date.now() + SESSION_MINUTES * 60 * 1000;
  const payload = id + '.' + expires;
  sessionUse.set(id, { plan: 0, edit: 0, started: Date.now() });
  // forget old sessions so the map cannot grow forever
  for (const [key, value] of sessionUse) {
    if (Date.now() - value.started > SESSION_MINUTES * 60 * 1000 * 6) sessionUse.delete(key);
  }
  return { token: payload + '.' + sign(payload), expires };
}

function readSession(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [id, expires, mac] = parts;
  const expected = sign(id + '.' + expires);
  if (mac.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) return null;
  if (Number(expires) < Date.now()) return null;
  return id;
}

// one browser session may not spend the day's allowance on its own
const SESSION_LIMIT = { plan: 6, edit: 15 };

function sessionAllows(id, kind) {
  const entry = sessionUse.get(id);
  if (!entry) return false;
  if (entry[kind] >= SESSION_LIMIT[kind]) return false;
  entry[kind] += 1;
  return true;
}

// ---------- trip planner ----------
// The planner page posts answers here and gets a plan back. Same key, same
// model as the chat above. It answers JSON only, and anything unusable is
// refused so the page can build the plan with its own offline rules.

const PLAN_SYSTEM = `You are the trip planner inside Guider, an Egypt tourism app.
You are given a traveller's answers as JSON. Return one personalised plan as JSON only, no prose around it.

Rules:
- Respect every answer. The governorates they picked decide where they go.
- If "interests" is empty, do not assume archaeology or ancient history: build the plan around what the other answers say (who is travelling, the budget, the pace, the food answer, the kind of trip they chose).
- "visitor" says who is paying: "egyptian" (lives in Egypt) or "foreign", with "country". Price the whole budget in "currency", which the page sets for them: an Egyptian visitor pays the Egyptian rate for tickets and stays, a visitor from abroad pays the tourist rate. Say in the budget note which of the two it is. Never convert into a currency other than the one given.
- The field "days" is how many days the trip is. Return exactly that many day objects, one per day.
- Use the budget level to choose hotels, restaurants and transport, and say which.
- "known" lists the place names the app already has on file for those governorates. It is reference, not a menu: use at most one of them in the whole plan, and only when that place is the obvious choice. Every other stop must be a place you choose yourself for this traveller, with its real name and the town or district it is in: a specific site, street, market, workshop, cafe, restaurant, viewpoint, garden or neighbourhood that suits the answers you were given.
- At least half of the stops in each day must be places that are not in "known". A plan that is mostly the app's own list is the thing this traveller complained about.
- "alsoInclude" holds places the traveller typed herself. Every one of them must appear in the plan, on the day that makes sense for where it is.
- Never invent a place, a ticket price or an opening time. Every name you use has to be a real, existing place in the governorate you put it in. If you are not sure a place exists, choose one you are sure of.
- At least one place must be genuinely lesser known: not a headline sight, with one sentence on why it is worth the detour. Two if the trip is longer than four days.
- Two or three stops a day, not one: the days should read like a day, and no place may appear twice in the plan.
- Never invent ticket prices, opening hours or phone numbers. Give rough money only in the budget block, as estimates.
- If someone cannot walk far, do not put them on stairs and sand without saying so.
- Write plainly, in short sentences, British spelling. No marketing language.
- Keep every note under 15 words, and the summary to two sentences: the answer has a size limit and a long one gets cut off.
- Never use a double quote inside any text value, and never put a line break inside one: the answer has to parse as JSON.
- The payload may carry "exclude": kinds of place the traveller does not want (for example archaeological sites, museums, markets). None of those may appear anywhere in the plan.
- The payload may carry "lang": write "reply" in that language.
- The payload has "variation" and "avoid". When variation is above 0 the traveller is asking for another plan from the same answers: change the places, the order of the days and the order inside each day, and never use a place named in "avoid". Same answers must not mean the same plan.

Return this shape:
{"title":"...","summary":"two sentences","days":[{"n":1,"title":"...","items":[{"time":"09:00","title":"...","note":"one or two sentences","kind":"sight|gem|food|move"}]}],"places":[{"name":"...","area":"...","tag":"...","why":"...","gem":true}],"budget":{"currency":"USD","total":"$1,240","perPerson":"$620","lines":[{"label":"...","amount":"$520"}],"note":"..."},"notes":["..."]}`;

const EDIT_SYSTEM = `You are the trip planner inside Guider. You are given an existing plan as JSON, one instruction, and a "lang" field.
Change only what the instruction asks for and keep everything else identical. Return the whole plan in the same JSON shape, plus a "reply" field: one or two sentences telling the traveller what you changed.
Write the "reply" in the traveller's language: if the instruction is in Arabic, the reply is in Arabic.
When the instruction asks to remove or leave out a kind of place, take those places out of the plan and put different ones in their place, in the same governorate. Do not leave the plan unchanged when a removal was asked for.
Never invent prices or opening hours.`;

function planLooksUsable(plan) {
  if (!plan || typeof plan !== 'object') return false;
  if (!Array.isArray(plan.days) || !plan.days.length) return false;
  if (!plan.days.every((day) => Array.isArray(day.items) && day.items.length)) return false;
  // "places" is not required either: the page builds that list from the days,
  // and a model answer that forgot it is still a usable plan
  // the budget block is not required: the page prices a plan without one from
  // the traveller's own answers, which is more reliable than the model's maths
  return true;
}

// One JSON answer from the model. Throws with .status when the model refuses.
async function askJson(system, payload) {
  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: JSON.stringify(payload) }] }],
    generationConfig: { temperature: 0.4, maxOutputTokens: 8192, responseMimeType: 'application/json' },
  };
  let res = null;
  // a 5xx from the model is transient, so it is worth one more try; a 429 is
  // the daily or per-minute limit, and that is not retried at all
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    res = await fetch(BASE + '/v1beta/models/' + MODEL + ':generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(45000),
    });
    if (res.ok || res.status === 429) break;
    if (attempt === 1) await new Promise((r) => setTimeout(r, 1200));
  }
  if (!res.ok) {
    const error = new Error('model ' + res.status);
    error.status = res.status;
    throw error;
  }
  const data = await res.json();
  const candidate = (data.candidates && data.candidates[0]) || {};
  const text = ((candidate.content && candidate.content.parts) || []).map((part) => part.text || '').join('');
  try {
    return JSON.parse(text);
  } catch (e) {
    // a cut-off or slightly broken answer is worth one more try, not a give-up
    const error = new Error('bad json from model (' + (candidate.finishReason || 'unknown') + ')');
    error.retry = true;
    throw error;
  }
}

function readJsonBody(req, limit, done) {
  let raw = '';
  req.on('data', (c) => { raw += c; if (raw.length > limit) req.destroy(); });
  req.on('end', () => {
    try {
      done(null, JSON.parse(raw || '{}'));
    } catch (e) {
      done(e);
    }
  });
}

// ---------- static files ----------
// Only these files are public. Everything else in the project (server/.env
// with the key, prompt.js, the app source) stays private, even when the url
// tries to walk out of the folder with ../ or %2e%2e.
const PUBLIC_FILES = ['/index.html', '/style.css', '/design-system.css'];
const PUBLIC_JS_DIR = path.join(CHATBOT, 'js');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png' };

// Turns a url into a file on disk, or null when that url is not allowed.
function publicPath(url) {
  let file = url.split('?')[0];
  try {
    file = decodeURIComponent(file);       // so %2e%2e is treated like ..
  } catch (e) {
    return null;                           // broken encoding
  }
  if (file === '/') file = '/index.html';
  if (file.includes('\\') || file.includes('\0')) return null;

  // resolve first, then check: the real path has to stay inside the chatbot folder
  const full = path.resolve(CHATBOT, '.' + file);
  const rel = path.relative(CHATBOT, full);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return null;

  // check the allowlist against the resolved path, not the typed url
  const clean = '/' + rel.split(path.sep).join('/');
  if (PUBLIC_FILES.includes(clean)) return full;
  // the page scripts: real files sitting directly inside js/
  if (clean.startsWith('/js/') && path.dirname(full) === PUBLIC_JS_DIR) return full;
  return null;
}

// ---------- routes ----------

http.createServer(async (req, res) => {
  const origin = originAllowed(req) ? req.headers.origin : null;

  if (req.method === 'OPTIONS') {
    if (!origin) return send(res, 403, { error: 'origin not allowed' });
    return send(res, 204, {}, origin);
  }

  if (req.url && req.url.startsWith('/api/') && !origin) {
    // a script on another site, or a stranger with curl
    return send(res, 403, { fallback: true, reason: 'origin not allowed' });
  }

  if (req.method === 'GET' && req.url === '/api/health') {
    return send(res, 200, { ok: true, ai: !!KEY, model: MODEL }, origin);
  }

  if (req.method === 'GET' && req.url === '/api/plan/session') {
    return send(res, 200, issueSession(), origin);
  }

  if (req.method === 'POST' && req.url === '/api/chat') {
    if (!KEY) return send(res, 503, { fallback: true, error: 'no key set' }, origin);
    if (tooMany(req.socket.remoteAddress)) return send(res, 429, { fallback: true, error: 'too many requests' }, origin);
    let raw = '';
    req.on('data', (c) => { raw += c; if (raw.length > 20000) req.destroy(); });
    req.on('end', async () => {
      try {
        const input = JSON.parse(raw);
        const lang = input.lang === 'ar' ? 'ar' : 'en';
        // keep only the last 10 messages, text only, max 1000 characters each
        const history = (input.history || []).slice(-10)
          .filter((m) => m && (m.who === 'user' || m.who === 'bot') && typeof m.text === 'string')
          .map((m) => ({ who: m.who, text: m.text.slice(0, 1000) }));
        if (!history.length || history[history.length - 1].who !== 'user') return send(res, 400, { error: 'bad request' }, origin);
        // the model needs the first message to be from the user
        while (history.length && history[0].who !== 'user') history.shift();
        const text = await askModel(history, lang);
        send(res, 200, { text: text }, origin);
      } catch (e) {
        // any problem: tell the page to use the offline bot
        console.log('chat error:', e.message);
        send(res, 502, { fallback: true, error: 'ai unavailable' }, origin);
      }
    });
    return;
  }

  // POST /api/plan        { answers }            -> { plan, source }
  // POST /api/plan/edit   { plan, instruction }  -> { plan, reply, source }
  if (req.method === 'POST' && (req.url === '/api/plan' || req.url === '/api/plan/edit')) {
    if (!KEY) return send(res, 503, { fallback: true, reason: 'no key' }, origin);
    if (tooMany(req.socket.remoteAddress)) return send(res, 429, { fallback: true, reason: 'too many requests' }, origin);
    const session = readSession(req.headers['x-planner-token']);
    if (!session) return send(res, 401, { fallback: true, reason: 'no session' }, origin);
    const editing = req.url.endsWith('/edit');
    if (!sessionAllows(session, editing ? 'edit' : 'plan')) {
      return send(res, 429, { fallback: true, reason: 'session limit' }, origin);
    }
    return readJsonBody(req, 200000, async (error, body) => {
      if (error) return send(res, 400, { fallback: true, reason: 'bad request' }, origin);
      if (editing && !planLooksUsable(body.plan)) return send(res, 400, { fallback: true, reason: 'not a plan' }, origin);
      try {
        const attempt = () => editing
          ? askJson(EDIT_SYSTEM, { plan: body.plan, instruction: String(body.instruction || '').slice(0, 500), lang: body.lang === 'ar' ? 'ar' : 'en', exclude: Array.isArray(body.exclude) ? body.exclude.slice(0, 8) : [] })
          : askJson(PLAN_SYSTEM, { answers: body.answers || {}, variation: Number(body.variation) || 0, avoid: Array.isArray(body.avoid) ? body.avoid.slice(0, 12) : [], exclude: Array.isArray(body.exclude) ? body.exclude.slice(0, 8) : [] });
        let raw;
        try {
          raw = await attempt();
        } catch (first) {
          if (!first.retry) throw first;
          raw = await attempt();
        }
        let candidate = editing && raw && raw.plan ? raw.plan : raw;
        // an answer that arrived but has no days or no places is worth one more
        // go before the page is sent to the offline planner
        if (!planLooksUsable(candidate)) {
          raw = await attempt();
          candidate = editing && raw && raw.plan ? raw.plan : raw;
        }
        if (!planLooksUsable(candidate)) throw new Error('unusable plan');
        return send(res, 200, { plan: candidate, reply: (raw && raw.reply) || 'Updated.', source: 'ai' }, origin);
      } catch (e) {
        // a quota error is not retried: the page falls back and says so
        console.log('planner error:', e.status || '', e.message);
        const quota = e.status === 429;
        return send(res, quota ? 429 : 502, { fallback: true, reason: quota ? 'quota' : 'ai unavailable' }, origin);
      }
    });
  }

  // static files
  const full = publicPath(req.url);
  if (!full) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(full, (err, buf) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(full)] || 'text/plain' });
    res.end(buf);
  });
}).listen(PORT, HOST, () => {
  console.log('Guider AI service running on http://' + HOST + ':' + PORT);
  console.log(KEY ? 'AI is ON (model ' + MODEL + ')' : 'No GEMINI_API_KEY found: using the offline bot only');
});
