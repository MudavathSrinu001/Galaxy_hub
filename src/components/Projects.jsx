import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaExternalLinkAlt } from 'react-icons/fa'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const projects = [
    {
      title: 'L&T Electrical Project',
      description: 'Major electrical infrastructure project for L&T, showcasing our expertise in large-scale industrial installations.',
      image: '/27a4e990-be8d-48ec-9718-4a0023020540.__CR0,0,1464,600_PT0_SX1464_V1___.jpg',
      featured: true,
    },
    {
      title: 'Hyderabad Commercial Complex',
      description: 'Complete electrical installation for a modern commercial complex in the heart of Hyderabad.',
      image: '/crisscross-profile-light-ceiling-design.jpg',
      featured: false,
    },
    {
      title: 'Industrial Manufacturing Unit',
      description: 'High-voltage electrical systems for a state-of-the-art manufacturing facility.',
      image: '/_fbb92259-50b4-4290-8178-690f8aeea34a.webp',
      featured: false,
    },
    {
      title: 'Residential Township',
      description: 'Comprehensive electrical solutions for a premium residential township development.',
      image: '/zoomer-1000x1000.webp',
      featured: false,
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
    <section id="projects" ref={ref} className="py-24 lg:py-32 px-6 lg:px-12 bg-electric-navy">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">Our Projects</span>
          </h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto mt-4" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            Showcasing excellence across Hyderabad's electrical landscape
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className={`relative overflow-hidden rounded-2xl glass border ${
                project.featured
                  ? 'md:col-span-2 border-electric-blue/50'
                  : 'border-transparent hover:border-electric-blue/50'
              } transition-all group`}
            >
              <div className="relative h-64 md:h-80 overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-electric-dark via-electric-dark/50 to-transparent" />
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-electric-blue to-electric-cyan text-white px-4 py-2 rounded-full text-sm font-bold">
                    Featured Project
                  </div>
                )}
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-electric-blue transition-colors">
                    {project.title}
                  </h3>
                  <FaExternalLinkAlt className="text-electric-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects


