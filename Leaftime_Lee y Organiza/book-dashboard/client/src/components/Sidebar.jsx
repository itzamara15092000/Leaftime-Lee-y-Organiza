export default function Sidebar({ genre, setGenre }) {
  const genres = [
    "Todos",
    "Fantasía",
    "Ciencia ficción",
    "Suspenso",
    "Terror",
    "Aventura",
    "Romance"
  ];

  return (
    <aside className="sidebar">
      <h2>Libros</h2>

      {genres.map((item) => (
        <button
          key={item}
          className={`sidebar-btn ${genre === item ? "active" : ""}`}
          onClick={() => setGenre(item)}
        >
          {item}
        </button>
      ))}
    </aside>
  );
}
