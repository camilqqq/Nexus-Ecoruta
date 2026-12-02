# Nexus EcoRuta - Turismo Sustentable en La Araucania

Plataforma web turistica y portal de emprendimientos sustentables para la Region de La Araucania, desplegada en GitHub Pages:
**URL Publica:** https://camilqqq.github.io/Nexus-Ecoruta/

## Funcionalidades principales
- **Catalogo interactivo (18 rutas y actividades):** Busqueda en tiempo real, filtros persistentes (sessionStorage) por categoria (Naturaleza, Cultura, Gastronomia) y vista de Favoritas (localStorage).
- **Planificador de Recorrido:** Calculo automatico de tiempo total estimado, categorias combinadas, orden sugerido y envio directo del itinerario por WhatsApp.
- **Fichas detalladas con Mapa GPS Satelital:** Galeria fotografica, horarios, tarifas, accesibilidad, itinerario sugerido y mapa interactivo con Leaflet (paginas/Actividad.html?id=1..18), mas manejo controlado de rutas inexistentes.
- **Clima en vivo y recomendacion de ruta:** Consumo de API Open-Meteo con geolocalizacion y pronostico a 3 dias para 14 destinos.
- **Accesibilidad e internacionalizacion:** Navegacion por teclado, contraste adecuado, modo Oscuro/Daltonico y cambio de idioma Espanol/Ingles.
- **Portal de Emprendimientos (Full-Stack):** Backend en Node.js/Express + PostgreSQL con respaldo local automatico (data/rutas.json).

## Estructura del proyecto
- index.html: Portada, buscador, filtros, planificador de itinerario y clima en vivo.
- paginas/: Vistas internas (Actividad.html, Emprendimientos.html, Contacto.html, Login.html).
- js/: Codigo fuente en TypeScript (.ts) y compilado en JavaScript (.js).
- css/: Hojas de estilo responsivas y temas de accesibilidad.
- data/rutas.json: Catalogo base y plan de contingencia ante caida de API.
- server.js: API REST y conexion a PostgreSQL.

## Instalacion y compilacion local
1. Clonar el repositorio: git clone https://github.com/camilqqq/Nexus-Ecoruta.git && cd Nexus-Ecoruta
2. Instalar dependencias: npm install
3. Compilar TypeScript: npx tsc
4. Iniciar servidor local (opcional para modo Full-Stack con PostgreSQL): npm start
