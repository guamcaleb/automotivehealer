/**
 * The Automotive Healer — appointment request handler.
 * Paste this into the Google Sheet's Apps Script editor (Extensions > Apps Script),
 * then deploy as a Web App. Full steps in SETUP-GOOGLE-SHEET.md.
 *
 * Every request is logged as a row in the sheet AND emailed to NOTIFY_EMAIL below.
 */

// EDIT THIS: the email address that should get a notification for every new request.
var NOTIFY_EMAIL = 'theautomotivehealer29@gmail.com';

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Appointment Requests');
  if (!sheet) {
    sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet('Appointment Requests');
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp', 'Name', 'Phone', 'Email', 'Vehicle',
      'Service Needed', 'Preferred Date', 'Message'
    ]);
  }

  var d = e.parameter;
  var row = {
    Name: d['Name'] || '',
    Phone: d['Phone'] || '',
    Email: d['Email'] || '',
    Vehicle: d['Vehicle'] || '',
    Service: d['Service Needed'] || '',
    Date: d['Preferred Date'] || '',
    Message: d['Message'] || ''
  };

  sheet.appendRow([
    new Date(), row.Name, row.Phone, row.Email, row.Vehicle,
    row.Service, row.Date, row.Message
  ]);

  sendNotificationEmail(row);

  return ContentService
    .createTextOutput(JSON.stringify({ result: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function sendNotificationEmail(row) {
  if (!NOTIFY_EMAIL) return;
  try {
    var subject = 'New appointment request — ' + (row.Name || 'website visitor');
    var body =
      'A new appointment request came in from the website:\n\n' +
      'Name: ' + row.Name + '\n' +
      'Phone: ' + row.Phone + '\n' +
      'Email: ' + row.Email + '\n' +
      'Vehicle: ' + row.Vehicle + '\n' +
      'Service Needed: ' + row.Service + '\n' +
      'Preferred Date: ' + row.Date + '\n' +
      'Message: ' + row.Message + '\n\n' +
      'It has also been saved to the Appointment Requests sheet.';
    MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
  } catch (err) {
    // If email sending fails (e.g. daily quota hit), the row is still safely in the sheet.
  }
}
