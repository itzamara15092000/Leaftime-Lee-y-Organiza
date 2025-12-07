export default function BookTable({ books, onEdit, onDelete }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Título</th>
          <th>Autor</th>
          <th>Páginas</th>
          <th>Fecha</th>
          <th>Estado</th>
          <th>Género</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {books.map((item) => (
          <tr key={item._id}>
            <td>{item.title}</td>
            <td>{item.author}</td>
            <td>{item.pages}</td>
            <td>{item.published ? item.published.split("T")[0] : ""}</td>
            <td>{item.status}</td>
            <td>{item.genre}</td>
            <td className="actions">
              <button onClick={() => onEdit(item)}>✏️</button>
              <button onClick={() => onDelete(item._id)}>🗑️</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
