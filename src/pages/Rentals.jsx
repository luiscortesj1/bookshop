import React, { useEffect, useState } from "react";
import RentalCard from "../components/rentals/RentalCard";
import "../styles/rentals.css";

export default function Rentals() {
  const [rentals, setRentals] = useState([]);

  // Cargar desde localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookhub_rentals") || "[]");
    setRentals(stored);
  }, []);

  // Extender 7 días
  const extendRental = (id) => {
    const updated = rentals.map((r) => {
      if (r.id === id) {
        const newDue = new Date(r.dueDate);
        newDue.setDate(newDue.getDate() + 7);
        return { ...r, dueDate: newDue.toISOString() };
      }
      return r;
    });

    setRentals(updated);
    localStorage.setItem("bookhub_rentals", JSON.stringify(updated));
  };

  // Eliminar alquiler
  const removeRental = (id) => {
    const updated = rentals.filter((r) => r.id !== id);
    setRentals(updated);
    localStorage.setItem("bookhub_rentals", JSON.stringify(updated));
  };

  return (
    <div className="container rentals">
      <h1 className="rentals__title">Mis Alquileres</h1>
      <p className="rentals__subtitle">
        Gestiona tus libros alquilados: extiende el plazo o elimina el alquiler.
      </p>

      {rentals.length === 0 && (
        <p className="rentals__empty">Aún no has alquilado ningún libro.</p>
      )}

      {rentals.map((rental) => (
        <RentalCard
          key={rental.id}
          rental={rental}
          onExtend={extendRental}
          onRemove={removeRental}
        />
      ))}
    </div>
  );
}

