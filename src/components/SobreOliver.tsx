import { FaCheckCircle, FaHeart } from 'react-icons/fa';
import { candidatoData } from '../data/candidatoData';
import './SobreOliver.css';

const SobreOliver = () => {
  return (
    <section id="sobre-oliver" className="sobre-oliver section">
      <div className="container">
        <div className="section-title">
          <h2>{candidatoData.biografia.titulo}</h2>
        </div>

        <div className="sobre-content">
          {/* Columna Izquierda - Imagen */}
          <div className="sobre-image">
            <div className="image-wrapper">
              <img src="/images/oliver.jpg" alt={candidatoData.nombre} />
              <div className="image-decoration"></div>
            </div>
          </div>

          {/* Columna Derecha - Información */}
          <div className="sobre-info">
            <h3>
              <span className="highlight">{candidatoData.nombre}</span> - 
              Candidato a {candidatoData.cargo}
            </h3>
            
            <p className="sobre-description">
              {candidatoData.biografia.descripcion}
            </p>

            {/* Experiencia */}
            <div className="sobre-section">
              <h4>
                <FaCheckCircle className="section-icon" />
                Experiencia y Trayectoria
              </h4>
              <ul className="sobre-list">
                {candidatoData.biografia.experiencia.map((item, index) => (
                  <li key={index}>
                    <FaCheckCircle className="list-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Valores */}
            <div className="sobre-section">
              <h4>
                <FaHeart className="section-icon" />
                Valores y Principios
              </h4>
              <ul className="sobre-list">
                {candidatoData.biografia.valores.map((valor, index) => (
                  <li key={index}>
                    <FaHeart className="list-icon" />
                    <span>{valor}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quote */}
            <div className="sobre-quote">
              <blockquote>
                "Mi compromiso es trabajar incansablemente por el desarrollo de nuestra región, 
                escuchando las necesidades de cada familia y construyendo juntos un mejor futuro 
                para Ayacucho."
              </blockquote>
              <cite>- {candidatoData.nombre}</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SobreOliver;
