# React Web App - Multi-Page Application

A modern, responsive React web application built with **Next.js** and **Tailwind CSS**, featuring multiple pages and ready for deployment to Vercel.

## Features

- ✨ **4 Main Pages**: Home, About, Services, and Contact
- 🎨 **Modern UI**: Built with Tailwind CSS for responsive design
- ⚡ **Fast Performance**: Optimized with Next.js and TypeScript
- 🔗 **Client-Side Navigation**: Seamless page transitions with Next.js Link component
- 📱 **Mobile Responsive**: Works perfectly on desktop, tablet, and mobile devices
- 🎯 **Production Ready**: Configured for immediate deployment to Vercel

## Quick Start

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Pages

- **Home** (`/`) - Welcome page with navigation
- **About** (`/about`) - Company information and mission
- **Services** (`/services`) - Service offerings with features
- **Contact** (`/contact`) - Contact form and information

## Deployment to Vercel

### Option 1: GitHub Integration (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

Vercel will automatically deploy on every push to main branch!

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
```

## Tech Stack

- **Next.js 16.0.4** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **React** - UI library

## Project Structure

```
src/app/
├── page.tsx           # Home page
├── layout.tsx         # Root layout
├── globals.css        # Global styles
├── about/
│   └── page.tsx       # About page
├── services/
│   └── page.tsx       # Services page
└── contact/
    └── page.tsx       # Contact page
```

## Available Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Create production build
npm start        # Run production server
npm run lint     # Check code quality
```

## Customization

### Change App Name
Edit "My App" in navigation (appears in all page files)

### Update Colors
Replace color classes:
- `indigo-600` → your color
- `from-blue-50` → gradient start color

### Add New Pages
1. Create folder: `src/app/new-page/`
2. Add: `src/app/new-page/page.tsx`
3. Update navigation links in all pages

## Performance

- ✅ Static page generation
- ✅ Automatic code splitting
- ✅ CSS minification
- ✅ Image optimization
- ~100KB production build

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

**Port 3000 in use?**
```bash
PORT=3001 npm run dev
```

**Build errors?**
```bash
rm -rf .next
npm run build
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)

## License

MIT - Use freely for personal or commercial projects
