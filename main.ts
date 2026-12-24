import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].replace('in', 'out'), readFileSync('/input/' + readdirSync('/input')[0], 'utf8').replace(/[^\n]+/g, (line) => [...line].reverse().join('')).replace(/[^\n]$/, '$&\n'));
