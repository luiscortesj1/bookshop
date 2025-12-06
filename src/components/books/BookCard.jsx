import React from "react";
import { Link } from "react-router-dom";
import "../../styles/components/books/book-card.css";

export default function BookCard({ book, isRented }) {
  return (
    <div className={`book-card ${isRented ? "book-card--rented" : ""}`}>
      
      {isRented && <span className="book-card__badge">Alquilado</span>}

      <img
        src={book.cover}
        alt={book.title}
        className="book-card__cover"
      />

      <h3 className="book-card__title">{book.title}</h3>
      <p className="book-card__author">{book.author}</p>

      <Link
        to={`/books/${book.id}`}
        className="book-card__button"
      >
        Ver detalles
      </Link>
    </div>
  );
}
