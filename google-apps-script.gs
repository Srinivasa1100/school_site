/**
 * Meta Minds Primary School — Admission Inquiry -> Google Sheet Web App
 *
 * How to use (takes ~1 minute):
 * 1. Open Google Sheets and create a new sheet named "Meta Minds Admissions 2027-28".
 * 2. Click Extensions -> Apps Script.
 * 3. Delete any default code and paste this entire file.
 * 4. Click Save (Ctrl+S), then Deploy -> New deployment.
 * 5. Select type: "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Click Deploy, authorize once, and copy the Web App URL (ends with /exec).
 * 7. Paste that URL into Pages CMS -> Contact & Location -> "Admission Google Sheet Web App URL"
 *    (stored as contact.admissionWebhookUrl in content.json).
 */

const SHEET_NAME = 'Admissions 2027-28';

const HEADERS = [
  'Submitted At',
  'Student Name',
  'Date of Birth',
  'Applying Class',
  'Parent / Guardian Name',
  'Phone Number',
  'Email',
  'Locality / Area',
  'Transport Needed',
  'Previous School',
  'Message / Notes',
  'Source',
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#133C55');
    headerRange.setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADERS.length);
  }
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet_();

    const row = [
      new Date(),
      String(data.studentName || '').trim(),
      String(data.dob || '').trim(),
      String(data.grade || '').trim(),
      String(data.parentName || '').trim(),
      "'" + String(data.phone || '').trim(),
      String(data.email || '').trim(),
      String(data.locality || '').trim(),
      String(data.transport || 'No').trim(),
      String(data.previousSchool || '').trim(),
      String(data.notes || '').trim(),
      String(data.source || 'Meta Minds Website').trim(),
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, row: sheet.getLastRow() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, status: 'Meta Minds Admissions endpoint active' }))
    .setMimeType(ContentService.MimeType.JSON);
}
