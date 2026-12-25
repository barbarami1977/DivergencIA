# Palabras que suenan

Publicación pública: https://divergencia.org/palabras-que-suenan/

Fuente de migración: appgprj_6aff89734fc08191ace5cfa9aef843d0, commit fd7c931879295cc29de09842077e2c55ad37b10d.
Los archivos estáticos se alojan en public/palabras-que-suenan y se publican mediante este repositorio y Cloudflare. No requiere cuenta de ChatGPT ni inicio de sesión.

Se conserva el funcionamiento de la versión original. Los proyectos se guardan localmente en cada navegador; los guardados del alojamiento anterior no se transfieren automáticamente entre dominios. Para trasladarlos, usar Guardar frase en la app anterior y Abrir frase en la nueva.

Pruebas: node --test tests/palabras-rhythm.test.mjs.
Al actualizar, conservar el contador app:palabras, canonical y acceso para saltar al contenido. Mantener los créditos de audio incluidos en la app.

Actualización de la interfaz compacta: fuente e521cb5f148b961ece573b7e6c924932856cd6e0, en work/palabras-que-suenan/dist del proyecto APPS musicales. Composición y banco en una pantalla, selector de categorías, paginación del banco, diálogos de melodía y palabra propia, pantalla completa y tempo inicial de 60 ppm. Se conservan audio, rhythm.mjs, formato de proyectos, contador y canonical del dominio.
