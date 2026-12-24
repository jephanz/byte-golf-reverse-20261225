import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].replace(/in$/, 'out'), readFileSync('/input/' + readdirSync('/input')[0], 'utf8').split('\n').map(x => [...x].reverse().join('')).join('\n').replace(/[^\n]$/, '$&\n'));
