import { FaWhatsapp } from 'react-icons/fa';
import Header from './components/Header';
import Hero from './components/Hero';
import SobreOliver from './components/SobreOliver';
import Propuestas from './components/Propuestas';
import Galeria from './components/Galeria';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import { candidatoData } from './data/candidatoData';
import './styles/global.css';

function App() {
  return (
    <div className="App">
      {/* Header / Navegación */}
      <Header />

      {/* Secciones */}
      <Hero />
      <SobreOliver />
      <Propuestas />
      <Galeria />
      <Contacto />

      {/* Footer */}
      <Footer />

      {/* Botón Flotante de WhatsApp */}
      <a
        href={`https://wa.me/${candidatoData.contacto.whatsapp}?text=Hola%20Oliver,%20vi%20tu%20página%20web%20y%20me%20gustaría%20conversar`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        title="Contáctame por WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}

export default App;
