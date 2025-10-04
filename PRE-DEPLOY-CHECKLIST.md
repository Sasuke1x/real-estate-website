# ✅ Pre-Deployment Checklist

Complete this checklist before deploying to Vercel.

## 🔐 Security & Configuration

- [ ] **Environment Variables**
  - [ ] `.env.example` file exists
  - [ ] `.env.local` is in `.gitignore`
  - [ ] `PAYLOAD_SECRET` generated (32+ chars)
  - [ ] Database connection string ready
  - [ ] Email service API key obtained

- [ ] **Git Repository**
  - [ ] Code committed to GitHub
  - [ ] `.gitignore` includes sensitive files
  - [ ] Repository is set to private (recommended)
  - [ ] README.md updated with project info

## 🗄️ Database

- [ ] **Choice Made**
  - [ ] Vercel Postgres selected (recommended)
  - [ ] OR MongoDB Atlas account created
  
- [ ] **Configuration**
  - [ ] Database created
  - [ ] Connection string tested
  - [ ] Payload adapter configured in `payload.config.ts`

## 📧 Email Service

- [ ] **Provider Selected**
  - [ ] Resend account created (free tier available)
  - [ ] OR SendGrid account created
  - [ ] API key obtained
  - [ ] Sender email verified

- [ ] **Configuration**
  - [ ] Email adapter configured in `payload.config.ts`
  - [ ] Test email sent successfully
  - [ ] Contact form email template ready

## 📦 Media Storage

- [ ] **Storage Option**
  - [ ] Vercel Blob planned (will setup in Vercel)
  - [ ] OR AWS S3 bucket created
  - [ ] OR Cloudinary account created

- [ ] **Configuration**
  - [ ] Storage adapter ready for `payload.config.ts`
  - [ ] API keys/tokens obtained
  - [ ] Upload test completed locally

## 🌐 Domain (Optional)

- [ ] **Domain Registration**
  - [ ] Domain purchased
  - [ ] DNS access available
  - [ ] SSL certificate (Vercel provides free)

## 📱 Content Preparation

- [ ] **Essential Pages**
  - [ ] Homepage content finalized
  - [ ] About page reviewed
  - [ ] Contact information updated
  - [ ] Property listings prepared

- [ ] **Media Assets**
  - [ ] Professional photos optimized
  - [ ] Logo files ready
  - [ ] Agent headshots prepared
  - [ ] Property images compressed

- [ ] **Contact Information**
  - [ ] Phone number correct
  - [ ] Email address verified
  - [ ] Office address accurate
  - [ ] Social media links updated

## 🧪 Local Testing

- [ ] **Functionality**
  - [ ] `npm run build` succeeds locally
  - [ ] All pages load without errors
  - [ ] Contact forms submit successfully
  - [ ] Image uploads work
  - [ ] Admin panel accessible

- [ ] **Performance**
  - [ ] Lighthouse audit run (Desktop & Mobile)
  - [ ] Images optimized
  - [ ] No console errors
  - [ ] Page load < 3 seconds

- [ ] **Mobile Testing**
  - [ ] Navigation menu works
  - [ ] Forms are usable
  - [ ] Images display correctly
  - [ ] Touch interactions smooth

## 📊 SEO & Analytics

- [ ] **SEO Setup**
  - [ ] Meta descriptions added
  - [ ] Open Graph tags configured
  - [ ] Sitemap generates (`/sitemap.xml`)
  - [ ] robots.txt configured

- [ ] **Analytics Ready**
  - [ ] Vercel Analytics decision made
  - [ ] Google Analytics (if using)
  - [ ] Conversion tracking planned

## 🔧 Vercel Account Prep

- [ ] **Account Setup**
  - [ ] Vercel account created
  - [ ] Team created (if needed)
  - [ ] Payment method added (for production features)

- [ ] **Project Planning**
  - [ ] Project name decided
  - [ ] Region selected (closest to users)
  - [ ] Framework preset: Next.js

## 📝 Documentation

- [ ] **Project Docs**
  - [ ] README.md updated
  - [ ] DEPLOYMENT.md reviewed
  - [ ] Environment variables documented
  - [ ] Admin credentials stored securely

## 🚨 Final Checks

- [ ] **Code Quality**
  - [ ] No TypeScript errors
  - [ ] ESLint passes
  - [ ] No hardcoded secrets
  - [ ] Console.logs removed (production)

- [ ] **Dependencies**
  - [ ] All packages in `package.json`
  - [ ] No vulnerabilities (`npm audit`)
  - [ ] Lockfile committed

- [ ] **Backup Plan**
  - [ ] Previous version tagged in Git
  - [ ] Rollback procedure understood
  - [ ] Database backup created

---

## 🎯 Ready to Deploy?

If all items are checked, proceed to:

1. **Push to GitHub**
```bash
git add .
git commit -m "Ready for production deployment"
git push origin main
```

2. **Import to Vercel**
- Go to [vercel.com/new](https://vercel.com/new)
- Import GitHub repository
- Configure environment variables
- Deploy!

3. **Post-Deployment**
- Complete POST-DEPLOYMENT-CHECKLIST.md
- Test all functionality
- Create first admin user
- Add initial content

---

## ⏱️ Estimated Timeline

- **Setup & Configuration:** 30-60 minutes
- **First Deployment:** 5-10 minutes
- **Testing & Verification:** 30 minutes
- **Content Upload:** 1-2 hours
- **Total:** 2-4 hours

---

## 🆘 Need Help?

Refer to:
- `DEPLOYMENT.md` - Detailed deployment guide
- `README.md` - Project overview
- Vercel Docs - https://vercel.com/docs
- Payload CMS Docs - https://payloadcms.com/docs
