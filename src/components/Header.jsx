import React from "react";
import { Link } from "react-router-dom";
import "../styles/header.css";

export default function Header(){
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__brand">BookShop</Link>
        <nav className="header__nav">
          <Link to="/books" className="header__link">Libros</Link>
          <Link to="/rentals" className="header__link">Alquileres</Link>
          <Link to="/about" className="header__link">Acerca</Link>
        </nav>
      </div>
    </header>
  );
}
