const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

// Cambia "public" por el nombre de tu carpeta donde está tu index.html
app.use(express.static(path.join(__dirname, "public")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log("Servidor frontend corriendo en puerto " + PORT);
});
