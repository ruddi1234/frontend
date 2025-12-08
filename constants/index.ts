// /constants/index.ts
import { Product } from '@/types/Product';

export const THEME = {
  primary500: '#2E7D32', // deep green
  primary400: '#4CAF50',
  accent: '#0F172A', // graphite
  muted: '#A7DB8D', // light green accent
  neutral100: '#F7FAFC', // off-white
};

export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  ENQUIRY: '/enquiry',
};

export const PRODUCTS: Product[] = [
  {
    id: 'bat-001',
    slug: 'lithium-modular-100kwh',
    name: 'Lithium Modular 100kWh',
    category: 'battery' as const,
    shortDescription: 'High-density modular battery pack for medium & heavy EVs',
    specs: {
      Capacity: '100 kWh',
      Voltage: '400 V',
      'Cycle Life': '3000 cycles',
      'Max Continuous Discharge': '250 A',
      'Warranty': '5 years',
    },
    heroImage: '/assets/battery-100kwh.jpg',
  },
  {
    id: 'bat-002',
    slug: 'lithium-modular-50kwh',
    name: 'Lithium Modular 50kWh',
    category: 'battery' as const,
    shortDescription: 'Compact modular battery pack for light EVs and fleet vehicles',
    specs: {
      Capacity: '50 kWh',
      Voltage: '350 V',
      'Cycle Life': '3000 cycles',
      'Max Continuous Discharge': '150 A',
      'Warranty': '5 years',
    },
    heroImage: '/assets/battery-50kwh.jpg',
  },
  {
    id: 'chg-001',
    slug: 'fast-charge-station-150kw',
    name: 'Fast Charge Station 150 kW',
    category: 'charger' as const,
    shortDescription: 'High-power DC fast charger for fleet & depot charging',
    specs: {
      Power: '150 kW',
      Connector: 'CCS2 / CHAdeMO',
      'Cooling': 'Liquid-cooled',
      'Peak Efficiency': '96%',
      'Warranty': '3 years',
    },
    heroImage: '/assets/charger-150kw.jpg',
  },
  {
    id: 'chg-002',
    slug: 'ac-charging-station-22kw',
    name: 'AC Charging Station 22 kW',
    category: 'charger' as const,
    shortDescription: 'AC charging solution for workplace and overnight fleet charging',
    specs: {
      Power: '22 kW',
      Connector: 'Type 2',
      'Phases': '3-phase',
      'Efficiency': '94%',
      'Warranty': '3 years',
    },
    heroImage: '/assets/charger-22kw.jpg',
  },
];

export const SITE = {
  name: 'Malik & Company',
  tagline: 'Powering Mobility — Batteries & Charging Solutions for Business',
  contactEmail: 'sales@malikco.example',
};

export const USE_CASES = [
  {
    title: 'Fleet Operations',
    description: 'Efficient charging and battery solutions for commercial vehicle fleets',
    icon: 'truck',
  },
  {
    title: 'Stationary Storage',
    description: 'Grid-scale and commercial energy storage systems',
    icon: 'battery',
  },
  {
    title: 'Light EVs',
    description: 'Battery packs for e-scooters, e-rickshaws, and light commercial vehicles',
    icon: 'bike',
  },
  {
    title: 'Heavy Vehicles',
    description: 'High-capacity solutions for buses, trucks, and industrial EVs',
    icon: 'truck',
  },
];

export const TRUST_POINTS = [
  {
    title: 'Extended Warranty',
    description: 'Comprehensive warranty coverage with fast support',
    icon: 'shield',
  },
  {
    title: 'Certified Quality',
    description: 'ISO certified products meeting global standards',
    icon: 'badge',
  },
  {
    title: 'Custom Solutions',
    description: 'Tailored battery and charging solutions for your needs',
    icon: 'settings',
  },
  {
    title: 'After-Sales Support',
    description: 'Dedicated technical support and maintenance services',
    icon: 'headphones',
  },
];

