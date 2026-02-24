# Quick Start Guide

## Upload to GitHub Manually

### Step 1: Initialize Git Repository

```bash
cd /app
git init
git add .
git commit -m "Initial commit: Karan Nachinolkar Portfolio"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `portfolio-website` (or any name you prefer)
3. Description: "Product Designer Portfolio - Karan Nachinolkar"
4. Choose Public or Private
5. **DO NOT** initialize with README (we already have one)
6. Click "Create repository"

### Step 3: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 4: Set Up Secrets (for deployment)

If deploying, add these secrets to your GitHub repository:
- `MONGO_URL`: Your MongoDB connection string
- `REACT_APP_BACKEND_URL`: Your backend API URL

---

## Deploy to Vercel (Frontend Only)

### Option 1: Via Vercel Dashboard
1. Go to https://vercel.com
2. Import your GitHub repository
3. Framework Preset: Create React App
4. Root Directory: `frontend`
5. Add Environment Variable: `REACT_APP_BACKEND_URL`
6. Deploy!

### Option 2: Via Vercel CLI
```bash
cd frontend
npm i -g vercel
vercel login
vercel
```

---

## Deploy Backend to Render

1. Go to https://render.com
2. New → Web Service
3. Connect your GitHub repository
4. Settings:
   - Name: `portfolio-backend`
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn server:app --host 0.0.0.0 --port $PORT`
5. Add Environment Variables:
   - `MONGO_URL`
   - `DB_NAME`
   - `CORS_ORIGINS`
6. Deploy!

---

## File Structure to Upload

Make sure to include:
```
✅ /frontend (entire folder)
✅ /backend (entire folder)
✅ README.md
✅ .gitignore
✅ QUICKSTART.md (this file)
```

**Exclude** (already in .gitignore):
```
❌ node_modules/
❌ __pycache__/
❌ .env files (keep these private)
❌ build/
❌ dist/
```

---

## Important Notes

1. **Never commit .env files** - They contain sensitive information
2. **Update environment variables** in your deployment platform
3. **MongoDB** - Use MongoDB Atlas for production
4. **CORS Settings** - Update CORS_ORIGINS in production to your frontend domain

---

## Need Help?

Contact: PDNachinolkar@gmail.com

Happy Coding! 🚀
