# TOTY Voting System

אתר הצבעה עם Drag & Drop לפריסת שחקנים במגרש, עם שמירת תוצאות ב-Google Sheets.

## התקנה

1. התקן תלויות:
```bash
npm install
```

2. הוסף תמונות שחקנים:
   - צור תיקייה `public/cards/`
   - הוסף תמונות שחקנים (player1.png, player2.png, וכו')
   - עדכן את `src/data/players.js` עם השמות והנתיבים הנכונים

3. הגדר Google Apps Script:
   - עיין למטה בסעיף "הגדרת Google Sheets + Apps Script"

4. עדכן את ה-URL של Apps Script:
   - פתח `src/app/page.js`
   - החלף את `PASTE_YOUR_WEB_APP_URL_HERE` ב-URL שקיבלת מ-Apps Script

5. הרץ את הפרויקט:
```bash
npm run dev
```

פתח [http://localhost:3000](http://localhost:3000)

## הגדרת Google Sheets + Apps Script

### שלב 1: צור Google Sheet

1. פתח [Google Sheets](https://sheets.google.com)
2. צור Sheet חדש
3. בשורה 1, הוסף כותרות:
   ```
   timestamp | ip | userAgent | formation | picks_json
   ```

### שלב 2: צור Apps Script

1. ב-Sheet: לחץ על **Extensions** → **Apps Script**
2. הדבק את הקוד הבא:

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
    const ip = (e && e.parameter && e.parameter.ip) ? e.parameter.ip : ""; // optional
    const userAgent = (body.userAgent || "");

    sheet.appendRow([
      ts.toISOString(),
      ip,
      userAgent,
      body.formation,
      JSON.stringify(body.picks)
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

3. לחץ על **Save** (Ctrl+S)
4. תן שם לפרויקט (למשל "TOTY Vote Handler")

### שלב 3: פרסם את ה-API

1. לחץ על **Deploy** → **New deployment**
2. לחץ על האייקון ⚙️ ליד "Select type" → בחר **Web app**
3. הגדר:
   - **Execute as**: Me
   - **Who has access**: Anyone
4. לחץ **Deploy**
5. **העתק את ה-URL** שמופיע (זה ה-Web App URL)
6. הדבק אותו ב-`src/app/page.js` במקום `PASTE_YOUR_WEB_APP_URL_HERE`

**הערה**: אם תשנה את הקוד ב-Apps Script, תצטרך ליצור deployment חדש (Deploy → Manage deployments → Edit → New version → Deploy)

## 🌐 פריסה לדומיין אמיתי בחינם

### ⚡ פריסה מהירה (5 דקות):
ראה [QUICK_DEPLOY.md](./QUICK_DEPLOY.md)

### 📖 מדריך מפורט:
ראה [PRODUCTION_DEPLOY.md](./PRODUCTION_DEPLOY.md)

### 🚀 סיכום מהיר:

1. **העלה ל-GitHub:**
```bash
git init
git add .
git commit -m "TOTY vote"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

2. **פרוס ב-[Vercel](https://vercel.com):**
   - Sign Up עם GitHub
   - Add New Project → בחר את ה-Repo
   - **הוסף Environment Variable**: `APPS_SCRIPT_URL` = ה-URL של Apps Script
   - Deploy

3. **קבל דומיין חינמי**: `https://your-project.vercel.app` ✅

**הכל חינמי!** - Vercel נותן דומיין, HTTPS, ופריסה אוטומטית.

## מבנה הפרויקט

```
toty-vote/
├── public/
│   └── cards/          # תמונות שחקנים (player1.png, player2.png, ...)
├── src/
│   ├── app/
│   │   ├── page.js     # עמוד ההצבעה הראשי
│   │   └── layout.js   # Layout בסיסי
│   └── data/
│       └── players.js   # רשימת שחקנים
├── package.json
└── README.md
```

## התאמה אישית

- **שינוי מערך**: ערוך את `SLOTS` ו-`SLOT_POS` ב-`src/app/page.js`
- **הוספת שחקנים**: עדכן את `PLAYERS` ב-`src/data/players.js`
- **עיצוב**: ערוך את ה-styles ב-`src/app/page.js`

## רישיון

חופשי לשימוש.
