# Project Structure

Complete file tree for the Malik & Company EV & Battery B2B website.

```
frontend/
├── app/
│   ├── enquiry/
│   │   └── page.tsx                    # Enquiry form page
│   ├── products/
│   │   ├── [slug]/
│   │   │   ├── not-found.tsx           # 404 page for invalid products
│   │   │   └── page.tsx                # Dynamic product detail page
│   │   └── page.tsx                    # Products listing page
│   ├── globals.css                     # Global styles
│   ├── layout.tsx                      # Root layout
│   └── page.tsx                        # Homepage
│
├── components/
│   ├── BadgeContactPrice.tsx           # "Contact for Price" badge
│   ├── EnquiryForm.tsx                 # Enquiry form component
│   ├── Footer.tsx                      # Site footer
│   ├── GreenButton.tsx                 # Styled button component
│   ├── Hero.tsx                        # Homepage hero section
│   ├── InputField.tsx                  # Form input field component
│   ├── Navbar.tsx                      # Navigation bar
│   ├── ProductCard.tsx                 # Product card component
│   ├── SectionHeader.tsx               # Section header with animation
│   └── SpecList.tsx                    # Specifications list component
│
├── constants/
│   └── index.ts                        # Theme, products, routes, site info
│
├── hooks/
│   ├── useEnquiryForm.ts               # Form state and validation hook
│   └── useLocalStorage.ts              # LocalStorage utility hook
│
├── public/
│   └── assets/                         # Product images (placeholders)
│
├── services/
│   └── enquiryService.ts               # Enquiry storage service
│
├── types/
│   ├── Enquiry.ts                      # Enquiry type definition
│   └── Product.ts                      # Product type definition
│
├── next.config.js                      # Next.js configuration
├── package.json                        # Dependencies
├── tailwind.config.ts                  # Tailwind CSS configuration
├── tsconfig.json                       # TypeScript configuration
└── README.md                           # Project documentation
```

## Key Features

✅ **Green/Tech Theme** - Professional eco-industrial design  
✅ **Framer Motion Animations** - Smooth, premium animations throughout  
✅ **LocalStorage Persistence** - All enquiries stored in browser  
✅ **Optional API Integration** - Supports API posting with fallback  
✅ **Fully Responsive** - Mobile-first design  
✅ **TypeScript** - Full type safety  
✅ **Dynamic Routes** - Product pages with clean URLs  

## Pages

- `/` - Homepage with hero, products, use cases, trust points
- `/products` - All products listing
- `/products/[slug]` - Individual product detail pages
- `/enquiry` - Enquiry form page

## Components

All components are reusable, typed, and use Framer Motion for animations.

## Data Flow

1. **Products** - Defined in `/constants/index.ts`
2. **Enquiries** - Stored in localStorage (`malik_enquiries` key)
3. **Optional API** - Configure via `NEXT_PUBLIC_API_URL` environment variable

