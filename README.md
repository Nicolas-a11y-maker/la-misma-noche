# La misma noche

Juego de misterio en primera persona, pixel-3D. Llevas la radio del SUB 227: recoges la orden en la base, bajas al submarino, navegas al punto, descifras en la OBSCURA M3 y sellas cada mensaje sobre la mesa: TRUE ECHO, FALSE ECHO o DENIED. Son seis misiones con torpedos, averías, tripulación y seis piezas de una misma historia. Lo que haces decide el final. La partida se guarda sola.

**Instalar en Android:** descarga [LaMismaNoche.apk](https://raw.githubusercontent.com/Nicolas-a11y-maker/la-misma-noche/main/LaMismaNoche.apk) y ábrelo. Después el juego se actualiza desde su propio menú, sin perder la partida. Este repositorio debe seguir siendo público para que eso funcione.

| Archivo | Qué es |
|---|---|
| `juego/index.html` | La página: barras, textos, botones y menú |
| `juego/juego.js` | La campaña: misiones, estaciones, mesas, tripulación, alarmas, finales, sonido, ajustes y guardado |
| `juego/reglas.js` | Las órdenes, `evaluateTurn`, el corte del 227 y qué voz tiene cada quien |
| `juego/lugares.js` | Las seis salas (base, muelle, central, radio, torpedos, máquinas), piezas y gente |
| `juego/tres.js` | Motor 3D pequeño y propio, sin librerías |
| `juego/voces.js` | Las voces grabadas. Si cambias un texto o quién lo dice: `node herramientas/voces-grabar.js` |
| `juego/version.js` | El número de versión |
| `android/` | La app que muestra el juego y baja las versiones nuevas |
| `herramientas/prueba.js` | Juega la campaña completa con el dedo (`PARTE=reglas\|mesas\|finales\|mitad1\|mitad2` corre un trozo; el segundo argumento `v` la juega en vertical) |
| `herramientas/prueba-app.js` | Los botones de actualizar y el botón Atrás |
| `herramientas/prueba-actualizar.sh` | La descarga con cortes, bloqueos y copias viejas |
| `herramientas/icono.js` | Saca el ícono del propio juego |

## Sacar una versión

1. Sube `code` y `name` en `juego/version.js`.
2. Corre `node herramientas/prueba.js` y `node herramientas/prueba-app.js`.
3. `bash herramientas/publicar.sh "Qué hay de nuevo"` y sube los cambios a `main`.

La llave de firma va en `android/clave/` (`noche.keystore` y `clave.txt`) y nunca se sube. Solo hace falta para cambiar la app de Android, no para actualizar el juego.

La voz se grabó con Supertonic 3, de Supertone (licencia MIT). Letra Jersey 10 (licencia OFL).
