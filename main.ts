import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
    const path = '/input/'+readdirSync('/input');
    writeFileSync(path.replace(/in/g, 'out'), readFileSync(path, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
        
