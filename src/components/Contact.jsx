import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaPhone, FaEnvelope, FaInstagram } from 'react-icons/fa'
import { FaMapMarkerAlt } from 'react-icons/fa'
import Logo from './Logo'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic would go here
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    {
      icon: <FaPhone />,
      label: 'Phone',
      value: '81858 21873',
      link: 'tel:8185821873',
    },
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'Rockstarchandu2k20@Gmail.com',
      link: 'mailto:Rockstarchandu2k20@Gmail.com',
    },
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Hyderabad, India',
      link: '#',
    },
  ]

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-32 px-6 lg:px-12 bg-electric-dark">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <div className="w-24 h-1 bg-electric-blue mx-auto mt-4" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            Ready to power your next project? Let's connect
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">
                Contact Information
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Reach out to us through any of these channels. We're here to help with all your electrical needs.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 glass p-6 rounded-xl hover:border-electric-blue/50 border border-transparent transition-all group"
                >
                  <div className="text-3xl text-electric-blue group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">{info.label}</div>
                    <div className="text-lg font-semibold text-white group-hover:text-electric-blue transition-colors">
                      {info.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-8"
            >
              <h4 className="text-xl font-semibold text-white mb-4">Follow Us</h4>
              <motion.a
                href="https://www.instagram.com/omsree09?igsh=MXQzdDRybXE1cjU3NQ=="
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="inline-flex items-center space-x-3 glass px-6 py-4 rounded-xl hover:border-electric-blue/50 border border-transparent transition-all group"
              >
                <FaInstagram className="text-2xl text-electric-blue group-hover:scale-110 transition-transform" />
                <span className="text-white font-medium group-hover:text-electric-blue transition-colors">
                  Instagram
                </span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass rounded-2xl p-8 lg:p-12"
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-electric-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-electric-blue transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-electric-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-electric-blue transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-electric-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-electric-blue transition-colors"
                  placeholder="Your Phone Number"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-electric-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-electric-blue transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-8 py-4 bg-gradient-to-r from-electric-blue to-electric-cyan text-white font-semibold rounded-lg shadow-lg hover:shadow-electric-blue/50 transition-all"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-24 pt-12 border-t border-electric-blue/20"
      >
        <div className="flex flex-col items-center space-y-6">
          <Logo className="opacity-80" />
          <div className="text-center">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Galaxy Hub. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Powering Hyderabad with Excellence in Electrical Engineering
            </p>
          </div>
        </div>
      </motion.footer>
    </section>
  )
}

export default Contact

