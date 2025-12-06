import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import BookList from "../components/books/BookList";
import { useFetchBooks } from "../hooks/useFetchBooks";
import "../styles/books.css";

export default function Books() {
  const [search, setSearch] = useState("");
  const { books, loading, error } = useFetchBooks(search);

  return (
    <div className="books container">
      <header className="books__header">
        <div className="books__header-content">
          <h1 className="books__title">Catálogo de Libros</h1>
          <p className="books__subtitle">
            Explora nuestro catálogo digital y encuentra tu próxima lectura.
          </p>
        </div>
      </header>

      <SearchBar search={search} setSearch={setSearch} />

      {loading && <p className="books__loading">Cargando libros...</p>}
      {error && <p className="books__error">Error: {error}</p>}

      {!loading && <BookList books={books} />}
    </div>
  );
}
