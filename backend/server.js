const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/recomienda", async (req, res) => {
  const { nombre, pelicula } = req.body;

  if (!nombre || !pelicula) {
    return res.status(400).json({ mensaje: "Faltan datos" });
  }

  try {
    await db.query(
      "INSERT INTO recomendaciones (nombre, pelicula) VALUES ($1, $2)",
      [nombre, pelicula]
    );
    res.status(201).json({
      mensaje: `Gracias ${nombre}, recomendaste "${pelicula}"`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al guardar en la base de datos" });
  }
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));