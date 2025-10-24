import { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTiktok, FaTwitter } from 'react-icons/fa';
import { candidatoData } from '../data/candidatoData';
import './Contacto.css';

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Crear mensaje para WhatsApp
    const mensaje = `
*NUEVO CONTACTO WEB*

*Nombre:* ${formData.nombre}
*Email:* ${formData.email}
*Teléfono:* ${formData.telefono}

*Mensaje:*
${formData.mensaje}
    `.trim();

    const whatsappUrl = `https://wa.me/${candidatoData.contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappUrl, '_blank');

    // Limpiar formulario
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      mensaje: ''
    });
  };

  return (
    <section id="contacto" className="contacto section bg-light">
      <div className="container">
        <div className="section-title">
          <h2>Hablemos y Construyamos Juntos</h2>
          <p className="section-subtitle">
            Tu voz es importante. Contáctame para conversar sobre tus ideas, inquietudes o propuestas
          </p>
        </div>

        <div className="contacto-content">
          {/* Columna Izquierda - Información */}
          <div className="contacto-info">
            <h3>Conversemos</h3>
            <p className="contacto-description">
              Estoy aquí para escucharte. Comparte conmigo tus ideas, preocupaciones o cualquier 
              propuesta que tengas para mejorar nuestra región.
            </p>

            <div className="info-items">
              <div className="info-item">
                <div className="info-icon whatsapp">
                  <FaWhatsapp />
                </div>
                <div className="info-text">
                  <h4>WhatsApp</h4>
                  <a 
                    href={`https://wa.me/${candidatoData.contacto.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +{candidatoData.contacto.whatsapp}
                  </a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon email">
                  <FaEnvelope />
                </div>
                <div className="info-text">
                  <h4>Email</h4>
                  <a href={`mailto:${candidatoData.contacto.email}`}>
                    {candidatoData.contacto.email}
                  </a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon ubicacion">
                  <FaMapMarkerAlt />
                </div>
                <div className="info-text">
                  <h4>Región</h4>
                  <p>{candidatoData.region}</p>
                </div>
              </div>
            </div>

            <div className="contacto-redes">
              <h4>Sígueme en redes sociales</h4>
              <div className="redes-icons">
                <a href={candidatoData.contacto.facebook} target="_blank" rel="noopener noreferrer">
                  <FaFacebook />
                </a>
                <a href={candidatoData.contacto.instagram} target="_blank" rel="noopener noreferrer">
                  <FaInstagram />
                </a>
                <a href={candidatoData.contacto.tiktok} target="_blank" rel="noopener noreferrer">
                  <FaTiktok />
                </a>
                <a href={candidatoData.contacto.twitter} target="_blank" rel="noopener noreferrer">
                  <FaTwitter />
                </a>
              </div>
            </div>
          </div>

          {/* Columna Derecha - Formulario */}
          <div className="contacto-form-wrapper">
            <form className="contacto-form" onSubmit={handleSubmit}>
              <h3>Envíame un mensaje</h3>
              
              <div className="form-group">
                <label htmlFor="nombre">Nombre completo</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  placeholder="Tu nombre"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Correo electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="tu@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                  placeholder="+51 999 888 777"
                />
              </div>

              <div className="form-group">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  placeholder="Cuéntame tu idea o inquietud..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-submit">
                <FaWhatsapp /> Enviar por WhatsApp
              </button>

              <p className="form-note">
                Al enviar, serás redirigido a WhatsApp para completar el envío del mensaje
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
