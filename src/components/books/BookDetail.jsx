import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Modal from "../Modal";
import "../../styles/components/books/book-details.css";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [confirmModal, setConfirmModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [renting, setRenting] = useState(false);

  useEffect(() => {
    setLoading(true);

    fetch("/booksMock.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((b) => String(b.id) === String(id));
        setBook(found || null);
      })
      .catch(() => setBook(null))
      .finally(() => setLoading(false));
  }, [id]);

  const processRent = () => {
    if (!book) return;
    setRenting(true);

    const existing = JSON.parse(localStorage.getItem("bookhub_rentals") || "[]");

    const already = existing.find((r) => String(r.id) === String(book.id));
    if (already) {
      setConfirmModal(false);
      setRenting(false);
      alert("Este libro ya está alquilado.");
      return;
    }

    const rentEntry = {
      id: book.id,
      title: book.title,
      author: book.author,
      rentedAt: new Date().toISOString(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 días
    };

    const updated = [...existing, rentEntry];
    localStorage.setItem("bookhub_rentals", JSON.stringify(updated));

    setConfirmModal(false);
    setRenting(false);
    setSuccessModal(true);
  };

  if (loading) {
    return (
      <div className="container">
        <p>Cargando...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="container">
        <h2>Libro no encontrado</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <article className="book-detail">
        
        <div className="book-detail__media">
          <img
            className="book-detail__cover"
            src={book.cover}
            alt={book.title}
          />
        </div>

        <div className="book-detail__info">
          <h1 className="book-detail__title">{book.title}</h1>
          <p className="book-detail__author">por {book.author} — {book.year}</p>

          <div className="book-detail__meta">
            <p><strong>ISBN-10: </strong>{book.isbn10}</p>
            <p><strong>ISBN-13: </strong>{book.isbn13}</p>
          </div>

          <p className="book-detail__short">{book.short}</p>
          <p className="book-detail__long">{book.long}</p>

          <div className="book-detail__actions">
            <button
              className="btn btn--primary"
              disabled={renting}
              onClick={() => setConfirmModal(true)}
            >
              {renting ? "Procesando..." : "Alquilar libro"}
            </button>

            <button className="btn" onClick={() => navigate(-1)}>
              Volver
            </button>
          </div>
        </div>

      </article>

      {/* MODAL DE CONFIRMACIÓN */}
      {confirmModal && (
        <Modal onClose={() => setConfirmModal(false)}>
          <h2>Confirmar alquiler</h2>
          <p>¿Deseas alquilar <strong>{book.title}</strong>?</p>

          <div className="modal__actions">
            <button className="btn btn--primary" onClick={processRent}>
              Confirmar
            </button>
            <button className="btn" onClick={() => setConfirmModal(false)}>
              Cancelar
            </button>
          </div>
        </Modal>
      )}

      {/* MODAL DE ÉXITO */}
      {successModal && (
        <Modal onClose={() => setSuccessModal(false)}>
          <h2>¡Alquiler exitoso!</h2>
          <p>Has alquilado <strong>{book.title}</strong>.</p>

          <div className="modal__actions">
            <button
              className="btn btn--primary"
              onClick={() => navigate("/rentals")}
            >
              Ir a mis alquileres
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
