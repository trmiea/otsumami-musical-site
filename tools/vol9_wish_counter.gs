/**
 * Otsumami Musical Vol.9 — 楽しみ度（👌）集計 API (Google Apps Script)
 *
 * デプロイ手順:
 * 1. スプレッドシートのメニュー「拡張機能」→「Apps Script」を開く
 * 2. このコードを貼り付けて保存（Ctrl/Cmd + S）
 * 3. 右上「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
 *    - 次のユーザーとして実行: 自分
 *    - アクセスできるユーザー: 全員
 * 4. 発行されたウェブアプリURL（https://script.google.com/macros/s/.../exec）を
 *    res/input/info.json の settings.vol9_wish_api_url に設定
 */

const SHEET_NAME = 'Vol9';

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0];
    sheet.setName(SHEET_NAME);
  }
  return sheet;
}

function readCounts_(sheet) {
  const values = sheet.getDataRange().getValues();
  const counts = {};
  let total = 0;
  for (let i = 1; i < values.length; i++) {
    const rawId = String(values[i][0] || '').trim();
    if (!rawId) continue;
    const id = /^\d+$/.test(rawId) ? rawId.padStart(2, '0') : rawId;
    const count = Math.max(0, parseInt(values[i][3], 10) || 0);
    counts[id] = count;
    total += count;
  }
  return { counts: counts, total: total };
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const params = (e && e.parameter) || {};
  const action = params.action || 'get';
  const sheet = getSheet_();

  if (action === 'vote') {
    const songId = String(params.song || '').trim();
    const delta = parseInt(params.delta, 10) === -1 ? -1 : 1;
    if (!/^\d{2}$/.test(songId)) {
      return jsonOut_({ ok: false, error: 'invalid song id' });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(8000);
    try {
      const values = sheet.getDataRange().getValues();
      let foundRow = -1;
      for (let i = 1; i < values.length; i++) {
        const rawId = String(values[i][0] || '').trim();
        const rowId = /^\d+$/.test(rawId) ? rawId.padStart(2, '0') : rawId;
        if (rowId === songId) {
          foundRow = i + 1;
          const current = Math.max(0, parseInt(values[i][3], 10) || 0);
          const next = Math.max(0, current + delta);
          sheet.getRange(foundRow, 4).setValue(next);
          break;
        }
      }
      if (foundRow === -1) {
        sheet.appendRow([songId, '', '', Math.max(0, delta)]);
      }
      const data = readCounts_(sheet);
      return jsonOut_({ ok: true, song: songId, counts: data.counts, total: data.total });
    } finally {
      lock.releaseLock();
    }
  }

  const data = readCounts_(sheet);
  return jsonOut_({ ok: true, counts: data.counts, total: data.total });
}
