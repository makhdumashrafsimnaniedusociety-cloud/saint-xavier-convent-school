# 🚀 SAINT XAVIER CONVENT SCHOOL ERP

# DEPLOYMENT GUIDE (SAFE VERSION)

## Overview

यह guide Saint Xavier Convent School ERP को Local Development से Firebase Hosting तक deploy करने के लिए है।

---

# STEP 1: Install Requirements

## Node.js Check

```bash
node -v
npm -v
```

## Firebase CLI Install

```bash
npm install -g firebase-tools
```

## Login Firebase

```bash
firebase login
```

---

# STEP 2: Install Project Dependencies

```bash
npm install
```

---

# STEP 3: Environment Setup

Project Root में `.env.local` file बनाएं।

Example:

```env
VITE_FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID

VITE_API_BASE_URL=http://localhost:5000/api

JWT_SECRET=YOUR_SECRET_KEY
JWT_REFRESH_SECRET=YOUR_REFRESH_SECRET_KEY
```

⚠️ Never upload `.env.local` to GitHub.

---

# STEP 4: Verify .gitignore

Ensure these entries exist:

```gitignore
node_modules
dist
.env
.env.local
.env.production
```

---

# STEP 5: Run Project Locally

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

Verify:

* Homepage loads
* Login works
* Dashboard works
* Firebase connection works

---

# STEP 6: Build Project

```bash
npm run build
```

Successful build should create:

```text
dist/
```

---

# STEP 7: Firebase Configuration

Check:

## firebase.json

```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

---

# STEP 8: Deploy to Firebase

```bash
firebase deploy --only hosting
```

---

# STEP 9: Verify Live Website

Firebase will generate a URL similar to:

```text
https://your-project-id.web.app
```

Test:

* Home Page
* Student Dashboard
* Parent Dashboard
* Teacher Dashboard
* Digital Library
* Admission Form

---

# STEP 10: GitHub Upload

Initialize Git:

```bash
git init
git add .
git commit -m "Initial Commit"
```

Connect Repository:

```bash
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

---

# Security Checklist

Before Push:

* Remove API Keys from documentation
* Remove passwords from code
* Never upload .env.local
* Never upload service-account keys
* Use placeholders in examples

---

# Useful Commands

## Start Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Preview Build

```bash
npm run preview
```

## Firebase Deploy

```bash
firebase deploy --only hosting
```

## Check Git Status

```bash
git status
```

---

# Project Structure

```text
SAINT-XAVIER-CONVENT-SCHOOL
│
├── src/
├── public/
├── server/
├── firebase.json
├── .firebaserc
├── package.json
├── README.md
├── .env.local
└── vite.config.ts
```

---

# Final Checklist

[ ] npm install completed

[ ] .env.local configured

[ ] Firebase login completed

[ ] Project runs locally

[ ] Build successful

[ ] GitHub repository connected

[ ] Firebase deploy successful

[ ] Website verified

---

# Saint Xavier Convent School ERP

Version: 1.0.0

Built with:

* React
* TypeScript
* Vite
* Firebase
* Node.js

Maintained by:
Makhdum Ashraf Simnani Education Society
