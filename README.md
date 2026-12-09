# Time Travelers · Summer Kids 2027 · TRONWELL

Portal de juegos del taller de verano Summer Kids 2027: 5 misiones y 15 sesiones (6 ene – 24 feb 2027). Es un sitio estático (HTML, CSS y JS). No necesita servidor ni instalación.

## Publicar en GitHub Pages
1. Crea un repositorio nuevo (por ejemplo, `time-travelers`) y sube **todo el contenido de esta carpeta**. `index.html` debe quedar en la raíz.
2. Entra en **Settings → Pages**.
3. En *Source* elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`. Guarda.
4. Después de 1 o 2 minutos, el sitio queda en `https://<usuario>.github.io/time-travelers/`.

## Estructura
```
index.html          página única (el menú usa #/rutas)
css/styles.css      diseño
js/data.js          CONTENIDO: misiones, sesiones, vocabulario, frases, Summer Extra y créditos
js/app.js           navegación, vistas, 8 juegos y herramientas del docente
assets/img/         fotos de fondo (Wikimedia Commons) y logo
```

## Rutas
| Ruta | Pantalla |
|---|---|
| `#/` | Inicio: máquina de cristales y misiones |
| `#/m/1` … `#/m/5` | Misión |
| `#/s/1` … `#/s/15` | Sesión: mensaje, frases con audio, Vocabulary Lab, Game Zone y Summer Extra |
| `#/g/<juego>/<sesión>` | Juego. Ejemplo: `#/g/quiz/7`. Agrega `/alt` para números (S1) o alfabeto (S4) y `/extra` para la ruleta del Summer Extra |
| `#/tools` | Herramientas del docente: puntaje Tick/Tock, temporizador, alumno al azar y cristales |
| `#/credits` | Créditos de fotos e íconos |

Juegos (ids): `flash`, `listen`, `quiz`, `memory`, `missing`, `spell`, `sentence`, `wheel`.

## Cómo editar el contenido
Todo el contenido está en `js/data.js`. Cada palabra del vocabulario es un objeto:
- `{w:"cat", e:"🐈"}` es una palabra con emoji. Se muestra como imagen de Twemoji y, si esa imagen no carga, como el emoji del sistema.
- `{w:"red", c:"#E53935"}` es una muestra de color.
- `{w:"seven", t:"7"}` es un texto o número grande.
- `{w:"under", p:"under"}` es un diagrama de preposición. Los valores son `in`, `on`, `under`, `next`, `behind` y `between`.

Cada sesión tiene además `frame`, la frase modelo de la Speaking Wheel para los Captains (11–15 años). `___` marca el lugar de la palabra que sale en la ruleta, por ejemplo `"I like ___. / I don't like ___."`. Los Juniors (7–10) solo dicen la palabra. El contenido está en inglés americano (color, favorite, pants…).

## Notas técnicas
- **Audio:** usa la voz en inglés del navegador (Web Speech API). Funciona mejor en Chrome o Edge.
- **Guardado:** el puntaje, los cristales y la lista de nombres se guardan en el navegador del computador del docente (localStorage). No se comparten entre equipos.
- **Animaciones:** se respeta la preferencia del sistema de reducir movimiento.
- **Requisitos externos:** Google Fonts (Fredoka y Nunito) e íconos Twemoji desde el CDN jsDelivr.

## Créditos y licencias
- **Fotos:** Wikimedia Commons. El autor y la licencia de cada foto están en `js/data.js` (`CREDITS`) y en la página `#/credits`.
  - **Pendiente:** confirmar el autor y la licencia de la foto de Shanghái (`m5.jpg`) en su ficha de Commons y completar la entrada en `CREDITS`. Si no se puede confirmar, reemplazar la foto.
- **Íconos:** Twemoji, © Twitter, Inc. y colaboradores, licencia CC BY 4.0.
- **Fuentes:** Fredoka y Nunito, licencia SIL OFL.
