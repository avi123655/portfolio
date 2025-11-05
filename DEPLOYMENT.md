# Deployment Guide

## 🚀 Deploy to Vercel (Recommended)

### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/avish-portfolio)

### Option 2: Manual Deployment

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel --prod
```

### Option 3: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Deploy with zero configuration

## 🌐 Other Deployment Options

### Netlify
1. Build the project: `npm run build`
2. Upload the `.next` folder to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`

### Railway
1. Connect your GitHub repository
2. Railway will auto-detect Next.js
3. Deploy automatically

### Docker
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

## ⚙️ Environment Variables

If you need to add environment variables:

1. Create `.env.local` file:
```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

2. Add to Vercel dashboard under Settings > Environment Variables

## 🔧 Build Configuration

The project is configured for optimal performance:
- Static optimization enabled
- Image optimization
- Automatic code splitting
- SEO optimization

## 📊 Performance Tips

1. **Images**: All images are optimized using Next.js Image component
2. **Fonts**: Using system fonts for better performance
3. **Code Splitting**: Automatic with Next.js
4. **Caching**: Configured for optimal caching strategies

## 🐛 Troubleshooting

### Build Errors
- Ensure Node.js version is 18+
- Clear `.next` folder and rebuild
- Check for TypeScript errors

### Deployment Issues
- Verify all dependencies are in `package.json`
- Check build logs for specific errors
- Ensure environment variables are set correctly

## 📈 Post-Deployment

1. **Custom Domain**: Add your domain in Vercel dashboard
2. **Analytics**: Add Vercel Analytics for insights
3. **Monitoring**: Set up error tracking
4. **SEO**: Submit sitemap to search engines

## 🔒 Security

- All forms use client-side validation
- No sensitive data exposed
- HTTPS enforced by default on Vercel
- Content Security Policy headers recommended

---

**Need help?** Contact Avish via WhatsApp: [+91 95099 54229](https://wa.me/9509954229)