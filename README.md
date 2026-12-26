# La misma noche

Juego de misterio en pixel art. Llevas la radio del SUB 227: descifras en la máquina OBSCURA M3, limpias y recortas papeles, cruzas fecha, código y foto, y sellas cada orden: TRUE ECHO, FALSE ECHO o DENIED. Son siete misiones: en la base sueldas el casco en el dique, eliges tu ropa, recibes la misión, cargas en el depósito, subes al submarino y lo enciendes; navegas al punto con las consolas del puente (sonar, máquinas, timón, metros y ping), trabajas allí (radio, artillería, fuegos, reparaciones) y vuelves a mejorar el submarino. Cada misión trae algo nuevo y a veces una directiva que choca con la verdad. Hay ocho finales y un modo infinito. La primera vez abre un tutorial, y el volumen se ajusta por partes.

**Instalar en Android:** descarga [LaMismaNoche.apk](https://raw.githubusercontent.com/Nicolas-a11y-maker/la-misma-noche/main/LaMismaNoche.apk) y ábrelo. Después el juego se actualiza desde su propio menú, sin perder la partida. Este repositorio debe seguir siendo público para que eso funcione.

| Archivo | Qué es |
|---|---|
| `juego/index.html` | Todo el juego: reglas, dibujos, escenas y sonidos |
| `juego/nave.js` | El submarino por dentro: puestos, tripulación, torpedos y radio |
| `juego/paseo.js` | Caminar en grande por el submarino y la base: cámara, zonas, muelles y mini plano |
| `juego/historia.js` | La entrada, el menú, la foto de Abril y el diario de Medina |
| `juego/escenas.js` | Las tres órdenes del Día 1, `evaluateTurn`, el corte del 227 y las escenas cortas |
| `juego/cabina.html`, `juego/cabina.js` | La campaña en primera persona 3D (botón "Jugar en 3D"): misiones, estaciones, tripulación, alarmas, combate y guardado |
| `juego/lugares.js` | Las seis salas 3D (base, muelle, central, radio, torpedos, máquinas), piezas y gente |
| `juego/tres.js` | Motor 3D pequeño y propio, sin librerías |
| `herramientas/prueba-cabina.js` | Juega la campaña 3D completa con el dedo; `PARTE=reglas\|mitad1\|mitad2` corre un trozo |
| `juego/consola.js` | Las misiones, las consolas del puente y el taller de reparación |
| `juego/guerra.js` | El contexto de cada misión, el plazo, las órdenes que chocan, las averías en cadena, el parte final y las reglas |
| `juego/detalle.js` | La gente y los compartimentos de cerca, y el tacto: botones que se hunden, relés, chispas y vibración |
| `juego/base.js` | Lo que se hace en la base (dique, depósito, garita, taller), el ropero, el encendido y la mira de torpedos |
| `juego/voces.js` | Las voces grabadas. Si cambias un texto narrado: `node herramientas/voces-grabar.js` |
| `juego/version.js` | El número de versión |
| `android/` | La app que muestra el juego y baja las versiones nuevas |
| `herramientas/prueba.js` | Juega guardias enteras, bien y mal, en vertical y horizontal (`SOLO=limpia,resto` corre solo esas partes; en paralelo es más rápido) |
| `herramientas/prueba-app.js` | Los botones de actualizar y el botón Atrás |
| `herramientas/prueba-actualizar.sh` | La descarga con cortes, bloqueos y copias viejas |
| `herramientas/icono.js` | Dibuja el ícono |

## Sacar una versión

1. Sube `code` y `name` en `juego/version.js`.
2. Corre `node herramientas/prueba.js` y `node herramientas/prueba-app.js`.
3. `bash herramientas/publicar.sh "Qué hay de nuevo"` y sube los cambios a `main`.

La llave de firma va en `android/clave/` (`noche.keystore` y `clave.txt`) y nunca se sube. Solo hace falta para cambiar la app de Android, no para actualizar el juego.

La voz se grabó con Supertonic 3, de Supertone (licencia MIT). Letra Jersey 10 (licencia OFL).
