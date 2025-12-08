// /app/products/[slug]/page.tsx
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Battery, Zap } from 'lucide-react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BadgeContactPrice } from '@/components/BadgeContactPrice';
import { SpecList } from '@/components/SpecList';
import { GreenButton } from '@/components/GreenButton';
import { PRODUCTS, ROUTES } from '@/constants';
import { Product } from '@/types/Product';
import { use } from 'react';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = use(params);
  const product: Product | undefined = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 to-white">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
            <h2 className="text-3xl font-bold text-gray-700 mb-4">Product Not Found</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              The product you're looking for doesn't exist or has been removed.
            </p>
            <GreenButton href={ROUTES.PRODUCTS} variant="primary">
              View All Products
            </GreenButton>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const Icon = product.category === 'battery' ? Battery : Zap;
  const categoryLabel = product.category === 'battery' ? 'Battery Pack' : 'EV Charger';

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <Link
              href={ROUTES.PRODUCTS}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Products
            </Link>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-primary-200 font-semibold uppercase tracking-wide">
                {categoryLabel}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">{product.name}</h1>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              {product.shortDescription}
            </p>

            <div className="flex items-center gap-4">
              <BadgeContactPrice />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Specifications */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Specifications</h2>
                {product.specs && <SpecList specs={product.specs} />}
              </motion.div>

              {/* Product Info & CTA */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl shadow-lg border-2 border-primary-100"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Product Overview</h2>
                
                <div className="space-y-4 mb-8">
                  <p className="text-gray-700 leading-relaxed">
                    {product.shortDescription}
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Perfect for {product.category === 'battery' 
                      ? 'medium and heavy-duty electric vehicles requiring high-capacity energy storage'
                      : 'fast and efficient charging of electric vehicle fleets and commercial depots'}.
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Key Features:</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-primary-600 mt-1">✓</span>
                        <span>High efficiency and reliability</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary-600 mt-1">✓</span>
                        <span>Industry-leading warranty</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary-600 mt-1">✓</span>
                        <span>Customizable for your needs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary-600 mt-1">✓</span>
                        <span>Dedicated technical support</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <GreenButton
                  href={`${ROUTES.ENQUIRY}?product=${product.slug}`}
                  variant="primary"
                  className="w-full text-lg"
                >
                  Request Quotation
                </GreenButton>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

