# La Sahuko Gastroteka

Guía de restaurantes de Valencia: plano, planes, restaurante del día, dado «¿Dónde comemos hoy?» y el juego EXPERTOS.

Web estática, sin paso de compilación. Se publica como Worker de Cloudflare con recursos estáticos (`wrangler.jsonc`); el despliegue es `npx wrangler deploy`.

- `index.html`: la guía.
- `datos.js`: locales, galardones, tarifas y plano (© colaboradores de OpenStreetMap, ODbL).
- `dash.js`: el pequeño motor que dibuja las secciones.
- `expertos/`: el juego; las marcas se guardan en el navegador de cada jugador.
