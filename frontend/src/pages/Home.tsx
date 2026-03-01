import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ModernNavbar } from '../components'
import { 
  FaRobot, 
  FaBolt, 
  FaChartLine, 
  FaUsers, 
  FaStar, 
  FaCheckCircle,
  FaLightbulb,
  FaBrain
} from 'react-icons/fa'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-ai-dark-50 via-white to-ai-blue-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-ai-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-40 right-10 w-72 h-72 bg-ai-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute -bottom-8 left-1/2 w-72 h-72 bg-ai-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            x: [0, 30, 0],
            y: [0, -50, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      {/* Modern Navigation */}
      <ModernNavbar />

      {/* Hero Section */}
      <div className="relative container mx-auto px-6 py-20">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div 
            className="inline-flex items-center gap-2 mb-6 px-6 py-3 bg-gradient-to-r from-ai-blue-100 to-ai-purple-100 rounded-full text-ai-blue-700 font-medium text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <FaRobot className="animate-pulse" />
            <span>AI-Powered Recruitment Platform</span>
            <FaStar className="text-ai-yellow-400" />
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl font-extrabold text-ai-dark-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hire Smarter with
            <span className="block bg-gradient-to-r from-ai-blue-600 via-ai-purple-600 to-ai-teal-600 bg-clip-text text-transparent animate-gradient-x">
              AI Intelligence
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-ai-dark-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Transform your recruitment process with intelligent resume analysis, 
            automated candidate matching, and data-driven hiring decisions
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/register">
              <motion.button
                className="group px-8 py-4 bg-gradient-to-r from-ai-blue-500 to-ai-purple-600 text-white rounded-xl hover:shadow-2xl font-semibold text-lg flex items-center space-x-2"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Get Started Now</span>
                <motion.span 
                  className="group-hover:translate-x-1 transition-transform duration-300"
                  whileHover={{ x: 5 }}
                >
                  →
                </motion.span>
              </motion.button>
            </Link>
            <Link to="/login">
              <motion.button
                className="px-8 py-4 border-2 border-ai-blue-500 text-ai-blue-600 rounded-xl hover:bg-ai-blue-50 font-semibold text-lg"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign In
              </motion.button>
            </Link>
          </motion.div>

          {/* Animated Stats */}
          <motion.div 
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div 
              className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-ai-dark-100"
              whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div 
                className="text-4xl font-bold text-ai-blue-600 mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                95%
              </motion.div>
              <div className="text-ai-dark-600 text-sm font-medium">AI Accuracy</div>
            </motion.div>
            
            <motion.div 
              className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-ai-dark-100"
              whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
            >
              <motion.div 
                className="text-4xl font-bold text-ai-purple-600 mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                10x
              </motion.div>
              <div className="text-ai-dark-600 text-sm font-medium">Faster Hiring</div>
            </motion.div>
            
            <motion.div 
              className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-ai-dark-100"
              whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
            >
              <motion.div 
                className="text-4xl font-bold text-ai-teal-600 mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                24/7
              </motion.div>
              <div className="text-ai-dark-600 text-sm font-medium">AI Available</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div 
          className="mt-24 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.div 
            className="group bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-ai-dark-100 h-full"
            whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className="text-4xl mb-6 text-ai-blue-500"
              whileHover={{ scale: 1.2, rotate: 15 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <FaRobot />
            </motion.div>
            <h3 className="text-2xl font-bold mb-4 text-ai-dark-800">AI-Powered Matching</h3>
            <p className="text-ai-dark-600 leading-relaxed">
              Advanced machine learning algorithms analyze resumes and match candidates with perfect job opportunities automatically
            </p>
            <div className="mt-4 flex items-center text-ai-blue-500">
              <FaCheckCircle className="mr-2" />
              <span className="text-sm font-medium">95% Match Accuracy</span>
            </div>
          </motion.div>
          
          <motion.div 
            className="group bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-ai-dark-100 h-full"
            whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
            transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
          >
            <motion.div 
              className="text-4xl mb-6 text-ai-purple-500"
              whileHover={{ scale: 1.2, rotate: 15 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <FaBolt />
            </motion.div>
            <h3 className="text-2xl font-bold mb-4 text-ai-dark-800">Lightning Fast</h3>
            <p className="text-ai-dark-600 leading-relaxed">
              Instant resume parsing and candidate ranking saves hours of manual screening work every single day
            </p>
            <div className="mt-4 flex items-center text-ai-purple-500">
              <FaCheckCircle className="mr-2" />
              <span className="text-sm font-medium">10x Faster Processing</span>
            </div>
          </motion.div>
          
          <motion.div 
            className="group bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-ai-dark-100 h-full"
            whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
            transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
          >
            <motion.div 
              className="text-4xl mb-6 text-ai-teal-500"
              whileHover={{ scale: 1.2, rotate: 15 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <FaChartLine />
            </motion.div>
            <h3 className="text-2xl font-bold mb-4 text-ai-dark-800">Smart Analytics</h3>
            <p className="text-ai-dark-600 leading-relaxed">
              Get detailed insights, match scores, and data-driven recommendations to make better hiring decisions
            </p>
            <div className="mt-4 flex items-center text-ai-teal-500">
              <FaCheckCircle className="mr-2" />
              <span className="text-sm font-medium">Real-time Insights</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Additional Features */}
        <motion.div 
          className="mt-16 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.div 
            className="flex items-start space-x-4 bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-ai-dark-100"
            whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className="text-2xl text-ai-blue-500 mt-1"
              whileHover={{ scale: 1.2, rotate: 10 }}
            >
              <FaUsers />
            </motion.div>
            <div>
              <h4 className="font-bold text-lg text-ai-dark-800 mb-2">Precision Targeting</h4>
              <p className="text-ai-dark-600">Find the perfect candidate match based on skills, experience, and cultural fit</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="flex items-start space-x-4 bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-ai-dark-100"
            whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
            transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
          >
            <motion.div 
              className="text-2xl text-ai-purple-500 mt-1"
              whileHover={{ scale: 1.2, rotate: 10 }}
            >
              <FaLightbulb />
            </motion.div>
            <div>
              <h4 className="font-bold text-lg text-ai-dark-800 mb-2">Smart Insights</h4>
              <p className="text-ai-dark-600">AI-powered recommendations and market insights for better hiring decisions</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer 
        className="relative bg-white/80 backdrop-blur-md border-t border-ai-dark-100 mt-20 py-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <div className="container mx-auto px-6 text-center text-ai-dark-600">
          <motion.div 
            className="flex items-center justify-center gap-2 mb-2"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <FaBrain className="text-ai-blue-500" />
            <span>Powered by Advanced AI</span>
          </motion.div>
          <p className="text-sm">© 2026 AIRecruit. Transforming recruitment with artificial intelligence</p>
        </div>
      </motion.footer>
    </div>
  )
}
