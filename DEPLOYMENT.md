# Deployment Guide

This guide explains how to deploy the Cozy Corner Coffee website to production.

## Prerequisites

- Node.js 18+ installed
- Git repository set up
- Netlify account (for recommended deployment)

## Option 1: Netlify (Recommended)

Netlify provides the easiest deployment experience with built-in CI/CD, form handling, and serverless functions.

### Initial Setup

1. **Create Netlify Account**
   - Sign up at [netlify.com](https://netlify.com)
   - Connect your Git provider (GitHub, GitLab, or Bitbucket)

2. **Configure Site**
   - Choose your coffee-shop-site repository
   - Set build settings:
     - Build command: `npm run build`
     - Publish directory: `out`
     - Node version: 18

3. **Environment Variables**
   Set these in Netlify dashboard:
   ```
   NODE_VERSION=18
   ```

### Deploy

Push to your main branch and Netlify will automatically:
- Build the site
- Deploy to global CDN
- Provide HTTPS certificate
- Set up form handling

### Netlify CMS Setup

1. Enable Git Gateway in Netlify dashboard
2. Add environment variables:
   ```
   NETLIFY_EMAIL=your-email@example.com
   NETLIFY_AUTH_TOKEN=your-token
   ```
3. Access CMS at `https://your-site.netlify.app/admin`

## Option 2: Vercel

Vercel is another excellent option for Next.js applications.

### Setup

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

3. Configure custom domain in Vercel dashboard

## Option 3: Static Hosting

Any static hosting service works since we export static files.

### Build

```bash
npm run build
```

### Deploy

Upload the `out` directory to your hosting provider.

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Check mobile responsiveness
- [ ] Test contact form submissions
- [ ] Verify Netlify CMS access
- [ ] Test newsletter signup
- [ ] Check Google Analytics is tracking
- [ ] Validate HTML and CSS
- [ ] Test in multiple browsers

## Environment Variables

### Production
```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Development
```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GA_ID=debug
```

## Custom Domain

### Netlify
1. Go to Domain settings in Netlify dashboard
2. Add your custom domain
3. Update DNS records as instructed by Netlify

### SSL Certificate
Both Netlify and Vercel provide free SSL certificates automatically.

## Performance Monitoring

After deployment, monitor:
- Google PageSpeed Insights
- GTmetrix
- Web Vitals in Google Search Console

## Troubleshooting

### Build Errors
- Check Node.js version (requires 18+)
- Verify all dependencies installed
- Check TypeScript compilation

### Form Issues
- Verify Netlify Forms configuration
- Check form has `data-netlify="true"` attribute
- Ensure form name matches configuration

### CMS Problems
- Check Netlify Identity is enabled
- Verify environment variables
- Check Git Gateway configuration

### Routing Issues
- Verify `trailingSlash: true` in next.config.js
- Check for conflicting routes
- Ensure proper file structure

## Rollbacks

### Netlify
- Go to Deploys in Netlify dashboard
- Click "Rollback" on previous deploy
- Promote rollback to production

### Vercel
- Go to deployments in Vercel dashboard
- Click "..." menu on previous deployment
- Select "Promote to Production"

## Content Updates

The coffee shop owner can update content without technical assistance:

1. Go to `https://your-domain.com/admin`
2. Log in with Netlify credentials
3. Update menu items, prices, hours, etc.
4. Changes deploy automatically

## Analytics Setup

1. Get Google Analytics 4 measurement ID
2. Add to environment variables: `NEXT_PUBLIC_GA_ID`
3. Verify tracking in Google Analytics dashboard

## Security Considerations

- Netlify handles HTTPS automatically
- Forms include spam protection
- CSP headers configured in netlify.toml
- Regular dependency updates recommended

## Backup Strategy

- Git repository serves as backup
- Netlify maintains deployment history
- Consider weekly database/content exports
- Document any custom configurations