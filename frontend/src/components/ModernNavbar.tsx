import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  FaBars, 
  FaTimes, 
  FaUser, 
  FaSignOutAlt,
  FaHome,
  FaUserTie,
  FaSearch
} from 'react-icons/fa'

export default function ModernNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  
  const navLinks = [
    { name: 'Home', path: '/', icon: FaHome },
    { name: 'Jobs', path: '/jobs', icon: FaSearch },
    ...(user ? [
      { name: user.role === 'candidate' ? 'Dashboard' : 'HR Dashboard', path: user.role === 'candidate' ? '/candidate' : '/hr', icon: FaUserTie }
    ] : [])
  ]
  
  const handleLogout = () => {
    logout()
    navigate('/')
  }
  
  return (
    <motion.nav 
      className="bg-white/80 backdrop-blur-md border-b border-ai-dark-100 sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
          >
            <div className="relative">
              <motion.div
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-ai-blue-500 to-ai-purple-500 flex items-center justify-center"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <FaUser className="text-white text-lg" />
              </motion.div>
              <motion.div
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-ai-teal-500 border-2 border-white"
                animate={{ 
                  scale: [1, 1.2, 1],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-ai-blue-600 to-ai-purple-600 bg-clip-text text-transparent">
              AIRecruit
            </span>
          </motion.div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <motion.div
                key={link.path}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Link
                  to={link.path}
                  className="text-ai-dark-600 hover:text-ai-blue-600 font-medium transition-colors duration-200 flex items-center space-x-2"
                >
                  <link.icon className="text-sm" />
                  <span>{link.name}</span>
                </Link>
              </motion.div>
            ))}
            
            {/* Auth Buttons */}
            {!user ? (
              <div className="flex items-center space-x-4">
                <Link to="/login">
                  <motion.button
                    className="text-ai-dark-600 hover:text-ai-blue-600 font-medium transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Login
                  </motion.button>
                </Link>
                <Link to="/register">
                  <motion.button
                    className="px-4 py-2 bg-gradient-to-r from-ai-blue-500 to-ai-purple-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Sign Up
                  </motion.button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-ai-dark-700 font-medium">
                  Hi, {user.name}
                </span>
                <motion.button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-ai-dark-600 hover:text-red-500 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </motion.button>
              </div>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-ai-dark-600 hover:text-ai-blue-600 p-2"
              whileTap={{ scale: 0.9 }}
            >
              {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </motion.button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden bg-white border-t border-ai-dark-100"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <motion.div
                  key={link.path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="flex items-center space-x-3 text-ai-dark-700 hover:text-ai-blue-600 py-2 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <link.icon />
                    <span>{link.name}</span>
                  </Link>
                </motion.div>
              ))}
              
              {!user && (
                <div className="pt-4 border-t border-ai-dark-100 space-y-3">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <motion.button
                      className="w-full text-left text-ai-dark-600 hover:text-ai-blue-600 py-2 font-medium"
                      whileHover={{ x: 5 }}
                    >
                      Login
                    </motion.button>
                  </Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                    <motion.button
                      className="w-full bg-gradient-to-r from-ai-blue-500 to-ai-purple-500 text-white py-2 rounded-lg font-medium"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Sign Up
                    </motion.button>
                  </Link>
                </div>
              )}
              
              {user && (
                <div className="pt-4 border-t border-ai-dark-100">
                  <motion.button
                    onClick={() => {
                      handleLogout()
                      setIsMenuOpen(false)
                    }}
                    className="flex items-center space-x-3 text-red-500 hover:text-red-600 py-2 font-medium w-full"
                    whileHover={{ x: 5 }}
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}