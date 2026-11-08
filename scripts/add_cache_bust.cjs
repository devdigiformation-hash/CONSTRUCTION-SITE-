const fs = require('fs');
const path = require('path');

const pagesDir = path.resolve(__dirname, '..', 'src', 'pages');
fs.readdirSync(pagesDir).forEach(file => {
  if (!file.endsWith('.tsx')) return;
  const fp = path.join(pagesDir, file);
  let content = fs.readFileSync(fp, 'utf8');
  content = content.replace(/(\/sequences\/[^"'\s]+?\.webp)(?!\?v=)/g, '$1?v=br1');
  fs.writeFileSync(fp, content);
  console.log('Updated:', file);
});
