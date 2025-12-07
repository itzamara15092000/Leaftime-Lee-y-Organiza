import { useState, useEffect } from "react";

export default function BookForm({ onSave, editing }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    pages: "",
    published: "",
    status: "Leyendo",
    genre: "Fantasía"
  });

  useEffect(() => {
    if (editing) {
      // convertir fechas si vienen en ISO -> input date acepta yyyy-mm-dd
      const copy = { ...editing };
      if (copy.published) {
        // si viene con hora, corta:
        copy.published = copy.published.split("T")[0];
      }
      setForm(copy);
    }
  }, [editing]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Validaciones mínimas
    if (!form.title) return alert("El título es obligatorio");
    onSave(form);
    setForm({
      title: "",
      author: "",
      pages: "",
      published: "",
      status: "Leyendo",
      genre: "Fantasía"
    });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editing ? "Editar libro" : "Nuevo libro"}</h2>

      <input name="title" placeholder="Título" value={form.title || ""} onChange={handleChange} />
      <input name="author" placeholder="Autor" value={form.author || ""} onChange={handleChange} />
      <input name="pages" type="number" placeholder="Páginas" value={form.pages || ""} onChange={handleChange} />
      <input name="published" type="date" value={form.published || ""} onChange={handleChange} />

      <select name="status" value={form.status} onChange={handleChange}>
        <option>Leyendo</option>
        <option>Terminado</option>
        <option>Abandonado</option>
      </select>

      <select name="genre" value={form.genre} onChange={handleChange}>
        <option>Fantasía</option>
        <option>Ciencia ficción</option>
        <option>Suspenso</option>
        <option>Terror</option>
        <option>Aventura</option>
        <option>Romance</option>
      </select>

      <button className="btn-save">{editing ? "Actualizar" : "Guardar"}</button>
    </form>
  );
}
