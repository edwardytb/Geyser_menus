/* Crea un archivo ZIP sin compresión (suficiente para un pack pequeño). */
var CRC_TABLE = (function () {
  var t = [], c, n, k;
  for (n = 0; n < 256; n++) {
    c = n;
    for (k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  var c = 0xFFFFFFFF;
  for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

/* archivos: [{ nombre: "carpeta/archivo.txt", datos: Uint8Array }]  ->  Uint8Array */
function crearZip(archivos) {
  var enc = new TextEncoder();
  var locales = [], centrales = [], offset = 0;
  var fecha = (46 << 9) | (1 << 5) | 1; // 2026-01-01

  archivos.forEach(function (a) {
    var nombre = enc.encode(a.nombre);
    var crc = crc32(a.datos), size = a.datos.length;

    var lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true);
    lh.setUint16(4, 20, true);
    lh.setUint16(6, 0x0800, true);
    lh.setUint16(8, 0, true);
    lh.setUint16(10, 0, true);
    lh.setUint16(12, fecha, true);
    lh.setUint32(14, crc, true);
    lh.setUint32(18, size, true);
    lh.setUint32(22, size, true);
    lh.setUint16(26, nombre.length, true);
    lh.setUint16(28, 0, true);
    locales.push(new Uint8Array(lh.buffer), nombre, a.datos);

    var ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true);
    ch.setUint16(4, 20, true);
    ch.setUint16(6, 20, true);
    ch.setUint16(8, 0x0800, true);
    ch.setUint16(10, 0, true);
    ch.setUint16(12, 0, true);
    ch.setUint16(14, fecha, true);
    ch.setUint32(16, crc, true);
    ch.setUint32(20, size, true);
    ch.setUint32(24, size, true);
    ch.setUint16(28, nombre.length, true);
    ch.setUint32(42, offset, true);
    centrales.push(new Uint8Array(ch.buffer), nombre);

    offset += 30 + nombre.length + size;
  });

  var tamCentral = 0;
  centrales.forEach(function (p) { tamCentral += p.length; });
  var eo = new DataView(new ArrayBuffer(22));
  eo.setUint32(0, 0x06054b50, true);
  eo.setUint16(8, archivos.length, true);
  eo.setUint16(10, archivos.length, true);
  eo.setUint32(12, tamCentral, true);
  eo.setUint32(16, offset, true);

  var partes = locales.concat(centrales, [new Uint8Array(eo.buffer)]);
  var total = 0;
  partes.forEach(function (p) { total += p.length; });
  var salida = new Uint8Array(total), pos = 0;
  partes.forEach(function (p) { salida.set(p, pos); pos += p.length; });
  return salida;
}
