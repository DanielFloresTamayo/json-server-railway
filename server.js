const jsonServer = require('json-server');
const path = require('path');
const server = jsonServer.create();

// Usamos ruta absoluta para apuntar al volumen en /data
const dbFile = path.join('/data', 'db.json');
const router = jsonServer.router(dbFile);

const middlewares = jsonServer.defaults();
server.use(middlewares);

// Habilita parseo del body para POST/PUT/PATCH
server.use(jsonServer.bodyParser);

// Opcional: reescritura de rutas si usás prefijo /api
server.use(jsonServer.rewriter({
  '/api/*': '/$1'
}));

server.use(router);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('JSON Server running on port', PORT, ' — using DB file:', dbFile);
});

module.exports = server;
