import fs from 'fs';
const p = 'src/app/data/departmentsData.ts';
let t = fs.readFileSync(p, 'utf8');
const before = /Tamal-tolimense-696x396\.jpg\s*\r?\n\s*',/g;
if (before.test(t)) {
  t = t.replace(before, "Tamal-tolimense-696x396.jpg',");
  fs.writeFileSync(p, t, 'utf8');
  console.log('Replaced occurrences in file.');
} else {
  console.log('No occurrences found.');
}
