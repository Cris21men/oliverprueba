import { FaHeart, FaFacebook, FaInstagram, FaTiktok, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { candidatoData } from '../data/candidatoData';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Columna 1 - Logo y Descripción */}
          <div className="footer-column">
            <div className="footer-logo">
              <img src="/images/logo.png" alt="Libertad Popular" />
            </div>
            <p className="footer-description">
              Trabajando por un Perú con libertad, justicia y oportunidades para todos. 
              Juntos construiremos el Ayacucho que merecemos.
            </p>
            <div className="footer-social">
              <a href={candidatoData.contacto.facebook} target="_blank" rel="noopener noreferrer" title="Facebook">
                <FaFacebook />
              </a>
              <a href={candidatoData.contacto.instagram} target="_blank" rel="noopener noreferrer" title="Instagram">
                <FaInstagram />
              </a>
              <a href={candidatoData.contacto.tiktok} target="_blank" rel="noopener noreferrer" title="TikTok">
                <FaTiktok />
              </a>
              <a href={candidatoData.contacto.twitter} target="_blank" rel="noopener noreferrer" title="Twitter">
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Columna 2 - Enlaces Rápidos */}
          <div className="footer-column">
            <h4>Enlaces Rápidos</h4>
            <ul className="footer-links">
              <li><a onClick={() => scrollToSection('inicio')}>Inicio</a></li>
              <li><a onClick={() => scrollToSection('sobre-oliver')}>Sobre Oliver</a></li>
              <li><a onClick={() => scrollToSection('propuestas')}>Propuestas</a></li>
              <li><a onClick={() => scrollToSection('galeria')}>Actividades</a></li>
              <li><a onClick={() => scrollToSection('contacto')}>Contacto</a></li>
            </ul>
          </div>

          {/* Columna 3 - Contacto */}
          <div className="footer-column">
            <h4>Contacto</h4>
            <ul className="footer-contact">
              <li>
                <FaWhatsapp className="contact-icon" />
                <a 
                  href={`https://wa.me/${candidatoData.contacto.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +{candidatoData.contacto.whatsapp}
                </a>
              </li>
              <li>
                <span className="contact-icon">📧</span>
                <a href={`mailto:${candidatoData.contacto.email}`}>
                  {candidatoData.contacto.email}
                </a>
              </li>
              <li>
                <span className="contact-icon">📍</span>
                <span>{candidatoData.region}, Perú</span>
              </li>
            </ul>
          </div>

          {/* Columna 4 - CTA */}
          <div className="footer-column">
            <h4>¿Conversamos?</h4>
            <p className="footer-cta-text">
              Comparte tus ideas y propuestas para mejorar nuestra región
            </p>
            <a
              href={`https://wa.me/${candidatoData.contacto.whatsapp}?text=Hola%20Oliver,%20quiero%20conversar%20contigo`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary footer-btn"
            >
              <FaWhatsapp /> Escríbeme
            </a>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="footer-divider"></div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} <strong>{candidatoData.nombre} - {candidatoData.cargo}</strong> | {candidatoData.partido}
          </p>
          <p className="footer-made-with">
            Hecho con <FaHeart className="heart-icon" /> para Ayacucho
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
