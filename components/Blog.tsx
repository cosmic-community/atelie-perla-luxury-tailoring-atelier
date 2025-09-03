'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { BlogPost } from '@/types'

interface BlogProps {
  blogPosts: BlogPost[]
}

const defaultBlogPosts = [
  {
    title: '2024 Wedding Dress Trends: What\'s Hot This Season',
    excerpt: 'Discover the latest trends in bridal fashion, from minimalist silhouettes to vintage-inspired details.',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=400&fit=crop&auto=format',
    date: '2024-01-15',
    readTime: 5,
    category: 'Fashion Trends'
  },
  {
    title: 'The Art of Perfect Fit: Understanding Suit Measurements',
    excerpt: 'Learn the secrets of achieving the perfect fit in men\'s tailoring, from shoulder width to trouser length.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&auto=format',
    date: '2024-01-10',
    readTime: 7,
    category: 'Style Tips'
  },
  {
    title: 'Fabric Selection Guide: Choosing the Right Material',
    excerpt: 'From silk to wool, understand how different fabrics can transform your garment and enhance your style.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format',
    date: '2024-01-05',
    readTime: 6,
    category: 'Craftsmanship'
  }
]

export default function Blog({ blogPosts }: BlogProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const displayPosts = blogPosts && blogPosts.length > 0 
    ? blogPosts.map(post => ({
        title: post.title,
        excerpt: post.metadata?.excerpt || '',
        image: post.metadata?.featured_image?.imgix_url || defaultBlogPosts[0].image,
        date: post.metadata?.published_date || post.created_at,
        readTime: post.metadata?.read_time || 5,
        category: post.metadata?.category || 'Fashion',
        slug: post.slug
      }))
    : defaultBlogPosts.map(post => ({ ...post, slug: '' }))

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <section id="blog" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
            Fashion <span className="text-gradient">Insights</span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest fashion trends, style tips, and behind-the-scenes 
            glimpses into the world of haute couture at Atelie Perla.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {displayPosts.slice(0, 3).map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-lg overflow-hidden shadow-lg hover-scale"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-accent-burgundy text-white px-3 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {formatDate(post.date)}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {post.readTime} min read
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold mb-3 group-hover:text-accent-burgundy transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <button className="inline-flex items-center text-accent-burgundy font-medium hover:text-red-900 transition-colors group">
                  Read More
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <button className="border-2 border-accent-burgundy text-accent-burgundy hover:bg-accent-burgundy hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-300">
            View All Articles
          </button>
        </motion.div>
      </div>
    </section>
  )
}