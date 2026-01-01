import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaUsers, FaAward, FaTools, FaCheckCircle } from 'react-icons/fa'

const Team = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    {
      icon: <FaUsers />,
      number: '20+',
      label: 'Skilled Electrical Workers',
      description: 'Professional team with extensive experience',
    },
    {
      icon: <FaAward />,
      number: '100+',
      label: 'Projects Completed',
      description: 'Successfully delivered across Hyderabad',
    },
    {
      icon: <FaTools />,
      number: '15+',
      label: 'Years Experience',
      description: 'Combined expertise in electrical engineering',
    },
    {
      icon: <FaCheckCircle />,
      number: '100%',
      label: 'Quality Assured',
      description: 'Commitment to excellence in every project',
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
    <section id="team" ref={ref} className="py-24 lg:py-32 px-6 lg:px-12 bg-gradient-to-b from-electric-navy to-electric-dark">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">Our Team</span>
          </h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto mt-4" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            A dedicated team of professionals committed to excellence
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass rounded-2xl p-8 text-center hover:border-electric-blue/50 border border-transparent transition-all group"
            >
              <div className="text-5xl text-electric-blue mb-6 group-hover:scale-110 transition-transform flex justify-center">
                {stat.icon}
              </div>
              <div className="text-5xl font-bold gradient-text mb-3">
                {stat.number}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-electric-blue transition-colors">
                {stat.label}
              </h3>
              <p className="text-gray-400 text-sm">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Team Visual Representation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 glass rounded-2xl p-12 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-6">
            Professional Excellence in Every Project
          </h3>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Our team of 20+ skilled electrical workers brings together years of experience, 
            technical expertise, and a commitment to safety. From industrial installations 
            to residential projects, we ensure the highest standards of quality and professionalism.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Team


