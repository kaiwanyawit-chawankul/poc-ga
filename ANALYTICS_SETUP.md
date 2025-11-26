# Google Analytics Setup Guide

## Overview

Google Analytics is now integrated into your Next.js app. It automatically tracks page views and user interactions across all pages.

## Setup Steps

### 1. Create a Google Analytics Account
1. Go to [analytics.google.com](https://analytics.google.com)
2. Sign in with your Google account
3. Click "Start measuring" or create a new property
4. Follow the setup wizard to create a web stream

### 2. Get Your Measurement ID
1. In Google Analytics, go to **Admin** (bottom left)
2. Select your property
3. Go to **Data Streams** → select your web stream
4. Copy your **Measurement ID** (format: `G-XXXXXXXXXX`)

### 3. Add Measurement ID to Your App
1. Create a `.env.local` file in the project root:
```bash
cp .env.local.example .env.local
```

2. Open `.env.local` and paste your Measurement ID:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

3. Restart your development server:
```bash
npm run dev
```

### 4. Verify Setup
1. Open your app in browser: `http://localhost:3000`
2. In Google Analytics, go to **Real-time** → **Overview**
3. Browse your app - you should see active users appearing in real-time

## How It Works

- **GoogleAnalytics Component** (`src/components/GoogleAnalytics.tsx`):
  - Loads Google Analytics script after page interactive
  - Tracks all page views automatically
  - Only loads if `NEXT_PUBLIC_GA_ID` is set

- **Automatic Tracking**:
  - Page views on all routes
  - User interactions (clicks, scrolls, etc.)
  - Bounce rate and session duration

## What Gets Tracked

✅ Page views
✅ User sessions
✅ Device/browser information
✅ Geographic data
✅ Traffic source
✅ User behavior

## Dashboard Access

Once set up, view your analytics:
1. Go to [analytics.google.com](https://analytics.google.com)
2. Select your property
3. Check **Dashboard**, **Real-time**, **Users**, **Events**, etc.

## Customization (Optional)

### Add Custom Events

Create a utility file `src/lib/analytics.ts`:

```typescript
export const trackEvent = (eventName: string, eventData?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, eventData);
  }
};
```

Then use in your components:

```typescript
import { trackEvent } from '@/lib/analytics';

// In a click handler:
const handleClick = () => {
  trackEvent('button_click', { button_name: 'submit' });
};
```

### Track Form Submissions

```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  trackEvent('form_submission', { form_name: 'contact_form' });
  // ... rest of form logic
};
```

## Deployment

1. Add `NEXT_PUBLIC_GA_ID` to your Vercel environment variables:
   - Go to Vercel project settings
   - Environment Variables
   - Add: `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`

2. Redeploy your app

## Troubleshooting

**I don't see tracking data:**
- ✅ Check that `NEXT_PUBLIC_GA_ID` is set correctly
- ✅ Ensure real-time view is open in Google Analytics
- ✅ Wait 24-48 hours for historical data to appear
- ✅ Check browser console for errors (F12)

**GA ID not working:**
- Make sure it starts with `G-`
- Copy from Google Analytics admin panel
- Restart dev server after updating `.env.local`

**Privacy Concerns:**
- Add privacy policy mentioning Google Analytics
- Consider GDPR/cookie consent if serving EU users
- Check [Google Analytics Privacy Policy](https://policies.google.com/privacy)

## Resources

- [Google Analytics 4 Docs](https://support.google.com/analytics/answer/10089681)
- [Next.js Script Component](https://nextjs.org/docs/app/api-reference/components/script)
- [GA4 Setup Guide](https://support.google.com/analytics/answer/10110290)

---

Your app is ready for analytics! 📊
