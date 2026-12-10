# Geyser_menus (MenusBedrock)

Si tu servidor es de Java y tienes jugadores en Bedrock (celular, consola), seguro viste que los menús de cofre se ven mal: filas cortadas, columnas desordenadas, menús que no caben.

Esta herramienta crea un pack que lo arregla. Es gratis y está hecha para que cualquiera la pueda usar.

Autor: edwardytb

---

## Cómo usarla

Todo se hace desde una página web. No necesitas instalar nada ni saber programar.

1. Descarga el archivo original `chest_screen.json` de Mojang:
   [github.com/Mojang/bedrock-samples](https://github.com/Mojang/bedrock-samples)
   (carpeta `resource_pack`, luego `ui`).
2. Abre la página: **https://edwardytb.github.io/Geyser_menus/**
   (o abre `index.html` con doble clic).
3. Arrastra el `chest_screen.json` y pulsa **Crear MenusBedrock.mcpack**.
4. Sube el archivo descargado a la carpeta `packs` de Geyser:
   - Con Velocity: `plugins/Geyser-Velocity/packs/`
   - Sin proxy: `plugins/Geyser-Spigot/packs/`
5. Reinicia el servidor o el proxy completo. `/geyser reload` no sirve para esto.
6. Entra desde un celular Bedrock y abre un menú.

Si no ves el cambio, sal del servidor y vuelve a entrar. Si sigue igual, limpia la caché del juego.

Para quitarlo, borra el archivo de `packs` y reinicia.

## Por qué hay que descargar el archivo de Mojang

El archivo `chest_screen.json` es de Mojang y tiene sus derechos reservados, así que no puedo incluirlo en este repositorio. La página toma el que tú descargas y le hace el cambio en tu propio navegador. Nada se sube a ningún lado.

## Qué arregla

En PC los menús son cofres de 9 columnas. En celular, Bedrock usa otro diseño que los deja cortados o desordenados. Este pack hace que el celular use el mismo diseño que PC.

Afecta a: cofre, cofre grande, ender chest, shulker box y barril.

## Cabezas personalizadas

Este pack no arregla las cabezas que salen como Steve en los menús. Para eso hay otra herramienta:

**https://github.com/edwardytb/custom_skulls/**

Ahí cargas los archivos de tus menús (por ejemplo los kits de PlayerKits2) y te genera el archivo que Geyser necesita para mostrar esas cabezas.

## Archivos del proyecto

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página |
| `css/style.css` | El diseño |
| `js/builder.js` | Hace el cambio en el archivo y arma el pack |
| `js/zip.js` | Crea el archivo `.mcpack` |
| `js/app.js` | Los botones y la carga del archivo |

## Cómo actualizar el pack

Bedrock guarda los packs en caché. Si vuelves a crear el pack (por ejemplo porque Mojang cambió el archivo), sube el número de **Versión** en la página, por ejemplo de `1.0.1` a `1.0.2`. Así los celulares lo descargan de nuevo.

## Límites

- Solo cambia las pantallas de cofre. El inventario del jugador y otros menús no se tocan.
- En pantallas muy pequeñas el menú puede verse justo. Bajar el *Tamaño de interfaz* en *Ajustes, Video* lo arregla.
- Si Mojang cambia mucho su `chest_screen.json`, la página te avisará si no encuentra lo que debe cambiar.

## Probado con

Geyser 2.12.1 en Velocity, con jugadores en Bedrock móvil.

## Licencia y créditos

Creado por edwardytb. Puedes usarlo gratis en tu servidor. Si te sirvió, un enlace a este repositorio se agradece.

No está afiliado a Mojang, Microsoft ni GeyserMC.
