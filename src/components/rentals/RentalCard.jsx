import React from "react";
import "../../styles/components/rentals/rental-card.css";

export default function RentalCard({ rental, onExtend, onRemove }) {
  const due = new Date(rental.dueDate).toLocaleDateString();
  const rented = new Date(rental.rentedAt).toLocaleDateString();

  return (
    <div className="rental-card">
      <div className="rental-card__info">
        <h3 className="rental-card__title">{rental.title}</h3>
        <p className="rental-card__author">{rental.author}</p>
        <p className="rental-card__date">
          <strong>Alquilado:</strong> {rented}
        </p>
        <p className="rental-card__date">
          <strong>Vence:</strong> {due}
        </p>
      </div>

      <div className="rental-card__actions">
        <button
          className="rental-card__extend"
          onClick={() => onExtend(rental.id)}
        >
          Extender +7 días
        </button>

        <button
          className="rental-card__remove"
          onClick={() => onRemove(rental.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
