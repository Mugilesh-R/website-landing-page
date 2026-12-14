/**
 * BrainwaysTech website-development enquiry form -> Google Sheets
 * 1) Create/open a Google Sheet.
 * 2) Copy its ID from the URL and paste it below.
 * 3) Deploy this script as a Web app (Execute as: Me; Who has access: Anyone).
 */
const SPREADSHEET_ID = "1X9PujDI17nbex32lozNZAHkC8D38-TSLunVuB11IAhc";
const SHEET_NAME = "Website Leads";

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};

    // Basic spam trap: real visitors leave this field blank.
    if (String(p.company_fax || "").trim() !== "") {
      return ContentService.createTextOutput("OK");
    }

    const name = clean_(p.name);
    const email = clean_(p.email);
    const country = clean_(p.country);
    const message = clean_(p.message);
    if (!name || !email || !country || !message) {
      throw new Error("Required form fields are missing.");
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Email", "Phone", "Country", "Current Website", "Message", "Page URL"]);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      safeCell_(name),
      safeCell_(email),
      safeCell_(clean_(p.phone)),
      safeCell_(country),
      safeCell_(clean_(p.website)),
      safeCell_(message),
      safeCell_(clean_(p.page_url))
    ]);

    return ContentService.createTextOutput("SUCCESS");
  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput("ERROR: " + err.message);
  }
}

function clean_(value) {
  return String(value || "").trim().slice(0, 3000);
}

// Prevent spreadsheet formula injection from user-submitted values.
function safeCell_(value) {
  const text = String(value || "");
  return /^[=+@\-]/.test(text) ? "'" + text : text;
}
