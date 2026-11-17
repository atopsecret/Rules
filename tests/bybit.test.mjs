// Node.js >=20 | JavaScript | Dependencies: built-ins only
// Run: node --test tests/bybit.test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const domains = read('Bybit.list').split('\n').filter(x => x.startsWith('DOMAIN-SUFFIX,')).map(x => x.split(',')[1]);
const native = read('egern/Bybit.yaml').split('\n').filter(x => /^  - /.test(x)).map(x => x.slice(4));
const matches = host => domains.some(d => host === d || host.endsWith('.' + d));
test('Surge and native Egern have the same ten unique suffixes', () => { assert.equal(domains.length, 10); assert.equal(new Set(domains).size, 10); assert.deepEqual(native, domains); });
for (const host of [...domains, 'api.bybit.com', 'stream.bybit.com', 'api.bytick.com', 'assets.bycsi.com']) test(host + ' matches Bybit', () => assert.equal(matches(host), true));
for (const host of ['notbybit.com','bybit.com.example.org','bytick.com.evil.test','binance.com','cloudflare.com','google.com','paypal.com','bybit.example']) test(host + ' stays outside Bybit', () => assert.equal(matches(host), false));
