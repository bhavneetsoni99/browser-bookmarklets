const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const distDir = path.join(__dirname, 'dist');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.js'));

function minify(js) {
  return js
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
    .replace(/\/\/.*$/gm, '') // Remove line comments
    .replace(/\s+/g, ' ') // Collapse whitespace
    .replace(/\s*([{}();,])\s*/g, '$1') // Remove space around punctuation
    .trim();
}

function makeBookmarklet(js) {
  return 'javascript:' + encodeURIComponent(js);
}

const results = {};

for (const file of files) {
  const name = file.replace('.js', '');
  const code = fs.readFileSync(path.join(srcDir, file), 'utf8');
  const minified = minify(code);
  const bookmarklet = makeBookmarklet(minified);

  // Write minified source
  fs.writeFileSync(path.join(distDir, `${name}.min.js`), minified);

  // Write bookmarklet URL
  fs.writeFileSync(path.join(distDir, `${name}.bookmarklet.txt`), bookmarklet);

  results[name] = { minified, bookmarklet };
  console.log(`Built: ${name} (${bookmarklet.length} chars)`);
}

// Write manifest
fs.writeFileSync(
  path.join(distDir, 'manifest.json'),
  JSON.stringify(results, null, 2)
);

console.log('\nAll bookmarklets built to dist/');
