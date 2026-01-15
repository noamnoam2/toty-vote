# ⚠️ טעויות נפוצות ופתרונות

## 🔴 שגיאה: "Invalid repository URL"

### הבעיה:
מנסים להשתמש ב-Apps Script URL במקום Repository URL.

### מה קורה:
```
❌ שגוי: https://script.google.com/macros/s/.../exec
✅ נכון: https://github.com/username/repo-name.git
```

### הפתרון:

**ב-Vercel - Import Project:**
- השתמש ב-Repository URL מה-GitHub
- **לא** ב-Apps Script URL

**Apps Script URL משמש ל:**
- Environment Variable ב-Vercel (אחרי שייבוא הפרויקט)
- **לא** ל-Repository URL!

---

## 🔴 שגיאה: "Script function not found: doGet"

### הבעיה:
פותחים את ה-Apps Script URL בדפדפן ורואים שגיאה.

### זה נורמלי! ✅
- ה-API משתמש ב-`doPost`, לא `doGet`
- אם אתה רואה את השגיאה הזו, זה אומר שה-URL עובד!
- זה לא בעיה - פשוט התעלם מזה

### איך לבדוק שהכל עובד:
1. פתח את ה-URL בדפדפן
2. אם אתה רואה: `{"ok":false,"error":"Missing formation/picks"}` - **זה מעולה!**
3. זה אומר שה-API עובד ומחכה לנתונים

---

## 🔴 שגיאה: "APPS_SCRIPT_URL is not set"

### הבעיה:
האתר לא מצליח לשלוח הצבעות.

### הפתרון:

1. **ב-Vercel:**
   - לך ל: Project → Settings → Environment Variables
   - ודא שיש משתנה בשם `APPS_SCRIPT_URL`
   - ודא שה-Value הוא ה-URL הנכון של Apps Script

2. **אם אין:**
   - לחץ **Add New**
   - Name: `APPS_SCRIPT_URL`
   - Value: ה-URL של Apps Script
   - Environments: בחר הכל
   - Save

3. **אם יש אבל לא עובד:**
   - ודא שהעתקת את כל ה-URL (כולל `/exec` בסוף)
   - ודא שיצרת deployment ב-Apps Script
   - צור deployment חדש ב-Vercel

---

## 🔴 שגיאה: "Repository not found"

### הבעיה:
Vercel לא מוצא את ה-Repository.

### הפתרון:

1. **ודא שה-Repository קיים:**
   - לך ל-GitHub
   - ודא שה-Repository קיים וציבורי (או שיש לך גישה)

2. **ודא שה-URL נכון:**
   ```
   ✅ נכון: https://github.com/username/repo-name
   ❌ שגוי: https://github.com/username/repo-name.git (ב-Vercel לא צריך .git)
   ```

3. **ודא שהרשאות נכונות:**
   - Vercel צריך גישה ל-GitHub
   - אשר את ההרשאות ב-Vercel

---

## 🔴 שגיאה: "Build failed"

### הבעיה:
הפריסה נכשלת.

### הפתרון:

1. **בדוק את ה-Logs:**
   - Vercel → Deployments → לחץ על ה-Deployment הכושל
   - קרא את ה-Error

2. **בעיות נפוצות:**
   - חסרות dependencies → ודא ש-`package.json` מעודכן
   - שגיאות syntax → הרץ `npm run build` מקומית
   - Environment Variables חסרים → הוסף את `APPS_SCRIPT_URL`

---

## 📝 סיכום - מה היכן:

| מה | איפה | דוגמה |
|---|---|---|
| **Repository URL** | GitHub → Import ב-Vercel | `https://github.com/user/repo` |
| **APPS_SCRIPT_URL** | Environment Variable ב-Vercel | `https://script.google.com/.../exec` |
| **Deployment URL** | Vercel נותן לך | `https://your-project.vercel.app` |

---

## ✅ Checklist לפני פריסה:

- [ ] יצרתי Repository ב-GitHub
- [ ] העליתי את הקוד ל-GitHub
- [ ] יצרתי Apps Script ו-Deployment
- [ ] העתקתי את ה-Apps Script URL
- [ ] ייבאתי את ה-Repository ל-Vercel (לא Apps Script URL!)
- [ ] הוספתי Environment Variable `APPS_SCRIPT_URL` ב-Vercel
- [ ] לחצתי Deploy

---

**זכור**: 
- **Repository URL** = מה-GitHub (לייבוא הפרויקט)
- **APPS_SCRIPT_URL** = מה-Google (ל-Environment Variable)
