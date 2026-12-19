# Working Sakuya Web (unofficial fan port)

## Publicar con GitHub Pages

1. Crea un repositorio público en GitHub.
2. Sube el contenido de esta carpeta a la raíz del repositorio. `index.html` debe quedar al mismo nivel que `app.js`, `style.css` y `assets/`.
3. En **Settings → Pages**, selecciona **Deploy from a branch**, la rama `main` y `/(root)`, y guarda.
4. GitHub mostrará la dirección pública en esa misma página cuando termine la publicación.

## Controles

- La intro reproduce `assets/video/0/0.mp4`; al acabar, repite `0/1.mp4` con `assets/ws.mp3`.
- Pulsa START o elige una carpeta del 1 al 8 en los laterales.
- La parte inferior muestra los botones de escenas de esa carpeta. Al pulsar una escena se reproduce el MP4 del mismo número: por ejemplo, carpeta 2 y escena 4 abren `assets/video/2/4.mp4`.
- Se muestran hasta diez escenas por carpeta, o menos si hay menos vídeos numerados. Las variantes `1t.mp4` y `2t.mp4` no tienen botón propio.

La página usa los MP4 originales directamente, sin cambiar su resolución. Los recursos están dentro de `assets/` y se sirven desde el propio repositorio.

Este es un port de fans no oficial, sin afiliación ni respaldo del editor del juego.
