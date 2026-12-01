// Builds site/es/index.html and site/pt/index.html from site/index.html (the
// English template) and the strings in site/i18n.js, so search engines and AI
// crawlers get each language as real HTML at its own URL. It also refreshes
// the English page's FAQ schema. Run after changing index.html or i18n.js:
//   node tools/build-pages.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SITE = path.join(__dirname, '..', 'site');
const ORIGIN = 'https://asimplepassword.com';
const PAGES = {
  en: { dir: '', htmlLang: 'en', sample: 'pareja-VENDE-grito-6' },
  es: { dir: 'es', htmlLang: 'es', sample: 'pareja-VENDE-grito-6' },
  pt: { dir: 'pt', htmlLang: 'pt-BR', sample: 'pareja-VENDE-grito-6' }
};

// Load the same data files the page loads.
const sandbox = {};
sandbox.window = sandbox; // the files use both window.X and bare X
vm.createContext(sandbox);
for (const f of ['i18n.js', 'words-en.js', 'words-es.js', 'words-pt.js', 'memo-en.js', 'memo-es.js', 'memo-pt.js']) {
  vm.runInContext(fs.readFileSync(path.join(SITE, f), 'utf8'), sandbox);
}
const I18N = sandbox.ASP_I18N;
const WORDS = sandbox.ASP_WORDS;
const MEMO = sandbox.ASP_MEMO;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');
const pageUrl = (lang) => ORIGIN + '/' + (PAGES[lang].dir ? PAGES[lang].dir + '/' : '');

// Same numbers as app.js shows in the "why three words" paragraph: the default
// password ("Make it memorable" on) takes one word per grammar slot.
function s2p(lang) {
  const n = WORDS[lang][5].length;
  const loc = PAGES[lang].htmlLang;
  const memo = MEMO[lang];
  const count = memo.order[3].split('').reduce((c, slot) => c * memo[slot].trim().split(/\s+/).length, 10);
  const combos = new Intl.NumberFormat(loc, { notation: 'compact', compactDisplay: 'long', maximumSignificantDigits: 2 }).format(count);
  return I18N[lang].s2p.replace('{words}', new Intl.NumberFormat(loc).format(Math.round(n / 100) * 100)).replace('{combos}', combos);
}

// The sample password in the same markup app.js renders (a group per word,
// its separator and the final number inside), so phones show it stacked
// before the script runs and the swap doesn't shift the layout.
function sampleHtml(sample) {
  const type = (t) => /^[a-z]+$/.test(t) ? 'lower' : /^[A-Z]+$/.test(t) ? 'upper' : /^\d+$/.test(t) ? 'num' : 'sep';
  let html = '', open = false;
  for (const t of sample.match(/[a-z]+|[A-Z]+|\d+|[^A-Za-z\d]+/g)) {
    const k = type(t);
    if (k === 'lower' || k === 'upper') { html += (open ? '</span>' : '') + '<span class="g">'; open = true; }
    html += '<span class="' + k + '">' + esc(t) + '</span>';
  }
  return html + (open ? '</span>' : '');
}

function faqSchema(lang) {
  const d = I18N[lang];
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: PAGES[lang].htmlLang,
    mainEntity: [1, 2, 3, 4, 5, 6, 7].map((i) => ({
      '@type': 'Question', name: d['q' + i],
      acceptedAnswer: { '@type': 'Answer', text: d['a' + i] }
    }))
  });
}

function appSchema(lang) {
  return JSON.stringify({
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'A Simple Password', url: pageUrl(lang), description: I18N[lang].description,
    applicationCategory: 'SecurityApplication', operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    inLanguage: PAGES[lang].htmlLang
  });
}

function build(template, lang) {
  const d = I18N[lang], p = PAGES[lang];
  let h = template;
  const one = (re, fn) => {
    const m = h.match(re);
    if (!m) throw new Error(lang + ': pattern not found: ' + re);
    h = h.replace(re, fn);
  };

  one(/<html lang="[^"]*"[^>]*>/, () => '<html lang="' + p.htmlLang + '"' + (lang === 'en' ? '' : ' data-page-lang="' + lang + '"') + '>');
  one(/<title>[^<]*<\/title>/, () => '<title>' + esc(d.title) + '</title>');
  one(/<meta name="description" content="[^"]*">/, () => '<meta name="description" content="' + escAttr(d.description) + '">');
  one(/<link rel="canonical" href="[^"]*">/, () => '<link rel="canonical" href="' + pageUrl(lang) + '">');
  one(/<meta property="og:url" content="[^"]*">/, () => '<meta property="og:url" content="' + pageUrl(lang) + '">');
  one(/<meta property="og:description" content="[^"]*">/, () => '<meta property="og:description" content="' + escAttr(d.description) + '">');
  one(/<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@type":"WebApplication".*?<\/script>/, () => '<script type="application/ld+json">' + appSchema(lang) + '</script>');
  one(/<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@type":"FAQPage".*?<\/script>/, () => '<script type="application/ld+json">' + faqSchema(lang) + '</script>');

  // Logo goes to this language's home; the current language link is marked.
  one(/<a class="mark" href="[^"]*"/, () => '<a class="mark" href="/' + (p.dir ? p.dir + '/' : '') + '"');
  h = h.replace(/(<a href="[^"]*" data-lang="(\w+)"[^>]*?)( aria-current="page")?>/g, (m, open, l) => open + (l === lang ? ' aria-current="page"' : '') + '>');

  // Visible text: every element with data-i18n holds plain text.
  h = h.replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="(\w+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, text, close) => {
    if (!(key in d)) throw new Error(lang + ': missing key ' + key);
    return open + esc(key === 's2p' ? s2p(lang) : d[key]) + close;
  });
  h = h.replace(/(data-i18n-title="(\w+)"[^>]*?\btitle=")[^"]*"/g, (m, open, key) => open + escAttr(d[key]) + '"');
  h = h.replace(/(data-i18n-placeholder="(\w+)"[^>]*?\bplaceholder=")[^"]*"/g, (m, open, key) => open + escAttr(d[key]) + '"');
  h = h.replace(/\bhref="[^"]*"(\s+data-i18n-href="(\w+)")/g, (m, attr, key) => 'href="' + escAttr(d[key]) + '"' + attr);
  one(/(id="memoInfo"[^>]*aria-label=")[^"]*"/, (m, open) => open + escAttr(d.memoInfo) + '"');
  one(/(id="memoPlay"[^>]*aria-label=")[^"]*"/, (m, open) => open + escAttr(d.memoPlay) + '"');
  one(/(id="vidPoster" src="\/media\/memorable-)\w+(\.jpg")/, (m, a, b) => a + lang + b);

  // /es/ and /pt/ only need their own word list and memo pools; / keeps all
  // three because it picks the language in the browser.
  if (lang !== 'en') {
    for (const other of Object.keys(PAGES)) {
      if (other === lang) continue;
      for (const file of ['words', 'memo']) one(new RegExp('<script src="/' + file + '-' + other + '\\.js[^"]*"></script>\\n'), () => '');
    }
  }

  // Our row in the comparison: the same sample, one span per word (app.js does this too).
  one(/(<li class="ours">[\s\S]*?<code>)[\s\S]*?(<\/code>)/, (m, open, close) => {
    const parts = d.cmpSample.split('-');
    return open + parts.map((t, i) => i < parts.length - 1 ? '<span class="g">' + esc(t) + '</span><span class="sep">-</span>' : '<span class="num">' + esc(t) + '</span>').join('') + close;
  });

  // The sample password and its length, until the script draws a new one.
  one(/(<output class="pw" id="pw"[^>]*>)[\s\S]*?(<\/output>)/, (m, open, close) => open + sampleHtml(p.sample) + close);
  one(/(<span id="chkLength">)[^<]*(<\/span>)/, (m, open, close) => open + esc(d.chkLength.replace('{n}', p.sample.length)) + close);
  return h;
}

const templatePath = path.join(SITE, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');
for (const lang of Object.keys(PAGES)) {
  const out = build(template, lang);
  const dir = path.join(SITE, PAGES[lang].dir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), out);
  console.log('wrote', path.relative(path.join(SITE, '..'), path.join(dir, 'index.html')));
}
