import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const C = require('./core.js');
let fails = 0;
const ok = (n, c) => { if (!c) { fails++; console.error('  FAIL: ' + n); } };
const approx = (a, b) => Math.abs(a - b) < 1e-9;

const e=C.enhance('write a function to sort an array'); ok('role', /You are an expert/.test(e)); ok('task', e.includes('# Task'));

if (fails) { console.error('niche/prompt-enhancer: ' + fails + ' failed'); process.exit(1); }
else console.log('niche/prompt-enhancer: ok');
