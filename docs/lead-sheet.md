# Lead tracking

## 1. Contact form messages into a Google Sheet
1. Create a new Google Sheet. Open **Extensions > Apps Script**.
2. Replace the code with this, then save.

```js
const HEADERS = ["Date", "Source", "Name", "Email", "Website", "Ad spend", "Next step", "Message", "Owner", "Status"];

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  // A leading apostrophe stops visitor text being run as a formula.
  const safe = (v) => (/^[=+\-@]/.test(v || "") ? "'" + v : v || "");
  sheet.appendRow([new Date(), safe(d.source), safe(d.name), safe(d.email), safe(d.website), safe(d.adSpend), safe(d.nextStep), safe(d.message), "", "New"]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```

3. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**.
4. Copy the web app URL. Set it as `LEAD_WEBHOOK_URL` in `.env.local` and on your host, then redeploy.
5. Keep that URL private: anyone who has it can add rows.
6. Send a test message from the site and check that a row appears.

## 2. Ask about ad spend when someone books
In Calendly, open **Free audit call > Edit > Booking form** and add, in this order:

1. **Your website** (short text). It must be the first question, so the website typed on our site fills it in.
2. **Monthly ad spend** (radio buttons, required): Under $2,000 / $2,000 to $10,000 / Over $10,000 / Not running ads yet

Bookings stay in Calendly and your calendar. Copy them into the same sheet by hand, or connect Calendly to the sheet if your plan supports it.
