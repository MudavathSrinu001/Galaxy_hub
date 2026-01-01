import { motion } from 'framer-motion'

const Logo = ({ className = '', onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`flex items-center space-x-3 cursor-pointer ${className}`}
      onClick={onClick}
    >
      {/* Icon/Graphic */}
      <div className="relative">
        <svg width="45" height="45" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="logoGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="1" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="logoGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="1" />
              <stop offset="100%" stopColor="#0891B2" stopOpacity="1" />
            </linearGradient>
          </defs>
          
          {/* Central Hub */}
          <circle cx="30" cy="30" r="10" fill="url(#logoGradient1)" opacity="0.9">
            <animate attributeName="r" values="10;12;10" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="30" cy="30" r="15" fill="none" stroke="url(#logoGradient1)" strokeWidth="2" opacity="0.5">
            <animate attributeName="r" values="15;17;15" dur="2s" repeatCount="indefinite"/>
          </circle>
          
          {/* Electrical/Lightning Bolts */}
          <path d="M 30 15 L 36 24 L 32 24 L 40 36 L 30 28 L 34 28 L 22 15 Z" fill="url(#logoGradient2)" opacity="0.9"/>
          <path d="M 15 30 L 24 36 L 20 36 L 28 44 L 18 36 L 22 36 L 10 30 Z" fill="url(#logoGradient2)" opacity="0.8"/>
          <path d="M 45 30 L 36 24 L 40 24 L 32 16 L 42 24 L 38 24 L 50 30 Z" fill="url(#logoGradient2)" opacity="0.8"/>
          <path d="M 30 45 L 24 36 L 28 36 L 20 24 L 30 32 L 26 32 L 38 45 Z" fill="url(#logoGradient2)" opacity="0.9"/>
          
          {/* Orbiting Particles */}
          <circle cx="50" cy="20" r="3" fill="url(#logoGradient1)" opacity="0.7">
            <animateTransform attributeName="transform" type="rotate" values="0 30 30;360 30 30" dur="8s" repeatCount="indefinite"/>
          </circle>
          <circle cx="50" cy="40" r="2.5" fill="url(#logoGradient2)" opacity="0.7">
            <animateTransform attributeName="transform" type="rotate" values="360 30 30;0 30 30" dur="6s" repeatCount="indefinite"/>
          </circle>
          <circle cx="10" cy="30" r="2" fill="url(#logoGradient1)" opacity="0.6">
            <animateTransform attributeName="transform" type="rotate" values="0 30 30;-360 30 30" dur="10s" repeatCount="indefinite"/>
          </circle>
        </svg>
      </div>
      
      {/* Text */}
      <div className="flex flex-col">
        <span className="text-xl font-black bg-gradient-to-r from-electric-blue via-electric-cyan to-electric-purple bg-clip-text text-transparent leading-tight">
          Galaxy
        </span>
        <span className="text-sm font-bold bg-gradient-to-r from-electric-cyan to-electric-blue bg-clip-text text-transparent leading-tight -mt-1">
          HUB
        </span>
      </div>
    </motion.div>
  )
}

export default Logo

