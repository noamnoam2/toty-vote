# Deployment Guide - Vercel

This guide will help you deploy the TOTY voting app to Vercel for free.

## Prerequisites

- A GitHub account
- A Google account (for Google Sheets & Apps Script)
- Your Google Apps Script Web App URL

## Step 1: Prepare Google Apps Script

1. Open your Google Sheet
2. Go to **Extensions** → **Apps Script**
3. Copy the code from `apps-script-code.js` into the Apps Script editor
4. Click **Save**
5. Click **Deploy** → **New deployment**
6. Select **Web app** as the type
7. Set:
   - **Execute as**: Me
   - **Who has access**: Anyone
8. Click **Deploy**
9. **Copy the Web App URL** (you'll need this for Step 4)

## Step 2: Push Code to GitHub

1. Initialize git (if not already done):
```bash
git init
```

2. Add all files:
```bash
git add .
```

3. Commit:
```bash
git commit -m "Initial commit - TOTY voting app"
```

4. Create a new repository on GitHub (https://github.com/new)

5. Push to GitHub:
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## Step 3: Deploy to Vercel

1. Go to [Vercel](https://vercel.com) and sign in (use GitHub to sign in)

2. Click **Add New Project**

3. Import your GitHub repository:
   - Select the repository you just created
   - Click **Import**

4. Configure the project:
   - **Framework Preset**: Next.js (should be auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. **Add Environment Variable**:
   - Click **Environment Variables**
   - Add a new variable:
     - **Name**: `APPS_SCRIPT_URL`
     - **Value**: Paste your Google Apps Script Web App URL from Step 1
     - **Environment**: Production, Preview, Development (select all)
   - Click **Save**

6. Click **Deploy**

7. Wait for deployment to complete (usually 1-2 minutes)

## Step 4: Test Your Deployment

1. Once deployed, Vercel will give you a URL like: `https://your-project.vercel.app`

2. Open the URL in your browser

3. Test the voting:
   - Select a formation
   - Select 11 players
   - Click "שלח הצבעה" (Submit Vote)
   - Check your Google Sheet to confirm the vote was saved

## Troubleshooting

### Votes not saving?

1. Check that `APPS_SCRIPT_URL` is set correctly in Vercel:
   - Go to your project on Vercel
   - Settings → Environment Variables
   - Verify the URL is correct

2. Check Vercel function logs:
   - Go to your project on Vercel
   - Click on the **Functions** tab
   - Check for any errors in `/api/vote`

3. Check Google Apps Script logs:
   - Open Apps Script editor
   - View → Executions
   - Check for any errors

### Build fails?

1. Make sure all dependencies are in `package.json`
2. Run `npm run build` locally to check for errors
3. Check Vercel build logs for specific errors

## Updating Your Deployment

After making code changes:

1. Push changes to GitHub:
```bash
git add .
git commit -m "Your commit message"
git push
```

2. Vercel will automatically redeploy (if auto-deploy is enabled)

3. Or manually trigger a redeploy:
   - Go to your project on Vercel
   - Click **Deployments**
   - Click the 3 dots on the latest deployment
   - Click **Redeploy**

## Custom Domain (Optional)

Vercel provides a free `*.vercel.app` domain. If you want a custom domain:

1. Go to your project on Vercel
2. Settings → Domains
3. Add your custom domain
4. Follow the DNS configuration instructions

## Notes

- The app uses environment variables to keep your Apps Script URL secret
- The client never sees the Apps Script URL directly
- All votes go through `/api/vote` which proxies to Google Apps Script
- Each user can only vote once (enforced by localStorage and server-side check)
