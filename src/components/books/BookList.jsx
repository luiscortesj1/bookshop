import React from "react";
import BookCard from "./BookCard";
import "../../styles/components/books/book-list.css";

export default function BookList({ books }) {
  if (!books || books.length === 0) {
    return <p className="book-list__empty">No hay resultados.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
