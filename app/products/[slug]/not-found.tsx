// /app/products/[slug]/not-found.tsx
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GreenButton } from '@/components/GreenButton';
import { ROUTES } from '@/constants';

export default function NotFound() {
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

