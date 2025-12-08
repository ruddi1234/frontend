// /components/GreenButton.tsx
'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GreenButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export function GreenButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  disabled = false,
  type = 'button',
}: GreenButtonProps) {
  const baseClasses = 'px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2';
  
  const variantClasses = {
    primary: 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl',
    secondary: 'bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg',
    outline: 'border-2 border-primary-600 text-primary-700 hover:bg-primary-50',
  };

  const buttonContent = (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
    </motion.button>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        className={`${baseClasses} ${variantClasses[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {children}
      </motion.a>
    );
  }

  return buttonContent;
}

