# GIA Beneficiary Frontend - Deployment Guide

## Overview
This guide covers deploying the React/Vite frontend application to production environments.

## Prerequisites
- Node.js 18+ and npm
- Docker (for containerized deployment)
- Nginx or compatible web server
- Domain/SSL certificate (for production)

## Build Process

### 1. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit .env with production values
nano .env
```

### 2. Production Build
```bash
# Install dependencies
npm ci

# Build for production
npm run build

# Preview build locally
npm run preview
```

### 3. Build Verification
- Check `dist/` folder for optimized assets
- Verify all routes work in preview mode
- Test API endpoints with production URLs

## Deployment Options

### Option 1: Docker Deployment (Recommended)

#### Build Docker Image
```bash
# Build production image
docker build -t gia-beneficiary-frontend .

# Run locally for testing
docker run -p 3000:80 gia-beneficiary-frontend
```

#### Deploy to Container Registry
```bash
# Tag for registry
docker tag gia-beneficiary-frontend your-registry/gia-beneficiary-frontend:latest

# Push to registry
docker push your-registry/gia-beneficiary-frontend:latest
```

### Option 2: Static File Deployment

#### Using Nginx
```bash
# Copy dist contents to nginx web root
sudo cp -r dist/* /var/www/html/

# Configure nginx (see nginx.conf)
sudo cp nginx.conf /etc/nginx/sites-available/gia-beneficiary
sudo ln -s /etc/nginx/sites-available/gia-beneficiary /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

#### Using Apache
```apache
<VirtualHost *:80>
    ServerName your-domain.com
    DocumentRoot /var/www/html

    <Directory /var/www/html>
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>

    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined

    # SPA fallback
    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</VirtualHost>
```

### Option 3: Cloud Platforms

#### Vercel/Netlify
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### AWS S3 + CloudFront
```bash
# Upload to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## Environment Variables

### Required Variables
```env
VITE_API_BASE_URL=https://api.your-domain.com
VITE_APP_ENV=production
VITE_APP_VERSION=1.0.0
```

### Optional Variables
```env
VITE_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
VITE_SENTRY_DSN=https://your-sentry-dsn
VITE_FEATURE_FLAGS=feature1,feature2
```

## CI/CD Pipeline

### GitHub Actions Example
See `.github/workflows/deploy.yml` for automated deployment setup.

### Manual Deployment Script
```bash
#!/bin/bash
# deploy.sh

# Build application
npm ci
npm run build

# Deploy to server
rsync -avz dist/ user@server:/var/www/html/

# Reload nginx
ssh user@server "sudo systemctl reload nginx"
```

## Performance Optimization

### Build Optimizations
- Code splitting enabled
- Vendor chunking configured
- Terser minification for production
- Source maps disabled in production

### Runtime Optimizations
- Lazy loading for routes
- Image optimization
- CDN for static assets
- Compression enabled

## Monitoring & Maintenance

### Health Checks
```bash
# Check if app is responding
curl -f https://your-domain.com/health
```

### Logs
```bash
# Nginx access logs
tail -f /var/log/nginx/access.log

# Application logs (if using logging service)
# Check your logging service dashboard
```

### Updates
```bash
# Pull latest changes
git pull origin main

# Rebuild and deploy
npm ci
npm run build
# Deploy using your chosen method
```

## Troubleshooting

### Common Issues

1. **404 on refresh**: Ensure server is configured for SPA routing
2. **API calls failing**: Check environment variables and CORS settings
3. **Assets not loading**: Verify build paths and CDN configuration
4. **Performance issues**: Check bundle size and enable compression

### Debug Commands
```bash
# Check build output
ls -la dist/

# Verify environment variables
grep VITE_ .env

# Test API connectivity
curl https://api.your-domain.com/health
```

## Security Considerations

- Use HTTPS in production
- Implement CSP headers
- Regular dependency updates
- Monitor for vulnerabilities
- Use environment variables for secrets

## Support

For deployment issues, check:
1. Build logs
2. Server error logs
3. Network connectivity
4. Environment configuration