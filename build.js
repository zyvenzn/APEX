// Inline src/style.css and src/app.js into index.html:  node build.js
const fs = require('fs'), path = require('path');
const p = f => path.join(__dirname, f);
const read = f => fs.readFileSync(p(f), 'utf8');
let html = read('index.html');
const swap = (re, body, name) => {
  if (!re.test(html)) throw new Error(name + ' block not found in index.html');
  html = html.replace(re, (m, open, old, close) => open + body + close);
};
swap(/(<style>)([\s\S]*?)(<\/style>)/, read('src/style.css'), 'style');
swap(/(<script id="apex-core">)([\s\S]*?)(<\/script>)/, read('src/core/trading-math.js'), 'core math');
swap(/(<script id="apex-engine">)([\s\S]*?)(<\/script>)/, read('src/core/trading-engine.js'), 'trading engine');
swap(/(<script>)(\(\(\)=>\{[\s\S]*?)(<\/script>)/, read('src/app.js'), 'app script');
fs.writeFileSync(p('index.html'), html);

// Vercel project output is configured as "public"; mirror the built static entry there.
fs.mkdirSync(p('public'), { recursive: true });
fs.copyFileSync(p('index.html'), p('public/index.html'));
console.log('index.html and public/index.html updated');