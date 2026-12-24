import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync('/input')[0];
let text = readFileSync('/input/' + file, 'utf8');
if (text && !text.endsWith('\n')) text += '\n';
const output = [...text].reverse().join('').split('\n').reverse().join('\n');
writeFileSync('/output/' + file.slice(0, -2) + 'out', output);
