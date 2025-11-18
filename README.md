# Cozy Corner Coffee Website

A modern, responsive coffee shop website built with Next.js, TypeScript, and Tailwind CSS. Features easy content management through Netlify CMS and is optimized for performance and accessibility.

## Features

- 🎨 **Modern Design**: Clean, coffee-themed design with custom color palette
- 📱 **Mobile-First**: Fully responsive design that works on all devices
- ♿ **Accessible**: WCAG AA compliant with semantic HTML and ARIA support
- ⚡ **Fast**: Optimized for performance with lazy loading and efficient bundling
- 📝 **Easy Content Management**: Netlify CMS for non-technical users to update content
- 🔍 **SEO Optimized**: Structured data, meta tags, and sitemap generation
- 📊 **Analytics Ready**: Google Analytics 4 integration with privacy compliance

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **CMS**: Netlify CMS
- **Hosting**: Netlify (static export)
- **Forms**: Netlify Forms
- **Analytics**: Google Analytics 4

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd coffee-shop-site
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
coffee-shop-site/
├── admin/                  # Netlify CMS configuration
├── public/                 # Static assets (images, icons)
├── src/
│   ├── components/          # Reusable React components
│   ├── data/              # JSON data files (menu, site info)
│   ├── pages/              # Next.js pages
│   ├── styles/             # Global styles and Tailwind config
│   └── lib/               # Utilities and helpers
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Content Management

The coffee shop owner can easily update content through the Netlify CMS:

1. Navigate to `/admin` on the deployed site
2. Log in with Netlify credentials
3. Update menu items, prices, hours, and content
4. Changes are automatically deployed when saved

### What Can Be Edited

- **Menu Items**: Add, edit, or remove menu items
- **Categories**: Manage coffee, tea, pastries, and seasonal categories
- **Site Information**: Update hours, address, contact details
- **Home Page**: Edit hero content and featured items
- **Pages**: Update content for all pages

## Deployment

### Netlify (Recommended)

1. Push code to GitHub repository
2. Connect repository to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `out`
4. Deploy automatically on push

### Manual Build

```bash
npm run build
```

The static files will be in the `out` directory, ready for deployment to any static hosting service.

## Customization

### Colors

Edit the color palette in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'coffee-brown': '#4A2E2A',
      'cream': '#F6EFEA',
      'warm-amber': '#D98B3A',
      'neutral-text': '#222222',
    }
  }
}
```

### Fonts

Update font imports in `src/styles/globals.css` and font families in `tailwind.config.js`.

### Content

Update data files in `src/data/`:
- `menu.json` - Menu items and categories
- `site-info.json` - Business information and hours
- `home.json` - Home page specific content

## Performance

The site is optimized for:

- **Lighthouse Score**: 90+ across all categories
- **Core Web Vitals**: LCP < 2.0s, CLS < 0.05, TTI < 3.0s
- **Bundle Size**: Optimized with code splitting
- **Image Optimization**: Next.js Image component with lazy loading

## Accessibility

- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance (WCAG AA)
- Focus management
- Skip links

## SEO

- Meta tags for all pages
- Open Graph tags for social sharing
- Twitter Card tags
- Structured data (JSON-LD)
- XML sitemap
- Robots.txt
- Canonical URLs

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions:

- Email: hello@cozycornercoffee.com
- Phone: (555) 123-4567
- Address: 123 Main Street, Downtown, City 12345# coffeshopsite-try1
