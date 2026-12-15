/**
 * UNLOOP · Registro compartido de usuarios en Google Sheets.
 *
 * - doPost: la web envía los datos de cada persona (registro, encuestas,
 *   resultados, Mi lista, historial de Spotify...). Cada persona ocupa una fila;
 *   si ya existe, se actualiza.
 * - doGet (?login=ID&k=CLAVE): inicio de sesión. La clave llega ya cifrada
 *   (SHA-256) desde la web; si coincide, devuelve los datos de esa persona
 *   sin la clave. Si la fila aún no tenía clave, se guarda esta.
 * - doGet (?stats=1): devuelve solo recuentos anónimos (qué artistas ha guardado
 *   la gente y cuáles ya conocía) para que la web mejore las recomendaciones.
 *   Nunca devuelve nombres ni emails.
 */

const HOJA = 'Registros';
const COLUMNAS = [
  ['id', 'ID'],
  ['nombre', 'Nombre'],
  ['email', 'Email'],
  ['edad', 'Edad'],
  ['app', 'App de música'],
  ['horas', 'Música al día'],
  ['generos_fav', 'Géneros favoritos'],
  ['registro', 'Cómo se registró'],
  ['spotify_top', 'Top artistas de Spotify'],
  ['spotify_canciones', 'Top canciones de Spotify'],
  ['historial_top', 'Top del historial subido'],
  ['alta', 'Fecha de registro'],
  ['ultimo_acceso', 'Último acceso'],
  ['accesos', 'Nº de accesos'],
  ['enc_artistas', 'Encuesta · artistas'],
  ['enc_generos', 'Encuesta · géneros'],
  ['enc_energia', 'Encuesta · energía'],
  ['enc_idiomas', 'Encuesta · idiomas'],
  ['enc_distancia', 'Encuesta · distancia'],
  ['res_familiar', 'Resultados · Familiar'],
  ['res_crossover', 'Resultados · Crossover'],
  ['res_out', 'Resultados · Out of Comfort'],
  ['indice_bucle', 'Índice de bucle'],
  ['mood', 'Playlist mood'],
  ['mi_lista', 'Mi lista'],
  ['conocidos', 'Ya los conocía'],
  ['actualizado', 'Última actualización'],
  ['clave', 'Clave (cifrada)']
];

function hoja_() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let h = libro.getSheetByName(HOJA);
  if (!h) h = libro.insertSheet(HOJA);
  if (h.getLastRow() === 0) h.appendRow(COLUMNAS.map(c => c[1]));
  // Si se añaden columnas nuevas, se actualiza la fila de títulos.
  if (h.getLastColumn() < COLUMNAS.length) {
    h.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS.map(c => c[1])]);
  }
  h.setFrozenRows(1);
  h.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold');
  return h;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (!d.id) return salida_({ ok: false });
    d.actualizado = new Date().toLocaleString('es-ES');
    const h = hoja_();
    const ids = h.getLastRow() > 1 ? h.getRange(2, 1, h.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
    const fila = ids.indexOf(String(d.id));
    if (fila === -1) {
      h.appendRow(COLUMNAS.map(c => d[c[0]] ?? ''));
    } else {
      const rango = h.getRange(fila + 2, 1, 1, COLUMNAS.length);
      const antes = rango.getValues()[0];
      rango.setValues([COLUMNAS.map((c, i) => (d[c[0]] !== undefined && d[c[0]] !== '') ? d[c[0]] : antes[i])]);
    }
    return salida_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.login) return salida_(login_(String(p.login), String(p.k || '')));
  const h = hoja_();
  const n = Math.max(0, h.getLastRow() - 1);
  const saved = {}, known = {};
  if (n) {
    const datos = h.getRange(2, 1, n, COLUMNAS.length).getValues();
    const iLista = COLUMNAS.findIndex(c => c[0] === 'mi_lista');
    const iConoc = COLUMNAS.findIndex(c => c[0] === 'conocidos');
    datos.forEach(r => {
      String(r[iLista] || '').split(' | ').forEach(x => {
        const k = norm_(x.split(' – ')[0]);
        if (k) saved[k] = (saved[k] || 0) + 1;
      });
      String(r[iConoc] || '').split(' | ').forEach(x => {
        const k = norm_(x);
        if (k) known[k] = (known[k] || 0) + 1;
      });
    });
  }
  return salida_({ users: n, saved, known });
}

function login_(id, k) {
  if (!k) return { login: 'bad' };
  const h = hoja_();
  const n = h.getLastRow() - 1;
  if (n < 1) return { login: 'none' };
  const datos = h.getRange(2, 1, n, COLUMNAS.length).getValues();
  const fila = datos.findIndex(r => String(r[0]) === id);
  if (fila === -1) return { login: 'none' };
  const iClave = COLUMNAS.findIndex(c => c[0] === 'clave');
  const guardada = String(datos[fila][iClave] || '');
  if (guardada && guardada !== k) return { login: 'bad' };
  if (!guardada) h.getRange(fila + 2, iClave + 1).setValue(k);
  const user = {};
  COLUMNAS.forEach((c, i) => { if (c[0] !== 'clave' && c[0] !== 'id') user[c[0]] = datos[fila][i]; });
  return { login: 'ok', user };
}

function norm_(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function salida_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
