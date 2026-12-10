# Geyser_menus

[🇺🇸 English](README.md) | 🇪🇸 Español

**Arregla los menús de cofre rotos en dispositivos móviles para servidores Java + Bedrock (Geyser).**

Cuando los jugadores de Bedrock entran desde celular a un servidor de Java, la interfaz de los cofres (menús de plugins, tiendas, warps, etc.) suele verse desordenada, con filas cortadas o columnas mal alineadas. Esta herramienta web genera un paquete de recursos (`.mcpack`) que fuerza la interfaz clásica de PC en móviles para que todo se vea exactamente como debería.

* **Web:** [edwardytb.github.io/Geyser_menus](https://edwardytb.github.io/Geyser_menus/)
* **Creado por:** [edwardytb](https://github.com/edwardytb)

---

## 🚀 Instalación y uso

1. **Descarga el archivo base:** Ve al repositorio oficial [Mojang/bedrock-samples](https://github.com/Mojang/bedrock-samples) y descarga el archivo original `resource_pack/ui/chest_screen.json`.
2. **Genera el pack:** Abre [edwardytb.github.io/Geyser_menus](https://edwardytb.github.io/Geyser_menus/), arrastra el archivo `chest_screen.json` y haz clic en **Crear MenusBedrock.mcpack**.
3. **Instálalo en Geyser:** Sube el archivo `.mcpack` generado a la carpeta `packs` de tu instalación de Geyser:
   * **Velocity:** `plugins/Geyser-Velocity/packs/`
   * **Spigot / Paper:** `plugins/Geyser-Spigot/packs/`
   * **BungeeCord:** `plugins/Geyser-BungeeCord/packs/`
4. **Reinicia el servidor:** Reinicia por completo tu servidor o proxy (el comando `/geyser reload` **no** aplica cambios en los packs).
5. **Prueba en el juego:** Entra desde Bedrock en móvil y abre cualquier menú.

> **Nota:** Si el cambio no se refleja de inmediato, cierra el juego, borra la caché de recursos en los ajustes de Minecraft Bedrock y vuelve a entrar. Para desinstalarlo, simplemente elimina el `.mcpack` de la carpeta `packs` y reinicia.

---

## ✨ ¿Qué modifica este pack?

En PC, los menús de contenedores mantienen una cuadrícula estándar de 9 columnas. En dispositivos móviles (Pocket UI), Bedrock reacomoda los espacios y rompe los menús personalizados de los servidores Java.

Este pack reemplaza el diseño móvil por el de escritorio **únicamente en contenedores**:
* ✅ Cofres normales y cofres dobles
* ✅ Cofres de Ender (Ender Chests)
* ✅ Cajas de Shulker (Shulker Boxes)
* ✅ Barriles

*El inventario principal del jugador se mantiene intacto para no afectar la jugabilidad táctil.*

---

## ❓ Preguntas frecuentes

**¿Por qué tengo que descargar el archivo de Mojang por separado?**
El archivo `chest_screen.json` pertenece a Mojang y está protegido por derechos de autor, por lo que no puede distribuirse directamente en este repositorio. La aplicación procesa tu archivo localmente en el navegador sin subir datos a ningún servidor externo.

**¿Las cabezas personalizadas (skulls) siguen viéndose como Steve?**
Este pack solo corrige la distribución de los menús. Para solucionar el problema de las texturas de cabezas en Bedrock, utiliza esta otra herramienta: [custom_skulls](https://github.com/edwardytb/custom_skulls/).

**¿Cómo actualizo el pack si hago cambios?**
Minecraft Bedrock guarda los packs en caché usando su número de versión. Si vuelves a generar el archivo, recuerda incrementar la versión en la página (por ejemplo, de `1.0.1` a `1.0.2`) para obligar a los clientes móviles a descargar la actualización.

---

## 🛠️ Compatibilidad y Licencia

* **Probado en:** Geyser `2.12.1` sobre Velocity.
* **Uso libre:** Puedes usarlo gratuitamente en cualquier servidor. Si te resultó útil, se agradece una mención o enlace a este repositorio.
* **Aviso:** Este proyecto no está afiliado, asociado ni respaldado por Mojang Studios, Microsoft o GeyserMC.
