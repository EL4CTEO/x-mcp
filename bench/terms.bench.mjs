import { createHash } from 'node:crypto';
import { countTerms } from './terms.mjs';

// Fixed pseudo-random posts, so every run does the same work.
let seed = 7;
const next = (n) => (seed = (seed * 1103515245 + 12345) % 2147483648) % n;
const posts = Array.from({ length: 12000 }, () => Array.from({ length: 24 }, () => 'term' + next(6000)).join(' '));
let result;
for (let i = 0; i < 6; i++) result = countTerms(posts);
console.log(result.length, createHash('sha256').update(JSON.stringify(result)).digest('hex'));
