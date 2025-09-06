const { conexion } = require("./basededatos/conexion");
const express = require("express");
const cors = require("cors");
const path = require("path");  // 👈 importa path

console.log("App de node arrancada");

conexion();

//Crear servidor Node
const app = express();
const puerto = 3900;

//Configurar cors
app.use(cors());

//Convertir body a objeto js
app.use(express.json());

//Crear rutas
const rutas_articulo = require("./rutas/articulo");

//Cargo las rutas
app.use("/api", rutas_articulo);

app.use("/imagenes/articulos", express.static("./imagenes/articulos"));

// 👉 Servir frontend estático
app.use(express.static(path.join(__dirname, "frontend")));

// 👉 Redirigir / al index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

//Crear servidor y escucha de peticiones 
app.listen(puerto, () => {
  console.log("Servidor corriendo en el puerto: " + puerto);
});
