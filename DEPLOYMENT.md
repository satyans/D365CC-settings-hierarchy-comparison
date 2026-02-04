# Deployment Guide - D365 Contact Center Settings Comparison

This guide explains how to share this web application with your team.

## Option 1: GitHub Pages (Free, Public)

### Steps:
1. Create a GitHub account at https://github.com
2. Create a new repository (e.g., "d365-settings-comparison")
3. Upload all files from this folder
4. Go to Settings > Pages
5. Select "main" branch as source
6. Save and wait a few minutes
7. Your site will be live at: `https://[your-username].github.io/[repo-name]/`

### Using Git Commands:
```bash
cd "C:\Users\satyans\Claude workspace\d365-settings-comparison"
git init
git add .
git commit -m "Initial commit: D365 Contact Center comparison tool"
git branch -M main
git remote add origin https://github.com/[your-username]/[repo-name].git
git push -u origin main
```

**Pros:** Free, easy, automatic updates, custom domain support
**Cons:** Public (anyone with the link can access)

---

## Option 2: Azure Static Web Apps (Microsoft Integration)

### Steps:
1. Sign in to Azure Portal: https://portal.azure.com
2. Create new resource > Static Web App
3. Connect your GitHub repo OR upload files directly
4. Deploy in seconds
5. Share the URL with your team

**Pros:** Microsoft environment, authentication support, staging environments
**Cons:** Requires Azure account

---

## Option 3: SharePoint (Internal Company Sharing)

### Steps:
1. Go to your SharePoint site
2. Create a new document library or folder
3. Upload all 3 files:
   - index.html
   - styles.css
   - script.js
   - README.md
4. Share the index.html link with your team

**Note:** SharePoint may block JavaScript execution. If so, use Site Assets library.

**Pros:** Internal to company, integrated with Microsoft 365
**Cons:** May require IT permissions

---

## Option 4: Network Drive / File Share (Simplest)

### Steps:
1. Copy the entire `d365-settings-comparison` folder
2. Place it on a shared network drive (e.g., `\\company\shared\tools\`)
3. Share the path: `\\company\shared\tools\d365-settings-comparison\index.html`
4. Team members double-click `index.html` to open in browser

**Pros:** No internet required, no hosting needed, immediate access
**Cons:** Requires network drive access, not web-based

---

## Option 5: Netlify (Free, Easy Drag & Drop)

### Steps:
1. Go to https://netlify.com
2. Sign up (free account)
3. Drag and drop the `d365-settings-comparison` folder
4. Get instant URL like: `https://d365-comparison-abc123.netlify.app`
5. Share with team

**Pros:** Super easy, free, custom domain support, HTTPS
**Cons:** None for basic usage

---

## Option 6: Email / ZIP File (Quick Share)

### Steps:
1. Right-click the `d365-settings-comparison` folder
2. Send to > Compressed (zipped) folder
3. Email the ZIP file to your teammates
4. They extract and open `index.html` in any browser

**Pros:** Works offline, no hosting needed, simple
**Cons:** No automatic updates, must re-send if you make changes

---

## Option 7: Python Simple HTTP Server (Local Network)

### Steps:
1. Open PowerShell in the folder
2. Run: `python -m http.server 8080`
3. Share your IP: `http://[your-ip-address]:8080`
4. Teammates on same network can access

**Pros:** Quick for testing, no account needed
**Cons:** Requires Python, only works while your PC is on

---

## Recommended Approach

**For Public/External Sharing:**
- Use **GitHub Pages** or **Netlify** (both free and easy)

**For Internal Company Use:**
- Use **SharePoint** (if you have Microsoft 365) or **Azure Static Web Apps**

**For Quick Team Demo:**
- Use **Network Drive** or **Email ZIP file**

---

## Files to Include

Make sure to share all these files:
- ✅ `index.html` - Main application
- ✅ `styles.css` - Fluent Design styling
- ✅ `script.js` - Application logic and data
- ✅ `README.md` - Documentation
- ✅ `DEPLOYMENT.md` - This guide

---

## Custom Domain (Optional)

If you want a custom domain like `d365tools.yourcompany.com`:
1. Purchase domain from any registrar
2. Use with GitHub Pages, Netlify, or Azure Static Web Apps
3. Configure DNS settings
4. Enable HTTPS (automatic on most platforms)

---

## Need Help?

- GitHub Pages: https://pages.github.com
- Netlify: https://docs.netlify.com
- Azure Static Web Apps: https://learn.microsoft.com/azure/static-web-apps
