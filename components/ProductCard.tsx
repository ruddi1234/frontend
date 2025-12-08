// /components/ProductCard.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Battery, Zap } from 'lucide-react';
import { Product } from '@/types/Product';
import { BadgeContactPrice } from './BadgeContactPrice';
import { ROUTES } from '@/constants';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const Icon = product.category === 'battery' ? Battery : Zap;
  const categoryLabel = product.category === 'battery' ? 'Battery Pack' : 'EV Charger';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-300"
    >
      <Link href={`${ROUTES.PRODUCTS}/${product.slug}`}>
        <div className="relative h-48 bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
          <Icon className="w-20 h-20 text-white opacity-80" />
          <div className="absolute top-4 right-4">
            <BadgeContactPrice />
          </div>
        </div>
        
        <div className="p-6">
          <div className="mb-2">
            <span className="text-xs font-semibold text-primary-600 uppercase tracking-wide">
              {categoryLabel}
            </span>
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h3>
          
          <p className="text-gray-600 mb-4 leading-relaxed">
            {product.shortDescription}
          </p>
          
          <motion.div
            whileHover={{ x: 5 }}
            className="text-primary-600 font-semibold flex items-center gap-2 mt-4"
          >
            View Details →
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
}

