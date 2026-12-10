/* Lógica del pack: parchea chest_screen.json y arma el .mcpack. */
var UUID_PACK = "251e2345-8f80-4202-b0fd-3250bd0c08ca";
var UUID_MODULO = "dace877c-5b69-4ce6-b002-055f9839217c";

/* Busca los bloques del móvil y los cambia por los de PC. */
var BLOQUE_MOVIL = /\{\s*"requires": "\$pocket_screen",\s*"\$use_custom_pocket_toast": true,\s*"\$screen_content": "pocket_containers\.(\w+)"\s*\}/g;

function parcharChest(texto) {
  var cambios = 0;
  var nuevo = texto.replace(BLOQUE_MOVIL, function (_, panel) {
    cambios++;
    return '{\n        "requires": "$pocket_screen",\n' +
           '        "$screen_content": "chest.' + panel + '",\n' +
           '        "$screen_bg_content": "common.screen_background",\n' +
           '        "$screen_background_alpha": 0.4\n      }';
  });
  return { texto: nuevo, cambios: cambios };
}

function leerVersion(s) {
  var m = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(s).trim());
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}

function crearManifest(version) {
  return JSON.stringify({
    format_version: 2,
    header: {
      name: "MenusBedrock",
      description: "Menus de cofre con 9 columnas en celular",
      uuid: UUID_PACK,
      version: version,
      min_engine_version: [1, 20, 0]
    },
    modules: [{
      type: "resources",
      uuid: UUID_MODULO,
      version: version,
      description: "UI chest"
    }]
  }, null, 2) + "\n";
}

/* Devuelve { error } o { bytes, cambios } */
function construirPack(textoOriginal, versionTexto) {
  var version = leerVersion(versionTexto);
  if (!version) return { error: "La versión debe verse así: 1.0.1" };
  var r = parcharChest(textoOriginal);
  if (r.cambios === 0) {
    return { error: "No encontré nada que cambiar. Revisa que sea el archivo original chest_screen.json de Mojang (y que no esté ya modificado)." };
  }
  var enc = new TextEncoder();
  var bytes = crearZip([
    { nombre: "MenusBedrock/manifest.json", datos: enc.encode(crearManifest(version)) },
    { nombre: "MenusBedrock/ui/chest_screen.json", datos: enc.encode(r.texto) }
  ]);
  return { bytes: bytes, cambios: r.cambios };
}
