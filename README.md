# Malik & Company - EV & Battery B2B Website

A modern, professional Next.js website for Malik & Company, specializing in B2B Electric Vehicle (EV) batteries and charging solutions for fleets, OEMs, and distributors.

## Features

- **Modern Green/Tech Theme** - Professional eco-industrial design with green/tech color palette
- **Hero Section** - Parallax background with staggered text animations
- **Product Showcase** - Battery packs and EV charging solutions with "Contact for Price" badges
- **Dynamic Product Pages** - Detailed product specifications and information
- **Enquiry Form** - Fully functional form with localStorage persistence and optional API integration
- **Smooth Animations** - Framer Motion animations throughout for a premium feel
- **Fully Responsive** - Mobile-first design that works on all devices

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** (green/tech theme)
- **Framer Motion** (animations)
- **Lucide React** (icons)

## Project Structure

```
/app
  /products
    /[slug]/page.tsx      # Dynamic product detail pages
    page.tsx               # Products listing page
  /enquiry
    page.tsx               # Enquiry form page
  page.tsx                 # Homepage
  layout.tsx
  globals.css

/components
  Navbar.tsx
  Footer.tsx
  Hero.tsx
  ProductCard.tsx
  SectionHeader.tsx
  EnquiryForm.tsx
  GreenButton.tsx
  InputField.tsx
  SpecList.tsx
  BadgeContactPrice.tsx

/hooks
  useLocalStorage.ts
  useEnquiryForm.ts

/services
  enquiryService.ts        # Handles localStorage and optional API calls

/constants
  index.ts                 # Theme, products, routes, site info

/types
  Product.ts
  Enquiry.ts

/public
  /assets                  # Product images (placeholder)
```

## Getting Started

1. **Install dependencies:**
```bash
npm install
```

2. **Run the development server:**
```bash
npm run dev
```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Enquiry Form & Data Storage

### Default Behavior (localStorage)

By default, all enquiry form submissions are stored in the browser's localStorage under the key `malik_enquiries`. This allows the frontend to work completely standalone without a backend.

**To view stored enquiries:**
Open browser DevTools → Application → Local Storage → `malik_enquiries`

The data is stored as a JSON array of enquiry objects with the following structure:
```typescript
{
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  productSlug?: string;
  productName?: string;
  quantity?: string;
  deliveryDate?: string;
  message?: string;
  createdAt: string;
}
```

### Optional API Integration

To enable API posting (with localStorage fallback):

1. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
```

2. The enquiry form will:
   - First attempt to POST to `${NEXT_PUBLIC_API_URL}/enquiries`
   - If the API call fails, automatically fallback to localStorage
   - Store the enquiry locally regardless for redundancy

**API Endpoint Expected:**
- **URL:** `POST ${NEXT_PUBLIC_API_URL}/enquiries`
- **Headers:** `Content-Type: application/json`
- **Body:** Enquiry object (as shown above)

## Customization

### Products

Edit `/constants/index.ts` to add, remove, or modify products:

```typescript
export const PRODUCTS = [
  {
    id: 'bat-001',
    slug: 'lithium-modular-100kwh',
    name: 'Lithium Modular 100kWh',
    category: 'battery',
    shortDescription: '...',
    specs: { ... },
    heroImage: '/assets/battery-100kwh.jpg',
  },
  // Add more products...
];
```

### Theme Colors

Edit `/constants/index.ts` and `/tailwind.config.ts` to customize the color scheme:

```typescript
export const THEME = {
  primary500: '#2E7D32', // deep green
  primary400: '#4CAF50',
  accent: '#0F172A',      // graphite
  muted: '#A7DB8D',       // light green
  neutral100: '#F7FAFC',  // off-white
};
```

### Site Information

Update site name, tagline, and contact email in `/constants/index.ts`:

```typescript
export const SITE = {
  name: 'Malik & Company',
  tagline: 'Powering Mobility — Batteries & Charging Solutions for Business',
  contactEmail: 'sales@malikco.example',
};
```

## Build for Production

```bash
npm run build
npm start
```

Or deploy to Vercel, Netlify, or any Next.js-compatible hosting service.

## Assets

Product images should be placed in `/public/assets/`:
- `/public/assets/battery-100kwh.jpg`
- `/public/assets/battery-50kwh.jpg`
- `/public/assets/charger-150kw.jpg`
- `/public/assets/charger-22kw.jpg`

Currently using placeholder gradient backgrounds. Replace with actual product images.

## Admin View (Optional)

To view all stored enquiries, you can create a simple admin page:

```typescript
// app/admin/page.tsx
'use client';
import { getEnquiries } from '@/services/enquiryService';
import { useEffect, useState } from 'react';

export default function AdminPage() {
  const [enquiries, setEnquiries] = useState([]);
  
  useEffect(() => {
    setEnquiries(getEnquiries());
  }, []);

  return (
    <div>
      {enquiries.map(enq => (
        <div key={enq.id}>{JSON.stringify(enq, null, 2)}</div>
      ))}
    </div>
  );
}
```

## License

All rights reserved © 2025 Malik & Company
