import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden />
          <span className="brand-text">FARBER</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/catalog" className={({ isActive }) => (isActive ? "active" : "")}>
            Catálogo
          </NavLink>

          <a href="#contacto">Contacto</a>

          <a
            className="nav-cta"
            href="https://wa.me/5491128462282"
            target="_blank"
            rel="noreferrer"
          >
            Solicitar presupuesto
          </a>
        </nav>
      </div>
    </header>
  );
}
