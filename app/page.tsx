// /app/page.tsx
'use client';

import { motion } from 'framer-motion';
import { Truck, Battery, Bike, Shield, Award, Settings, Headphones } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { SectionHeader } from '@/components/SectionHeader';
import { GreenButton } from '@/components/GreenButton';
import { PRODUCTS, USE_CASES, TRUST_POINTS, ROUTES } from '@/constants';

const iconMap: Record<string, any> = {
  truck: Truck,
  battery: Battery,
  bike: Bike,
  shield: Shield,
  badge: Award,
  settings: Settings,
  headphones: Headphones,
};

export default function Home() {
  const batteryProducts = PRODUCTS.filter((p) => p.category === 'battery');
  const chargerProducts = PRODUCTS.filter((p) => p.category === 'charger');

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Product Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeader
            title="Our Products"
            subtitle="Premium battery packs and charging solutions for your business needs"
          />

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Battery Packs
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {batteryProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              EV Charging Solutions
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {chargerProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <GreenButton href={ROUTES.PRODUCTS} variant="outline" className="text-lg">
              View All Products
            </GreenButton>
          </motion.div>
        </div>
      </section>

      {/* Applications / Use Cases */}
      <section className="py-20 bg-neutral-100">
        <div className="container mx-auto px-6">
          <SectionHeader
            title="Applications & Use Cases"
            subtitle="Powering diverse industries and vehicle types"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {USE_CASES.map((useCase, index) => {
              const Icon = iconMap[useCase.icon] || Battery;
              return (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {useCase.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Malik & Company */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeader
            title="Why Choose Malik & Company"
            subtitle="Trusted partner for B2B EV and battery solutions"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_POINTS.map((point, index) => {
              const Icon = iconMap[point.icon] || Shield;
              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-xl shadow-lg hover:shadow-2xl border-2 border-primary-100 transition-all"
                >
                  <div className="w-16 h-16 bg-primary-600 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {point.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-700 to-primary-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto text-white"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Power Your Business?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Get a customized quotation for battery packs and charging solutions tailored to your needs.
            </p>
            <GreenButton href={ROUTES.ENQUIRY} variant="secondary" className="text-lg">
              Request Quotation
            </GreenButton>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
