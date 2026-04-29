# Dewiz Auto Detailing Website

A modern, responsive website for Dewiz Auto Detailing featuring service listings, pricing, booking integration, and a professional dark mode toggle.

## Features

- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode Toggle** — One-click switch between light and dark themes
- **Service Catalog** — 11 professional auto detailing services with pricing for regular and large vehicles
- **Service Filtering** — Browse services by category (Coatings, Full Service, Interior, Correction, Standard)
- **Direct Booking** — Each service links directly to Setmore booking page with service pre-selected
- **Photo Gallery** — Showcase of vehicle detailing work
- **Contact Information** — Full business details including location, phone, email, and social links
- **Embedded Map** — Google Maps integration showing business location
- **Dark Mode** — Professional dark theme for comfortable viewing

## Tech Stack

- **Frontend Framework** — React 19 with TypeScript
- **Styling** — Tailwind CSS 4
- **Build Tool** — Vite
- **Server** — Express.js with tRPC
- **Database** — MySQL/TiDB (optional for future features)
- **Icons** — Lucide React

## Project Structure

```
dewiz-auto-detailing/
├── client/
│   ├── public/
│   │   ├── images/              # Local image assets
│   │   │   ├── dewiz_logo_main.webp
│   │   │   ├── brand_logo.png
│   │   │   ├── vehicle_01.webp
│   │   │   ├── vehicle_02.webp
│   │   │   ├── vehicle_03.webp
│   │   │   ├── vehicle_04.webp
│   │   │   ├── vehicle_05.webp
│   │   │   └── vehicle_06.webp
│   │   ├── favicon.ico
│   │   └── robots.txt
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx         # Main website page
│   │   ├── components/          # Reusable UI components
│   │   ├── App.tsx              # Main app component
│   │   ├── main.tsx             # Entry point
│   │   ├── index.css            # Global styles
│   │   └── lib/trpc.ts          # tRPC client
│   └── index.html
├── server/
│   ├── routers.ts               # tRPC procedures
│   ├── db.ts                    # Database helpers
│   └── _core/                   # Framework utilities
├── drizzle/
│   └── schema.ts                # Database schema
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- Git (for version control)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-github-repo-url>
   cd dewiz-auto-detailing
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```
   The website will be available at `http://localhost:5173` (frontend) and the server at `http://localhost:3000`

4. **Build for production**
   ```bash
   pnpm build
   ```

5. **Start production server**
   ```bash
   pnpm start
   ```

## Deployment

### Option 1: Deploy to Vercel

Vercel is the recommended platform for this Next.js-style React application. It offers the best performance and easiest deployment experience.

#### Steps:

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the repository and click "Import"

3. **Configure Build Settings**
   - **Framework Preset** — Select "Other"
   - **Build Command** — `pnpm build`
   - **Output Directory** — `dist`
   - **Install Command** — `pnpm install`

4. **Environment Variables** (if needed)
   - Add any required environment variables in Vercel dashboard
   - For this website, no environment variables are required for basic functionality

5. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your site
   - Your site will be live at `https://your-project.vercel.app`

6. **Custom Domain** (Optional)
   - In Vercel dashboard, go to Settings > Domains
   - Add your custom domain (e.g., `dewizdetailing.com`)
   - Follow DNS configuration instructions

### Option 2: Deploy to Netlify

Netlify is another excellent option with similar ease of use.

#### Steps:

1. **Push code to GitHub** (same as Vercel)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose GitHub and authorize
   - Select your repository

3. **Configure Build Settings**
   - **Build command** — `pnpm build`
   - **Publish directory** — `dist`
   - **Node version** — 18 or higher

4. **Deploy**
   - Click "Deploy site"
   - Netlify will build and deploy automatically
   - Your site will be live at `https://your-site.netlify.app`

5. **Custom Domain** (Optional)
   - In Netlify dashboard, go to Site Settings > Domain management
   - Add your custom domain
   - Update your domain's DNS records

### Option 3: Deploy to Other Platforms

This application can also be deployed to:

- **Railway** — `pnpm build && pnpm start`
- **Render** — Similar to Railway
- **AWS** — Using EC2 or Elastic Beanstalk
- **DigitalOcean** — Using App Platform or Droplets
- **Heroku** — Using buildpacks

For these platforms, the build and start commands remain the same:
- **Build** — `pnpm build`
- **Start** — `pnpm start`

## Maintaining Look & Feel Across Platforms

All platforms listed above will maintain the website's appearance and functionality because:

1. **Static Assets** — All images are bundled locally in `/client/public/images/`
2. **Self-Contained** — No external dependencies on Manus-specific services
3. **Standard Node.js** — Uses standard Node.js runtime compatible with all platforms
4. **CSS & Styling** — Tailwind CSS is compiled and bundled, no external CDN dependencies
5. **Responsive Design** — CSS media queries ensure mobile compatibility everywhere

## Customization

### Updating Services

Edit the `SERVICES` array in `client/src/pages/Home.tsx`:

```typescript
const SERVICES = [
  {
    name: "Service Name",
    description: "Service description",
    duration: "4 hrs",
    regular: 100,
    large: 150,
    category: "Category Name",
    bookingUrl: "https://your-setmore-booking-url"
  },
  // ... more services
];
```

### Changing Colors

Edit color values in `client/src/pages/Home.tsx`:
- **Primary Blue** — `#1a3a52` (navigation background)
- **Accent Amber** — `#fbbf24` (buttons and highlights)
- **Dark Mode** — Automatically adapts all colors

### Updating Contact Information

Edit the contact section in `client/src/pages/Home.tsx`:
- Phone number
- Email address
- Physical address
- Social media links

### Adding/Removing Gallery Images

1. Add new images to `/client/public/images/`
2. Update the `GALLERY_IMAGES` array in `client/src/pages/Home.tsx`

## Performance Optimization

- **Image Optimization** — All images are WebP format for faster loading
- **Code Splitting** — Vite automatically splits code for optimal loading
- **CSS Minification** — Tailwind CSS is purged and minified in production
- **Lazy Loading** — Images load on demand

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Troubleshooting

### Images not loading after deployment

**Issue** — Images show as broken links

**Solution** — Ensure `/client/public/images/` directory is included in your deployment. Most platforms automatically include the `public` directory.

### Dark mode not persisting

**Issue** — Dark mode preference resets on page reload

**Solution** — This is expected behavior. To add persistence, modify `Home.tsx` to use localStorage:

```typescript
const [darkMode, setDarkMode] = useState(() => {
  const saved = localStorage.getItem('darkMode');
  return saved ? JSON.parse(saved) : false;
});

useEffect(() => {
  localStorage.setItem('darkMode', JSON.stringify(darkMode));
}, [darkMode]);
```

### Build errors on deployment

**Issue** — Build fails with TypeScript errors

**Solution** — Ensure Node.js version is 18+ on your deployment platform. Check build logs for specific errors.

## Support & Maintenance

- **Bug Reports** — Create issues in your GitHub repository
- **Feature Requests** — Add to GitHub issues
- **Updates** — Pull latest changes and rebuild

## License

This website is proprietary to Dewiz Auto Detailing. All rights reserved.

## Contact

**Dewiz Auto Detailing**
- Phone: +1 246 850 6790
- Email: dewizdetailing246@gmail.com
- Address: 6th Ave Austin Drive, Eden Lodge, Saint Michael, Barbados
- Facebook: [Dewiz Auto Detailing](https://facebook.com/dewiz246)

---

**Last Updated** — April 2026
