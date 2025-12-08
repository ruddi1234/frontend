// /app/products/page.tsx
'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { SectionHeader } from '@/components/SectionHeader';
import { PRODUCTS } from '@/constants';

export default function ProductsPage() {
  const batteryProducts = PRODUCTS.filter((p) => p.category === 'battery');
  const chargerProducts = PRODUCTS.filter((p) => p.category === 'charger');

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 to-white">
        <div className="container mx-auto px-6">
          <SectionHeader
            title="All Products"
            subtitle="Explore our complete range of battery packs and EV charging solutions"
          />

          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              Battery Packs
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {batteryProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              EV Charging Solutions
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {chargerProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

