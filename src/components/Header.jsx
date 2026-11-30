import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Header({ onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="header-wrapper">
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          NORTH / FORM
        </Link>

        <nav className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Главная
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            О проекте
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Услуги
          </NavLink>
          <NavLink
            to="/portfolio"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Портфолио
          </NavLink>
          <NavLink
            to="/blog"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Блог
          </NavLink>
          <NavLink
            to="/contacts"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Контакты
          </NavLink>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn-contact"
            onClick={() => {
              closeMenu();
              onOpenContact();
            }}
          >
            Связаться
          </button>

          <button
            type="button"
            className="burger-toggle"
            aria-label="Меню"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="burger-line"></span>
            <span className="burger-line"></span>
            <span className="burger-line"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
