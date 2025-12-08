// /components/EnquiryForm.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useEnquiryForm } from '@/hooks/useEnquiryForm';
import { InputField } from './InputField';
import { GreenButton } from './GreenButton';
import { PRODUCTS } from '@/constants';
import { Enquiry } from '@/types/Enquiry';

interface EnquiryFormProps {
  initialProductSlug?: string;
}

export function EnquiryForm({ initialProductSlug }: EnquiryFormProps) {
  const router = useRouter();
  const { submit, isLoading, errors, success, reset } = useEnquiryForm();
  const [formData, setFormData] = useState<Partial<Enquiry>>({
    productSlug: initialProductSlug || '',
  });

  const handleChange = (field: keyof Enquiry, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      // Clear error when user starts typing
      reset();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const product = PRODUCTS.find((p) => p.slug === formData.productSlug);
    
    const enquiryData: Partial<Enquiry> = {
      ...formData,
      productName: product?.name,
    };

    const result = await submit(enquiryData);
    if (result) {
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          companyName: '',
          contactName: '',
          email: '',
          phone: '',
          productSlug: '',
          quantity: '',
          deliveryDate: '',
          message: '',
        });
        reset();
      }, 3000);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
    >
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mb-6 p-4 bg-green-50 border-2 border-green-500 rounded-xl flex items-center gap-3"
          >
            <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-green-900">Enquiry Submitted Successfully!</p>
              <p className="text-sm text-green-700">We'll get back to you soon.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <InputField
          label="Company Name"
          value={formData.companyName || ''}
          onChange={(e) => handleChange('companyName', e.target.value)}
          error={errors.companyName}
          required
        />

        <InputField
          label="Contact Person"
          value={formData.contactName || ''}
          onChange={(e) => handleChange('contactName', e.target.value)}
          error={errors.contactName}
          required
        />

        <InputField
          label="Email"
          type="email"
          value={formData.email || ''}
          onChange={(e) => handleChange('email', e.target.value)}
          error={errors.email}
          required
        />

        <InputField
          label="Phone"
          type="tel"
          value={formData.phone || ''}
          onChange={(e) => handleChange('phone', e.target.value)}
          error={errors.phone}
          required
        />

        <InputField
          label="Product of Interest"
          value={formData.productSlug || ''}
          onChange={(e) => handleChange('productSlug', e.target.value)}
          error={errors.productSlug}
          isSelect
        >
          <option value="">Select a product...</option>
          {PRODUCTS.map((product) => (
            <option key={product.id} value={product.slug}>
              {product.name} ({product.category === 'battery' ? 'Battery' : 'Charger'})
            </option>
          ))}
        </InputField>

        <InputField
          label="Quantity"
          type="text"
          value={formData.quantity || ''}
          onChange={(e) => handleChange('quantity', e.target.value)}
          placeholder="e.g., 10 units"
        />
      </div>

      <div className="mb-6">
        <InputField
          label="Required Delivery Date (Optional)"
          type="date"
          value={formData.deliveryDate || ''}
          onChange={(e) => handleChange('deliveryDate', e.target.value)}
        />
      </div>

      <div className="mb-8">
        <InputField
          label="Message"
          value={formData.message || ''}
          onChange={(e) => handleChange('message', e.target.value)}
          isTextarea
          rows={5}
          placeholder="Tell us about your requirements..."
        />
      </div>

      <GreenButton
        type="submit"
        variant="primary"
        disabled={isLoading}
        className="w-full md:w-auto"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : (
          'Submit Enquiry'
        )}
      </GreenButton>
    </motion.form>
  );
}

