import { useState, useEffect } from "react";
import axios from "axios";
import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function BooksPage({ genre }) {
  const [books, setBooks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchBooks(currentGenre) {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/api/books`, { params: { genre: currentGenre }});
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBooks(genre === "Todos" ? undefined : genre);
  }, [genre]);

  async function saveBook(book) {
    try {
      if (editing) {
        const res = await axios.put(`${API}/api/books/${editing._id}`, book);
        setBooks(books.map(b => b._id === res.data._id ? res.data : b));
        setEditing(null);
      } else {
        const res = await axios.post(`${API}/api/books`, book);
        setBooks(prev => [res.data, ...prev]);
      }
    } catch (err) {
      console.error("Error guardando:", err.response?.data || err.message);
    }
  }

  async function deleteBook(id) {
    if (!confirm("¿Eliminar este libro?")) return;
    try {
      await axios.delete(`${API}/api/books/${id}`);
      setBooks(books.filter(b => b._id !== id));
    } catch (err) {
      console.error(err);
    }
  }

  function editBook(book) {
    setEditing(book);
    // scrollear al formulario si quieres
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="content">
      <BookForm onSave={saveBook} editing={editing} />
      {loading ? <p>Cargando...</p> : <BookTable books={books} onEdit={editBook} onDelete={deleteBook} />}
    </div>
  );
}
