const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 5000;

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/contact.php') {
    let body = '';
    
    req.on('data', chunk => {
      body += chunk.toString();
    });
    
    req.on('end', () => {
      const params = new URLSearchParams(body);
      const name = params.get('name') || '';
      const email = params.get('email') || '';
      const message = params.get('message') || '';
      
      res.writeHead(200, { 'Content-Type': 'application/json' });
      
      if (!name || !email || !message) {
        res.end(JSON.stringify({
          success: false,
          message: 'Tous les champs sont requis.'
        }));
        return;
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        res.end(JSON.stringify({
          success: false,
          message: 'Adresse email invalide.'
        }));
        return;
      }
      
      console.log('Message reçu de:', name, '(', email, ')');
      console.log('Message:', message);
      
      res.end(JSON.stringify({
        success: true,
        message: 'Votre message a été envoyé avec succès !'
      }));
    });
    
    return;
  }

  let filePath = '.' + req.url;
  if (filePath === './') {
    filePath = './index.html';
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Page non trouvée</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end('Erreur serveur: ' + error.code, 'utf-8');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Serveur en cours d'exécution sur http://0.0.0.0:${PORT}`);
});
