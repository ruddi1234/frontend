// /components/InputField.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { forwardRef, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, ReactNode } from 'react';

interface BaseInputFieldProps {
  label: string;
  error?: string;
  isTextarea?: boolean;
  isSelect?: boolean;
  rows?: number;
  children?: ReactNode;
}

type InputFieldProps = BaseInputFieldProps & (
  | (InputHTMLAttributes<HTMLInputElement> & { isTextarea?: false; isSelect?: false })
  | (TextareaHTMLAttributes<HTMLTextAreaElement> & { isTextarea: true; isSelect?: false })
  | (SelectHTMLAttributes<HTMLSelectElement> & { isSelect: true; isTextarea?: false })
);

export const InputField = forwardRef<
  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  InputFieldProps
>(({ label, error, isTextarea = false, isSelect = false, rows = 4, className = '', children, ...props }, ref) => {
  return (
    <div className="w-full">
      <motion.label
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="block text-sm font-semibold text-gray-700 mb-2"
      >
        {label}
        {props.required && <span className="text-primary-600 ml-1">*</span>}
      </motion.label>
      
      <motion.div
        whileFocus={{ scale: 1.01 }}
        className="relative"
      >
        {isSelect ? (
          <select
            ref={ref as any}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all ${
              error ? 'border-red-500' : 'border-gray-300'
            } ${className}`}
            {...(props as SelectHTMLAttributes<HTMLSelectElement>)}
          >
            {children}
          </select>
        ) : isTextarea ? (
          <textarea
            ref={ref as any}
            rows={rows}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all ${
              error ? 'border-red-500' : 'border-gray-300'
            } ${className}`}
            {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as any}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all ${
              error ? 'border-red-500' : 'border-gray-300'
            } ${className}`}
            {...(props as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-1 text-sm text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

InputField.displayName = 'InputField';

