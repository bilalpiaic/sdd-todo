# 🚀 Vercel Deployment Guide

This guide covers deploying your FastAPI + Next.js Todo application to Vercel.

## 📋 Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **Vercel CLI** (optional): Install with `npm i -g vercel`
3. **Git Repository**: Your code should be pushed to GitHub (already done ✅)

## 🎯 Deployment Strategy

This project uses a **monorepo structure** with:
- **Frontend**: Next.js app in `/frontend` directory (deployed as main site)
- **Backend**: FastAPI app in `/backend` directory, exposed via `/api` serverless functions

**Important**: You need to configure Vercel to deploy the frontend from the `frontend` directory and set up the backend API endpoint.

## 🚀 Option 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Import Your Repository

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your GitHub account and find `bilalpiaic/sdd-todo`
4. Click **"Import"**

### Step 2: Configure Project Settings

**IMPORTANT - Configure these settings correctly:**

**Framework Preset**: Next.js

**Root Directory**: `frontend` ⚠️ **Must be set to "frontend"**

**Build & Output Settings**:
- Build Command: `npm run build` (default)
- Output Directory: `.next` (default)
- Install Command: `npm install` (default)

**Environment Variables** (click "Add" for each):
```
NEXT_PUBLIC_API_BASE_URL=/api
```

⚠️ **Critical**: Make sure "Root Directory" is set to `frontend`, not left empty!

### Step 3: Deploy

1. Click **"Deploy"**
2. Wait for the build to complete (2-3 minutes)
3. Your app will be live at `https://your-project.vercel.app`

### Step 4: Verify Backend API

After deployment, test the API:
```bash
curl https://your-project.vercel.app/api/todos/
```

If you get a 404 or error, see troubleshooting below.

## 🚀 Option 2: Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project root
vercel

# Follow the prompts:
# ? Set up and deploy "~/projects/fastapi-hello-world"? [Y/n] y
# ? Which scope do you want to deploy to? (Select your account)
# ? Link to existing project? [y/N] n
# ? What's your project's name? sdd-todo
# ? In which directory is your code located? ./

# Deploy to production
vercel --prod
```

## 🔧 Configuration Files Explained

### `vercel.json`
```json
{
  "buildCommand": "cd frontend && npm install && npm run build",
  "outputDirectory": "frontend/.next",
  "framework": "nextjs",
  "installCommand": "cd frontend && npm install"
}
```

This tells Vercel:
- Where to find the Next.js app
- How to build it
- What framework is being used

### `api/index.py`
```python
from backend.main import app
handler = app
```

This exposes the FastAPI app as a Vercel serverless function at `/api/*`

### `backend/requirements.txt`
Lists Python dependencies needed for the serverless function.

## 🌐 How It Works on Vercel

1. **Frontend** (`/frontend`):
   - Deployed as a Next.js application
   - Served at the root domain: `https://your-project.vercel.app`

2. **Backend** (`/api`):
   - FastAPI app runs as serverless functions
   - Available at: `https://your-project.vercel.app/api/*`
   - All backend routes automatically prefixed with `/api`

3. **API Routes**:
   - `https://your-project.vercel.app/api/todos/` → Get all todos
   - `https://your-project.vercel.app/api/todos/{id}` → Get/Update/Delete todo
   - `https://your-project.vercel.app/api/docs` → API documentation

## 🔐 Environment Variables

If you need custom environment variables:

1. Go to your project on Vercel dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add variables:
   - `NEXT_PUBLIC_API_BASE_URL` = `/api` (frontend can access backend)

## 📝 Important Notes

### Backend Limitations on Vercel

⚠️ **In-Memory Storage**: The current backend uses in-memory storage, which means:
- Data resets on each serverless function cold start
- Not suitable for production use
- Recommended: Migrate to a database (see below)

### Database Migration (Recommended for Production)

For production, use a persistent database:

1. **Vercel Postgres** (Recommended):
   ```bash
   vercel postgres create
   ```

2. **Supabase** (Free tier available):
   - Sign up at [supabase.com](https://supabase.com)
   - Create a project
   - Add connection string to Vercel environment variables

3. **MongoDB Atlas** (Free tier available):
   - Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas)
   - Create cluster
   - Add connection string to Vercel environment variables

## 🧪 Testing Your Deployment

After deployment:

```bash
# Test the frontend
curl https://your-project.vercel.app

# Test the backend API
curl https://your-project.vercel.app/api/todos/

# Test creating a todo
curl -X POST https://your-project.vercel.app/api/todos/ \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","description":"Testing Vercel deployment","status":"pending"}'
```

## 🔄 Continuous Deployment

Once deployed, Vercel automatically:
- ✅ Rebuilds on every push to `main` branch
- ✅ Creates preview deployments for pull requests
- ✅ Provides deployment URLs for each commit

## 🛠️ Troubleshooting

### Build Fails

**Issue**: Build fails with "Cannot find module"
**Solution**: Check that `frontend/package.json` has all dependencies

**Issue**: Python dependencies fail
**Solution**: Ensure `backend/requirements.txt` lists all packages

### API Not Working

**Issue**: `/api/` routes return 404 or "Function Not Found"
**Solution**: 
- Verify `api/index.py` exists in the repository root
- Check `backend/requirements.txt` has fastapi and pydantic
- **Important**: Set Root Directory to `frontend` in Vercel settings
- The `vercel.json` at root handles API routing automatically
- Redeploy after confirming settings

**Issue**: API returns 500 error
**Solution**:
- Check Vercel function logs (Project → Functions → View Logs)
- Ensure Python version is 3.12+ (specified in vercel.json)
- Verify all imports work (api/index.py imports from backend/main.py)

**Issue**: CORS errors
**Solution**: The backend already handles Vercel domains automatically

### Data Not Persisting

**Issue**: Todos disappear after refresh
**Solution**: This is expected with in-memory storage. Migrate to a database (see above)

## 📊 Monitoring & Analytics

Vercel provides built-in:
- **Analytics**: Track page views and performance
- **Logs**: View serverless function logs
- **Speed Insights**: Monitor Core Web Vitals

Access these in your project dashboard.

## 💰 Costs

- **Hobby Plan** (Free):
  - Unlimited deployments
  - 100GB bandwidth/month
  - 6000 build minutes/month
  - Serverless function execution limits

- **Pro Plan** ($20/month):
  - Unlimited bandwidth
  - Higher function execution limits
  - Team collaboration features

## 🔗 Useful Links

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js on Vercel](https://vercel.com/docs/frameworks/nextjs)
- [Python on Vercel](https://vercel.com/docs/functions/serverless-functions/runtimes/python)
- [Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

## 🎉 Post-Deployment

After successful deployment:

1. ✅ Test all functionality
2. ✅ Update README with your live URL
3. ✅ Set up custom domain (optional)
4. ✅ Configure production database
5. ✅ Enable analytics

---

**Your deployment is ready! 🚀**

Need help? Create an issue on GitHub: [github.com/bilalpiaic/sdd-todo/issues](https://github.com/bilalpiaic/sdd-todo/issues)
