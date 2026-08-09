# Connect the appointment form to a Google Sheet + email

Every appointment request will land as a new row in a Google Sheet, and you'll also get an email right away. One-time setup, about 5 minutes.

## 1. Create the sheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a new blank spreadsheet.
2. Name it something like **The Automotive Healer — Appointment Requests**.

## 2. Add the script
1. In the sheet, go to **Extensions > Apps Script**.
2. Delete any starter code in the editor.
3. Open `apps-script.gs` (included in this folder), copy all of it, and paste it into the Apps Script editor.
4. Near the top of the script, find this line and set it to the email address that should receive new-request alerts:
   ```js
   var NOTIFY_EMAIL = 'theautomotivehealer29@gmail.com';
   ```
5. Click the **Save** icon (or Ctrl/Cmd+S). Name the project anything, e.g. "Appointment Handler".

## 3. Deploy as a Web App
1. Click **Deploy > New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**.
5. Google will ask you to authorize the script — click through **Authorize access**, choose your Google account, and click **Advanced > Go to [project name] (unsafe)** if prompted, then **Allow**. (This warning is normal for your own scripts, and is also what lets it send email on your behalf.)
6. Copy the **Web app URL** it gives you — it looks like:
   `https://script.google.com/macros/s/AKfycb.../exec`

## 4. Connect the website
1. Open `index.html` in a text editor.
2. Find this line near the top, inside the CONFIG section:
   ```js
   sheetEndpoint: "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE",
   ```
3. Replace the placeholder with the URL you copied, e.g.:
   ```js
   sheetEndpoint: "https://script.google.com/macros/s/AKfycb.../exec",
   ```
4. Save, and re-upload/re-deploy the site.

## 5. Test it
Fill out the "Request an Appointment" form on the live site and submit. Within a few seconds you should see:
- a new row in the **Appointment Requests** tab of your sheet (columns: Timestamp, Name, Phone, Email, Vehicle, Service Needed, Preferred Date, Message), and
- an email at the address you set in `NOTIFY_EMAIL`, with all of the same details.

## Notes
- If you ever edit the Apps Script code (including changing `NOTIFY_EMAIL`), you need to create a **new deployment** (or use "Manage deployments > Edit > New version") for changes to take effect — just saving isn't enough.
- Emails are sent from your own Google account's Apps Script quota (Gmail accounts get a generous daily limit — plenty for appointment requests). If the email ever fails to send for any reason, the request is still safely saved to the sheet.
- Want it to go to more than one person? Change `NOTIFY_EMAIL` to a comma-separated list, e.g. `'owner@gmail.com,manager@gmail.com'`.
- The form uses `mode: 'no-cors'`, so the browser can't confirm success/failure from Google's side — the site shows a success message once the request goes out. If emails or sheet rows aren't showing up, double-check the Web App URL and that "Who has access" is set to Anyone.
- Until this is set up, the form shows a message telling visitors to call or text instead — nothing breaks, it just won't collect submissions yet.
