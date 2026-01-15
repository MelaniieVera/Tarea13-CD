const express = require("express");

const app = express();

// Variables de entorno (con defaults)
const PORT = process.env.PORT || 5000;
const MESSAGE = process.env.MESSAGE || "Hola desde la API en Docker";

app.get("/hello", (req, res) => {
res.json({
message: MESSAGE
});
});

app.get("/time", (req, res) => {
res.json({
time: new Date().toISOString()
});
});

app.listen(PORT, "0.0.0.0", () => {
console.log(`API escuchando en puerto ${PORT}`);
});