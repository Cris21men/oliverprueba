import { FaWhatsapp, FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';
import { candidatoData } from '../data/candidatoData';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          {/* Columna Izquierda - Información */}
          <div className="hero-left">
            <div className="hero-logo-mobile">
              <img src="/images/logo-aguila.png" alt="Libertad Popular" />
            </div>
            
            <h1 className="hero-title">
              <span className="hero-name">{candidatoData.nombre}</span>
              <span className="hero-cargo">{candidatoData.cargo}</span>
            </h1>
            
            <p className="hero-eslogan">{candidatoData.eslogan}</p>
            
            <p className="hero-description">
              Trabajando por el desarrollo de Ayacucho con propuestas concretas y realizables. 
              Comprometido con la educación, salud, trabajo y bienestar de todas las familias.
            </p>

            <div className="hero-buttons">
              <button 
                onClick={() => scrollToSection('propuestas')}
                className="btn btn-primary"
              >
                Ver Propuestas
              </button>
              <a
                href={`https://wa.me/${candidatoData.contacto.whatsapp}?text=Hola%20Oliver,%20quiero%20conocer%20más%20sobre%20tus%20propuestas`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FaWhatsapp /> Contáctame
              </a>
            </div>

            <div className="hero-social">
              <p>Sígueme en redes:</p>
              <div className="social-icons">
                <a href={candidatoData.contacto.facebook} target="_blank" rel="noopener noreferrer">
                  <FaFacebook />
                </a>
                <a href={candidatoData.contacto.instagram} target="_blank" rel="noopener noreferrer">
                  <FaInstagram />
                </a>
                <a href={candidatoData.contacto.tiktok} target="_blank" rel="noopener noreferrer">
                  <FaTiktok />
                </a>
              </div>
            </div>
          </div>

          {/* Columna Derecha - Foto + Logo */}
          <div className="hero-right">
            <div className="hero-image-container">
              <div className="hero-image-frame">
                <img src="/images/oliver.jpg" alt={candidatoData.nombre} />
              </div>
              <div className="hero-logo-desktop">
                <img src="/images/logo.png" alt="Libertad Popular" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decoración */}
      <div className="hero-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>
    </section>
  );
};

export default Hero;
