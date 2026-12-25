#!/bin/bash
# Prueba la descarga de actualizaciones contra un servidor que falla. Uso: bash herramientas/prueba-actualizar.sh
set -euo pipefail
cd "$(dirname "$0")/.."
O=$(mktemp -d); trap 'rm -rf "$O"' EXIT
javac -nowarn -d "$O" android/src/com/misma/noche/Paquete.java herramientas/java/com/misma/noche/PruebaPaquete.java
java -cp "$O" com.misma.noche.PruebaPaquete "$(grep -oP '"zip": "\K[^"]+' version.json)" "$(grep -oP '"sha256": "\K[^"]+' version.json)" "$O/juego" && echo "Todo bien"
