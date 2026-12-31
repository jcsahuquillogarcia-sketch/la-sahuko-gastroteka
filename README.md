# La Sahuko Gastroteka

Guía de restaurantes de Valencia: plano, planes, restaurante del día, dado «¿Dónde comemos hoy?» y el juego EXPERTOS.

Web estática, sin paso de compilación. En Cloudflare Pages: sin framework, sin comando de build y carpeta de salida `/`.

- `index.html`: la guía.
- `datos.js`: locales, galardones, tarifas y plano (© colaboradores de OpenStreetMap, ODbL).
- `dash.js`: el pequeño motor que dibuja las secciones.
- `expertos/`: el juego; las marcas se guardan en el navegador de cada jugador.
