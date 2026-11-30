// Inline NPC engine, CSS and app source into index.html: node build.js
const fs = require('fs'), path = require('path');
const p = f => path.join(__dirname, f);
const read = f => fs.readFileSync(p(f), 'utf8');
let html = read('index.html');
const swap = (re, body, name) => {
  if (!re.test(html)) throw new Error(name + ' block not found in index.html');
  html = html.replace(re, (m, open, old, close) => open + body + close);
};
html = html.replace(/<script data-apex-npc-core>[\s\S]*?<\/script>\s*/,'');
const core = read('src/npc/npc-core.js') + '\n' + read('src/npc/npc-storage.js') + '\n' + read('src/npc/npc-scheduler.js') + '\n' + read('src/engine/simulation-engine.js');
html = html.replace(/<script>(\(\(\)=>\{)/, '<script data-apex-npc-core>' + core + '</script><script>$1');
swap(/(<style>)([\s\S]*?)(<\/style>)/, read('src/style.css'), 'style');
swap(/(<script>)(\(\(\)=>\{[\s\S]*?)(<\/script>)/, read('src/app.js'), 'app script');
fs.writeFileSync(p('index.html'), html);
// Vercel project output directory is configured as `public`.
// Mirror the fully bundled single-file app there after every build.
fs.mkdirSync(p('public'), { recursive: true });
fs.writeFileSync(p('public/index.html'), html);
console.log('index.html and public/index.html updated');
