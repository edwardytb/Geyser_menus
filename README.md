# Geyser_menus

🇺🇸 English | [🇪🇸 Español](README.es.md)

**Fix broken chest GUIs on mobile devices for Java + Bedrock (Geyser) servers.**

When Bedrock players join a Java server from a mobile device, chest-based interfaces (plugin menus, shops, warps, etc.) often break—showing cut-off rows, misaligned columns, and overlapping items. This web tool generates a custom resource pack (`.mcpack`) that enforces the classic desktop container layout on mobile screens so every GUI renders properly.

* **Live Tool:** [edwardytb.github.io/Geyser_menus](https://edwardytb.github.io/Geyser_menus/)
* **Created by:** [edwardytb](https://github.com/edwardytb)

---

## 🚀 How to Use

1. **Download the base file:** Go to the official [Mojang/bedrock-samples](https://github.com/Mojang/bedrock-samples) repository and download the original `resource_pack/ui/chest_screen.json` file.
2. **Generate the pack:** Open [edwardytb.github.io/Geyser_menus](https://edwardytb.github.io/Geyser_menus/), drag and drop `chest_screen.json`, and click **Crear MenusBedrock.mcpack**.
3. **Install on Geyser:** Upload the generated `.mcpack` file into your Geyser `packs` folder:
   * **Velocity:** `plugins/Geyser-Velocity/packs/`
   * **Spigot / Paper:** `plugins/Geyser-Spigot/packs/`
   * **BungeeCord:** `plugins/Geyser-BungeeCord/packs/`
4. **Restart your server:** Perform a full restart of your server or proxy (running `/geyser reload` is **not** enough to load new packs).
5. **Test in-game:** Join from a Bedrock mobile client and open any chest menu.

> **Note:** If you don't see the changes right away, restart your Minecraft client or clear the cached resource packs in your Bedrock settings. To uninstall, delete the `.mcpack` file from the `packs` folder and restart your server.

---

## ✨ What Does This Change?

On PC, container screens use a standard 9-column grid. On mobile devices (Pocket UI), Bedrock rearranges slots to fit smaller screens, breaking custom Java server menus.

This pack applies the desktop UI layout **exclusively to containers**:
* ✅ Single & Double Chests
* ✅ Ender Chests
* ✅ Shulker Boxes
* ✅ Barrels

*The player's main inventory remains untouched to preserve native mobile controls.*

---

## ❓ FAQ

**Why do I have to download the file from Mojang myself?**
`chest_screen.json` is copyrighted by Mojang and cannot be redistributed in this repository. The web tool patches the file you provide locally in your browser—nothing is ever uploaded to an external server.

**Why do custom player heads still look like Steve?**
This pack only fixes GUI layouts. To fix custom skull textures on Bedrock, check out my other tool: [custom_skulls](https://github.com/edwardytb/custom_skulls/).

**How do I push updates to players?**
Minecraft Bedrock caches resource packs by version number. If you regenerate the pack, make sure to bump the version number on the website (e.g., from `1.0.1` to `1.0.2`) so mobile clients download the updated version.

---

## 🛠️ Compatibility & License

* **Tested with:** Geyser `2.12.1` on Velocity.
* **Free to use:** Feel free to use this on any server. A link back to this repository is always appreciated!
* **Disclaimer:** This project is not affiliated, endorsed by, or associated with Mojang Studios, Microsoft, or GeyserMC.
