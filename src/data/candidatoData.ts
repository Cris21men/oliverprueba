// ============================================
// DATOS DEL CANDIDATO - EDITABLE
// ============================================
// Aquí puedes cambiar toda la información fácilmente

export const candidatoData = {
  // INFORMACIÓN BÁSICA
  nombre: "Oliver",
  cargo: "Diputado",
  partido: "Libertad Popular",
  eslogan: "Por un Perú con Libertad y Justicia",
  
  // CONTACTO - ⚠️ CAMBIAR CON TUS DATOS REALES
  contacto: {
    whatsapp: "51999888777", // ⚠️ REEMPLAZAR con tu número real
    email: "contacto@oliverdiputado.pe",
    facebook: "https://facebook.com/oliverdiputado",
    instagram: "https://instagram.com/oliverdiputado",
    tiktok: "https://tiktok.com/@oliverdiputado",
    twitter: "https://twitter.com/oliverdiputado",
  },

  // BIOGRAFÍA
  biografia: {
    titulo: "Conoce a Oliver",
    descripcion: `Empresario ayacuchano comprometido con el desarrollo de nuestra región. 
    Con más de 15 años de experiencia en gestión empresarial y liderazgo comunitario, 
    Oliver ha demostrado su capacidad para generar cambios reales. Padre de familia, 
    defensor de los valores democráticos y la libertad económica.`,
    
    experiencia: [
      "Empresario exitoso con 15 años de trayectoria",
      "Líder comunitario en Ayacucho",
      "Gestor de proyectos sociales en comunidades rurales",
      "Promotor del emprendimiento juvenil",
      "Padre de familia comprometido con la educación"
    ],
    
    valores: [
      "Libertad económica y emprendimiento",
      "Transparencia y rendición de cuentas",
      "Desarrollo social inclusivo",
      "Respeto a los derechos humanos",
      "Trabajo digno para todos"
    ]
  },

  // PROPUESTAS PRINCIPALES
  propuestas: [
    {
      id: 1,
      titulo: "Salud para Todos",
      icono: "FaHeartbeat",
      color: "#FFD700",
      descripcion: "Implementación de postas médicas modernas en zonas rurales con médicos permanentes y equipamiento de última generación.",
      puntos: [
        "Postas médicas equipadas en cada distrito",
        "Medicamentos gratuitos para adultos mayores",
        "Ambulancias equipadas disponibles 24/7",
        "Telemedicina en comunidades alejadas"
      ]
    },
    {
      id: 2,
      titulo: "Educación de Calidad",
      icono: "FaGraduationCap",
      color: "#FFD700",
      descripcion: "Escuelas con internet de alta velocidad, tablets para estudiantes y capacitación constante para docentes.",
      puntos: [
        "Internet de alta velocidad en todas las escuelas",
        "Tablets educativas para estudiantes de secundaria",
        "Capacitación docente permanente",
        "Infraestructura educativa moderna y segura"
      ]
    },
    {
      id: 3,
      titulo: "Trabajo y Empleo",
      icono: "FaBriefcase",
      color: "#FFD700",
      descripcion: "Impulso al emprendimiento local con créditos blandos, capacitación empresarial y acceso a mercados.",
      puntos: [
        "Créditos con tasa preferencial para emprendedores",
        "Ferias de empleo mensuales",
        "Capacitación gratuita en oficios técnicos",
        "Apoyo a la formalización empresarial"
      ]
    },
    {
      id: 4,
      titulo: "Agricultura Rentable",
      icono: "FaSeedling",
      color: "#FFD700",
      descripcion: "Apoyo técnico y financiero para agricultores con tecnificación del riego y acceso directo a mercados nacionales.",
      puntos: [
        "Riego tecnificado con subsidio estatal",
        "Acceso directo a mercados nacionales",
        "Seguro agrícola gratuito contra desastres",
        "Asistencia técnica especializada"
      ]
    },
    {
      id: 5,
      titulo: "Seguridad Ciudadana",
      icono: "FaShieldAlt",
      color: "#FFD700",
      descripcion: "Fortalecimiento de la seguridad con más patrullaje, cámaras de vigilancia y trabajo conjunto con serenazgo.",
      puntos: [
        "Cámaras de seguridad en puntos estratégicos",
        "Patrullaje integrado permanente",
        "Iluminación LED en calles y parques",
        "Centro de monitoreo en tiempo real"
      ]
    },
    {
      id: 6,
      titulo: "Infraestructura Moderna",
      icono: "FaRoad",
      color: "#FFD700",
      descripcion: "Mejoramiento de carreteras, puentes y servicios básicos en todas las comunidades de la región.",
      puntos: [
        "Asfaltado de carreteras rurales",
        "Construcción y mantenimiento de puentes",
        "Agua potable y desagüe universal",
        "Electrificación de zonas rurales"
      ]
    }
  ],

  // GALERÍA DE ACTIVIDADES (Aquí agregarás más fotos después)
  galeria: [
    {
      id: 1,
      imagen: "/images/oliver.jpg",
      titulo: "Reunión con agricultores",
      descripcion: "Escuchando las necesidades del sector agrícola"
    },
    // Agrega más fotos aquí cuando las tengas
  ],

  // DATOS ADICIONALES
  fechaElecciones: "2026-04-11", // Formato: YYYY-MM-DD
  region: "Ayacucho",
  distrito: "Varios distritos",
}
