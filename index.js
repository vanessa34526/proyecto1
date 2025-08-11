const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Servir archivos estáticos desde "public"
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.get('/hola', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/hola.html'));
});
app.get('/adios', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/adios.html'));
});
app.get('/pregunta', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/pregunta.html'));
});
app.get('/respuesta', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/respuesta.html'));
});
app.get('/pedido', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/pedido.html'));
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
