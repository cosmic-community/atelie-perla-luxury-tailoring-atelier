'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Eye, Heart } from 'lucide-react'
import { PortfolioItem } from '@/types'

interface PortfolioProps {
  portfolioItems: PortfolioItem[]
}

const defaultPortfolioItems = [
  {
    title: 'Elegant Bridal Gown',
    category: 'bridal',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop&auto=format',
    description: 'A stunning bridal gown with intricate lacework and beading.'
  },
  {
    title: 'Evening Cocktail Dress',
    category: 'evening-wear',
    image: 'https://images.unsplash.com/photo-1566479179817-fe59b012c043?w=600&h=800&fit=crop&auto=format',
    description: 'Sophisticated cocktail dress perfect for special occasions.'
  },
  {
    title: 'Bespoke Business Suit',
    category: 'mens-suits',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&auto=format',
    description: 'Tailored business suit with modern cut and premium fabric.'
  },
  {
    title: 'Custom Evening Gown',
    category: 'evening-wear',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop&auto=format',
    description: 'Flowing evening gown with elegant draping and gold accents.'
  },
  {
    title: 'Wedding Suit',
    category: 'mens-suits',
    image: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=600&h=800&fit=crop&auto=format',
    description: 'Classic wedding suit with contemporary styling.'
  },
  {
    title: 'Formal Ball Gown',
    category: 'evening-wear',
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&h=800&fit=crop&auto=format',
    description: 'Luxurious ball gown with dramatic silhouette and rich burgundy fabric.'
  }
]

export default function Portfolio({ portfolioItems }: PortfolioProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [filter, setFilter] = useState('all')

  const displayItems = portfolioItems && portfolioItems.length > 0 
    ? portfolioItems.map(item => ({
        title: item.title,
        category: item.metadata?.category || 'custom-clothing',
        image: item.metadata?.featured_image?.imgix_url || defaultPortfolioItems[0].image,
        description: item.metadata?.description || ''
      }))
    : defaultPortfolioItems

  const categories = ['all', 'bridal', 'evening-wear', 'mens-suits', 'custom-clothing']
  
  const categoryLabels: Record<string, string> = {
    'all': 'All Work',
    'bridal': 'Bridal',
    'evening-wear': 'Evening Wear',
    'mens-suits': 'Men\'s Suits',
    'custom-clothing': 'Custom Clothing'
  }

  const filteredItems = filter === 'all' 
    ? displayItems 
    : displayItems.filter(item => item.category === filter)

  return (
    <section id="portfolio" className="section-padding bg-neutral-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
            Our <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore our collection of exquisite handcrafted garments, each piece 
            telling a unique story of elegance and sophistication.
          </p>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === category
                    ? 'bg-accent-burgundy text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={`${item.title}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-lg bg-white shadow-lg hover-scale"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Action buttons */}
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors">
                      <Heart className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-accent-burgundy transition-colors">
                  {item.title}
                </h3>
                <span className="inline-block bg-accent-gold/10 text-accent-burgundy px-3 py-1 rounded-full text-xs font-medium">
                  {categoryLabels[item.category] || 'Custom'}
                </span>
              </div>
            </motion.div>
          ))}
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
            Commission Your Piece
          </button>
        </motion.div>
      </div>
    </section>
  )
}