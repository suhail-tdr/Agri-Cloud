/* Zero-dependency static verification script for AgriCloud.
 * Run with: node verify.js
 */
const fs = require('fs');
const vm = require('vm');

const JS_FILES = ['sw.js', 'js/pwa.js', 'js/i18n.js', 'js/main.js', 'js/honeypot.js', 'js/pdf-print.js'];
const CSS_FILES = [
  'css/style.css', 'css/index.css', 'css/dashboard.css',
  'css/monitoring.css', 'css/fake-page.css', 'css/farm-details.css', 'css/login.css'
];
const HTML_FILES = [
  'index.html', 'login.html', 'farm-details.html',
  'honeypot_dashboard.html', 'honeypot_monitoring.html', 'fake-page.html', 'server-data.html'
];

let failures = 0;
function fail(msg) {
  console.error('FAIL:', msg);
  failures++;
}

// 1. JS syntax
for (const f of JS_FILES) {
  try {
    new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f });
    console.log('OK JS:', f);
  } catch (e) {
    fail(`${f}: ${e.message}`);
  }
}

// 2. JSON syntax
try {
  JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
  console.log('OK JSON: manifest.json');
} catch (e) {
  fail(`manifest.json: ${e.message}`);
}

// 3. CSS brace balance
for (const f of CSS_FILES) {
  const s = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  let d = 0;
  let bad = false;
  for (const ch of s) {
    if (ch === '{') d++;
    else if (ch === '}') d--;
    if (d < 0) { bad = true; break; }
  }
  if (bad || d !== 0) fail(`Unbalanced braces in ${f} (depth=${d})`);
  else console.log('OK CSS:', f);
}

// 4. i18n dictionary extraction
const i18nSrc = fs.readFileSync('js/i18n.js', 'utf8');
const dictMatch = i18nSrc.match(/const TRANSLATIONS = (\{[\s\S]*?\n  \});/);
if (!dictMatch) {
  fail('Could not parse TRANSLATIONS in js/i18n.js');
  process.exit(1);
}
const TRANSLATIONS = vm.runInNewContext('(' + dictMatch[1] + ')');
let i18nCount = 0;
const navKeys = ['overview','crops','sensors','irrigation','satellite','soil','pest','inventory','market','weather','ai','logs','settings'].map(k => 'fd.nav.' + k);
for (const key of navKeys) {
  i18nCount++;
  for (const lang of ['en', 'ml', 'hi']) {
    if (!Object.prototype.hasOwnProperty.call(TRANSLATIONS[lang] || {}, key)) {
      fail(`Missing i18n key ${lang}:${key} (PAGE_TITLES)`);
    }
  }
}

// 5. HTML audit (inline JS syntax, duplicate IDs, missing local assets, undefined inline handlers, i18n keys)
const globalJsFns = new Set();
for (const jf of ['js/main.js', 'js/i18n.js', 'js/pdf-print.js']) {
  const jsrc = fs.readFileSync(jf, 'utf8');
  for (const m of jsrc.matchAll(/(?:function\s+|window\.)([A-Za-z_$][\w$]*)\s*[=(]/g)) {
    globalJsFns.add(m[1]);
  }
}
const IGNORE_FNS = new Set(['window', 'document', 'location', 'history', 'console', 'alert', 'confirm', 'print', 'show', 'focus', 'scrollTo', 'close', 'open', 'remove', 'setTimeout', 'navigator']);

for (const h of HTML_FILES) {
  const raw = fs.readFileSync(h, 'utf8');
  const scriptBlocks = [...raw.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
  const localFns = new Set(globalJsFns);
  let inlineJs = '';
  scriptBlocks.forEach((m, idx) => {
    inlineJs += '\n' + m[1];
    try {
      new vm.Script(m[1], { filename: `${h}#script-${idx}` });
    } catch (e) {
      fail(`${h}#script-${idx}: ${e.message}`);
    }
    for (const fm of m[1].matchAll(/function\s+([A-Za-z_$][\w$]*)\s*\(/g)) {
      localFns.add(fm[1]);
    }
  });

  const markup = raw.replace(/<script\b[\s\S]*?<\/script>/gi, '');

  // Duplicate IDs
  const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const dupes = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (dupes.length) fail(`${h}: Duplicate IDs: ${dupes.join(', ')}`);

  // Missing local files
  const refs = [...raw.matchAll(/(?:href|src)="([^"]+)"/g)]
    .map(m => m[1].split('?')[0].split('#')[0])
    .filter(r => r && !r.startsWith('http') && !r.startsWith('data:') && !r.startsWith('mailto:') && !r.startsWith('tel:') && !r.includes('${'));
  const missingFiles = [...new Set(refs.filter(r => !fs.existsSync(r)))];
  if (missingFiles.length) fail(`${h}: Missing local files: ${missingFiles.join(', ')}`);

  // Undefined inline handlers
  const handlers = [...markup.matchAll(/\bon(?:click|change|input|submit)="([^"]+)"/gi)];
  const undefFns = new Set();
  for (const hm of handlers) {
    const codeOnly = hm[1].replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/g, "''");
    for (const cm of codeOnly.matchAll(/(?:^|[;,\s(])([A-Za-z_$][\w$]*)\s*\(/g)) {
      const fn = cm[1];
      if (!localFns.has(fn) && !IGNORE_FNS.has(fn) && !['if','for','return','parseInt','parseFloat','String','Number','encodeURIComponent'].includes(fn)) {
        undefFns.add(fn);
      }
    }
  }
  if (undefFns.size) fail(`${h}: Undefined inline handlers: ${[...undefFns].join(', ')}`);

  // Buttons missing type
  const untypedBtns = [...markup.matchAll(/<button\b(?![^>]*\btype=)[^>]*>/gi)].length;
  if (untypedBtns) console.log(`NOTE ${h}: ${untypedBtns} <button> without explicit type=`);

  // i18n keys
  for (const im of markup.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)) {
    i18nCount++;
    const key = im[1];
    for (const lang of ['en', 'ml', 'hi']) {
      if (!Object.prototype.hasOwnProperty.call(TRANSLATIONS[lang] || {}, key)) {
        fail(`Missing i18n key ${lang}:${key} (${h})`);
      }
    }
  }

  console.log(`OK HTML: ${h} (${scriptBlocks.length} inline blocks, ${ids.length} IDs)`);
}

console.log(`Checked ${i18nCount} i18n attributes across en/ml/hi.`);
if (failures > 0) {
  console.error(`\nVerification FAILED with ${failures} error(s).`);
  process.exit(1);
}
console.log('\nALL CHECKS PASSED.');
