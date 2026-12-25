// Xuất kho BJT của app ra bundle.json (không commit). Chạy từ gốc repo, đã npm install:
//   npx tsx giao-trinh-bjt/dump.ts
import { writeFileSync } from 'node:fs';
import { BJT } from '../data/authored/bjt/index';
writeFileSync(new URL('./bundle.json', import.meta.url), JSON.stringify(BJT));
console.log('mục', BJT.items.length, '· từ', BJT.vocab.length);
