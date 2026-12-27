const fs = require('fs');
const inputDir = '/input';
const outputDir = '/output';
const files = fs.readdirSync(inputDir);
for (const file of files) {
  const data = fs.readFileSync(`${inputDir}/${file}`);
  const transformed = Buffer.from(data.map(b => ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) ? b ^ 32 : b));
  fs.writeFileSync(`${outputDir}/${file}`, transformed);
}
