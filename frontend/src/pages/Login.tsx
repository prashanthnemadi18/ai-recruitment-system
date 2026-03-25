import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { AnimatedButton, LoadingSpinner } from '../components'
import { 
  FaEnvelope, 
  FaLock, 
  FaGoogle, 
  FaGithub, 
  FaRobot,
  FaUser,
  FaBolt,
  FaChartLine
} from 'react-icons/fa'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await login(email, password)
      navigate('/candidate')
    } catch (error) {
      alert('Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-ai-dark-50 via-white to-ai-blue-50 flex items-center justify-center px-6 py-12 relative overflow-y-auto">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 left-10 w-96 h-96 bg-ai-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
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
          className="absolute top-40 right-10 w-96 h-96 bg-ai-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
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
          className="absolute -bottom-8 left-1/2 w-96 h-96 bg-ai-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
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

      {/* Back to Home */}
      <motion.div
        className="absolute top-6 left-6 z-10"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/">
          <AnimatedButton variant="ghost" size="sm">
            ← Back to Home
          </AnimatedButton>
        </Link>
      </motion.div>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side - Branding */}
        <motion.div 
          className="hidden md:block space-y-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            className="flex items-center space-x-4"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              className="w-16 h-16 rounded-2xl bg-gradient-to-r from-ai-blue-500 to-ai-purple-500 flex items-center justify-center shadow-xl"
              animate={{ 
                rotate: [0, 5, -5, 0],
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <FaRobot className="text-white text-2xl" />
            </motion.div>
            <span className="text-4xl font-bold bg-gradient-to-r from-ai-blue-600 to-ai-purple-600 bg-clip-text text-transparent">
              AIRecruit
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-5xl font-bold text-ai-dark-900 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Welcome Back to the Future of{' '}
            <span className="bg-gradient-to-r from-ai-blue-500 to-ai-purple-600 bg-clip-text text-transparent">
              Recruitment
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-ai-dark-600 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Sign in to access your AI-powered recruitment dashboard and find the perfect candidates instantly
          </motion.p>
          
          {/* Animated Feature Cards */}
          <motion.div 
            className="space-y-4 pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div 
              className="flex items-center space-x-4 p-5 rounded-xl bg-white/80 backdrop-blur-sm shadow-lg border border-ai-dark-100"
              whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div 
                className="w-12 h-12 rounded-full bg-gradient-to-br from-ai-blue-400 to-ai-blue-600 flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <FaRobot className="text-white text-xl" />
              </motion.div>
              <div>
                <div className="text-ai-dark-800 font-semibold">AI-Powered Matching</div>
                <div className="text-ai-dark-600 text-sm">95% accuracy in candidate selection</div>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-center space-x-4 p-5 rounded-xl bg-white/80 backdrop-blur-sm shadow-lg border border-ai-dark-100"
              whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
            >
              <motion.div 
                className="w-12 h-12 rounded-full bg-gradient-to-br from-ai-purple-400 to-ai-purple-600 flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <FaBolt className="text-white text-xl" />
              </motion.div>
              <div>
                <div className="text-ai-dark-800 font-semibold">Save Time</div>
                <div className="text-ai-dark-600 text-sm">10x faster hiring process</div>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center space-x-4 p-5 rounded-xl bg-white/80 backdrop-blur-sm shadow-lg border border-ai-dark-100"
              whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
              transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
            >
              <motion.div 
                className="w-12 h-12 rounded-full bg-gradient-to-br from-ai-teal-400 to-ai-teal-600 flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <FaChartLine className="text-white text-xl" />
              </motion.div>
              <div>
                <div className="text-ai-dark-800 font-semibold">Smart Analytics</div>
                <div className="text-ai-dark-600 text-sm">Data-driven hiring decisions</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div 
          className="w-full"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="bg-white/90 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl border border-ai-dark-100">
            <motion.div 
              className="mb-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-r from-ai-blue-500 to-ai-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <FaUser className="text-white text-2xl" />
              </motion.div>
              <h2 className="text-3xl font-bold text-ai-dark-900 mb-2">Welcome Back</h2>
              <p className="text-ai-dark-600">Enter your credentials to access your account</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <label className="block text-ai-dark-700 mb-2 font-medium">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaEnvelope className="text-ai-dark-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/80 border-2 border-ai-dark-200 rounded-xl text-ai-dark-900 placeholder-ai-dark-400 focus:outline-none focus:ring-2 focus:ring-ai-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <label className="block text-ai-dark-700 mb-2 font-medium">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaLock className="text-ai-dark-400" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/80 border-2 border-ai-dark-200 rounded-xl text-ai-dark-900 placeholder-ai-dark-400 focus:outline-none focus:ring-2 focus:ring-ai-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </motion.div>

              <motion.div 
                className="flex items-center justify-between text-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <label className="flex items-center text-ai-dark-600 cursor-pointer hover:text-ai-dark-800 transition-colors">
                  <input type="checkbox" className="mr-2 rounded border-ai-dark-300 text-ai-blue-500 focus:ring-ai-blue-500" />
                  Remember me
                </label>
                <a href="#" className="text-ai-blue-600 hover:text-ai-blue-700 font-medium transition-colors">
                  Forgot password?
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                {isLoading ? (
                  <div className="w-full py-4 rounded-xl bg-gradient-to-r from-ai-blue-500 to-ai-purple-600 flex items-center justify-center">
                    <LoadingSpinner size="sm" message="Signing in..." />
                  </div>
                ) : (
                  <AnimatedButton
                    type="submit"
                    className="w-full"
                    size="lg"
                  >
                    Sign In
                  </AnimatedButton>
                )}
              </motion.div>
            </form>

            <motion.div 
              className="mt-8 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <p className="text-ai-dark-600">
                Don't have an account?{' '}
                <Link to="/register" className="text-ai-blue-600 hover:text-ai-blue-700 font-semibold transition-colors">
                  Create Account
                </Link>
              </p>
            </motion.div>

            {/* Social Login */}
            <motion.div 
              className="mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-ai-dark-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-ai-dark-500">Or continue with</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <motion.button 
                  className="flex items-center justify-center px-4 py-3 rounded-xl bg-white border-2 border-ai-dark-200 hover:border-ai-blue-300 hover:shadow-md transition-all text-ai-dark-700 font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaGoogle className="w-5 h-5 mr-2 text-red-500" />
                  Google
                </motion.button>
                <motion.button 
                  className="flex items-center justify-center px-4 py-3 rounded-xl bg-white border-2 border-ai-dark-200 hover:border-ai-purple-300 hover:shadow-md transition-all text-ai-dark-700 font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaGithub className="w-5 h-5 mr-2" />
                  GitHub
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
