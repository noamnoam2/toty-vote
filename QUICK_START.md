# הוראות התחלה מהירה

## 1. התקן תלויות
```bash
npm install
```

## 2. הוסף תמונות שחקנים
- צור תיקייה `public/cards/`
- הוסף תמונות שחקנים (player1.png, player2.png, וכו')
- עדכן את `src/data/players.js` עם השמות והנתיבים הנכונים

## 3. הגדר Google Apps Script

### א. צור Google Sheet
1. פתח [Google Sheets](https://sheets.google.com)
2. צור Sheet חדש
3. בשורה 1, הוסף כותרות:
   ```
   timestamp | ip | userAgent | formation | picks_json
   ```

### ב. צור Apps Script
1. ב-Sheet: לחץ על **Extensions** → **Apps Script**
2. פתח את הקובץ `apps-script-code.js` בפרויקט הזה
3. העתק את כל הקוד והדבק ב-Apps Script
4. לחץ **Save** (Ctrl+S)

### ג. פרסם את ה-API
1. לחץ על **Deploy** → **New deployment**
2. לחץ על האייקון ⚙️ ליד "Select type" → בחר **Web app**
3. הגדר:
   - **Execute as**: Me
   - **Who has access**: Anyone
4. לחץ **Deploy**
5. **העתק את ה-URL** שמופיע

### ד. עדכן את ה-URL בקוד
1. פתח `src/app/page.js`
2. מצא את השורה: `const APPS_SCRIPT_URL = "PASTE_YOUR_WEB_APP_URL_HERE";`
3. החלף את `PASTE_YOUR_WEB_APP_URL_HERE` ב-URL שקיבלת

## 4. הרץ את הפרויקט
```bash
npm run dev
```

פתח [http://localhost:3000](http://localhost:3000)

## 5. פריסה ב-Vercel (אופציונלי)

1. העלה את הקוד ל-GitHub
2. ב-[Vercel](https://vercel.com):
   - לחץ **New Project**
   - בחר את הריפו שלך
   - לחץ **Deploy**

**הערה**: ודא שעדכנת את `APPS_SCRIPT_URL` לפני הפריסה!
