// app.js - connects the bot (bot.js) and the AI (server/proxy.js) to the page.
//
// How it works:
// - the complaint form and the "offline" answers come from bot.js (works alone, no internet)
// - everything else is sent to our small server (server/proxy.js), which talks to the AI
// - if the server is not running, slow, or has no key, we quietly use bot.js instead

var bot = GuiderBot.createBot();
var lang = 'en';            // chat language: 'en' or 'ar'
var chatHistory = [];           // the conversation we send to the AI: [{who:'user'|'bot', text:'...'}]
var aiOn = false;           // is the AI available? (checked once when the page opens)
var waiting = false;        // true while we wait for the AI answer

// get the elements from the page
var messagesBox = document.getElementById('messages');
var chipsBox = document.getElementById('chips');
var form = document.getElementById('form');
var input = document.getElementById('input');
var chatBox = document.getElementById('chatBox');
var sendBtn = form.querySelector('button');

// text of the page in each language
var ui = {
  en: { title: 'Guider Assistant', sub: 'Tourism and platform support', placeholder: 'Type your question...', lang: 'Chat language', dir: 'ltr', typing: 'Typing...', offline: 'Short answer from the offline version: the AI is not reachable right now.' },
  ar: { title: 'مساعد جايدر', sub: 'الدعم السياحي ودعم المنصة', placeholder: 'اكتبوا سؤالكم هنا...', lang: 'لغة المحادثة', dir: 'rtl', typing: 'يكتب...', offline: 'إجابة مختصرة من النسخة بدون إنترنت: تعذر الوصول إلى الذكاء الاصطناعي الآن.' },
};

// a small line under the bubble, to say this answer did not come from the AI
function addNote(text) {
  var div = document.createElement('div');
  div.className = 'gd-note';
  div.textContent = text;
  messagesBox.appendChild(div);
  messagesBox.scrollTop = messagesBox.scrollHeight;
}

// show one message bubble
function addMessage(text, who) {
  var div = document.createElement('div');
  div.className = 'gd-bubble ' + (who === 'user' ? 'gd-bubble-user' : 'gd-bubble-bot');
  div.textContent = text;
  messagesBox.appendChild(div);
  messagesBox.scrollTop = messagesBox.scrollHeight;
  return div;
}

// show the suggestion buttons under the chat
function showChips(chips) {
  chipsBox.innerHTML = '';
  chips.forEach(function (c) {
    var span = document.createElement('button');
    span.type = 'button';
    span.className = 'gd-chip';
    span.textContent = c.text;
    span.onclick = function () { send(c.text, c.id); };
    chipsBox.appendChild(span);
  });
}

// the three dots while we wait for the answer
function showTyping() {
  var div = document.createElement('div');
  div.className = 'gd-bubble gd-bubble-bot gd-typing';
  div.textContent = ui[lang].typing;
  messagesBox.appendChild(div);
  messagesBox.scrollTop = messagesBox.scrollHeight;
  return div;
}

// ask the AI through our server. Returns the answer text, or null if anything failed.
function askAI(text) {
  return fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ history: chatHistory, lang: lang }),
  })
    .then(function (res) {
      if (!res.ok) return null;
      return res.json();
    })
    .then(function (data) {
      if (!data || !data.text) return null;
      return data.text;
    })
    .catch(function () { return null; });
}

// one round: the user asked something
function send(text, chipId) {
  text = text.trim();
  if (!text || waiting) return;
  addMessage(text, 'user');
  input.value = '';

  var message = text;
  // city buttons: send the city name so the bot understands
  if (chipId && chipId.indexOf('city_') === 0) message = chipId.replace('city_', '');

  // 1. the complaint form always stays local and step by step
  var flow = bot.flowReply(message, lang);
  if (flow) {
    chatHistory.push({ who: 'user', text: text });
    chatHistory.push({ who: 'bot', text: flow.text });
    setTimeout(function () {
      addMessage(flow.text, 'bot');
      showChips(flow.chips);
    }, 300);
    return;
  }

  // 2. no AI available: use the offline bot
  if (!aiOn) {
    setTimeout(function () {
      var r = bot.ask(message, lang);
      addMessage(r.text, 'bot');
      showChips(r.chips);
    }, 400);
    return;
  }

  // 3. ask the AI, and fall back to the offline bot if it does not answer
  chatHistory.push({ who: 'user', text: text });
  waiting = true;
  if (sendBtn) sendBtn.disabled = true;
  var dots = showTyping();

  askAI(message).then(function (answer) {
    waiting = false;
    if (sendBtn) sendBtn.disabled = false;
    dots.remove();
    if (answer) {
      chatHistory.push({ who: 'bot', text: answer });
      addMessage(answer, 'bot');
      showChips(bot.chipsForMessage(message, lang));
    } else {
      // the server or the model failed: answer with the offline bot, and say so
      var r = bot.ask(message, lang);
      chatHistory.push({ who: 'bot', text: r.text });
      addMessage(r.text, 'bot');
      addNote(ui[lang].offline);
      showChips(r.chips);
    }
  });
}

// change the chat language
function setLang(newLang) {
  lang = newLang;
  document.getElementById('btnEn').className = 'gd-toggle' + (lang === 'en' ? ' gd-active' : '');
  document.getElementById('btnAr').className = 'gd-toggle' + (lang === 'ar' ? ' gd-active' : '');
  document.getElementById('botTitle').textContent = ui[lang].title;
  document.getElementById('botSub').textContent = ui[lang].sub;
  document.getElementById('langLabel').textContent = ui[lang].lang;
  input.placeholder = ui[lang].placeholder;
  chatBox.setAttribute('dir', ui[lang].dir);
  document.documentElement.lang = lang;

  // start the chat again in the new language
  bot.reset();
  chatHistory = [];
  messagesBox.innerHTML = '';
  var w = bot.welcome(lang);
  addMessage(w.text, 'bot');
  showChips(w.chips);
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  send(input.value);
});
document.getElementById('btnEn').onclick = function () { setLang('en'); };
document.getElementById('btnAr').onclick = function () { setLang('ar'); };

// check once if the AI is available (the server answers /api/health)
fetch('/api/health')
  .then(function (r) { return r.ok ? r.json() : null; })
  .then(function (d) { aiOn = !!(d && d.ai); })
  .catch(function () { aiOn = false; });

// the site language decides the first chat language (here: the browser language)
setLang(navigator.language && navigator.language.indexOf('ar') === 0 ? 'ar' : 'en');
