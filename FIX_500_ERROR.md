# 🔧 פתרון שגיאה 500 ב-/api/vote

## הבעיה:
```
Failed to load resource: the server responded with a status of 500
/api/vote
```

## הסיבות האפשריות:

### 1. APPS_SCRIPT_URL לא מוגדר ב-Vercel

**פתרון:**
1. לך ל-Vercel → Project → Settings → Environment Variables
2. ודא שיש משתנה בשם `APPS_SCRIPT_URL`
3. ודא שה-Value הוא ה-URL הנכון של Apps Script
4. ודא שבחרת את כל ה-Environments (Production, Preview, Development)
5. לחץ **Save**

### 2. צריך ליצור Redeploy

אם הוספת את ה-Environment Variable אחרי שהפריסה כבר רצה:

1. לך ל-Vercel → Project → Deployments
2. לחץ על ה-3 נקודות ליד ה-Deployment האחרון
3. לחץ **Redeploy**
4. המתן שהפריסה תסתיים

### 3. ה-URL של Apps Script לא נכון

**בדוק:**
1. פתח את ה-URL של Apps Script בדפדפן
2. אם אתה רואה: `{"ok":false,"error":"Missing formation/picks"}` - זה טוב!
3. אם אתה רואה שגיאה אחרת, בדוק את הקוד ב-Apps Script

### 4. בדוק את ה-Logs ב-Vercel

1. לך ל-Vercel → Project → Functions
2. לחץ על `/api/vote`
3. בדוק את ה-Logs - תראה את השגיאה המדויקת

---

## ✅ צעדים לפתרון:

1. **ודא ש-APPS_SCRIPT_URL מוגדר:**
   - Vercel → Settings → Environment Variables
   - Name: `APPS_SCRIPT_URL`
   - Value: ה-URL של Apps Script

2. **צור Redeploy:**
   - Deployments → 3 נקודות → Redeploy

3. **בדוק את ה-Logs:**
   - Functions → `/api/vote` → Logs
   - תראה את השגיאה המדויקת

---

## 🔍 איך לבדוק שהכל עובד:

1. פתח את ה-URL של האתר ב-Vercel
2. פתח את ה-Console (F12)
3. נסה להצביע
4. אם יש שגיאה, תראה אותה ב-Console

---

## 💡 טיפ:

אם הוספת Environment Variable, **תמיד** צריך ליצור Redeploy כדי שהשינוי ייכנס לתוקף!
