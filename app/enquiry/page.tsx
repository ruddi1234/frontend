// /app/enquiry/page.tsx
'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { SectionHeader } from '@/components/SectionHeader';
import { Mail, Phone, Clock } from 'lucide-react';

function EnquiryContent() {
  const searchParams = useSearchParams();
  const [productSlug, setProductSlug] = useState<string | undefined>();

  useEffect(() => {
    const product = searchParams.get('product');
    if (product) {
      setProductSlug(product);
    }
  }, [searchParams]);

  return <EnquiryForm initialProductSlug={productSlug} />;
}

export default function EnquiryPage() {

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 to-white">
        <div className="container mx-auto px-6">
          <SectionHeader
            title="Request a Quotation"
            subtitle="Fill out the form below and our team will get back to you with a customized quote"
          />

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Quick Response</h3>
                <p className="text-gray-600 text-sm">
                  We'll contact you within 24 hours
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Custom Quote</h3>
                <p className="text-gray-600 text-sm">
                  Tailored pricing for your needs
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Expert Consultation</h3>
                <p className="text-gray-600 text-sm">
                  Free technical guidance included
                </p>
              </motion.div>
            </div>

            <Suspense fallback={<div className="text-center py-12">Loading form...</div>}>
              <EnquiryContent />
            </Suspense>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

