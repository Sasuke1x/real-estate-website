# 🚀 Vercel Deployment Guide - Sarah Johnson Real Estate

## Prerequisites
- GitHub account
- Vercel account (free tier works)
- Vercel Postgres database (or MongoDB Atlas)
- Domain name (optional)

---

## 📋 DEPLOYMENT CHECKLIST

### Phase 1: Pre-Deployment Setup

#### 1.1 Push Code to GitHub
```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit - Ready for deployment"

# Create GitHub repository and push
git remote add origin https://github.com/YOUR_USERNAME/real-estate-site.git
git branch -M main
git push -u origin main
```

#### 1.2 Environment Variables Required

Create a `.env.local` file locally (DO NOT commit):

```env
# Database - Vercel Postgres (Recommended)
POSTGRES_URL=
POSTGRES_URL_NON_POOLING=

# OR MongoDB (Alternative)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/real-estate

# Payload CMS
PAYLOAD_SECRET=your-super-secret-key-minimum-32-characters-long
NEXT_PUBLIC_SERVER_URL=http://localhost:3000

# Email (Resend - Recommended)
RESEND_API_KEY=
RESEND_DEFAULT_EMAIL=sarah@yourdomain.com

# OR SendGrid (Alternative)
# SENDGRID_API_KEY=
# SENDGRID_DEFAULT_EMAIL=

# Optional: Vercel Blob (for media storage)
BLOB_READ_WRITE_TOKEN=

# Optional: Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=
```

---

### Phase 2: Vercel Setup

#### 2.1 Create Vercel Project

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Select "Next.js" framework (auto-detected)

#### 2.2 Configure Build Settings

**Framework Preset:** Next.js
**Build Command:** `pnpm build` (or `npm run build`)
**Output Directory:** `.next` (default)
**Install Command:** `pnpm install` (or `npm install`)
**Node Version:** 20.x

#### 2.3 Add Environment Variables in Vercel

Go to Project Settings → Environment Variables and add:

```
PAYLOAD_SECRET=generate-a-random-32-character-string
NEXT_PUBLIC_SERVER_URL=https://your-domain.vercel.app
```

**Important:** After adding variables, redeploy!

---

### Phase 3: Database Setup

#### Option A: Vercel Postgres (Recommended) ✅

1. In Vercel Dashboard → Storage → Create Database
2. Select "Postgres"
3. Choose region (same as your project)
4. Vercel will automatically add these variables:
   - `POSTGRES_URL`
   - `POSTGRES_URL_NON_POOLING`
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NO_SSL`

5. The `@payloadcms/db-vercel-postgres` adapter is already configured!

#### Option B: MongoDB Atlas (Alternative)

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Add to Vercel: `MONGODB_URI=mongodb+srv://...`
5. Update `payload.config.ts`:
```typescript
import { mongooseAdapter } from '@payloadcms/db-mongodb'

export default buildConfig({
  db: mongooseAdapter({
    url: process.env.MONGODB_URI,
  }),
  // ... rest of config
})
```

---

### Phase 4: Email Service Setup

#### Option A: Resend (Recommended) ✅

1. Sign up at [resend.com](https://resend.com)
2. Get API key
3. Add to Vercel environment variables:
```
RESEND_API_KEY=re_xxxxxxxxxxxxx
RESEND_DEFAULT_EMAIL=sarah@yourdomain.com
```

4. Update `payload.config.ts`:
```typescript
import { resendAdapter } from '@payloadcms/email-resend'

export default buildConfig({
  email: resendAdapter({
    defaultFromAddress: process.env.RESEND_DEFAULT_EMAIL,
    defaultFromName: 'Sarah Johnson Real Estate',
    apiKey: process.env.RESEND_API_KEY,
  }),
  // ... rest of config
})
```

#### Option B: SendGrid (Alternative)

```env
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
SENDGRID_DEFAULT_EMAIL=sarah@yourdomain.com
```

---

### Phase 5: Media Storage (Optional but Recommended)

#### Vercel Blob Storage

1. In Vercel Dashboard → Storage → Create Blob Store
2. Vercel automatically adds `BLOB_READ_WRITE_TOKEN`
3. Update `payload.config.ts`:

```typescript
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

export default buildConfig({
  plugins: [
    vercelBlobStorage({
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
  // ... rest of config
})
```

---

### Phase 6: Domain Configuration

#### 6.1 Add Custom Domain

1. Go to Project Settings → Domains
2. Add your domain: `sarahjohnson-realestate.com`
3. Configure DNS records at your domain provider:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### 6.2 Update Environment Variables

```env
NEXT_PUBLIC_SERVER_URL=https://sarahjohnson-realestate.com
```

**Important:** Redeploy after updating!

---

## 🔒 Security Checklist

- [ ] Generate strong `PAYLOAD_SECRET` (32+ characters)
- [ ] Never commit `.env` files
- [ ] Enable Vercel Authentication for `/admin` route
- [ ] Set up rate limiting for contact forms
- [ ] Enable HTTPS only (automatic on Vercel)
- [ ] Review Payload CMS access controls

---

## ⚡ Performance Optimization

### Already Configured ✅

- Next.js Image Optimization
- Automatic code splitting
- Server-side rendering
- Static page generation
- Edge caching

### Recommended Additions

#### Enable Vercel Analytics

Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

Install:
```bash
pnpm add @vercel/analytics
```

#### Enable Vercel Speed Insights

```bash
pnpm add @vercel/speed-insights
```

Add to layout:
```typescript
import { SpeedInsights } from '@vercel/speed-insights/next'

<SpeedInsights />
```

---

## 🧪 Post-Deployment Testing

### Essential Tests

1. **Homepage Load**
   - [ ] Visit https://your-domain.com
   - [ ] Verify hero section loads
   - [ ] Check property cards display
   - [ ] Test blog section

2. **Admin Panel**
   - [ ] Access /admin
   - [ ] Login with admin credentials
   - [ ] Create test property
   - [ ] Upload images
   - [ ] Publish and verify

3. **Contact Forms**
   - [ ] Test homepage contact form
   - [ ] Test property inquiry form
   - [ ] Verify email delivery
   - [ ] Check lead storage in CMS

4. **Property Pages**
   - [ ] Click property cards
   - [ ] Verify detail pages load
   - [ ] Test image gallery
   - [ ] Check contact agent form

5. **Search & Filtering**
   - [ ] Test property search
   - [ ] Filter by price range
   - [ ] Filter by bedrooms/bathrooms
   - [ ] Sort properties

6. **Mobile Responsiveness**
   - [ ] Test on mobile device
   - [ ] Check navigation menu
   - [ ] Verify forms work
   - [ ] Test image galleries

7. **SEO Verification**
   - [ ] Check meta tags: `view-source:https://your-domain.com`
   - [ ] Verify Open Graph tags
   - [ ] Test social media sharing
   - [ ] Submit sitemap to Google: `/sitemap.xml`
   - [ ] Check robots.txt: `/robots.txt`

8. **Performance**
   - [ ] Run Lighthouse audit (90+ score target)
   - [ ] Check Core Web Vitals
   - [ ] Test page load speed
   - [ ] Verify images optimize

---

## 🎯 First-Time Setup After Deployment

### Create Admin User

1. Visit: `https://your-domain.com/admin`
2. Click "Create your first user"
3. Fill in:
   - Email: sarah@yourdomain.com
   - Password: (strong password)
   - Name: Sarah Johnson
4. Login to admin panel

### Initial Content Setup

1. **Create Agent Profile** (if not using demo data)
   - Go to Collections → Agents
   - Add profile photo
   - Fill in bio, contact info

2. **Add Real Properties** (replace demo data)
   - Go to Collections → Properties
   - Add property details
   - Upload professional photos
   - Set status and pricing

3. **Configure Site Settings**
   - Update contact information
   - Set email recipients
   - Configure social media links

---

## 📊 Monitoring & Maintenance

### Vercel Dashboard

- **Deployment Status:** Check build logs
- **Analytics:** Monitor traffic
- **Performance:** Review Core Web Vitals
- **Errors:** Check Functions logs

### Regular Maintenance

- [ ] Weekly: Review contact form submissions
- [ ] Weekly: Check error logs
- [ ] Monthly: Update property listings
- [ ] Monthly: Review site performance
- [ ] Quarterly: Update dependencies

---

## 🆘 Troubleshooting

### Build Fails

**Issue:** "Module not found" error
**Solution:** Check that all dependencies are in `package.json`

```bash
pnpm install
pnpm build  # Test locally first
```

### Database Connection Error

**Issue:** "Cannot connect to database"
**Solution:** 
- Verify `POSTGRES_URL` is set in Vercel
- Check database is in same region
- Ensure IP whitelist allows Vercel

### Images Not Loading

**Issue:** Images show broken
**Solution:**
- Check Vercel Blob is configured
- Verify `BLOB_READ_WRITE_TOKEN` is set
- Test image upload in admin

### Contact Form Not Sending

**Issue:** Emails not received
**Solution:**
- Verify email service API key
- Check spam folder
- Review Vercel Functions logs
- Test with a different email

### 404 on Property Pages

**Issue:** Property details show 404
**Solution:**
- Clear `.next` cache locally
- Redeploy from Vercel dashboard
- Check property slug matches URL

---

## 🔄 Redeployment

### Trigger Redeploy

1. **Via Git Push:**
```bash
git add .
git commit -m "Update content"
git push
```

2. **Via Vercel Dashboard:**
- Go to Deployments
- Click "..." → Redeploy

3. **After Environment Variable Changes:**
- Always redeploy for changes to take effect!

---

## 📞 Support Resources

- **Payload CMS Docs:** https://payloadcms.com/docs
- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Vercel Support:** https://vercel.com/support

---

## ✅ Quick Deploy Command

Once everything is configured:

```bash
# 1. Commit changes
git add .
git commit -m "Ready for production"

# 2. Push to GitHub
git push origin main

# 3. Vercel auto-deploys! 🎉
```

---

## 🎉 Success Criteria

Your site is successfully deployed when:

- ✅ Homepage loads in < 2 seconds
- ✅ Admin panel accessible and functional
- ✅ Contact forms send emails
- ✅ Property pages display correctly
- ✅ Images load and optimize
- ✅ Mobile version works perfectly
- ✅ SEO meta tags present
- ✅ Lighthouse score > 90
- ✅ No console errors
- ✅ SSL certificate active (https)

**Congratulations! Your real estate site is live! 🏡**
# Deployment trigger - Mon Sep 29 19:44:17 EDT 2025

