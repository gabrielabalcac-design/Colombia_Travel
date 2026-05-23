import fs from 'fs';
const pathA = 'src/app/data/departmentsData.ts';
const pathB = 'src/app/data/departmentsData.backup.ts';
const a = fs.readFileSync(pathA, 'utf8').split(/\r?\n/);
const b = fs.readFileSync(pathB, 'utf8').split(/\r?\n/);
const max = Math.max(a.length, b.length);
let diffCount = 0;
for (let i = 0; i < max; i++) {
  const lineA = a[i] ?? '';
  const lineB = b[i] ?? '';
  if (lineA !== lineB) {
    diffCount++;
    console.log(`Line ${i+1}:`);
    console.log(`  current: ${lineA}`);
    console.log(`  backup : ${lineB}`);
    if (diffCount >= 40) break;
  }
}
console.log(`\nTotal differences shown: ${Math.min(diffCount, 40)} / ${max}`);
console.log(`Lengths: current=${a.length}, backup=${b.length}`);
