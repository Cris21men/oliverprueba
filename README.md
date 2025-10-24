# 🦅 Oliver - Candidato a Diputado | Libertad Popular

Página web moderna y profesional para la campaña política de Oliver, candidato a diputado por el partido Libertad Popular.

## 🚀 Características

- ✅ **Diseño Moderno y Elegante**: Colores amarillo y negro del partido
- ✅ **100% Responsive**: Se ve perfecto en móviles, tablets y escritorio
- ✅ **Propuestas Claras**: 6 propuestas principales con detalles
- ✅ **Biografía Completa**: Experiencia, valores y trayectoria
- ✅ **Galería de Actividades**: Fotos de trabajo territorial
- ✅ **Formulario de Contacto**: Envío directo a WhatsApp
- ✅ **Botón Flotante WhatsApp**: Contacto rápido desde cualquier sección
- ✅ **Integración Redes Sociales**: Facebook, Instagram, TikTok, Twitter
- ✅ **SEO Optimizado**: Meta tags para compartir en redes
- ✅ **Rápido y Eficiente**: Construido con React + TypeScript + Vite

## 📋 Requisitos Previos

- Node.js 18+ instalado
- npm o yarn
- Cuenta en Vercel (gratis)

## 🛠️ Instalación Local

### 1. Descomprimir el proyecto
Extrae el archivo ZIP en tu computadora

### 2. Instalar dependencias
```bash
cd oliver-diputado
npm install
```

### 3. Editar tus datos
Abre el archivo `src/data/candidatoData.ts` y actualiza:
- ⚠️ **Número de WhatsApp** (línea 12)
- ⚠️ **Email** (línea 13)
- ⚠️ **Links de redes sociales** (líneas 14-17)
- Biografía y experiencia
- Propuestas (puedes agregar o modificar)

### 4. Agregar tus fotos
Reemplaza las imágenes en `public/images/`:
- `oliver.jpg` - Tu foto principal
- `logo.png` - Logo del partido con texto
- `logo-aguila.png` - Logo del águila sola

### 5. Ejecutar en desarrollo
```bash
npm run dev
```

Abre tu navegador en `http://localhost:5173`

## 🌐 Desplegar en Vercel (GRATIS)

### Opción 1: Desde GitHub (Recomendado)

1. **Crear repositorio en GitHub**
   - Ve a github.com y crea un nuevo repositorio
   - Sube tu proyecto:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/TU-USUARIO/oliver-diputado.git
   git push -u origin main
   ```

2. **Conectar con Vercel**
   - Ve a [vercel.com](https://vercel.com) y regístrate (gratis)
   - Click en "Add New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente Vite
   - Click en "Deploy"
   - ¡Listo! Tu página estará en línea en segundos

### Opción 2: Despliegue Directo

1. **Instalar Vercel CLI**
```bash
npm install -g vercel
```

2. **Desplegar**
```bash
npm run build
vercel --prod
```

3. **Seguir las instrucciones**
   - Login en Vercel
   - Confirmar configuración
   - ¡Tu página estará en línea!

## 📝 Estructura del Proyecto

```
oliver-diputado/
├── public/
│   └── images/           # Imágenes (logos, fotos)
├── src/
│   ├── components/       # Componentes React
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── SobreOliver.tsx
│   │   ├── Propuestas.tsx
│   │   ├── Galeria.tsx
│   │   ├── Contacto.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── candidatoData.ts  # ⚠️ EDITA AQUÍ TUS DATOS
│   ├── styles/
│   │   └── global.css
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── vercel.json
└── README.md
```

## ⚙️ Personalización

### Cambiar Colores
Edita `src/styles/global.css` (líneas 8-10):
```css
--color-primary: #FFD700;    /* Amarillo */
--color-secondary: #000000;   /* Negro */
```

### Agregar Más Propuestas
Edita `src/data/candidatoData.ts` y agrega más objetos al array `propuestas`

### Agregar Fotos a la Galería
Edita `src/data/candidatoData.ts` en la sección `galeria`:
```javascript
galeria: [
  {
    id: 1,
    imagen: "/images/actividad1.jpg",
    titulo: "Reunión con agricultores",
    descripcion: "Descripción de la actividad"
  },
  // Agrega más...
]
```

### Cambiar Textos
Todos los textos están en `src/data/candidatoData.ts` - edítalos directamente

## 📱 Redes Sociales

Asegúrate de actualizar TODOS los links de redes sociales en `src/data/candidatoData.ts`:
- Facebook
- Instagram
- TikTok
- Twitter/X

## 🎨 Tecnologías Usadas

- **React 18** - Framework UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool ultra rápido
- **React Icons** - Iconos modernos
- **CSS3** - Estilos personalizados
- **Vercel** - Hosting y despliegue

## 📞 Soporte

Si tienes problemas o preguntas:
1. Revisa que todos los datos en `candidatoData.ts` estén correctos
2. Verifica que las imágenes estén en `public/images/`
3. Asegúrate de haber instalado todas las dependencias con `npm install`

## 🔄 Actualizaciones Futuras

Para actualizar contenido:
1. Edita los archivos necesarios
2. Sube los cambios a GitHub
3. Vercel desplegará automáticamente los cambios

O localmente:
```bash
npm run build
vercel --prod
```

## ✅ Checklist Antes de Desplegar

- [ ] Actualizar número de WhatsApp
- [ ] Actualizar email
- [ ] Actualizar links de redes sociales
- [ ] Reemplazar fotos (oliver.jpg, logos)
- [ ] Revisar propuestas y textos
- [ ] Probar formulario de contacto
- [ ] Probar en móvil
- [ ] Verificar que todos los links funcionen

## 🎯 Próximos Pasos

1. **Agregar más fotos** de actividades en `public/images/`
2. **Actualizar galería** en `candidatoData.ts`
3. **Compartir en redes** el link de tu página
4. **Monitorear** visitas en Vercel Analytics

## 📄 Licencia

Este proyecto fue creado específicamente para la campaña de Oliver - Candidato a Diputado.

---

**¡Mucho éxito en tu campaña! 🦅🇵🇪**

*Hecho con dedicación para Ayacucho*
