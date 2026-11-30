const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };

http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(root, `.${pathname}`);
  if (file !== root && !file.startsWith(`${root}${path.sep}`)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  fs.stat(file, (error, info) => {
    const target = !error && info.isDirectory() ? path.join(file, 'beauty.html') : file;
    const stream = fs.createReadStream(target);
    stream.on('error', () => res.writeHead(404).end('Not found'));
    stream.on('open', () => res.writeHead(200, { 'Content-Type': types[path.extname(target).toLowerCase()] || 'application/octet-stream' }));
    stream.pipe(res);
  });
}).listen(8000, () => console.log('BeautyProduct is available at http://localhost:8000/beauty.html'));
