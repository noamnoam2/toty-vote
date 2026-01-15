# 🚀 פריסה לדומיין אמיתי בחינם - מדריך מפורט

מדריך זה יעזור לך לפרוס את האתר שלך ל-Vercel ולקבל דומיין חינמי (למשל: `your-site.vercel.app`)

## ✅ מה תקבל:

- **דומיין חינמי**: `your-project-name.vercel.app`
- **HTTPS אוטומטי**: האתר יעבוד עם HTTPS
- **פריסה אוטומטית**: כל שינוי ב-GitHub יפורס אוטומטית
- **חינמי לחלוטין** (עד 100GB bandwidth בחודש)

---

## 📋 שלב 1: הכנת Google Apps Script

1. פתח את ה-Google Sheet שלך
2. לחץ על **Extensions** → **Apps Script**
3. העתק את כל הקוד מ-`apps-script-code.js` והדבק ב-Apps Script
4. לחץ **Save** (Ctrl+S)
5. לחץ **Deploy** → **New deployment**
6. בחר **Web app**
7. הגדר:
   - **Execute as**: Me
   - **Who has access**: Anyone
8. לחץ **Deploy**
9. **העתק את ה-URL** שמופיע (זה חשוב! שמור אותו)

---

## 📦 שלב 2: העלאה ל-GitHub

### א. התקן Git (אם עדיין לא מותקן)

הורד מ: https://git-scm.com/download/win

### ב. צור Repository ב-GitHub

1. לך ל: https://github.com/new
2. מלא:
   - **Repository name**: `toty-voting` (או כל שם שתרצה)
   - בחר **Public** או **Private**
3. לחץ **Create repository**

### ג. העלה את הקוד

פתח **PowerShell** או **CMD** בתיקיית הפרויקט (`C:\TOTY`) והרץ:

```bash
# בדוק אם יש כבר git
git status

# אם לא, אתחל git
git init

# הוסף את כל הקבצים
git add .

# צור commit ראשון
git commit -m "Initial commit - TOTY voting app"

# שנה את שם ה-branch ל-main
git branch -M main

# הוסף את ה-remote (החלף YOUR_USERNAME ו-YOUR_REPO_NAME)
# ⚠️ חשוב: זה ה-Repository URL מה-GitHub, לא ה-Apps Script URL!
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# העלה ל-GitHub
git push -u origin main
```

**הערה**: 
- אם זה הפעם הראשונה, GitHub יבקש ממך להתחבר
- **Repository URL** נראה כך: `https://github.com/username/repo-name.git`
- **זה לא** ה-Apps Script URL!

---

## 🌐 שלב 3: פריסה ב-Vercel

### א. הרשמה ל-Vercel

1. לך ל: https://vercel.com
2. לחץ **Sign Up**
3. בחר **Continue with GitHub** (הכי קל)
4. אשר את ההרשאות

### ב. ייבוא הפרויקט

1. ב-Vercel, לחץ **Add New Project**
2. בחר את ה-Repository שיצרת ב-GitHub
   - **חשוב**: זה ה-Repository URL מה-GitHub (למשל: `https://github.com/username/repo-name`)
   - **לא** ה-Apps Script URL!
3. לחץ **Import**

### ג. הגדרת Environment Variable

**חשוב מאוד!** לפני שאתה לוחץ Deploy:

1. לחץ על **Environment Variables**
2. לחץ **Add New**
3. מלא:
   - **Name**: `APPS_SCRIPT_URL`
   - **Value**: הדבק את ה-URL של Google Apps Script מהשלב הראשון
   - **Environments**: בחר את כל האפשרויות (Production, Preview, Development)
4. לחץ **Save**

### ד. פריסה

1. חזור למסך ההגדרות
2. ודא ש:
   - **Framework Preset**: Next.js (אוטומטי)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
3. לחץ **Deploy**

### ה. המתן לפריסה

- הפריסה לוקחת 1-3 דקות
- תראה progress bar
- כשזה מסתיים, תראה ✅ **Success**

---

## 🎉 שלב 4: קבלת הדומיין

לאחר שהפריסה הצליחה:

1. Vercel ייתן לך URL כמו: `https://your-project-name.vercel.app`
2. לחץ על ה-URL או העתק אותו
3. פתח בדפדפן - האתר שלך חי!

---

## ✅ בדיקה

1. פתח את ה-URL שקיבלת
2. בחר מערך
3. בחר 11 שחקנים
4. לחץ "שלח הצבעה"
5. בדוק ב-Google Sheet שההצבעה נשמרה

---

## 🔧 פתרון בעיות

### הפריסה נכשלה?

1. בדוק את ה-Logs ב-Vercel:
   - לך ל-Deployments
   - לחץ על ה-Deployment הכושל
   - קרא את ה-Error

2. בדוק ש-`APPS_SCRIPT_URL` מוגדר נכון:
   - Settings → Environment Variables
   - ודא שה-URL נכון

### ההצבעות לא נשמרות?

1. בדוק את ה-Function Logs:
   - Vercel → Project → Functions
   - לחץ על `/api/vote`
   - בדוק אם יש שגיאות

2. בדוק את Apps Script:
   - Apps Script → View → Executions
   - בדוק אם יש שגיאות

### רוצה לשנות משהו בקוד?

1. ערוך את הקבצים
2. ב-PowerShell:
```bash
git add .
git commit -m "תיאור השינוי"
git push
```
3. Vercel יפרס אוטומטית!

---

## 🌍 דומיין מותאם אישית (אופציונלי)

אם יש לך דומיין משלך (למשל: `mysite.com`):

1. ב-Vercel → Project → Settings → Domains
2. לחץ **Add Domain**
3. הזן את הדומיין שלך
4. עקוב אחר ההוראות להגדרת DNS

**הערה**: Vercel נותן דומיין חינמי `*.vercel.app` - אין צורך בדומיין מותאם!

---

## 📝 סיכום

✅ **מה יש לך עכשיו:**
- אתר חי על דומיין אמיתי
- HTTPS אוטומטי
- פריסה אוטומטית מ-GitHub
- הכל חינמי!

**הדומיין שלך**: `https://your-project-name.vercel.app`

---

## 💡 טיפים

- כל push ל-GitHub יפרס אוטומטית
- Vercel נותן לך analytics חינמיים
- אפשר להוסיף custom domain בחינם
- יש לך preview URLs לכל commit

**בהצלחה! 🎉**
