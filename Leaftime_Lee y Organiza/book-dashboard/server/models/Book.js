const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, default: "" },
  pages: { type: Number, default: 0 },
  published: { type: String, default: "" }, // guardamos ISO date o string
  status: { type: String, enum: ["Leyendo", "Terminado", "Abandonado"], default: "Leyendo" },
  genre: { type: String, enum: ["Fantasía","Ciencia ficción","Suspenso","Terror","Aventura","Romance"], default: "Fantasía" },
}, { timestamps: true });

module.exports = mongoose.model("Book", BookSchema);
