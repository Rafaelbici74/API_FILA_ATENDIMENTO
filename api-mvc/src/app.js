const express = require('express');
const app = express();
app.use(express.json());

const filaRoutes = require("./routes/filaRoutes.js");

//  http://localhost:3000/

app.use("/addFila", filaRoutes);
app.use("/fila", filaRoutes);

module.exports = app;