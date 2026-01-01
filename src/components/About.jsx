import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-24 lg:py-32 px-6 lg:px-12 bg-electric-dark">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">About Us</span>
          </h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Founder Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl glass p-2">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                src="/chandrer pic.jpeg"
                alt="Chander - Founder of Galaxy Hub"
                className="w-full h-auto rounded-xl object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-electric-dark/60 to-transparent rounded-xl" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              Founded by <span className="gradient-text">Chander</span>
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              Founded by Chander, Galaxy Hub is a trusted electrical services company delivering high-quality projects across Hyderabad. With experience working on major projects including L&T, the company leads a skilled team of 20+ professional electrical workers.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Our commitment to excellence, safety, and innovation has made us a preferred partner for industrial, commercial, and residential electrical solutions throughout the region.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="glass px-6 py-3 rounded-lg">
                <div className="text-2xl font-bold gradient-text">20+</div>
                <div className="text-sm text-gray-400">Skilled Workers</div>
              </div>
              <div className="glass px-6 py-3 rounded-lg">
                <div className="text-2xl font-bold gradient-text">L&T</div>
                <div className="text-sm text-gray-400">Major Projects</div>
              </div>
              <div className="glass px-6 py-3 rounded-lg">
                <div className="text-2xl font-bold gradient-text">100%</div>
                <div className="text-sm text-gray-400">Quality Assured</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About


