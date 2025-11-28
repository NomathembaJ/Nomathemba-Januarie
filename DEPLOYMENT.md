# Deployment Guide for Vercel

## Quick Deploy Steps

### Option 1: Automatic Deployment via GitHub

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings:
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **Install Command**: `npm install`

3. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live at `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow prompts**:
   - Set up and deploy
   - Link to existing project or create new
   - Confirm settings

5. **Deploy to production**:
   ```bash
   vercel --prod
   ```

## Build Settings

If you need to manually configure build settings in Vercel:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
- **Development Command**: `npm run dev`

## Environment Variables

This project doesn't require environment variables, but if you add any API keys in the future:

1. Go to your project in Vercel
2. Settings → Environment Variables
3. Add your variables
4. Redeploy

## Custom Domain

To add a custom domain:

1. Go to your project in Vercel
2. Settings → Domains
3. Add your domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation

## Troubleshooting

### Build Fails

If the build fails:
- Check that all dependencies are in `package.json`
- Ensure TypeScript has no errors: `npm run build` locally
- Check Vercel build logs for specific errors

### 404 Errors

For SPA routing:
- Vercel automatically handles this for Vite projects
- If issues persist, create `vercel.json`:
  ```json
  {
    "rewrites": [
      { "source": "/(.*)", "destination": "/index.html" }
    ]
  }
  ```

### Images Not Loading

- Ensure all image imports use correct paths
- Check that `figma:asset` imports are resolved by Vite
- Verify images are in the `public` folder or properly imported

## Performance Optimization

The project is already optimized with:
- Code splitting (React, Motion, UI vendors)
- No source maps in production
- Optimized chunk sizes
- Tree shaking enabled

## Monitoring

After deployment:
- Check Vercel Analytics (free tier available)
- Monitor Core Web Vitals
- Review deployment logs regularly

## Updates

To update your deployed site:

### Via GitHub:
```bash
git add .
git commit -m "Your update message"
git push
```
Vercel will automatically rebuild and deploy.

### Via CLI:
```bash
vercel --prod
```

## Rollback

If you need to rollback to a previous deployment:
1. Go to your project in Vercel
2. Deployments tab
3. Find the deployment you want to restore
4. Click "..." → "Promote to Production"
