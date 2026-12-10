# Time Travelers · Summer Kids 2027 · TRONWELL

Portal de juegos del taller de verano Summer Kids 2027: 5 misiones y 15 sesiones (6 ene – 24 feb 2027). Nivel **A1–A2**: rol Junior (7–10 años, A1) y rol Captain (11–15 años, A2). Inglés americano. Es un sitio estático (HTML, CSS y JS). No necesita servidor ni instalación.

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
assets/om/          clipart OpenMoji 17 (SVG, CC BY-SA 4.0) y su LICENSE.txt
assets/art/         dibujos propios: global/ (Clockwell, Bolt, cristales, escudos Tick/Tock),
                    m1/ (Pip, dinosaurios de colores, partes), m2/ (Nefi, Wrappy), m3/ (Sir Crumble, Ember),
                    m4/ (Captain Coral), m5/ (Unit 3000)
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
- `O("cat", "1F408")` → `{w:"cat", o:"1F408"}` es una palabra con clipart OpenMoji (`assets/om/1F408.svg`). El código es el del emoji en hexadecimal; búscalo en openmoji.org y copia el SVG a `assets/om/`.
- `A("red", "art/m1/dino_red.svg")` → `{w:"red", i:"…"}` es una palabra con un dibujo propio (`assets/art/…`).
- `{w:"red", c:"#E53935"}` es una muestra de color.
- `{w:"seven", t:"7"}` es un texto o número grande.
- `{w:"under", p:"under"}` es un diagrama de preposición. Los valores son `in`, `on`, `under`, `next`, `behind`, `between` y `front`.

Cada sesión tiene además `frame`, la frase modelo de la Speaking Wheel para los Captains (11–15 años). `___` marca el lugar de la palabra que sale en la ruleta, por ejemplo `"I like ___. / I don't like ___."`. Los Juniors (7–10) solo dicen la palabra. El contenido está en inglés americano (color, favorite, pants…).

**Personaje guía:** `GUIDES` define cada personaje con dos poses: `happy` (presenta la misión) y `cheer` (celebra al final de cada juego). Cada misión tiene `guide` y una sesión puede cambiarlo con su propio `guide` (S1 y S15: Clockwell, S5: Wrappy, S9: Ember).

**No usar emojis:** todo ícono es clipart de `assets/om/` o un dibujo de `assets/art/`.

## Notas técnicas
- **Audio:** usa la voz en inglés del navegador (Web Speech API). Funciona mejor en Chrome o Edge.
- **Guardado:** el puntaje, los cristales y la lista de nombres se guardan en el navegador del computador del docente (localStorage). No se comparten entre equipos.
- **Animaciones:** se respeta la preferencia del sistema de reducir movimiento.
- **Requisitos externos:** solo Google Fonts (Fredoka y Nunito). Todas las imágenes están en `assets/`.

## Créditos y licencias
- **Fotos:** Wikimedia Commons. El autor y la licencia de cada foto están en `js/data.js` (`CREDITS`) y en la página `#/credits`.
- **Clipart:** OpenMoji (openmoji.org), licencia CC BY-SA 4.0 (`assets/om/LICENSE.txt`).
- **Personajes, dinosaurios, cristales y escudos:** dibujos originales de TRONWELL, CC BY-SA 4.0.
- **Fuentes:** Fredoka y Nunito, licencia SIL OFL.
