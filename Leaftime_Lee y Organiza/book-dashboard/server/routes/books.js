const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// GET all books (opcional query ?genre=Fantasía)
router.get("/", async (req, res) => {
  try {
    const { genre } = req.query;
    const filter = genre && genre !== "Todos" ? { genre } : {};
    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener libros" });
  }
});

// GET single book
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Libro no encontrado" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener libro" });
  }
});

// POST create
router.post("/", async (req, res) => {
  try {
    const { title, author, pages, published, status, genre } = req.body;
    const book = new Book({ title, author, pages, published, status, genre });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: "Error al crear libro", detail: err.message });
  }
});

// PUT update
router.put("/:id", async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: "Libro no encontrado" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Error al actualizar libro", detail: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const d = await Book.findByIdAndDelete(req.params.id);
    if (!d) return res.status(404).json({ error: "Libro no encontrado" });
    res.json({ message: "Eliminado" });
  } catch (err) {
    res.status(500).json({ error: "Error al eliminar libro" });
  }
});

module.exports = router;
