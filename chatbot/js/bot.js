// bot.js - the "brain" of the chatbot.
// It only works with text: you give it a message, it gives back a reply.
// It does not touch the page, so later we can use the same file inside React.
//
// How it works (step by step):
// 1. clean the text (lowercase, fix Arabic letters)
// 2. if we are inside the complaint form, handle the next step
// 3. look for a city name in the message
// 4. give each question in the data a score (how many of its keywords are in the message)
// 5. the highest score wins, if nothing matches we send the fallback

(function () {
  var data = (typeof GUIDER_DATA !== 'undefined') ? GUIDER_DATA : require('./data.js');

  // ---------- 1) clean the text ----------
  function clean(text) {
    var t = String(text).toLowerCase();
    t = t.replace(/[\u064B-\u0652\u0640]/g, '');   // remove tashkeel and tatweel
    t = t.replace(/[أإآ]/g, 'ا');                  // all alef shapes -> ا
    t = t.replace(/ى/g, 'ي');                      // ى -> ي
    t = t.replace(/ة/g, 'ه');                      // ة -> ه
    t = t.replace(/[\u061F\u060C\u061B]/g, ' ');       // arabic ? , ;
    t = t.replace(/[^a-z0-9\u0600-\u06FF@.\s]/g, ' '); // remove punctuation
    t = t.replace(/(^| )ال(?=[\u0600-\u06FF]{2})/g, '$1'); // remove "ال" at the start of a word
    t = t.replace(/\s+/g, ' ').trim();
    return ' ' + t + ' ';                          // spaces around so whole words match
  }

  // does the message contain this keyword? (as a whole word or phrase)
  function hasWord(message, keyword) {
    var kw = clean(keyword).trim();
    if (message.indexOf(' ' + kw + ' ') !== -1) return true;
    // arabic words often have extra letters at the end (ازورها, الحجزلي), so
    // a long single arabic keyword also matches the start of a word
    if (/^[\u0600-\u06FF]{4,}$/.test(kw)) {
      var words = message.trim().split(' ');
      for (var i = 0; i < words.length; i++) {
        if (words[i].indexOf(kw) === 0 && words[i].length - kw.length <= 3) return true;
      }
    }
    return false;
  }

  // a keyword gets more points if it is longer (a phrase is more specific)
  function scoreOf(message, keywords) {
    var score = 0;
    for (var i = 0; i < keywords.length; i++) {
      if (hasWord(message, keywords[i])) {
        score += keywords[i].split(' ').length * 2 + 1;
      }
    }
    return score;
  }

  // detect Arabic letters, used to guess the language when needed
  function looksArabic(text) {
    return /[\u0600-\u06FF]/.test(text);
  }

  // ---------- helpers ----------
  function chipsFor(ids, lang) {
    var out = [];
    for (var i = 0; i < ids.length; i++) {
      var c = data.chipText[ids[i]];
      if (c) out.push({ id: ids[i], text: c[lang] });
    }
    return out;
  }

  function findCity(message) {
    var best = null, bestScore = 0;
    for (var i = 0; i < data.cities.length; i++) {
      var s = scoreOf(message, data.cities[i].keys);
      if (s > bestScore) { best = data.cities[i]; bestScore = s; }
    }
    return best;
  }

  function findFaq(message, lang) {
    var best = null, bestScore = 0;
    for (var i = 0; i < data.faqs.length; i++) {
      var s = scoreOf(message, data.faqs[i].keys[lang]);
      if (s > bestScore) { best = data.faqs[i]; bestScore = s; }
    }
    return { faq: best, score: bestScore };
  }

  // ---------- the bot ----------
  // state remembers where we are in the complaint form
  function createBot() {
    var state = { flow: null, step: null, form: {} };

    function reply(text, chips) {
      return { text: text, chips: chips || [] };
    }

    // complaint form, one step per message
    function handleComplaint(raw, message, lang) {
      var c = data.complaint;
      if (scoreOf(message, c.cancelWords[lang]) > 0) {
        state = { flow: null, step: null, form: {} };
        return reply(c.cancelled[lang], chipsFor(['about', 'contact'], lang));
      }
      if (state.step === 'name') {
        state.form.name = raw.trim();
        state.step = 'email';
        return reply(c.askEmail[lang]);
      }
      if (state.step === 'email') {
        var m = raw.match(/[^\s@]+@[^\s@]+\.[^\s@]+/);
        if (!m) return reply(c.badEmail[lang]);
        state.form.email = m[0];
        state.step = 'text';
        return reply(c.askText[lang]);
      }
      if (state.step === 'text') {
        state.form.text = raw.trim();
        var ticket = 'GDR-C-' + (1000 + Math.floor(Math.random() * 9000));
        var out = c.done[lang].replace('{ticket}', ticket).replace('{email}', state.form.email);
        var saved = { ticket: ticket, name: state.form.name, email: state.form.email, text: state.form.text };
        state = { flow: null, step: null, form: {} };
        var r = reply(out, chipsFor(['about', 'suggest'], lang));
        r.complaint = saved; // the page can save/send this later
        return r;
      }
    }

    // main function: message in, reply out
    function ask(raw, lang) {
      var message = clean(raw);

      // inside the complaint form
      if (state.flow === 'complaint') return handleComplaint(raw, message, lang);

      // start the complaint form
      if (scoreOf(message, data.complaint.keys[lang]) > 0) {
        state = { flow: 'complaint', step: 'name', form: {} };
        return reply(data.complaint.askName[lang]);
      }

      var city = findCity(message);
      var found = findFaq(message, lang);

      // "suggest places" + a city -> places near that city
      if (city && found.faq && found.faq.id === 'suggest') {
        var txt = city.name[lang] + ': ' + city.nearby[lang];
        var rs = reply(city.desc[lang] + '\n\n' + (lang === 'en' ? 'Places you may also like near ' : 'أماكن قد تعجبكم بالقرب من ') + txt,
          chipsFor(['best_time', 'budget', 'planner'], lang));
        rs.topic = 'suggest';
        return rs;
      }

      // a city name only -> info about the city
      if (city && (!found.faq || found.faq.id === 'best_time' || found.faq.id === 'about')) {
        var rc = reply(city.desc[lang] + '\n\n' + city.tips[lang],
          chipsFor(['suggest', 'best_time', 'budget', 'planner'], lang));
        rc.topic = 'city_' + city.id;
        return rc;
      }

      // normal question
      if (found.faq) {
        var rr = reply(found.faq.answer[lang], chipsFor(found.faq.chips, lang));
        rr.topic = found.faq.id; // handy for testing
        return rr;
      }

      // nothing matched
      var rf = reply(data.fallback[lang], chipsFor(data.fallbackChips, lang));
      rf.topic = 'fallback';
      return rf;
    }

    // is the user in the middle of the complaint form, or starting it?
    // (the complaint form always stays local, the AI is not used for it)
    function flowReply(raw, lang) {
      var message = clean(raw);
      if (state.flow === 'complaint') return handleComplaint(raw, message, lang);
      if (scoreOf(message, data.complaint.keys[lang]) > 0) {
        state = { flow: 'complaint', step: 'name', form: {} };
        return reply(data.complaint.askName[lang]);
      }
      return null;
    }

    // chips for a message (used under AI answers)
    function chipsForMessage(raw, lang) {
      var found = findFaq(clean(raw), lang);
      if (found.faq) return chipsFor(found.faq.chips, lang);
      return chipsFor(data.fallbackChips, lang);
    }

    // the opening message
    function welcome(lang) {
      var g = data.faqs[0];
      return reply(g.answer[lang], chipsFor(g.chips.concat(['suggest']), lang));
    }

    function reset() { state = { flow: null, step: null, form: {} }; }

    return { ask: ask, welcome: welcome, reset: reset, flowReply: flowReply, chipsForMessage: chipsForMessage };
  }

  // pick the parts of our data that are related to the message
  // (the server sends them to the AI so it answers from our facts)
  function relevant(raw, lang, history) {
    var text = raw + ' ' + (history || []).slice(-4).map(function (m) { return m.text; }).join(' ');
    var message = clean(text);
    var out = { cities: [], faqs: [] };
    var i, s;
    for (i = 0; i < data.cities.length; i++) {
      s = scoreOf(message, data.cities[i].keys);
      if (s > 0) out.cities.push({ s: s, c: data.cities[i] });
    }
    for (i = 0; i < data.faqs.length; i++) {
      s = scoreOf(message, data.faqs[i].keys[lang]) + scoreOf(message, data.faqs[i].keys[lang === 'en' ? 'ar' : 'en']);
      if (s > 0) out.faqs.push({ s: s, f: data.faqs[i] });
    }
    out.cities.sort(function (a, b) { return b.s - a.s; });
    out.faqs.sort(function (a, b) { return b.s - a.s; });
    return {
      cities: out.cities.slice(0, 2).map(function (x) { return x.c; }),
      faqs: out.faqs.slice(0, 4).map(function (x) { return x.f; }),
    };
  }

  var api = { relevant: relevant, createBot: createBot, clean: clean, looksArabic: looksArabic };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.GuiderBot = api;
})();
