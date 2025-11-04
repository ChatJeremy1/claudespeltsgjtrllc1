# Deployment Guide - Grand Junction Truck Repair Website

## All Issues Fixed ✅

The following issues from the original code have been resolved:

1. ✅ **'use client' directive** - Now properly uncommented in Landing.tsx
2. ✅ **TypeScript path aliases** - Added to tsconfig.json
3. ✅ **Form submission** - Now uses proper client-side handling with fetch API
4. ✅ **API route response** - Returns JSON instead of redirect
5. ✅ **Environment variables** - Properly configured with .env.example
6. ✅ **next.config.mjs** - Removed experimental flags
7. ✅ **Error handling** - Added throughout API routes and form
8. ✅ **DocuSign placeholder** - Route now exists to prevent 404s
9. ✅ **Type safety** - Added proper TypeScript types
10. ✅ **Build optimization** - Removed unnecessary dynamic imports

## Pre-Deployment Checklist

### 1. Local Testing
Before deploying, test locally:

```bash
# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local

# Edit .env.local with your values
# At minimum, set:
# NEXT_PUBLIC_SITE_URL=http://localhost:3000
# NEXT_PUBLIC_PRIMARY_PHONE=9705892320
# NEXT_PUBLIC_PRIMARY_EMAIL=jeremiahspelts@gjtrllc.com

# Build the project
npm run build

# If build succeeds, start production server
npm run start

# Visit http://localhost:3000 and test the form
```

### 2. Git Repository Setup

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - fixed version"

# Create main branch
git branch -M main

# Add remote (replace with your GitHub repo URL)
git remote add origin https://github.com/YOUR_USERNAME/gjtr-website.git

# Push to GitHub
git push -u origin main
```

## Vercel Deployment Steps

### Step 1: Sign Up / Log In to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in (GitHub login recommended)

### Step 2: Import Project

1. Click **"Add New..."** → **"Project"**
2. Click **"Import Git Repository"**
3. Select your GitHub repository
4. Click **"Import"**

### Step 3: Configure Project

Vercel should auto-detect Next.js. Verify these settings:

- **Framework Preset:** Next.js
- **Root Directory:** `./` (leave default)
- **Build Command:** `npm run build`
- **Output Directory:** `.next` (auto-filled)
- **Install Command:** `npm install`

### Step 4: Add Environment Variables

Click **"Environment Variables"** and add the following:

#### Required Variables:
```
NEXT_PUBLIC_SITE_URL = https://yoursite.vercel.app
NEXT_PUBLIC_PRIMARY_PHONE = 9705892320
NEXT_PUBLIC_PRIMARY_EMAIL = jeremiahspelts@gjtrllc.com
```

#### Optional Variables (add when ready):
```
RESEND_API_KEY = your_resend_api_key
RESEND_FROM_EMAIL = noreply@yourdomain.com
RESEND_TO_EMAIL = jeremiahspelts@gjtrllc.com

TWILIO_ACCOUNT_SID = your_twilio_sid
TWILIO_AUTH_TOKEN = your_twilio_token
TWILIO_FROM_NUMBER = +1234567890
TWILIO_TO_NUMBER = +19705892320
```

**Important:** Make sure to set these for **Production**, **Preview**, and **Development** environments.

### Step 5: Deploy

1. Click **"Deploy"**
2. Wait for the build to complete (usually 1-3 minutes)
3. Once complete, you'll see "Congratulations!" with your live URL

### Step 6: Test Your Site

1. Click the deployment URL
2. Test the form submission
3. Check that phone numbers are clickable
4. Test on mobile devices

## Setting Up Email Notifications (Resend)

### 1. Sign Up for Resend

1. Go to [resend.com](https://resend.com)
2. Sign up for free account
3. Verify your email

### 2. Add Domain

1. Go to **Domains** in Resend dashboard
2. Click **"Add Domain"**
3. Enter your domain (e.g., `gjtrllc.com`)
4. Add DNS records as instructed (TXT, MX, CNAME)
5. Wait for verification (can take up to 48 hours)

### 3. Get API Key

1. Go to **API Keys** in Resend dashboard
2. Click **"Create API Key"**
3. Name it (e.g., "GJTR Website")
4. Copy the API key

### 4. Add to Vercel

1. Go to your Vercel project
2. Settings → Environment Variables
3. Add:
   - `RESEND_API_KEY` = (paste your key)
   - `RESEND_FROM_EMAIL` = `noreply@gjtrllc.com`
   - `RESEND_TO_EMAIL` = `jeremiahspelts@gjtrllc.com`
4. Redeploy your site

## Setting Up SMS Notifications (Twilio)

### 1. Sign Up for Twilio

1. Go to [twilio.com](https://twilio.com)
2. Sign up for free account
3. Verify your phone number

### 2. Get Phone Number

1. In Twilio Console, go to **Phone Numbers** → **Manage** → **Buy a number**
2. Choose a number (costs ~$1/month)
3. Complete purchase

### 3. Get Credentials

1. Go to Twilio Console dashboard
2. Copy **Account SID**
3. Copy **Auth Token** (click to reveal)

### 4. Add to Vercel

1. Go to your Vercel project
2. Settings → Environment Variables
3. Add:
   - `TWILIO_ACCOUNT_SID` = (your Account SID)
   - `TWILIO_AUTH_TOKEN` = (your Auth Token)
   - `TWILIO_FROM_NUMBER` = `+1234567890` (your Twilio number)
   - `TWILIO_TO_NUMBER` = `+19705892320` (your phone)
4. Redeploy your site

## Custom Domain Setup

### 1. Add Domain in Vercel

1. Go to your project in Vercel
2. Settings → Domains
3. Enter your domain (e.g., `gjtrllc.com` and `www.gjtrllc.com`)
4. Click **"Add"**

### 2. Configure DNS

Vercel will show you DNS records to add. In your domain registrar:

**For root domain (gjtrllc.com):**
- Add A record: `76.76.21.21`

**For www subdomain:**
- Add CNAME record: `cname.vercel-dns.com`

### 3. Update Environment Variable

Update `NEXT_PUBLIC_SITE_URL` in Vercel:
- Change from `https://yoursite.vercel.app`
- To `https://gjtrllc.com`

## Continuous Deployment

Once set up, every push to your GitHub main branch will automatically deploy:

```bash
# Make changes to your code
git add .
git commit -m "Update homepage content"
git push

# Vercel automatically deploys!
```

## Troubleshooting

### Build Fails

**Check Build Logs:**
1. Go to Vercel dashboard
2. Click on your project
3. Click on the failed deployment
4. Click "Building" to see logs

**Common Issues:**
- Missing environment variables → Add them in Vercel settings
- TypeScript errors → Run `npm run build` locally first
- Module not found → Clear cache and redeploy

### Form Doesn't Work

1. Open browser DevTools (F12)
2. Submit form and check Console tab for errors
3. Check Network tab to see API response
4. Verify `/api/request` returns 200 status

### No Email/SMS

1. Check Vercel function logs
2. Verify environment variables are set correctly
3. Check Resend/Twilio dashboards for delivery status
4. Emails might be in spam folder

### Site Shows Old Content

1. Vercel caches aggressively
2. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
3. Or clear browser cache

## Monitoring & Analytics

### Vercel Analytics

1. Go to your project in Vercel
2. Click **Analytics** tab
3. Enable Vercel Analytics (free for hobby tier)

### Google Analytics (Optional)

Add to `app/layout.tsx` after the `<body>` tag:

```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

Don't forget to import Script:
```tsx
import Script from 'next/script'
```

## Next Steps

1. ✅ Deploy to Vercel
2. ⏳ Set up custom domain
3. ⏳ Configure Resend for emails
4. ⏳ Configure Twilio for SMS
5. ⏳ Add your logo to `public/logo.png`
6. ⏳ Update content in `components/Landing.tsx`
7. ⏳ Add hero image
8. ⏳ Set up Google Analytics
9. ⏳ Implement DocuSign when ready

## Support Resources

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **Resend Docs:** [resend.com/docs](https://resend.com/docs)
- **Twilio Docs:** [twilio.com/docs](https://twilio.com/docs)

## Contact

If you encounter issues, check:
1. Vercel build logs
2. Browser console (F12)
3. Network tab in DevTools
4. Vercel function logs

Good luck with your deployment! 🚀
