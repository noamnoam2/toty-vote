# 📤 איך להעלות קבצים ל-GitHub

## הבעיה:
הריפו ב-GitHub ריק - צריך להעלות את הקבצים.

## ✅ פתרון מהיר:

### שלב 1: ודא שיש לך Repository ב-GitHub

1. לך ל: https://github.com/new
2. צור Repository חדש (או השתמש בקיים)
3. **אל תסמן** "Add a README file" או "Add .gitignore"
4. לחץ **Create repository**

### שלב 2: העלה את הקבצים

פתח **PowerShell** או **CMD** בתיקיית הפרויקט (`C:\TOTY`) והרץ:

```bash
# הוסף את כל הקבצים
git add .

# צור commit
git commit -m "Initial commit - TOTY voting app"

# אם עדיין לא הוספת remote, הוסף אותו:
# (החלף YOUR_USERNAME ו-YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# אם כבר יש remote, עדכן אותו:
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# דחוף ל-GitHub
git push -u origin main
```

### שלב 3: אם יש שגיאות

#### שגיאה: "remote origin already exists"
```bash
# הסר את ה-remote הישן
git remote remove origin

# הוסף מחדש
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# דחוף
git push -u origin main
```

#### שגיאה: "failed to push some refs"
```bash
# משוך את השינויים מה-GitHub (אם יש)
git pull origin main --allow-unrelated-histories

# דחוף שוב
git push -u origin main
```

#### שגיאה: "authentication failed"
1. GitHub דורש Personal Access Token
2. לך ל: https://github.com/settings/tokens
3. לחץ **Generate new token (classic)**
4. בחר **repo** (כל ההרשאות)
5. העתק את ה-Token
6. כשתדחוף, השתמש ב-Token במקום סיסמה

---

## ✅ איך לבדוק שהכל עבד:

1. לך ל-GitHub → Repository שלך
2. אתה אמור לראות את כל הקבצים:
   - `package.json`
   - `src/`
   - `public/`
   - וכו'

---

## 📝 סיכום:

```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

**זהו!** עכשיו ה-Repository לא ריק! 🎉
