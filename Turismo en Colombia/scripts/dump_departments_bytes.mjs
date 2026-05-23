import fs from 'fs';
const path = 'src/app/data/departmentsData.ts';
const content = fs.readFileSync(path, 'utf8');
const lines = content.split(/\n/);
const start = 788;
const end = 800;
for (let i = start; i <= end; i++) {
  const line = lines[i] ?? '';
  console.log(`Line ${i + 1}: ${JSON.stringify(line)}`);
  if (i === 793) {
    const bytes = Buffer.from(line, 'utf8');
    console.log('Bytes:', bytes.toJSON().data);
  }
}
console.log('Total lines', lines.length);
