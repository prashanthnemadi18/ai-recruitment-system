import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface AICardProps {
  children: ReactNode
  className?: string
  hoverEffect?: boolean
  gradientBorder?: boolean
  onClick?: () => void
}

export default function AICard({
  children,
  className = '',
  hoverEffect = true,
  gradientBorder = false,
  onClick
}: AICardProps) {
  const baseClasses = 'bg-white rounded-2xl shadow-lg backdrop-blur-sm border border-ai-dark-100 overflow-hidden'
  
  const hoverClasses = hoverEffect 
    ? 'hover:shadow-2xl hover:-translate-y-1 transition-all duration-300' 
    : ''
  
  const gradientBorderClasses = gradientBorder
    ? 'bg-gradient-to-r from-ai-blue-500 via-ai-purple-500 to-ai-teal-500 p-0.5'
    : ''
  
  const contentClasses = gradientBorder
    ? 'bg-white rounded-2xl h-full'
    : ''
  
  const combinedClasses = `${baseClasses} ${hoverClasses} ${className}`
  
  const cardContent = (
    <div className={contentClasses}>
      {children}
    </div>
  )
  
  if (onClick) {
    return (
      <motion.div
        whileHover={hoverEffect ? { y: -5, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' } : {}}
        whileTap={{ scale: 0.98 }}
        className={gradientBorderClasses}
        onClick={onClick}
      >
        {gradientBorder ? cardContent : (
          <div className={combinedClasses}>
            {children}
          </div>
        )}
      </motion.div>
    )
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={gradientBorderClasses}
    >
      {gradientBorder ? cardContent : (
        <div className={combinedClasses}>
          {children}
        </div>
      )}
    </motion.div>
  )
}