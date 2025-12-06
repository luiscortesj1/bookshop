import React from "react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">

        {/* LOGO */}
        <div className="footer__brand">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png"
            alt="BookHub Logo"
            className="footer__logo"
          />
          <h3 className="footer__brand-name">BookHub</h3>
        </div>

        {/* MENSAJE PRINCIPAL */}
        <p className="footer__text">
          © {new Date().getFullYear()} BookHub — Todos los derechos reservados.
        </p>

        {/* ENLACES */}
        <div className="footer__links">
          <a className="footer__link" href="#">Política de privacidad</a>
          <a className="footer__link" href="#">Términos</a>
          <a className="footer__link" href="#">Contacto</a>
        </div>

        {/* REDES SOCIALES */}
        <div className="footer__social">
          <a href="#" className="footer__social-link">
            <img src="https://cdn-icons-png.flaticon.com/512/1384/1384031.png" alt="Instagram" />
          </a>

          <a href="#" className="footer__social-link">
            <img src="https://cdn-icons-png.flaticon.com/512/1384/1384005.png" alt="Facebook" />
          </a>

          <a href="#" className="footer__social-link">
            <img src="https://cdn-icons-png.flaticon.com/512/1384/1384017.png" alt="YouTube" />
          </a>
        </div>

        {/* MENSAJE FINAL */}
        <p className="footer__crafted">
          Hecho con ❤️ usando React
        </p>
      </div>
    </footer>
  );
}