'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { TeamMember } from '@/types'

interface AboutProps {
  teamMembers: TeamMember[]
}

export default function About({ teamMembers }: AboutProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="section-padding bg-neutral-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
            About <span className="text-gradient">Atelie Perla</span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Founded in the heart of Fier, Albania, Atelie Perla represents the pinnacle of 
            bespoke tailoring. Our philosophy centers on creating unique, handmade fashion 
            that reflects the individuality and elegance of each client.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format"
              alt="Atelie Perla Workshop"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-serif font-bold">
              Craftsmanship Meets Innovation
            </h3>
            <p className="text-gray-600 leading-relaxed">
              At Atelie Perla, we blend traditional tailoring techniques passed down through 
              generations with modern design sensibilities. Every piece we create is a 
              testament to our commitment to excellence and attention to detail.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our skilled artisans work with the finest fabrics and materials, ensuring that 
              each garment not only fits perfectly but also stands as a work of art. We believe 
              that true luxury lies in the perfect harmony of comfort, style, and craftsmanship.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-burgundy">15+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-burgundy">500+</div>
                <div className="text-sm text-gray-600">Happy Clients</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Team Members */}
        {teamMembers && teamMembers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="text-3xl font-serif font-bold text-center mb-12">
              Meet Our Master Tailors
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.slice(0, 3).map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="text-center group"
                >
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={member.metadata?.photo?.imgix_url 
                        ? `${member.metadata.photo.imgix_url}?w=400&h=400&fit=crop&auto=format`
                        : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format'
                      }
                      alt={member.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2">{member.title}</h4>
                  <p className="text-accent-burgundy font-medium mb-2">
                    {member.metadata?.role || 'Master Tailor'}
                  </p>
                  {member.metadata?.experience_years && (
                    <p className="text-sm text-gray-600">
                      {member.metadata.experience_years} years of experience
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}