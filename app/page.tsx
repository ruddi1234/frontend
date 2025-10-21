'use client'

import { motion } from 'framer-motion'
import { Battery, Car, Sun, Phone, Mail, MapPin, Facebook, Instagram, MessageCircle, Linkedin, Star, ChevronDown } from 'lucide-react'

export default function Home() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const products = [
    {
      icon: Battery,
      title: 'Inverter Batteries',
      description: 'Efficient power backup for homes and offices',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Car,
      title: 'Car Batteries',
      description: 'Reliable starting power and long life',
      color: 'from-primary-600 to-primary-700'
    },
    {
      icon: Sun,
      title: 'Solar Systems',
      description: 'Clean energy solutions for modern homes',
      color: 'from-accent-500 to-accent-600'
    }
  ]

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <main className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAgMi4yMS0xLjc5IDQtNCA0cy00LTEuNzktNC00IDEuNzktNCA0LTQgNCAxLjc5IDQgNHptMCAyNGMwIDIuMjEtMS43OSA0LTQgNHMtNC0xLjc5LTQtNCAxLjc5LTQgNC00IDQgMS43OSA0IDR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-5 h-5 fill-accent-400 text-accent-400" />
              <span className="text-accent-400 font-semibold">5.0 (10+ verified reviews)</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Powering Homes, Cars & Businesses with Trust
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-4 max-w-4xl mx-auto">
              Malik & Co. — Trusted Dealer for Inverter Batteries, Car Batteries & Solar Products
            </p>
            
            <p className="text-lg text-blue-200 mb-8 italic">
              Reliable Power Solutions
            </p>
            
            <button
              onClick={scrollToContact}
              className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Contact Now
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-white animate-bounce" />
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-900">
              About Us
            </h2>
            
            <div className="w-24 h-1 bg-accent-500 mx-auto mb-12"></div>
            
            <div className="bg-gradient-to-br from-primary-50 to-blue-50 p-8 md:p-12 rounded-2xl shadow-lg">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center">
                Malik & Co. is a trusted name in Rohtak for inverter and car batteries, as well as reliable solar energy solutions. With quality products and prompt service, we ensure uninterrupted power for homes and businesses.
              </p>
              
              <div className="mt-8 flex items-center justify-center gap-6 text-primary-700">
                <div className="text-center">
                  <MapPin className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Based in Rohtak</p>
                </div>
                <div className="text-center">
                  <Battery className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Quality Products</p>
                </div>
                <div className="text-center">
                  <Phone className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Prompt Service</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-900">
              Our Products & Services
            </h2>
            
            <div className="w-24 h-1 bg-accent-500 mx-auto mb-16"></div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {products.map((product, index) => {
                const Icon = product.icon
                return (
                  <motion.div
                    key={product.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeIn}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${product.color} rounded-xl flex items-center justify-center mb-6`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">{product.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{product.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-900">
              Get in Touch
            </h2>
            
            <div className="w-24 h-1 bg-accent-500 mx-auto mb-16"></div>
            
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary-900 to-primary-800 text-white p-8 md:p-12 rounded-2xl shadow-2xl">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                  
                  <div className="space-y-4">
                    <a href="tel:+919215523495" className="flex items-start gap-4 hover:text-accent-400 transition-colors group">
                      <Phone className="w-6 h-6 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-semibold">Phone</p>
                        <p className="text-blue-200">+91 92155 23495</p>
                      </div>
                    </a>
                    
                    <a href="mailto:malikcfcompany@gmail.com" className="flex items-start gap-4 hover:text-accent-400 transition-colors group">
                      <Mail className="w-6 h-6 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-blue-200">malikcfcompany@gmail.com</p>
                      </div>
                    </a>
                    
                    <div className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold">Address</p>
                        <p className="text-blue-200">44 FF, Shyam Lal Market<br />Hisar Road, Rohtak</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8">
                    <p className="font-semibold mb-4">Quick Connect</p>
                    <div className="flex gap-4">
                      <a href="https://wa.me/919215523495" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 p-3 rounded-lg transition-all hover:scale-110">
                        <MessageCircle className="w-6 h-6" />
                      </a>
                      <a href="tel:+919215523495" className="bg-blue-500 hover:bg-blue-600 p-3 rounded-lg transition-all hover:scale-110">
                        <Phone className="w-6 h-6" />
                      </a>
                      <a href="mailto:malikcfcompany@gmail.com" className="bg-red-500 hover:bg-red-600 p-3 rounded-lg transition-all hover:scale-110">
                        <Mail className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <h3 className="text-xl font-bold mb-4">Business Hours</h3>
                  <div className="space-y-2 text-blue-100">
                    <p>Monday - Saturday: 9:00 AM - 8:00 PM</p>
                    <p>Sunday: 10:00 AM - 6:00 PM</p>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-5 h-5 fill-accent-400 text-accent-400" />
                      <Star className="w-5 h-5 fill-accent-400 text-accent-400" />
                      <Star className="w-5 h-5 fill-accent-400 text-accent-400" />
                      <Star className="w-5 h-5 fill-accent-400 text-accent-400" />
                      <Star className="w-5 h-5 fill-accent-400 text-accent-400" />
                    </div>
                    <p className="text-sm text-blue-200">5.0 rating from 10+ verified customers</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-accent-400">Malik & Co.</h3>
              <p className="text-gray-400 mb-4">Reliable Power Solutions for Homes, Cars & Businesses</p>
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                <p>44 FF, Shyam Lal Market, Hisar Road, Rohtak</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Our Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Inverter Batteries</li>
                <li>Car Batteries</li>
                <li>Solar Systems</li>
                <li>Power Backup Solutions</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Connect With Us</h4>
              <div className="flex gap-4 mb-4">
                <a href="#" className="bg-blue-600 hover:bg-blue-700 p-2 rounded transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-pink-600 hover:bg-pink-700 p-2 rounded transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://wa.me/919215523495" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 p-2 rounded transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="bg-blue-700 hover:bg-blue-800 p-2 rounded transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
              <p className="text-gray-400 text-sm">
                <Phone className="w-4 h-4 inline mr-2" />
                +91 92155 23495
              </p>
              <p className="text-gray-400 text-sm mt-2">
                <Mail className="w-4 h-4 inline mr-2" />
                malikcfcompany@gmail.com
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025 Malik & Co. — All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

