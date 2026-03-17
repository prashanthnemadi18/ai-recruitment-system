import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  FaUserTie,
  FaSignOutAlt,
  FaBriefcase,
  FaPlus,
  FaUsers,
  FaCheckCircle,
  FaChartLine,
  FaClipboardList
} from 'react-icons/fa'

interface Application {
  id: string
  candidateName: string
  candidateEmail: string
  jobTitle: string
  skills: string[]
  education: string
  cgpa: number
  matchScore: number
  status: string
  shortlisted: boolean
  appliedDate: string
}

export default function HRDashboard() {
  const { logout } = useAuth()
  const [applications, setApplications] = useState<Application[]>([])
  const [jobTitle, setJobTitle] = useState('')
  const [requiredSkills, setRequiredSkills] = useState('')

  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = async () => {
    const response = await fetch('http://localhost:8081/api/applications', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
    const data = await response.json()
    setApplications(data)
  }

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await fetch('http://localhost:8081/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ 
          title: jobTitle, 
          description: 'Job description',
          requiredSkills: requiredSkills.split(',').map(s => s.trim()),
          hrId: 'hr-id'
        })
      })
      alert('Job posted successfully!')
      setJobTitle('')
      setRequiredSkills('')
    } catch (error) {
      alert('Failed to post job')
    }
  }

  const handleShortlist = async (id: string) => {
    try {
      await fetch(`http://localhost:8081/api/applications/${id}/shortlist`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })
      fetchApplications()
    } catch (error) {
      alert('Failed to shortlist candidate')
    }
  }

  const totalApplications = applications.length
  const shortlistedCount = applications.filter((app) => app.shortlisted).length
  const averageScore = applications.length
    ? Math.round(applications.reduce((sum, app) => sum + app.matchScore, 0) / applications.length)
    : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-ai-dark-50 via-white to-ai-purple-50">
      <nav className="bg-white/80 backdrop-blur-md border-b border-ai-dark-100 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-ai-blue-500 to-ai-purple-500 flex items-center justify-center shadow-lg">
                <FaUserTie className="text-white text-lg" />
              </div>
              <div>
                <p className="text-xs text-ai-dark-500">Hiring Workspace</p>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-ai-blue-600 to-ai-purple-600 bg-clip-text text-transparent">
                  HR Dashboard
                </h1>
              </div>
            </div>
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-red-100 text-red-600 hover:bg-red-50 transition"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8 space-y-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-ai-dark-100 p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-ai-dark-500">Total Applications</p>
                <p className="text-3xl font-bold text-ai-dark-800">{totalApplications}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-ai-blue-50 text-ai-blue-600 flex items-center justify-center">
                <FaUsers />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-ai-dark-100 p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-ai-dark-500">Shortlisted</p>
                <p className="text-3xl font-bold text-ai-dark-800">{shortlistedCount}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                <FaCheckCircle />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-ai-dark-100 p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-ai-dark-500">Average Match</p>
                <p className="text-3xl font-bold text-ai-dark-800">{averageScore}%</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-ai-purple-50 text-ai-purple-600 flex items-center justify-center">
                <FaChartLine />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-ai-dark-100 p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-ai-blue-50 text-ai-blue-600 flex items-center justify-center">
                <FaBriefcase />
              </div>
              <div>
                <h2 className="text-xl font-bold text-ai-dark-800">Create Job Posting</h2>
                <p className="text-sm text-ai-dark-500">Share a new role with candidates</p>
              </div>
            </div>
            <form onSubmit={handleCreateJob} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-ai-dark-700 mb-2">Job Title</label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-ai-dark-200 rounded-xl text-ai-dark-900 placeholder-ai-dark-400 focus:outline-none focus:ring-2 focus:ring-ai-blue-500 focus:border-transparent transition-all"
                  placeholder="Senior Full Stack Engineer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ai-dark-700 mb-2">Required Skills</label>
                <input
                  type="text"
                  value={requiredSkills}
                  onChange={(e) => setRequiredSkills(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-ai-dark-200 rounded-xl text-ai-dark-900 placeholder-ai-dark-400 focus:outline-none focus:ring-2 focus:ring-ai-blue-500 focus:border-transparent transition-all"
                  placeholder="Java, Spring Boot, MongoDB"
                />
              </div>
              <button className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-ai-blue-600 to-ai-purple-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition font-semibold">
                <FaPlus />
                Post Job
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl border border-ai-dark-100 p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-ai-purple-50 text-ai-purple-600 flex items-center justify-center">
                  <FaClipboardList />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-ai-dark-800">Applications</h2>
                  <p className="text-sm text-ai-dark-500">Review candidate submissions</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-ai-dark-500">{totalApplications} total</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-ai-dark-500 border-b border-ai-dark-100">
                    <th className="text-left py-3 pr-4 font-semibold">Candidate</th>
                    <th className="text-left py-3 pr-4 font-semibold">Skills</th>
                    <th className="text-left py-3 pr-4 font-semibold">CGPA</th>
                    <th className="text-left py-3 pr-4 font-semibold">AI Match</th>
                    <th className="text-left py-3 pr-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-ai-dark-500">
                        No applications yet
                      </td>
                    </tr>
                  )}
                  {applications.map((app) => (
                    <tr key={app.id} className="border-b border-ai-dark-50">
                      <td className="py-3 pr-4">
                        <div className="font-semibold text-ai-dark-800">{app.candidateName}</div>
                        <div className="text-xs text-ai-dark-500">{app.candidateEmail}</div>
                      </td>
                      <td className="py-3 pr-4 text-ai-dark-600">{app.skills.join(', ')}</td>
                      <td className="py-3 pr-4 text-ai-dark-600">{app.cgpa}</td>
                      <td className="py-3 pr-4">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-ai-blue-50 text-ai-blue-700">
                          <FaChartLine />
                          {app.matchScore}%
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <button
                          onClick={() => handleShortlist(app.id)}
                          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                            app.shortlisted
                              ? 'bg-green-100 text-green-700'
                              : 'bg-ai-dark-100 text-ai-dark-700 hover:bg-ai-dark-200'
                          }`}
                        >
                          {app.shortlisted ? 'Shortlisted' : 'Shortlist'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
