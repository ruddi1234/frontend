// /components/BadgeContactPrice.tsx
'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export function BadgeContactPrice() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-full text-sm font-semibold shadow-lg"
    >
      <MessageCircle className="w-4 h-4" />
      <span>Contact for Price</span>
    </motion.div>
  );
}

