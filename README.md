# Luxe Essence - Premium Perfume Oils B2B Landing Page

A beautiful, modern, and SEO-optimized landing page for B2B perfume oil business built with Next.js. Features Server-Side Rendering (SSR) for optimal SEO and lead capture integration with Google Sheets.

## Features

- 🎨 **Elegant Design** - Classic, luxurious aesthetic perfect for premium fragrance business
- 🚀 **Server-Side Rendering** - All content is server-rendered for optimal SEO
- 🔍 **SEO Optimized** - Comprehensive meta tags, structured data (JSON-LD), sitemap, and robots.txt
- 📱 **Fully Responsive** - Beautiful on all devices from mobile to desktop
- 📊 **Lead Capture** - Form submissions saved directly to Google Sheets
- ⚡ **Performance** - Optimized fonts, images, and minimal JavaScript
- ♿ **Accessible** - Semantic HTML, ARIA labels, and keyboard navigation

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS (No external UI libraries for minimal bundle)
- **Fonts**: Playfair Display + Cormorant Garamond (Google Fonts)
- **API**: Google Sheets API for lead storage

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Google Cloud account (for Sheets API)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd perfume-lander
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```

4. **Configure Google Sheets API** (see below)

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open** [http://localhost:3000](http://localhost:3000)

## Google Sheets Setup

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google Sheets API** from the API Library

### Step 2: Create Service Account

1. Go to **Credentials** in your Google Cloud project
2. Click **Create Credentials** → **Service Account**
3. Fill in the service account details and create
4. Click on the created service account
5. Go to **Keys** tab → **Add Key** → **Create new key**
6. Select **JSON** format and download the key file

### Step 3: Create Google Sheet

1. Create a new Google Sheet
2. Name the first sheet "Leads"
3. Add headers in the first row:
   - A1: Timestamp
   - B1: Name
   - C1: Email
   - D1: Phone
   - E1: Company
   - F1: Business Type
   - G1: Quantity
   - H1: Message

4. Share the sheet with your service account email (found in the JSON key file as `client_email`)
5. Give it **Editor** access

### Step 4: Configure Environment Variables

Copy the contents of your JSON key file and format it as a single line for the `GOOGLE_SERVICE_ACCOUNT_KEY` variable. Get the Sheet ID from your Google Sheet URL.

```env
GOOGLE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}
GOOGLE_SHEET_ID=your-sheet-id
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Project Structure

```
perfume-lander/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── submit-lead/
│   │   │       └── route.ts      # API route for form submission
│   │   ├── layout.tsx            # Root layout with metadata
│   │   ├── page.tsx              # Main landing page
│   │   ├── globals.css           # Global styles
│   │   ├── sitemap.ts            # Dynamic sitemap generation
│   │   └── robots.ts             # Robots.txt configuration
│   └── components/
│       ├── Navigation.tsx        # Header navigation
│       ├── Hero.tsx              # Hero section
│       ├── About.tsx             # About section
│       ├── Products.tsx          # Products showcase
│       ├── Stats.tsx             # Statistics section
│       ├── WhyUs.tsx             # Benefits section
│       ├── LeadForm.tsx          # Lead capture form
│       └── Footer.tsx            # Footer section
├── public/                       # Static assets
├── package.json
├── next.config.js
├── tsconfig.json
└── README.md
```

## SEO Features

### Implemented SEO Best Practices

- ✅ Server-Side Rendering (SSR) for all content
- ✅ Semantic HTML5 structure
- ✅ Comprehensive meta tags (title, description, keywords)
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card meta tags
- ✅ JSON-LD structured data (Organization, Product)
- ✅ Dynamic sitemap generation
- ✅ Robots.txt configuration
- ✅ Canonical URLs
- ✅ Mobile-responsive design
- ✅ Accessible (ARIA labels, semantic elements)

### Verifying SSR

To verify that content is server-rendered and crawlable:

1. View page source (Ctrl+U / Cmd+Option+U)
2. All content should be visible in the HTML
3. Use Google's [Rich Results Test](https://search.google.com/test/rich-results) to verify structured data

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform supporting Node.js:
- AWS Amplify
- Netlify
- Railway
- DigitalOcean App Platform

## Customization

### Branding

1. Update company name in `src/app/layout.tsx` and components
2. Replace colors in `src/app/globals.css` (CSS variables at top)
3. Update fonts in `src/app/layout.tsx`
4. Add your logo to `public/` directory

### Content

1. Edit section content in respective components
2. Update SEO metadata in `src/app/layout.tsx` and `src/app/page.tsx`
3. Modify structured data in `src/app/page.tsx`

## License

MIT License - feel free to use for your business!

## Support

For questions or issues, please open a GitHub issue or contact [your-email@example.com].

