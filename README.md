# Cabañas Alpinas El Limo — Sitio web
 
Sitio web de una sola página para **Cabañas Alpinas El Limo**, un emprendimiento de turismo rural sostenible en el cantón El Limo, Metapán, Santa Ana Norte (El Salvador), dentro del entorno de la Reserva de la Biosfera Trifinio Fraternidad.
 
El sitio presenta el hospedaje, las experiencias del Parque Geoturístico El Limo, las prácticas de sostenibilidad, la estación de monitoreo de calidad del aire y un formulario de contacto, y está disponible en **español e inglés**.
 
**Sitio publicado:** https://fpi2026.github.io/grupoh/
 
![Captura del sitio](./screenshot.png)
 
## Características
 
- **Una sola página** con navegación por secciones y diseño adaptable a celular, tableta y escritorio.
- **Bilingüe (ES / EN):** la versión en español está en `/` y la versión en inglés en `/en/`, con un botón para cambiar de idioma.
- **Modo claro y oscuro**, con botón en el encabezado.
- **Botón flotante de WhatsApp** que abre una conversación con el número del lugar y un mensaje inicial ya escrito.
- **Formulario de contacto** que envía las solicitudes por correo mediante [Formgong](https://formgong.com), sin necesidad de servidor propio. Incluye protección contra spam.
- **Galerías con fotos y videos** en las experiencias, con carga diferida para no frenar la página.
- **Contenido separado del diseño:** todos los textos están en dos archivos JSON, así que se pueden editar sin tocar el código.
- **Publicación automática** en GitHub Pages cada vez que se actualiza la rama `main`.
## Secciones de la página
 
| Sección | Contenido |
|---|---|
| Portada | Video de fondo, nombre del lugar y botón para ver el video completo |
| Nosotros | Presentación del proyecto y su propuesta de valor |
| Cifras | Datos clave: manzanas de bosque, cabañas, prácticas sostenibles |
| Hospedaje | Cabañas alpinas, habitaciones dobles y cabaña familiar |
| Experiencias | Cascada, museo geológico y paleontológico, gastronomía y educación ambiental |
| Servicios especiales | Caminata al bosque nebuloso y rapel en cascada |
| Sostenibilidad | Energía solar, tratamiento de aguas, compostaje, reciclaje, conservación y protección de fauna |
| Calidad del aire | Estación de monitoreo desarrollada con la UES y AireSV |
| Cómo llegar | Ubicación, tiempos de viaje, tipos de acceso y mapa |
| Contacto | Formulario de reserva, WhatsApp y datos del lugar |
 
## Tecnologías
 
- [Astro](https://astro.build) 7, para generar un sitio estático.
- HTML, CSS y JavaScript sin frameworks adicionales.
- Fuentes Fraunces y Nunito Sans (paquetes `@fontsource`), incluidas en el proyecto.
- [Formgong](https://formgong.com) para el formulario de contacto.
- GitHub Actions y GitHub Pages para la publicación.
## Estructura del proyecto
 
```text
.
├── .github/workflows/deploy.yml   # Publicación automática en GitHub Pages
├── astro.config.mjs               # Configuración (detecta solo la ruta base en GitHub)
├── public/
│   ├── img/                       # Fotografías del sitio
│   ├── video/                     # Videos de portada y experiencias
│   ├── site.css                   # Estilos globales
│   └── site.js                    # Interacciones (menú, tema, formulario)
└── src/
    ├── components/                # Una sección de la página por componente
    ├── layouts/Base.astro         # Estructura base (head, estilos y scripts)
    ├── pages/
    │   ├── index.astro            # Página en español
    │   └── en/index.astro         # Página en inglés
    ├── content.json               # Todos los textos en español
    ├── content.en.json            # Todos los textos en inglés
    └── i18n.ts                    # Selección de idioma y rutas
```
 
## Cómo ejecutarlo en tu computadora
 
Necesitas [Node.js](https://nodejs.org) 22.22 o superior y Git.
 
```sh
git clone https://github.com/fpi2026/grupoh.git
cd grupoh
npm install
npm run dev
```
 
Abre http://localhost:4321 para ver la versión en español, y http://localhost:4321/en/ para la versión en inglés.
 
Otros comandos:
 
```sh
npm run build     # genera el sitio estático en la carpeta dist/
npm run preview   # sirve localmente el resultado de build
```
 
## Cómo editar el contenido
 
- **Textos:** se editan en `src/content.json` (español) y en `src/content.en.json` (inglés). Ambos tienen la misma estructura, por lo que un cambio de texto se hace en los dos archivos.
- **Imágenes:** están en `public/img/`. Para cambiar una, se reemplaza el archivo conservando el nombre y la proporción, o se sube una nueva y se actualiza la ruta en el JSON. Se recomienda formato `.webp` y un peso moderado.
- **Videos:** están en `public/video/`. Conviene que sean cortos y comprimidos, porque son lo que más pesa en la página.
- **Formulario de contacto:** la clave de Formgong está en `form.access_key` dentro de `src/content.json` y `src/content.en.json`.
- **WhatsApp:** el número y el mensaje inicial están en el bloque `whatsapp` de los dos JSON.
## Publicación en GitHub Pages
 
El sitio se publica automáticamente con el workflow `.github/workflows/deploy.yml` cada vez que se incorporan cambios a la rama `main`.
 
1. En el repositorio, entrar a **Settings → Pages** y elegir **GitHub Actions** como fuente.
2. Subir los cambios a `main` (con un Pull Request).
3. Revisar la pestaña **Actions** hasta que el despliegue termine en verde.
La configuración detecta automáticamente el nombre del repositorio, por lo que las rutas funcionan en `https://USUARIO.github.io/REPOSITORIO/`. Si en el futuro se usa un dominio propio, se define la variable `CUSTOM_DOMAIN` en **Settings → Secrets and variables → Actions → Variables**.
 
## Flujo de trabajo del equipo
 
- La rama **`main`** es la versión final y la que se publica.
- Cada cambio se hace en una rama aparte (por ejemplo `mejora-contacto`), se prueba en local con `npm run dev` y se lleva a `main` mediante un **Pull Request**.
- Antes de empezar a trabajar, se actualiza la copia local con `git pull` para no quedar desfasados.
## Equipo
 
| Integrante | Usuario de GitHub |
|---|---|
| Alvaro Arevalo | [AlvaroRam1](https://github.com/AlvaroRam1) |
| Gloria Ramirez | [rv20037-s](https://github.com/rv20037-s) |
 
<!-- Agregar aquí a los demás integrantes del equipo -->
 
## Créditos y licencia
 
- Diseño base: plantilla **Kavelle** de [Formgong](https://formgong.com), con licencia MIT. El aviso de copyright original se conserva en el archivo [LICENSE](./LICENSE).
- Textos, fotografías y videos: material de **Cabañas Alpinas El Limo**. No se distribuyen con licencia libre.
- Estación de monitoreo de calidad del aire: iniciativa de Cabañas Alpinas El Limo con la Universidad de El Salvador (UES) y AireSV.
