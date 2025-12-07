import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import BooksPage from "./pages/BooksPage";

export default function App() {
  const [genre, setGenre] = useState("Todos");

  return (
    <div className="layout">
      <Sidebar genre={genre} setGenre={setGenre} />
      <BooksPage genre={genre} />
    </div>
  );
}
