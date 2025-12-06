import React from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";

export default function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="home__hero container">
        <div className="home__hero-content">
          <h1 className="home__title">Bienvenido a <span>BookShop</span></h1>
          <p className="home__subtitle">
            Tu biblioteca digital donde puedes descubrir, buscar y alquilar tus libros favoritos de forma rápida y sencilla.
          </p>
          
          <Link to="/books" className="home__cta">
            Explorar Libros
          </Link>
        </div>

        <div className="home__hero-img">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2921/2921822.png"
            alt="Lectura"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="home__features container">
        <h2 className="home__section-title">¿Por qué usar BookHub?</h2>

        <div className="home__features-grid">
          <div className="home-feature">
            <img src="https://cdn-icons-png.flaticon.com/512/29/29302.png" className="home-feature__icon" alt="" />
            <h3 className="home-feature__title">Catálogo Extenso</h3>
            <p className="home-feature__text">
              Explora cientos de títulos de distintos géneros y autores.
            </p>
          </div>

          <div className="home-feature">
            <img src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png" className="home-feature__icon" alt="" />
            <h3 className="home-feature__title">Búsqueda Rápida</h3>
            <p className="home-feature__text">
              Encuentra el libro exacto que buscas en segundos.
            </p>
          </div>

          <div className="home-feature">
            <img src="https://cdn-icons-png.flaticon.com/512/992/992651.png" className="home-feature__icon" alt="" />
            <h3 className="home-feature__title">Alquiler Simple</h3>
            <p className="home-feature__text">
              Alquila libros fácilmente y extiende tu plazo con un clic.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
