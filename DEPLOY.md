# Complete Vercel Deployment Guide

## Architecture
```
MongoDB Atlas (free) ←→ Backend (Vercel) ←→ Frontend (Vercel)
Cloudinary (free)   ←→ Backend (Vercel) ←→ Admin (Vercel)
```

---

## STEP 1 — Allow Vercel to access MongoDB Atlas

Vercel uses dynamic IPs, so you must allow all IPs in Atlas.

1. Go to https://cloud.mongodb.com
2. Click your project → **Network Access** (left sidebar)
3. Click **Add IP Address**
4. Click **Allow Access from Anywhere** (adds 0.0.0.0/0)
5. Click **Confirm**

---

## STEP 2 — Get Cloudinary keys (free, for image uploads)

1. Go to https://cloudinary.com → Sign Up Free
2. After login → **Dashboard**
3. Copy these 3 values (you'll need them in Step 5):
   - Cloud Name
   - API Key
   - API Secret

---

## STEP 3 — Push code to GitHub

```bash
cd Restaurant-food-delivery-app-main
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

## STEP 4 — Deploy Backend to Vercel

1. Go to https://vercel.com → **Add New Project**
2. Import your GitHub repository
3. Set **Root Directory** → click Edit → type:
   ```
   Restaurant-food-delivery-app-main/backend
   ```
4. Framework Preset: **Other**
5. Click **Environment Variables** and add ALL of these:

   | NAME | VALUE |
   |------|-------|
   | MONGODB_URI | mongodb+srv://Greatestack:9368149600@cluster0.uspn9dt.mongodb.net/food-del |
   | JWT_SECRET | mysupersecretjwtkey123456789 |
   | STRIPE_SECRET_KEY | your_stripe_sk_test_key |
   | CLOUDINARY_CLOUD_NAME | from Step 2 |
   | CLOUDINARY_API_KEY | from Step 2 |
   | CLOUDINARY_API_SECRET | from Step 2 |
   | FRONTEND_URL | (leave blank for now, update after Step 5) |
   | NODE_ENV | production |

6. Click **Deploy**
7. Wait for deployment → copy the URL shown
   Example: `https://food-backend-xyz.vercel.app`

8. Test it: open `https://food-backend-xyz.vercel.app` in browser
   You should see: **API Working**

---

## STEP 5 — Deploy Frontend to Vercel

1. Go to https://vercel.com → **Add New Project**
2. Import the SAME GitHub repository
3. Set **Root Directory**:
   ```
   Restaurant-food-delivery-app-main/frontend/frontend
   ```
4. Framework Preset: **Vite**
5. Add Environment Variable:

   | NAME | VALUE |
   |------|-------|
   | VITE_API_URL | https://food-backend-xyz.vercel.app |

   (use your actual backend URL from Step 4)

6. Click **Deploy**
7. Copy the frontend URL
   Example: `https://food-frontend-xyz.vercel.app`

---

## STEP 6 — Deploy Admin to Vercel

1. Go to https://vercel.com → **Add New Project**
2. Import the SAME GitHub repository
3. Set **Root Directory**:
   ```
   Restaurant-food-delivery-app-main/admin
   ```
4. Framework Preset: **Vite**
5. Add Environment Variable:

   | NAME | VALUE |
   |------|-------|
   | VITE_API_URL | https://food-backend-xyz.vercel.app |

6. Click **Deploy**

---

## STEP 7 — Update Backend FRONTEND_URL

Now that frontend is deployed, update the backend:

1. Go to Vercel → your **backend** project
2. **Settings** → **Environment Variables**
3. Find `FRONTEND_URL` → Edit → set value to:
   ```
   https://food-frontend-xyz.vercel.app
   ```
4. Go to **Deployments** → click the 3 dots on latest → **Redeploy**

---

## STEP 8 — Add food items

1. Open your admin panel URL
2. Click **Add Items**
3. Add food items with images
4. Open your frontend URL — food items will appear!

---

## All 3 URLs summary

| App | URL |
|-----|-----|
| Customer Website | https://food-frontend-xyz.vercel.app |
| Admin Panel | https://food-admin-xyz.vercel.app |
| Backend API | https://food-backend-xyz.vercel.app |

---

## Troubleshooting

**Backend shows error on Vercel:**
- Check Vercel → backend project → **Functions** tab → click a function → view logs

**Images not uploading:**
- Make sure all 3 Cloudinary env vars are set correctly in backend

**Login/Cart not working:**
- Make sure VITE_API_URL points to your backend URL (no trailing slash)

**Payment not working:**
- Make sure STRIPE_SECRET_KEY is set in backend env vars
- Make sure FRONTEND_URL is set to your frontend Vercel URL
