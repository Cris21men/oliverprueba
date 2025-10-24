import { FaHeartbeat, FaGraduationCap, FaBriefcase, FaSeedling, FaShieldAlt, FaRoad, FaCheckCircle } from 'react-icons/fa';
import { candidatoData } from '../data/candidatoData';
import './Propuestas.css';

const Propuestas = () => {
  const getIcon = (iconName: string) => {
    const icons: { [key: string]: JSX.Element } = {
      FaHeartbeat: <FaHeartbeat />,
      FaGraduationCap: <FaGraduationCap />,
      FaBriefcase: <FaBriefcase />,
      FaSeedling: <FaSeedling />,
      FaShieldAlt: <FaShieldAlt />,
      FaRoad: <FaRoad />,
    };
    return icons[iconName] || <FaCheckCircle />;
  };

  return (
    <section id="propuestas" className="propuestas section bg-light">
      <div className="container">
        <div className="section-title">
          <h2>Mis Propuestas para Ayacucho</h2>
          <p className="section-subtitle">
            Compromisos concretos y realizables para mejorar la calidad de vida de todas las familias
          </p>
        </div>

        <div className="propuestas-grid">
          {candidatoData.propuestas.map((propuesta, index) => (
            <div 
              key={propuesta.id} 
              className="propuesta-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="propuesta-icon">
                {getIcon(propuesta.icono)}
              </div>
              
              <h3 className="propuesta-titulo">{propuesta.titulo}</h3>
              
              <p className="propuesta-descripcion">{propuesta.descripcion}</p>
              
              <ul className="propuesta-puntos">
                {propuesta.puntos.map((punto, idx) => (
                  <li key={idx}>
                    <FaCheckCircle className="check-icon" />
                    <span>{punto}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Final */}
        <div className="propuestas-cta">
          <h3>¿Quieres conocer más detalles sobre mis propuestas?</h3>
          <p>Contáctame directamente y conversemos sobre cómo podemos trabajar juntos por Ayacucho</p>
          <a
            href={`https://wa.me/${candidatoData.contacto.whatsapp}?text=Hola%20Oliver,%20quiero%20conocer%20más%20detalles%20sobre%20tus%20propuestas`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Conversemos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Propuestas;
