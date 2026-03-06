// Importamos el módulo 'http' que viene incluido en Node.js
const http = require('http');

// Definimos la dirección y el puerto (3000 es el estándar para pruebas)
const hostname = '127.0.0.1';
const port = 3000;

// Creamos el servidor
const server = http.createServer((req, res) => {
  // Configuramos la respuesta: Estado 200 (OK) y tipo de contenido texto plano
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  
  // El mensaje que verás en el navegador
  res.end('¡Hola Mundo! Este es mi primer servidor con Node.js 🚀');
});

// Le decimos al servidor que empiece a escuchar conexiones
server.listen(port, hostname, () => {
  console.log(`Servidor corriendo en http://${hostname}:${port}/`);
});