import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { AnimatedButton } from '../components'
import { 
  FaArrowLeft,
  FaUserPlus,
  FaUserTie,
  FaUser,
  FaEnvelope,
  FaLock,
  FaBolt,
  FaChartLine,
  FaCheckCircle,
  FaSpinner
} from 'react-icons/fa'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('candidate')
  const [isLoading, setIsLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await register(name, email, password, role)
      navigate(role === 'candidate' ? '/candidate' : '/hr')
    } catch (error) {
      alert('Registration failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-ai-dark-50 via-white to-ai-blue-50 flex items-center justify-center px-6 py-12 relative overflow-y-auto">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-16 left-10 w-80 h-80 bg-ai-blue-200 rounded-full mix-blend-multiply filter blur-2xl opacity-25"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-40 right-10 w-80 h-80 bg-ai-purple-200 rounded-full mix-blend-multiply filter blur-2xl opacity-25"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute -bottom-10 left-1/2 w-80 h-80 bg-ai-teal-200 rounded-full mix-blend-multiply filter blur-2xl opacity-25"
          animate={{
            x: [0, 30, 0],
            y: [0, -50, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <motion.div
        className="absolute top-6 left-6 z-10"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/">
          <AnimatedButton variant="ghost" size="sm">
            <span className="flex items-center gap-2">
              <FaArrowLeft />
              Back to Home
            </span>
          </AnimatedButton>
        </Link>
      </motion.div>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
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
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
            >
              <FaUserPlus className="text-white text-2xl" />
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
            Build your future with AI-driven recruitment
          </motion.h1>

          <motion.p 
            className="text-xl text-ai-dark-600 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Create an account to access smart matching, real-time insights, and streamlined hiring workflows.
          </motion.p>

          <motion.div 
            className="space-y-4 pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="flex items-center space-x-4 p-5 rounded-xl bg-white/80 backdrop-blur-sm shadow-lg border border-ai-dark-100">
              <div className="w-12 h-12 rounded-full bg-ai-blue-500 flex items-center justify-center shadow-lg">
                <FaCheckCircle className="text-white text-xl" />
              </div>
              <div>
                <div className="text-ai-dark-800 font-semibold">Verified candidate scoring</div>
                <div className="text-ai-dark-600 text-sm">Shortlist confidently with AI match scores</div>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-5 rounded-xl bg-white/80 backdrop-blur-sm shadow-lg border border-ai-dark-100">
              <div className="w-12 h-12 rounded-full bg-ai-purple-500 flex items-center justify-center shadow-lg">
                <FaBolt className="text-white text-xl" />
              </div>
              <div>
                <div className="text-ai-dark-800 font-semibold">Faster hiring cycles</div>
                <div className="text-ai-dark-600 text-sm">Automate screening to save valuable time</div>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-5 rounded-xl bg-white/80 backdrop-blur-sm shadow-lg border border-ai-dark-100">
              <div className="w-12 h-12 rounded-full bg-ai-teal-500 flex items-center justify-center shadow-lg">
                <FaChartLine className="text-white text-xl" />
              </div>
              <div>
                <div className="text-ai-dark-800 font-semibold">Data-first decisions</div>
                <div className="text-ai-dark-600 text-sm">Track performance and candidate quality</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="w-full max-h-[90vh] overflow-y-auto"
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
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-ai-blue-500 to-ai-purple-500 mb-4">
                <FaUserPlus className="text-white text-2xl" />
              </div>
              <h2 className="text-3xl font-bold text-ai-dark-900">Create your account</h2>
              <p className="text-ai-dark-600 mt-2">Join the AI-first recruitment platform</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-ai-dark-700 mb-2 font-medium">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaUser className="text-ai-dark-400" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/80 border-2 border-ai-dark-200 rounded-xl text-ai-dark-900 placeholder-ai-dark-400 focus:outline-none focus:ring-2 focus:ring-ai-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Alex Johnson"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-ai-dark-700 mb-2 font-medium">Email</label>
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
              </div>

              <div>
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
              </div>

              <div>
                <label className="block text-ai-dark-700 mb-2 font-medium">Choose your role</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('candidate')}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
                      role === 'candidate'
                        ? 'border-ai-blue-500 bg-ai-blue-50 text-ai-blue-700'
                        : 'border-ai-dark-200 text-ai-dark-600 hover:border-ai-blue-300'
                    }`}
                  >
                    <FaUser />
                    Candidate
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('hr')}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
                      role === 'hr'
                        ? 'border-ai-purple-500 bg-ai-purple-50 text-ai-purple-700'
                        : 'border-ai-dark-200 text-ai-dark-600 hover:border-ai-purple-300'
                    }`}
                  >
                    <FaUserTie />
                    HR
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-ai-blue-600 to-ai-purple-600 text-white py-4 rounded-xl hover:shadow-lg transition font-semibold disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Creating account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-ai-dark-600">
              Already have an account?{' '}
              <Link to="/login" className="text-ai-blue-600 hover:text-ai-blue-700 font-semibold">
                Sign in
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
