// /components/SpecList.tsx
'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface SpecListProps {
  specs: Record<string, string | number>;
  className?: string;
}

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
    },
  },
};

export function SpecList({ specs, className = '' }: SpecListProps) {
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="visible"
      className={`space-y-3 ${className}`}
    >
      {Object.entries(specs).map(([key, value]) => (
        <motion.li
          key={key}
          variants={item}
          className="flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-gray-900">{key}:</span>{' '}
            <span className="text-gray-700">{value}</span>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}

