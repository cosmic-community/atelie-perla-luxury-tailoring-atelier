'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Heart, 
  Crown, 
  Users, 
  Shirt, 
  Scissors,
  Star
} from 'lucide-react'
import { Service } from '@/types'

interface ServicesProps {
  services: Service[]
}

const defaultServices = [
  {
    title: 'Bridal Gowns',
    description: 'Your dream wedding dress, crafted with the utmost care and attention to every detail.',
    icon: Heart,
    color: 'text-rose-500'
  },
  {
    title: 'Evening Wear',
    description: 'Elegant gowns and cocktail dresses for your most special occasions.',
    icon: Crown,
    color: 'text-purple-500'
  },
  {
    title: 'Men\'s Suits',
    description: 'Bespoke suits tailored to perfection, from business to black-tie events.',
    icon: Users,
    color: 'text-blue-500'
  },
  {
    title: 'Custom Clothing',
    description: 'Unique pieces designed specifically for your style and preferences.',
    icon: Shirt,
    color: 'text-green-500'
  },
  {
    title: 'Alterations',
    description: 'Expert alterations to ensure your existing garments fit perfectly.',
    icon: Scissors,
    color: 'text-orange-500'
  },
  {
    title: 'Premium Consultation',
    description: 'Personal styling consultation to create your perfect wardrobe.',
    icon: Star,
    color: 'text-yellow-500'
  }
]

const iconMap: Record<string, any> = {
  'heart': Heart,
  'crown': Crown,
  'users': Users,
  'shirt': Shirt,
  'scissors': Scissors,
  'star': Star,
}

export default function Services({ services }: ServicesProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const displayServices = services && services.length > 0 
    ? services.map((service) => ({
        title: service.title,
        description: service.metadata?.description || '',
        icon: iconMap[service.metadata?.icon_name] || Shirt,
        color: 'text-accent-burgundy',
        price: service.metadata?.price_range,
        duration: service.metadata?.duration
      }))
    : defaultServices

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            From bridal gowns to bespoke suits, we offer a complete range of tailoring 
            services to meet all your fashion needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.slice(0, 6).map((service, index) => {
            const IconComponent = service.icon
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-lg p-8 shadow-lg hover-scale border border-gray-100"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-to-br from-accent-burgundy to-red-900 text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-8 w-8" />
                </div>
                
                <h3 className="text-xl font-semibold mb-4 group-hover:text-accent-burgundy transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-4">
                  {service.description}
                </p>
                
                {service.price && (
                  <div className="text-sm text-accent-gold font-medium mb-2">
                    Price: {service.price}
                  </div>
                )}
                
                {service.duration && (
                  <div className="text-sm text-gray-500">
                    Duration: {service.duration}
                  </div>
                )}
                
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="mt-6 h-1 bg-gradient-to-r from-accent-burgundy to-accent-gold rounded-full origin-left"
                />
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <button
            onClick={() => {
              const element = document.querySelector('#contact')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-accent-burgundy hover:bg-red-900 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-300"
          >
            Schedule a Consultation
          </button>
        </motion.div>
      </div>
    </section>
  )
}