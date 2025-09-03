'use client'

import { motion } from 'framer-motion'
import { Scissors, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-accent-burgundy p-2 rounded-lg">
                <Scissors className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-serif font-bold">Atelie Perla</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Elegance tailored to perfection. Creating bespoke garments that 
              reflect your unique style and sophistication.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-accent-burgundy p-2 rounded-lg transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-accent-burgundy p-2 rounded-lg transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#services" className="hover:text-accent-burgundy transition-colors">Bridal Gowns</a></li>
              <li><a href="#services" className="hover:text-accent-burgundy transition-colors">Evening Wear</a></li>
              <li><a href="#services" className="hover:text-accent-burgundy transition-colors">Men's Suits</a></li>
              <li><a href="#services" className="hover:text-accent-burgundy transition-colors">Custom Clothing</a></li>
              <li><a href="#services" className="hover:text-accent-burgundy transition-colors">Alterations</a></li>
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#about" className="hover:text-accent-burgundy transition-colors">About Us</a></li>
              <li><a href="#portfolio" className="hover:text-accent-burgundy transition-colors">Portfolio</a></li>
              <li><a href="#blog" className="hover:text-accent-burgundy transition-colors">Blog</a></li>
              <li><a href="#contact" className="hover:text-accent-burgundy transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-accent-burgundy transition-colors">Appointments</a></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 mt-0.5 text-accent-burgundy" />
                <span className="text-sm">Rruga Centrale, Fier 9001, Albania</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-accent-burgundy" />
                <span className="text-sm">+355 69 123 4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-accent-burgundy" />
                <span className="text-sm">info@atelieperla.al</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 text-center text-gray-400"
        >
          <p>&copy; {currentYear} Atelie Perla. All rights reserved. Crafted with elegance in Fier, Albania.</p>
        </motion.div>
      </div>
    </footer>
  )
}