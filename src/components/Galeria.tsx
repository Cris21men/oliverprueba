import { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { candidatoData } from '../data/candidatoData';
import './Galeria.css';

const Galeria = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <section id="galeria" className="galeria section">
      <div className="container">
        <div className="section-title">
          <h2>Actividades y Trabajo Territorial</h2>
          <p className="section-subtitle">
            Comprometido con cada comunidad, escuchando y trabajando por las necesidades reales de la gente
          </p>
        </div>

        {candidatoData.galeria.length > 0 ? (
          <>
            <div className="galeria-grid">
              {candidatoData.galeria.map((item, index) => (
                <div
                  key={item.id}
                  className="galeria-item"
                  onClick={() => openModal(index)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <img src={item.imagen} alt={item.titulo} />
                  <div className="galeria-overlay">
                    <h4>{item.titulo}</h4>
                    <p>{item.descripcion}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal */}
            {selectedImage !== null && (
              <div className="modal-overlay" onClick={closeModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <button className="modal-close" onClick={closeModal}>
                    <FaTimes />
                  </button>
                  <img
                    src={candidatoData.galeria[selectedImage].imagen}
                    alt={candidatoData.galeria[selectedImage].titulo}
                  />
                  <div className="modal-info">
                    <h3>{candidatoData.galeria[selectedImage].titulo}</h3>
                    <p>{candidatoData.galeria[selectedImage].descripcion}</p>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="galeria-empty">
            <div className="empty-content">
              <div className="empty-icon">📸</div>
              <h3>Próximamente más actividades</h3>
              <p>
                Estamos documentando nuestro trabajo diario en las comunidades. 
                Pronto compartiremos más imágenes de nuestras actividades y reuniones con la gente.
              </p>
              <p className="empty-cta">
                <strong>Síguenos en redes sociales</strong> para estar al tanto de todas nuestras actividades
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Galeria;
