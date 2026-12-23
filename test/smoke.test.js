'use strict';
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const root = path.join(__dirname, '..');

// Syntax-check every shipped JS file.
for (const f of ['shared.js', 'app.js', 'popup.js', 'server.js', 'service-worker.js']) {
  execFileSync(process.execPath, ['--check', path.join(root, f)]);
}

// Shared helpers behave and escape HTML.
const { escapeHtml, symbolLabel, formatPct, normalizeBinanceSymbol } = require(path.join(root, 'shared.js'));
assert.strictEqual(escapeHtml('<img src=x onerror="a">'), '&lt;img src=x onerror=&quot;a&quot;&gt;');
assert.strictEqual(symbolLabel('BTCUSDT'), 'BTC');
assert.strictEqual(formatPct(1.234), '+1.23%');
assert.strictEqual(formatPct(null), '—');
assert.strictEqual(normalizeBinanceSymbol(' btc '), 'BTCUSDT');
assert.strictEqual(normalizeBinanceSymbol('ETHUSDT'), 'ETHUSDT');

console.log('smoke test passed');
