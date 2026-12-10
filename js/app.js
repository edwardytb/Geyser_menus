/* Interfaz de la página. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var textoOriginal = null;

  function mostrar(clase, texto) {
    var m = $("mensaje");
    m.className = "msg " + clase;
    m.textContent = texto;
  }

  function cargar(file) {
    if (!file) return;
    var r = new FileReader();
    r.onload = function () {
      textoOriginal = String(r.result);
      $("nombreArchivo").textContent = "Archivo cargado: " + file.name;
      $("btnCrear").disabled = false;
      mostrar("", "");
    };
    r.readAsText(file);
  }

  function crear() {
    var res = construirPack(textoOriginal, $("version").value);
    if (res.error) { mostrar("warn", res.error); return; }
    var blob = new Blob([res.bytes], { type: "application/zip" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "MenusBedrock.mcpack";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    var extra = res.cambios === 5 ? "" : " (se esperaban 5 cambios, Mojang pudo haber modificado el archivo; pruébalo con cuidado)";
    mostrar(res.cambios === 5 ? "ok" : "warn", "Listo. Se descargó MenusBedrock.mcpack con " + res.cambios + " cambios." + extra);
  }

  var zona = $("zona");
  ["dragenter", "dragover"].forEach(function (ev) {
    zona.addEventListener(ev, function (e) { e.preventDefault(); zona.classList.add("over"); });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    zona.addEventListener(ev, function (e) { e.preventDefault(); zona.classList.remove("over"); });
  });
  zona.addEventListener("drop", function (e) { cargar(e.dataTransfer.files[0]); });
  $("archivo").addEventListener("change", function (e) { cargar(e.target.files[0]); });
  $("btnCrear").addEventListener("click", crear);
})();
