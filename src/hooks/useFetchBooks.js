import { useState, useEffect } from "react";

export function useFetchBooks(query = "") {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    fetch("/booksMock.json")
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar los libros");
        return res.json();
      })
      .then((data) => {
        // Filtro por búsqueda
        const filtered = data.filter((book) =>
          book.title.toLowerCase().includes(query.toLowerCase())
        );
        setBooks(filtered);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [query]);

  return { books, loading, error };
}
