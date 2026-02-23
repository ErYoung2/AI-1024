const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8000;
const ROOT = process.cwd();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.ico': 'image/x-icon'
};

function send404(res){
  res.statusCode = 404;
  res.setHeader('Content-Type','text/plain; charset=utf-8');
  res.end('404 Not Found');
}

const server = http.createServer((req,res)=>{
  try{
    const urlPath = decodeURIComponent(new URL(req.url, `http://localhost:${PORT}`).pathname);
    let filePath = path.join(ROOT, urlPath);
    // Prevent path traversal
    if(!filePath.startsWith(ROOT)) return send404(res);

    fs.stat(filePath, (err, stat) => {
      if(err){
        return send404(res);
      }
      if(stat.isDirectory()){
        filePath = path.join(filePath, 'index.html');
        fs.stat(filePath, (e,s) => { if(e) return send404(res); streamFile(filePath,res); });
      } else {
        streamFile(filePath,res);
      }
    });
  }catch(e){ send404(res); }
});

function streamFile(filePath,res){
  const ext = path.extname(filePath).toLowerCase();
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  const stream = fs.createReadStream(filePath);
  stream.on('error',()=> send404(res));
  stream.pipe(res);
}

server.listen(PORT, ()=>{
  console.log(`Static server running: http://localhost:${PORT}`);
});

module.exports = server;
