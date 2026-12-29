import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {copy} from './copy.mjs';
test('public analytics is narrow and accurately disclosed in all five translations',()=>{
 const header=readFileSync('_headers','utf8');
 assert.match(header,/script-src 'self' https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js;/);
 assert.match(header,/connect-src 'self' https:\/\/cloudflareinsights\.com\/cdn-cgi\/rum;/);
 assert.doesNotMatch(header,/'unsafe-inline'/);
 for(const [lang,t] of Object.entries(copy)){
  assert.ok(t.privacyText.includes('Cloudflare Web Analytics'));
  const html=readFileSync(lang==='es'?'index.html':lang+'/index.html','utf8');
  assert.ok(html.includes('Cloudflare Web Analytics'));
 }
});
