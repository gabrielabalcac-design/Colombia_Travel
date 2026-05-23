const fs = require('fs');
const path = 'src/app/data/departmentsData.ts';
const text = fs.readFileSync(path, 'utf8');
const lines = text.split(/\r?\n/);
let cumSingle = 0, cumDouble = 0, cumBacktick = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const single = (line.match(/'/g) || []).length;
  const dbl = (line.match(/"/g) || []).length;
  const bt = (line.match(/`/g) || []).length;
  cumSingle += single;
  cumDouble += dbl;
  cumBacktick += bt;
  if (i >= 760 && i <= 810) {
    console.log(`${i+1}: single=${single} dbl=${dbl} bt=${bt} cumSingle=${cumSingle} cumDouble=${cumDouble} cumBacktick=${cumBacktick} | ${line}`);
  }
}
console.log('Totals up to end: single=', cumSingle, 'double=', cumDouble, 'backtick=', cumBacktick);
