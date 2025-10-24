import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { candidatoData } from '../data/candidatoData';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="header-logo">
            <img src="/images/logo.png" alt="Libertad Popular" />
          </div>

          {/* Navegación Desktop */}
          <nav className="header-nav desktop">
            <a onClick={() => scrollToSection('inicio')}>Inicio</a>
            <a onClick={() => scrollToSection('sobre-oliver')}>Sobre Oliver</a>
            <a onClick={() => scrollToSection('propuestas')}>Propuestas</a>
            <a onClick={() => scrollToSection('galeria')}>Actividades</a>
            <a onClick={() => scrollToSection('contacto')}>Contacto</a>
          </nav>

          {/* Botón CTA Desktop */}
          <div className="header-cta desktop">
            <a
              href={`https://wa.me/${candidatoData.contacto.whatsapp}?text=Hola%20Oliver,%20quiero%20conocer%20más%20sobre%20tus%20propuestas`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Contáctame
            </a>
          </div>

          {/* Menú hamburguesa Mobile */}
          <button className="menu-toggle mobile" onClick={toggleMenu}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Menú Mobile */}
        <nav className={`header-nav mobile ${isMenuOpen ? 'open' : ''}`}>
          <a onClick={() => scrollToSection('inicio')}>Inicio</a>
          <a onClick={() => scrollToSection('sobre-oliver')}>Sobre Oliver</a>
          <a onClick={() => scrollToSection('propuestas')}>Propuestas</a>
          <a onClick={() => scrollToSection('galeria')}>Actividades</a>
          <a onClick={() => scrollToSection('contacto')}>Contacto</a>
          <a
            href={`https://wa.me/${candidatoData.contacto.whatsapp}?text=Hola%20Oliver,%20quiero%20conocer%20más%20sobre%20tus%20propuestas`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mobile-cta"
          >
            Contáctame
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
