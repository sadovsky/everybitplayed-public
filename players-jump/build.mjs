// node build.mjs: puts jumps.json into page.html and writes index.html, one file that opens without a server.
import { readFileSync, writeFileSync } from 'node:fs';
const here = (f) => new URL(f, import.meta.url), jumps = JSON.parse(readFileSync(here('jumps.json'), 'utf8')), page = readFileSync(here('page.html'), 'utf8'), slot = '/*JUMPS*/[]';
for (const j of jumps) for (const k of ['held', 'tapped']) if (!Array.isArray(j[k]) || j[k][0] !== 0 || !j[k].every(Number.isFinite)) throw new Error(`${j.game}: ${k} should be a list of heights that starts on the ground`);
if (page.split(slot).length !== 2) throw new Error('page.html has lost the place for the data');
writeFileSync(here('index.html'), page.replace(slot, () => JSON.stringify(jumps).replace(/</g, '\\u003c')));
console.log(`index.html: ${jumps.length} jumps`);
