# מדריך הגדרה - קבלת תוצאות ההצבעות

## שלב 1: צור Google Sheet חדש

1. פתח [Google Sheets](https://sheets.google.com)
2. לחץ על **Blank** כדי ליצור Sheet חדש
3. תן לו שם (למשל: "TOTY Votes 2025")
4. בשורה הראשונה (A1 עד D1), הוסף את הכותרות הבאות:

```
A1: timestamp
B1: formation
C1: picks_json
D1: userAgent
```

## שלב 2: צור Apps Script

1. ב-Google Sheet שלך, לחץ על **Extensions** (תוספות) → **Apps Script**
2. יפתח חלון חדש עם קוד ריק
3. **מחק את כל הקוד הקיים** והדבק את הקוד הזה:

```javascript
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");

    // Basic validation
    if (!body || !body.formation || !body.picks) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: "Missing formation/picks" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0];

    const ts = new Date();
    const ip = (e && e.parameter && e.parameter.ip) ? e.parameter.ip : "";
    const userAgent = (body.userAgent || "");

    // שמירת הנתונים
    sheet.appendRow([
      new Date().toISOString(),
      body.formation,
      JSON.stringify(body.picks),
      body.userAgent || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. לחץ על **Save** (Ctrl+S או Cmd+S)
5. תן שם לפרויקט (למשל: "TOTY Vote Handler")

## שלב 3: פרסם את ה-API

1. לחץ על **Deploy** (פרסום) → **New deployment** (פריסה חדשה)
2. לחץ על האייקון ⚙️ (Settings) ליד "Select type"
3. בחר **Web app** (אפליקציית אינטרנט)
4. הגדר:
   - **Description**: TOTY Vote API (אופציונלי)
   - **Execute as**: **Me** (אני)
   - **Who has access**: **Anyone** (כל אחד)
5. לחץ **Deploy** (פרסום)
6. **חשוב**: יופיע חלון עם ה-URL. **העתק אותו מיד!** זה ה-Web App URL שלך
   - נראה משהו כמו: `https://script.google.com/macros/s/AKfycby.../exec`
7. לחץ **Done**

## שלב 4: עדכן את הקוד באתר

1. פתח את הקובץ `src/app/page.js`
2. מצא את השורה:
   ```javascript
   const APPS_SCRIPT_URL = "PASTE_YOUR_WEB_APP_URL_HERE";
   ```
3. החלף את `PASTE_YOUR_WEB_APP_URL_HERE` ב-URL שהעתקת בשלב 3
4. שמור את הקובץ

## שלב 5: בדיקה

1. הרץ את האתר: `npm run dev`
2. פתח http://localhost:3000
3. בחר מערך ושחקנים
4. לחץ "שלח הצבעה"
5. חזור ל-Google Sheet שלך - אמור להופיע שורה חדשה עם הנתונים!

## מה יישמר ב-Sheet?

כל הצבעה תישמר עם:
- **timestamp**: תאריך ושעה מדויקים
- **formation**: המערך שנבחר (למשל: "4-3-3")
- **picks_json**: רשימת כל ה-ID-ים של השחקנים שנבחרו (למשל: `["gk_eliasi","def_asante",...]`)
- **userAgent**: דפדפן ומכשיר

## טיפים

- **אם שינית קוד ב-Apps Script**: תצטרך ליצור deployment חדש:
  - Deploy → Manage deployments → לחץ על ה-3 נקודות → Edit → New version → Deploy
- **אם יש שגיאה**: בדוק את ה-Console בדפדפן (F12) לראות מה השגיאה
- **אם התוצאות לא מגיעות**: ודא שה-URL נכון ושההרשאות מוגדרות ל-"Anyone"

## דוגמה לנתונים שיישמרו

```
timestamp: 2025-01-15T10:30:00.000Z
formation: 4-3-3
picks_json: ["gk_eliasi","def_asante","def_baltaxa","def_cohen","def_revivo","mid_biton","mid_peretz","mid_hadida","att_atzili","att_haziza","att_turgeman"]
userAgent: Mozilla/5.0...
```

**טיפ**: כדי לראות את הנתונים בפורמט קריא יותר, תוכל להשתמש בפונקציה `JSON.parse()` ב-Google Sheets או ליצור נוסחאות שמפרקות את ה-JSON.

## בעיות נפוצות

**שגיאה: "Missing formation/picks"**
- ודא שבחרת מערך ושחקנים לפני השליחה

**שגיאה: "Script function not found"**
- ודא שהפונקציה נקראת `doPost` בדיוק

**שגיאה: "Access denied"**
- ודא שההרשאות מוגדרות ל-"Anyone"

**הנתונים לא מופיעים ב-Sheet**
- בדוק שה-URL נכון
- ודא שהכותרות בשורה הראשונה נכונות
- בדוק את ה-Console בדפדפן לשגיאות
