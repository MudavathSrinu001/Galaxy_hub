import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaShoppingCart, FaTools, FaBolt, FaPlug, FaLightbulb, FaCog } from 'react-icons/fa'

const Shop = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const products = [
    {
      icon: <FaBolt />,
      title: 'Electrical Panels',
      description: 'High-quality electrical panels and distribution boards for industrial and commercial use.',
      price: 'Contact for Pricing',
      category: 'Equipment',
    },
    {
      icon: <FaPlug />,
      title: 'Wiring Solutions',
      description: 'Premium wiring cables and electrical conduits for all types of installations.',
      price: 'Contact for Pricing',
      category: 'Materials',
    },
    {
      icon: <FaLightbulb />,
      title: 'LED Lighting Systems',
      description: 'Energy-efficient LED lighting solutions for residential and commercial spaces.',
      price: 'Contact for Pricing',
      category: 'Lighting',
    },
    {
      icon: <FaTools />,
      title: 'Electrical Tools',
      description: 'Professional-grade electrical tools and testing equipment.',
      price: 'Contact for Pricing',
      category: 'Tools',
    },
    {
      icon: <FaCog />,
      title: 'Automation Systems',
      description: 'Smart home and industrial automation systems for modern electrical control.',
      price: 'Contact for Pricing',
      category: 'Automation',
    },
    {
      icon: <FaBolt />,
      title: 'Safety Equipment',
      description: 'Complete range of electrical safety equipment and protective gear.',
      price: 'Contact for Pricing',
      category: 'Safety',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="shop" ref={ref} className="py-24 lg:py-32 px-6 lg:px-12 bg-gradient-to-b from-electric-dark to-electric-navy">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">Our Shop</span>
          </h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto mt-4" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            Premium electrical products and equipment for all your needs
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass rounded-2xl p-8 hover:border-electric-blue/50 border border-transparent transition-all group"
            >
              <div className="text-5xl text-electric-blue mb-6 group-hover:scale-110 transition-transform">
                {product.icon}
              </div>
              <div className="mb-2">
                <span className="text-xs text-electric-blue font-semibold uppercase tracking-wide">
                  {product.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-electric-blue transition-colors">
                {product.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {product.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-electric-blue/20">
                <span className="text-lg font-semibold text-electric-blue">
                  {product.price}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-electric-blue to-electric-cyan text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-electric-blue/50 transition-all"
                >
                  <FaShoppingCart />
                  <span>Inquire</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 glass rounded-2xl p-12 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Need Custom Solutions?
          </h3>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed mb-8">
            We offer custom electrical products and solutions tailored to your specific requirements. 
            Contact us to discuss your needs and get a personalized quote.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-8 py-4 bg-gradient-to-r from-electric-blue to-electric-cyan text-white font-semibold rounded-lg shadow-lg hover:shadow-electric-blue/50 transition-all"
          >
            Contact Us for Custom Solutions
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Shop

