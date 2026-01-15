# 🔗 מהו APPS_SCRIPT_URL ואיך להשיג אותו?

## מה זה APPS_SCRIPT_URL?

`APPS_SCRIPT_URL` הוא ה-URL של ה-Google Apps Script Web App שלך. זה הכתובת שמקבלת את ההצבעות מהאתר ושומרת אותן ב-Google Sheets.

**דוגמה ל-URL:**
```
https://script.google.com/macros/s/AKfycbzlOj8DCB5W4HZjWH4hr5PxnniRJjiDJA7mYIcymqCHqKf6QClSeUopQfog7X10pdIwvQ/exec
```

---

## 📋 איך להשיג את ה-URL? (צעד אחר צעד)

### שלב 1: צור Google Sheet

1. לך ל: https://sheets.google.com
2. לחץ **Blank** ליצירת Sheet חדש
3. בשורה הראשונה, הוסף כותרות:
   ```
   timestamp | formation | picks_json | userAgent
   ```

### שלב 2: פתח Apps Script

1. ב-Google Sheet, לחץ על **Extensions** (תוספות)
2. בחר **Apps Script**
3. יפתח חלון חדש עם עורך קוד

### שלב 3: הדבק את הקוד

1. פתח את הקובץ `apps-script-code.js` מהפרויקט שלך
2. העתק את כל הקוד
3. הדבק ב-Apps Script (מחליף את הקוד הקיים)
4. לחץ **Save** (Ctrl+S) או לחץ על האייקון 💾

### שלב 4: פרסם כ-Web App

1. לחץ על **Deploy** (פריסה) → **New deployment** (פריסה חדשה)
2. לחץ על האייקון ⚙️ ליד "Select type"
3. בחר **Web app**
4. מלא את הפרטים:
   - **Description**: `TOTY Vote Handler` (או כל שם שתרצה)
   - **Execute as**: בחר **Me** (אני)
   - **Who has access**: בחר **Anyone** (כל אחד)
5. לחץ **Deploy**

### שלב 5: קבל את ה-URL

1. יופיע חלון עם ה-URL
2. **העתק את ה-URL** - זה ה-`APPS_SCRIPT_URL` שלך!
3. שמור אותו במקום בטוח

**דוגמה למה שתראה:**
```
Web app URL:
https://script.google.com/macros/s/AKfycbzlOj8DCB5W4HZjWH4hr5PxnniRJjiDJA7mYIcymqCHqKf6QClSeUopQfog7X10pdIwvQ/exec
```

---

## ⚙️ איפה להשתמש ב-APPS_SCRIPT_URL?

### 1. ב-Vercel (לפריסה):

1. לך ל-Vercel → Project → Settings → Environment Variables
2. לחץ **Add New**
3. מלא:
   - **Name**: `APPS_SCRIPT_URL`
   - **Value**: הדבק את ה-URL שהעתקת
   - **Environments**: בחר את כל האפשרויות (Production, Preview, Development)
4. לחץ **Save**

### 2. לבדיקה מקומית (אופציונלי):

צור קובץ `.env.local` בתיקיית הפרויקט:
```
APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

**הערה**: `.env.local` לא נשמר ב-Git (כבר ב-`.gitignore`)

---

## ✅ איך לבדוק שהכל עובד?

1. פתח את ה-URL של Apps Script בדפדפן
2. אם תראה `{"ok":false,"error":"Missing formation/picks"}` - זה טוב! זה אומר שה-API עובד
3. אם תראה שגיאה אחרת, בדוק את הקוד ב-Apps Script

---

## 🔄 אם שינית את הקוד ב-Apps Script:

אם שינית משהו בקוד, תצטרך ליצור deployment חדש:

1. Apps Script → **Deploy** → **Manage deployments**
2. לחץ על ה-3 נקודות ליד ה-Deployment הקיים
3. לחץ **Edit**
4. לחץ **New version**
5. לחץ **Deploy**
6. **העתק את ה-URL החדש** (אם השתנה)

---

## ⚠️ חשוב לדעת:

1. **ה-URL נשאר זהה** בדרך כלל גם אחרי עדכונים
2. **אל תשתף את ה-URL** בפומבי - הוא מאפשר לשלוח נתונים ל-Sheet שלך
3. **שמור את ה-URL** במקום בטוח - תצטרך אותו ב-Vercel
4. **זה לא Repository URL!** - זה רק ל-Environment Variable ב-Vercel

---

## 🆘 בעיות נפוצות:

### "Script function not found: doGet"
- זה נורמלי! ה-API משתמש ב-`doPost`, לא `doGet`
- פשוט התעלם מהשגיאה הזו

### "Authorization required"
- ודא שבחרת **"Anyone"** ב-"Who has access"
- צור deployment חדש

### ה-URL לא עובד
- ודא שהעתקת את כל ה-URL (כולל `/exec` בסוף)
- ודא שיצרת deployment (לא רק שמרת את הקוד)

---

## 📝 סיכום:

1. ✅ צור Google Sheet
2. ✅ פתח Apps Script
3. ✅ הדבק את הקוד מ-`apps-script-code.js`
4. ✅ Deploy → New deployment → Web app
5. ✅ העתק את ה-URL
6. ✅ הדבק ב-Vercel כ-Environment Variable

**זהו!** עכשיו יש לך את ה-`APPS_SCRIPT_URL` שלך! 🎉
