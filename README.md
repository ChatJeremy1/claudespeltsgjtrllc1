# Grand Junction Truck Repair — Website

**Stack:** Next.js 14 (App Router) · Vercel · Tailwind · Framer Motion · Resend (email) · Twilio (SMS) · DocuSign (signatures)

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your site.

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# Required for site to work
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_PRIMARY_PHONE=9705892320
NEXT_PUBLIC_PRIMARY_EMAIL=jeremiahspelts@gjtrllc.com

# Optional - Email notifications (Resend)
RESEND_API_KEY=your_key_here
RESEND_FROM_EMAIL=noreply@yourdomain.com
RESEND_TO_EMAIL=jeremiahspelts@gjtrllc.com

# Optional - SMS notifications (Twilio)
TWILIO_ACCOUNT_SID=your_sid_here
TWILIO_AUTH_TOKEN=your_token_here
TWILIO_FROM_NUMBER=+1234567890
TWILIO_TO_NUMBER=+19705892320
```

## Setting Up Notifications

### Email (Resend)
1. Sign up at [resend.com](https://resend.com)
2. Get your API key from the dashboard
3. Add domain verification for your email domain
4. Add `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `RESEND_TO_EMAIL` to `.env.local`

### SMS (Twilio)
1. Sign up at [twilio.com](https://twilio.com)
2. Get a phone number
3. Get your Account SID and Auth Token
4. Add `TWILIO_*` variables to `.env.local`

### DocuSign (Future)
DocuSign integration is planned but not yet implemented. The route exists at `/api/docusign` as a placeholder.

### Call Tracking (CallRail)
1. Set up a CallRail tracking number that forwards to `970-589-2320`
2. Replace phone numbers in the code with your tracking number

### Analytics (Google Analytics)
Add your GA tracking code to `app/layout.tsx` when ready to track visitors.

## File Structure

```
├── app/
│   ├── api/
│   │   ├── request/route.ts    # Form submission handler
│   │   └── docusign/route.ts   # DocuSign placeholder
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── components/
│   └── Landing.tsx             # Main landing page component
├── lib/
│   ├── env.ts                  # Environment validation
│   └── mail.ts                 # Email utilities
└── public/
    └── logo.png                # Add your logo here
```

## Customization

### Update Content
Edit `components/Landing.tsx` to change:
- Hero text
- Service descriptions
- Contact information
- Form fields

### Add Logo
Place your logo image at `public/logo.png` and update the header in `Landing.tsx`.

### Colors
The brand colors are defined in `components/Landing.tsx`:
- Yellow: `#FCD014`
- Black: `#0B0B0B`

You can also use Tailwind's `brand-yellow`, `brand-black`, and `brand-gray` classes defined in `tailwind.config.ts`.

## Accessibility

This site meets WCAG 2.1 AA standards:
- Semantic HTML structure
- Proper labels and ARIA attributes
- High contrast ratios
- Keyboard navigation support

## Deployment to Vercel

### First Time Setup

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/gjtr-website.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Add Environment Variables**
   In Vercel dashboard → Settings → Environment Variables, add:
   - `NEXT_PUBLIC_SITE_URL` (your production URL)
   - `NEXT_PUBLIC_PRIMARY_PHONE`
   - `NEXT_PUBLIC_PRIMARY_EMAIL`
   - Optional: `RESEND_*` variables
   - Optional: `TWILIO_*` variables

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy automatically

### Future Deployments

Simply push to your main branch and Vercel will automatically redeploy:

```bash
git add .
git commit -m "Update content"
git push
```

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

## Performance Tips

1. **Optimize Images**: Compress images before uploading to `public/`
2. **Use Next.js Image**: Replace the placeholder div with `<Image>` component from `next/image`
3. **Lazy Load**: Heavy components are already lazy-loaded where appropriate

## Support

- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Tailwind**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **Resend**: [resend.com/docs](https://resend.com/docs)
- **Twilio**: [twilio.com/docs](https://twilio.com/docs)

## Troubleshooting

### Build Fails on Vercel
- Check that all environment variables are set
- Review build logs for specific errors
- Ensure `package.json` has correct dependencies

### Form Doesn't Submit
- Check browser console for errors
- Verify API route is accessible at `/api/request`
- Check environment variables are set correctly

### No Email/SMS Notifications
- Verify Resend/Twilio credentials are correct
- Check API route logs in Vercel
- Emails configured but not working? Check spam folder

## License

© 2024 Grand Junction Truck Repair LLC. All rights reserved.
