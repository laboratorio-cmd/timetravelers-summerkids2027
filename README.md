# Around the World · TRONWELL Summer Kids 2027

Portal de apoyo para clases en vivo por Google Meet: 5 continentes y 15 misiones comunicativas de inglés A1–A2, con dos grupos en paralelo (Explorers, hasta 11 años, y Voyagers, 12 años o más). Clases los lunes y miércoles, de 17:00 a 19:00, del 6 de enero al 24 de febrero de 2027.

Es un sitio estático (HTML, CSS y JS). No usa servidor, registro, perfiles, puntajes ni guarda progreso.

## Cómo se usa en clase
1. La profe elige su grupo arriba a la derecha (Explorers o Voyagers) y abre la clase del día desde la ruta.
2. Comparte la pestaña en Meet y avanza por las 8 fases con las flechas del teclado. La tecla F pone pantalla completa.
3. En **Mission** copia el enlace de cada tarjeta y lo pega en el chat de Meet. Cada estudiante abre solo su tarjeta (A, B, C…) en su computador o teléfono.
4. **Guía** abre el plan de la clase en español, imprimible. **Print** genera todas las tarjetas en PDF para hacer la clase sin portal.
5. **Passport** es el pasaporte imprimible; los sellos se validan en vivo.

## Rutas
| Ruta | Pantalla |
|---|---|
| `#/` | Ruta del curso: mapa, módulos y clases |
| `#/m/1` … `#/m/5` | Módulo: sello y criterio, las 3 misiones |
| `#/c/1` … `#/c/15` | Clase en 8 fases (`/p/explore`, `/p/mission`…) |
| `#/c/N/card/a` | Tarjeta del estudiante (A, B, agent, observer…) |
| `#/c/N/cards` | Lista de tarjetas con «Copiar enlace» |
| `#/c/N/extra` | Actividades extra del grupo (banco de reserva) |
| `#/c/N/bingo/<id>` | Tarjeta de bingo del alumno (distinta cada vez que se abre) |
| `#/c/N/print/games` | Juegos y ejercicios para imprimir |
| `#/c/N/print` | Tarjetas y plantillas para imprimir (`/print/all` incluye ambos grupos) |
| `#/c/N/guide` | Guía docente en español |
| `#/passport` · `#/how` · `#/credits` | Pasaporte · Cómo usar el portal · Créditos |

Todas las rutas aceptan `?g=explorers` o `?g=voyagers`.

## Estructura
```
index.html
css/styles.css
js/app.js               vistas, bloques y widgets (mapa, escena, carta al azar, postal, emparejar, temporizador)
js/data/common.js       programa, grupos, fases, módulos (sello y criterio) y fechas
js/data/c01.js … c15.js una misión por archivo (contenido + créditos de fotos)
js/data/shared_*.js     créditos de portadas, mapa y foto de inicio
js/data/cutouts.js      qué ícono reemplaza cada foto recortada, con su crédito
assets/photos/          fotos de Wikimedia Commons (CC0, dominio público, CC BY, CC BY-SA)
assets/cut/             fotos recortadas sin fondo (Wikimedia Commons) que reemplazan íconos
assets/om/              íconos OpenMoji (CC BY-SA 4.0)
assets/img/logo.png
```

## Editar contenido
El formato de cada misión está en `SCHEMA.md` de la carpeta de trabajo, y `c01.js` sirve de ejemplo completo. Después de editar, ejecuta desde la carpeta de trabajo:
```
node tools/fetch_om.js      descarga los íconos OpenMoji nuevos
node tools/validate.js      revisa campos, imágenes, emojis, ortografía americana
node tools/commons.js search "tema"  /  get "File:Nombre.jpg" cNN-nombre.jpg 1280
node tools/cutout.js        recorta las fotos de tools/cutouts.json y tools/cutouts_*.json (código del ícono → foto de Commons)
node tools/cutout.js --only a,b --tag x   recorta solo esas y arma review/sheets/cut_x.png para revisarlas
node tools/candsheet.js nombre "búsqueda"  hoja de candidatos de Commons (review/sheets/nombre.png)
```

## Créditos
- Fotos: Wikimedia Commons. El autor y la licencia de cada una están en la página Credits.
- Fotos recortadas: Wikimedia Commons, con el fondo quitado. Se indica en Credits.
- Íconos: OpenMoji, CC BY-SA 4.0.
- Fuentes: Fredoka y Nunito, SIL OFL.
