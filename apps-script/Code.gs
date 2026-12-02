/**
 * Boat Noodle Checks · Google Sheets back end
 * Paste into: Google Sheet > Extensions > Apps Script. Deploy > New deployment > Web app,
 * Execute as: Me, Who has access: Anyone. Copy the Web app URL into js/config.js.
 *
 * Each kind of check gets its own tab: checks (customer happiness), foodsafety, cleaning,
 * pestprep, aroiwalk, aroiwalk_items (one row per AROI Walk check, for analysis), photos.
 * Columns: id · updated · then the main fields (outlet, date, total...) · json (full record).
 */
const PHOTO_FOLDER = 'Boat Noodle Check Photos';

function doGet(e) {
  const p = e.parameter || {};
  try {
    if (p.action === 'list') return out({ ok: true, docs: listDocs(p.col) });
    if (p.action === 'get') return out({ ok: true, data: getDoc(p.col, p.id) });
    if (p.action === 'ping') return out({ ok: true, time: new Date() });
    return out({ ok: false, error: 'unknown action' });
  } catch (err) { return out({ ok: false, error: String(err) }); }
}

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents);
    if (b.action !== 'set') return out({ ok: false, error: 'unknown action' });
    if (!/^[a-z_]{2,30}$/.test(b.col)) return out({ ok: false, error: 'bad collection' });
    if (b.col === 'photos') { savePhoto(b.id, b.data); return out({ ok: true }); }
    const data = b.data || {};
    const rows = data._rows; delete data._rows;
    upsert(b.col, String(b.id), data);
    if (Array.isArray(rows)) writeItems(b.col + '_items', String(b.id), rows);
    return out({ ok: true });
  } catch (err) { return out({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function sheet(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(['id', 'updated', 'json']); sh.setFrozenRows(1); }
  return sh;
}

function headers(sh) { return sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0]; }

function upsert(col, id, data) {
  const sh = sheet(col);
  let head = headers(sh);
  // add simple top-level fields (text, numbers, true/false) as their own columns for reports
  const flat = {};
  Object.keys(data).forEach(k => { const v = data[k]; if (v === null || ['string', 'number', 'boolean'].indexOf(typeof v) >= 0) flat[k] = v; });
  Object.keys(flat).forEach(k => { if (head.indexOf(k) < 0) { sh.getRange(1, head.length + 1).setValue(k); head.push(k); } });
  const json = JSON.stringify(data);
  if (json.length > 49000) throw new Error('record too large');
  const row = head.map(h => h === 'id' ? id : h === 'updated' ? new Date() : h === 'json' ? json : (h in flat ? flat[h] : ''));
  const r = findRow(sh, id);
  if (r) sh.getRange(r, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}

function findRow(sh, id) {
  const n = sh.getLastRow(); if (n < 2) return 0;
  const ids = sh.getRange(2, 1, n - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) return i + 2;
  return 0;
}

function listDocs(col) {
  const ss = SpreadsheetApp.getActiveSpreadsheet(); const sh = ss.getSheetByName(col);
  if (!sh || sh.getLastRow() < 2) return [];
  const head = headers(sh); const j = head.indexOf('json');
  return sh.getRange(2, 1, sh.getLastRow() - 1, head.length).getValues()
    .map(r => { try { return { id: String(r[0]), data: JSON.parse(r[j]) }; } catch (e) { return null; } })
    .filter(Boolean);
}

function getDoc(col, id) {
  if (col === 'photos') return getPhoto(id);
  const ss = SpreadsheetApp.getActiveSpreadsheet(); const sh = ss.getSheetByName(col);
  if (!sh) return null; const r = findRow(sh, String(id)); if (!r) return null;
  const head = headers(sh);
  return JSON.parse(sh.getRange(r, head.indexOf('json') + 1).getValue());
}

function writeItems(name, id, rows) {
  if (!rows.length) return;
  const sh = sheet(name);
  let head = headers(sh);
  if (head.length === 3 && head[2] === 'json') { head = ['id', 'updated'].concat(Object.keys(rows[0])); sh.getRange(1, 1, 1, head.length).setValues([head]); }
  // remove old rows of this record, then write the new ones
  const n = sh.getLastRow();
  if (n > 1) { const ids = sh.getRange(2, 1, n - 1, 1).getValues(); for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === id) sh.deleteRow(i + 2); }
  const now = new Date();
  const vals = rows.map(o => head.map(h => h === 'id' ? id : h === 'updated' ? now : (o[h] === undefined ? '' : o[h])));
  sh.getRange(sh.getLastRow() + 1, 1, vals.length, head.length).setValues(vals);
}

function photoFolder() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
}

function savePhoto(id, data) {
  const src = (data && data.img) || '';
  const m = src.match(/^data:(image\/(jpeg|png));base64,(.+)$/); if (!m) throw new Error('not an image');
  const blob = Utilities.newBlob(Utilities.base64Decode(m[3]), m[1], id + '.' + (m[2] === 'png' ? 'png' : 'jpg'));
  const f = photoFolder().createFile(blob);
  upsert('photos', String(id), { check: data.check || '', key: data.key || '', fileId: f.getId(), url: f.getUrl() });
}

function getPhoto(id) {
  const meta = (function () { const ss = SpreadsheetApp.getActiveSpreadsheet(); const sh = ss.getSheetByName('photos'); if (!sh) return null; const r = findRow(sh, String(id)); if (!r) return null; const head = headers(sh); return JSON.parse(sh.getRange(r, head.indexOf('json') + 1).getValue()); })();
  if (!meta) return null;
  const b = DriveApp.getFileById(meta.fileId).getBlob();
  return { img: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()), url: meta.url };
}
