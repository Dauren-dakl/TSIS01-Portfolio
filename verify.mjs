import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('./', import.meta.url);
const files = ['index.html', ...readdirSync(new URL('pages/', root)).map(name => 'pages/' + name)];
const script = readFileSync(new URL('site.js', root), 'utf8');
let cases = 0;
for (const file of files) {
  const source = readFileSync(new URL(file, root), 'utf8');
  assert.equal([...source.matchAll(/<h1\b/g)].length, 1, file);
  assert.equal([...source.matchAll(/aria-current="page"/g)].length, 1, file);
  const links = [...source.matchAll(/<a data-page="[^"]+" data-t="[^"]+" href="([^"]+)"/g)];
  const fields = [...source.matchAll(/data-t="([^"]+)"/g)].map(m => ({ dataset: { t: m[1] } }));
  for (const m of [...source.matchAll(/(?:href|src)="([^"]+)"/g)]) {
    if (!/^(https?:|#)/.test(m[1])) readFileSync(new URL(m[1], new URL(file, root)));
  }
  for (const locale of ['ru','kk','en']) {
    const href = new URL(file + '?lang=' + locale, 'https://example.test/portfolio/').href;
    const roleLinks = links.map(m => ({ getAttribute: () => m[1] }));
    const selector = { addEventListener(_, listener) { this.change = listener; } };
    const doc = {
      title: '', documentElement: {}, body: { dataset: { page: source.match(/data-page="([^"]+)"/)[1] } },
      querySelector: s => s === '#language' ? selector : {setAttribute(){}},
      querySelectorAll: s => s === '[data-t]' ? fields : roleLinks,
    };
    vm.runInNewContext(script, {document:doc,URL,URLSearchParams,location:{href,search:'?lang='+locale},
      history:{replaceState(){}},localStorage:{getItem(){throw Error('disabled')},setItem(){throw Error('disabled')}}});
    assert.equal(doc.documentElement.lang, locale);
    assert(fields.every(f => typeof f.textContent === 'string' && f.textContent.length));
    assert(roleLinks.every(a => new URL(a.href).searchParams.get('lang') === locale));
    selector.value = locale === 'en' ? 'kk' : 'en';
    selector.change();
    assert.equal(doc.documentElement.lang, selector.value);
    assert(roleLinks.every(a => new URL(a.href).searchParams.get('lang') === selector.value));
    cases++;
  }
}
console.log('7 pages, all relative paths resolve, one H1 and current page marker per page.');
console.log(cases+' / '+cases+' page/language logic checks passed with browser storage disabled.');
console.log('DOM calls are simulated. Layout, real browser behavior and hosting require a separate check.');
