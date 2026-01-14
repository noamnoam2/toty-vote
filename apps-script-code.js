// Google Apps Script Code
// העתק את הקוד הזה ל-Google Apps Script (Extensions → Apps Script)

// פונקציה לטיפול ב-CORS preflight requests
function doOptions() {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders({
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "3600"
    });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    
    // Debug logging
    Logger.log("Received body: " + JSON.stringify(body));
    Logger.log("Picks type: " + typeof body.picks);
    Logger.log("Picks value: " + JSON.stringify(body.picks));
    
    if (!body || !body.formation || !body.picks) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Missing formation/picks" }))
        .setMimeType(ContentService.MimeType.JSON)
        .setHeaders({
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0];
    
    // Check for duplicate votes based on userAgent
    // Get all existing userAgents from the sheet
    const userAgent = body.userAgent || "";
    if (userAgent) {
      const lastRow = sheet.getLastRow();
      if (lastRow > 1) {
        // Check column D (userAgent) - assuming headers are in row 1
        const userAgents = sheet.getRange(2, 4, lastRow - 1, 1).getValues();
        for (var i = 0; i < userAgents.length; i++) {
          if (userAgents[i][0] === userAgent) {
            Logger.log("Duplicate vote detected for userAgent: " + userAgent);
            return ContentService.createTextOutput(JSON.stringify({ 
              ok: false, 
              error: "כבר הצבעת! כל משתמש יכול להצביע פעם אחת בלבד." 
            }))
              .setMimeType(ContentService.MimeType.JSON)
              .setHeaders({
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "POST, OPTIONS",
                "Access-Control-Allow-Headers": "Content-Type"
              });
          }
        }
      }
    }

    // Convert picks object to JSON string
    const picksJson = JSON.stringify(body.picks);
    Logger.log("Picks JSON length: " + picksJson.length);
    Logger.log("Number of picks: " + Object.keys(body.picks).length);

    sheet.appendRow([
      new Date().toISOString(),
      body.formation,
      picksJson,
      userAgent
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      });

  } catch (err) {
    Logger.log("Error: " + String(err));
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      });
  }
}
