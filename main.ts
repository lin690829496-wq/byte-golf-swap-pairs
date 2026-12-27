import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
  const file = '/input/' + readdirSync('/input');
  writeFileSync(file.replace(/in/g, 'out'), readFileSync(file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
    
    
