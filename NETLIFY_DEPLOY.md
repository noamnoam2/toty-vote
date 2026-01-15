# 🚀 פריסה ב-Netlify - מדריך

## מה נוצר:

1. **`netlify/functions/vote.js`** - Netlify Function שמשמש כפרוקסי ל-Google Apps Script
2. **`netlify.toml`** - קובץ תצורה של Netlify
3. **עדכון ב-`src/app/page.js`** - שימוש ב-Netlify Function בפריסה, Next.js API route בפיתוח מקומי

## 📋 שלבים לפריסה:

### 1. העלה את הקוד ל-GitHub

```bash
git add .
git commit -m "Add Netlify Function support"
git push
```

### 2. פרוס ב-Netlify

1. לך ל: https://app.netlify.com
2. לחץ **Add new site** → **Import an existing project**
3. בחר **GitHub** והרשא גישה
4. בחר את ה-Repository `noamnoam2/toty-vote`
5. לחץ **Deploy site**

### 3. הגדר Environment Variable

**חשוב מאוד!** לפני שהפריסה מסתיימת:

1. ב-Netlify → Site settings → Environment variables
2. לחץ **Add variable**
3. מלא:
   - **Key**: `APPS_SCRIPT_URL`
   - **Value**: ה-URL של Google Apps Script שלך
   - **Scopes**: בחר **All scopes** (Production, Deploy previews, Branch deploys)
4. לחץ **Save**

### 4. Redeploy

אם הוספת את ה-Environment Variable אחרי הפריסה:

1. Netlify → Deploys
2. לחץ על ה-3 נקודות ליד ה-Deployment
3. לחץ **Trigger deploy** → **Clear cache and deploy site**

## ✅ איך זה עובד:

- **בפיתוח מקומי** (`localhost`): משתמש ב-`/api/vote` (Next.js API route)
- **ב-Netlify**: משתמש ב-`/.netlify/functions/vote` (Netlify Function)

הקוד ב-`src/app/page.js` בודק אוטומטית את ה-hostname ומשתמש ב-Function הנכון.

## 🔍 בדיקה:

1. פתח את ה-URL של Netlify
2. פתח את ה-Console (F12)
3. נסה להצביע
4. בדוק שההצבעה נשלחת בהצלחה

## 📝 הערות:

- ה-Next.js API route (`src/app/api/vote/route.js`) נשאר במקום - לא נמחק
- Netlify Function עובד רק ב-Netlify
- Next.js API route עובד רק בפיתוח מקומי וב-Vercel

---

**הדומיין שלך יהיה:** `https://your-site-name.netlify.app` 🎉
