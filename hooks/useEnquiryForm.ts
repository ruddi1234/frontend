// /hooks/useEnquiryForm.ts
import { useState, useCallback } from 'react';
import { Enquiry } from '@/types/Enquiry';
import { saveEnquiry, postEnquiry } from '@/services/enquiryService';

interface FormErrors {
  companyName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  productSlug?: string;
}

export function useEnquiryForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);

  const validate = useCallback((data: Partial<Enquiry>): boolean => {
    const newErrors: FormErrors = {};

    if (!data.companyName?.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!data.contactName?.trim()) {
      newErrors.contactName = 'Contact name is required';
    }

    if (!data.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!data.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-\+\(\)]+$/.test(data.phone)) {
      newErrors.phone = 'Invalid phone number format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, []);

  const submit = useCallback(async (data: Partial<Enquiry>) => {
    if (!validate(data)) {
      return false;
    }

    setIsLoading(true);
    setSuccess(false);
    setErrors({});

    try {
      const enquiryData: Enquiry = {
        ...data,
        companyName: data.companyName!,
        contactName: data.contactName!,
        email: data.email!,
        phone: data.phone!,
      } as Enquiry;

      // Try to post to API first if URL is set
      if (process.env.NEXT_PUBLIC_API_URL) {
        try {
          await postEnquiry(enquiryData);
        } catch (apiError) {
          // Fallback to localStorage
          console.warn('API post failed, using localStorage:', apiError);
          saveEnquiry(enquiryData);
        }
      } else {
        // Default to localStorage
        saveEnquiry(enquiryData);
      }

      setSuccess(true);
      return true;
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      setErrors({ email: 'Failed to submit enquiry. Please try again.' });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [validate]);

  const reset = useCallback(() => {
    setErrors({});
    setSuccess(false);
    setIsLoading(false);
  }, []);

  return {
    submit,
    isLoading,
    errors,
    success,
    reset,
  };
}

