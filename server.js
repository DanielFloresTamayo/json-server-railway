const jsonServer = require('json-server');
const path = require('path');
const fs = require('fs');

const volumePath = '/data';
const dbFile = path.join(volumePath, 'db.json');
const defaultDbFile = path.join(__dirname, 'db.json');  // el JSON versión inicial en tu repo

// Si no existe db.json en el volumen, copia la versión del repo
if (!fs.existsSync(dbFile) && fs.existsSync(defaultDbFile)) {
  fs.copyFileSync(defaultDbFile, dbFile);
  console.log('Copied default db.json to volume:', dbFile);
}

const server = jsonServer.create();
const router = jsonServer.router(dbFile);
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);
server.use(jsonServer.rewriter({ '/api/*': '/$1' }));
server.use(router);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('JSON Server running on port', PORT, 'using DB:', dbFile);
});
