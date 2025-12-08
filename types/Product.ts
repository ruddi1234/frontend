// /types/Product.ts
export type Product = {
  id: string;
  slug: string;
  name: string;
  category: 'battery' | 'charger';
  shortDescription: string;
  specs?: Record<string, string | number>;
  heroImage?: string;
};

