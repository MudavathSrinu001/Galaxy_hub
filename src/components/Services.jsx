import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  FaIndustry, 
  FaBuilding, 
  FaHome, 
  FaShieldAlt, 
  FaBolt 
} from 'react-icons/fa'

const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const services = [
    {
      icon: <FaIndustry />,
      title: 'Industrial Electrical Projects',
      description: 'Comprehensive electrical solutions for large-scale industrial facilities with high-voltage systems and automation.',
    },
    {
      icon: <FaBuilding />,
      title: 'Commercial Electrical Installations',
      description: 'Professional electrical installations for offices, retail spaces, and commercial buildings with modern standards.',
    },
    {
      icon: <FaHome />,
      title: 'Residential Electrical Solutions',
      description: 'Complete electrical services for homes including wiring, lighting, and smart home integration.',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Maintenance & Safety Audits',
      description: 'Regular maintenance programs and comprehensive safety audits to ensure optimal performance and compliance.',
    },
    {
      icon: <FaBolt />,
      title: 'High-Voltage & Low-Voltage Systems',
      description: 'Expert installation and maintenance of both high-voltage and low-voltage electrical systems.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="services" ref={ref} className="py-24 lg:py-32 px-6 lg:px-12 bg-gradient-to-b from-electric-dark via-electric-navy to-electric-dark">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">Our Services</span>
          </h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto mt-4" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            Comprehensive electrical solutions tailored to your needs
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass rounded-2xl p-8 hover:border-electric-blue/50 border border-transparent transition-all group"
            >
              <div className="text-5xl text-electric-blue mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-electric-blue transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Services


