# Geyser_menus

Si tienes un servidor de Java con jugadores en Bedrock, seguro ya viste que los menús de cofre se ven mal en celular: filas cortadas, columnas desordenadas, cosas que no caben.

Esto crea un pack que lo arregla. Es gratis, úsalo en tu servidor.

Hecho por edwardytb.

## Cómo usarlo

1. Descarga el archivo `chest_screen.json` original de Mojang. Está en [github.com/Mojang/bedrock-samples](https://github.com/Mojang/bedrock-samples), dentro de `resource_pack/ui`.
2. Abre la página: https://edwardytb.github.io/Geyser_menus/
3. Arrastra el archivo y pulsa **Crear MenusBedrock.mcpack**.
4. Sube el `.mcpack` a la carpeta `packs` de Geyser (`plugins/Geyser-Velocity/packs/` si usas Velocity, `plugins/Geyser-Spigot/packs/` si no).
5. Reinicia el servidor o el proxy completo. `/geyser reload` no alcanza.
6. Entra desde un celular Bedrock y abre un menú.

Si no ves el cambio, sal y vuelve a entrar, o limpia la caché del juego. Para quitarlo, borra el archivo de `packs` y reinicia.

## Por qué hay que bajar el archivo de Mojang

Ese archivo es de Mojang y tiene los derechos reservados, así que no lo puedo incluir aquí. La página toma el que tú descargas y le hace el cambio en tu navegador. No se sube nada a ningún lado.

## Qué cambia

En PC los menús son cofres de 9 columnas. En celular, Bedrock los dibuja con otro diseño. El pack hace que el celular use el mismo que PC. Funciona con cofres, cofres grandes, ender chest, shulker box y barriles.

## ¿Las cabezas salen como Steve?

Eso no lo arregla este pack. Para eso hice otra página: https://github.com/edwardytb/custom_skulls/

## Si lo actualizas

Bedrock guarda los packs en caché. Si vuelves a crearlo, sube el número de versión en la página (de 1.0.1 a 1.0.2, por ejemplo) para que los celulares lo descarguen de nuevo.

Lo probé con Geyser 2.12.1 en Velocity. Solo toca pantallas de cofre; el inventario del jugador queda igual.

## Licencia

Úsalo gratis. Si te sirvió, un enlace a este repo se agradece. No tiene relación con Mojang, Microsoft ni GeyserMC.
