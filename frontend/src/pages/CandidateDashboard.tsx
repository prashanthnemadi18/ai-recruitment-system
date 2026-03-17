import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

interface ProfileData {
  name: string
  email: string
  phone: string
  location: string
  headline: string
  about: string
  skills: string[]
  education: string
  cgpa: string
  experience: string
}

export default function CandidateDashboard() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState<'jobs' | 'applications'>('jobs')
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [selectedJobId, setSelectedJobId] = useState<string>('')
  const [selectedJobTitle, setSelectedJobTitle] = useState<string>('')
  const [isUploading, setIsUploading] = useState(false)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [profile, setProfile] = useState<ProfileData>({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    location: '',
    headline: '',
    about: '',
    skills: [],
    education: '',
    cgpa: '',
    experience: ''
  })
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])

  useEffect(() => {
    fetchJobs()
    fetchProfile()
    fetchApplications()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/users/profile', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })
      if (response.ok) {
        const data = await response.json()
        setProfile(prev => ({ ...prev, ...data }))
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    }
  }

  const fetchJobs = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/jobs')
      const data = await response.json()
      setJobs(data)
    } catch (error) {
      console.error('Error fetching jobs:', error)
    }
  }

  const fetchApplications = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/applications', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })
      const data = await response.json()
      setApplications(data)
    } catch (error) {
      console.error('Error fetching applications:', error)
    }
  }

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return
    
    const file = e.target.files[0]
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file')
      return
    }
    
    setResumeFile(file)
    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append('resume', file)

      const response = await fetch('http://localhost:8081/api/resume/parse', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const result = await response.json()
        const parsedData = result.data

        setProfile(prev => ({
          ...prev,
          name: parsedData.name || prev.name,
          email: parsedData.email || prev.email,
          phone: parsedData.phone || prev.phone,
          location: parsedData.location || prev.location,
          skills: parsedData.skills || prev.skills,
          education: parsedData.education || prev.education,
          experience: parsedData.experience || prev.experience,
          about: parsedData.about || prev.about
        }))

        alert('✅ Resume parsed successfully!')
      }
    } catch (error) {
      console.error('Error parsing resume:', error)
    } finally {
      setIsUploading(false)
    }
  }

  const openApplyModal = (jobId: string, jobTitle: string) => {
    console.log('Opening apply modal for job:', jobId, jobTitle)
    setSelectedJobId(jobId)
    setSelectedJobTitle(jobTitle)
    setShowApplyModal(true)
    console.log('showApplyModal state set to:', true)
  }

  const closeApplyModal = () => {
    setShowApplyModal(false)
    setResumeFile(null)
    setSelectedJobId('')
    setSelectedJobTitle('')
  }

  const handleApplyJob = async () => {
    if (!resumeFile) {
      alert('Please upload your resume')
      return
    }

    if (!profile.skills || profile.skills.length === 0) {
      alert('Please add your skills in the resume or manually')
      return
    }

    const token = localStorage.getItem('token')
    
    if (!token) {
      alert('Session expired. Please login again.')
      logout()
      return
    }

    setIsUploading(true)

    try {
      const applicationData = {
        jobId: selectedJobId,
        skills: profile.skills.join(', '),
        cgpa: profile.cgpa || '0',
        education: profile.education || 'Not specified'
      }

      const response = await fetch('http://localhost:8081/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(applicationData)
      })

      const responseData = await response.json()

      if (response.ok) {
        alert('✅ Application submitted successfully!')
        closeApplyModal()
        fetchApplications()
      } else {
        alert('Failed to submit application: ' + (responseData.error || 'Unknown error'))
      }
    } catch (error) {
      alert('Error submitting application: ' + error)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Modern Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">AI</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                AIRecruit
              </h1>
            </div>
            <div className="flex items-center gap-6">
              <span className="text-gray-700">Welcome, <span className="font-semibold">{user?.name}</span></span>
              <button
                onClick={logout}
                className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Tabs */}
      <div className="container mx-auto px-6 py-6">
        <div className="bg-white rounded-xl shadow-md mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'jobs'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              🔍 Browse Jobs ({jobs.length})
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'applications'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              📝 My Applications ({applications.length})
            </button>
          </div>
        </div>

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="space-y-6">
            {jobs.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-500 text-lg">No jobs available at the moment</p>
                <p className="text-gray-400 text-sm mt-2">Check back later for new opportunities</p>
              </div>
            ) : (
              jobs.map((job: any) => (
                <div key={job.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 border border-gray-200">
                  <div className="flex flex-col lg:flex-row justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">{job.title}</h3>
                      <p className="text-gray-600 leading-relaxed mb-4">{job.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">📍</span>
                          <div>
                            <p className="text-xs text-gray-500">Location</p>
                            <p className="font-semibold text-gray-700">{job.location || 'Remote'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">💰</span>
                          <div>
                            <p className="text-xs text-gray-500">Salary</p>
                            <p className="font-semibold text-gray-700">{job.salary || 'Competitive'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">👥</span>
                          <div>
                            <p className="text-xs text-gray-500">Vacancies</p>
                            <p className="font-semibold text-gray-700">{job.totalVacancies || 'Multiple'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">📅</span>
                          <div>
                            <p className="text-xs text-gray-500">Valid Until</p>
                            <p className="font-semibold text-gray-700">{job.validUntil || 'Open'}</p>
                          </div>
                        </div>
                      </div>

                      {job.requiredSkills && job.requiredSkills.length > 0 && (
                        <div>
                          <p className="text-sm text-gray-500 mb-2">Required Skills:</p>
                          <div className="flex flex-wrap gap-2">
                            {job.requiredSkills.map((skill: string, idx: number) => (
                              <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center lg:items-start">
                      <button
                        onClick={() => {
                          console.log('Apply Now clicked for job:', job.id, job.title)
                          openApplyModal(job.id, job.title)
                        }}
                        className="w-full lg:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition font-semibold"
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            {applications.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="text-6xl mb-4">📝</div>
                <p className="text-gray-500 text-lg">You haven't applied to any jobs yet</p>
                <p className="text-gray-400 text-sm mt-2">Browse available jobs and start applying!</p>
              </div>
            ) : (
              applications.map((app: any) => (
                <div key={app.id} className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                  <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{app.jobTitle}</h3>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-500">Applied Date</p>
                          <p className="font-semibold text-gray-700">{new Date(app.appliedDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Status</p>
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                            app.shortlisted ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {app.shortlisted ? '✓ Shortlisted' : 'Under Review'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="text-center">
                        <p className="text-sm text-gray-500 mb-1">AI Match Score</p>
                        <div className={`px-6 py-3 rounded-lg font-bold text-2xl ${
                          app.matchScore >= 80 ? 'bg-green-100 text-green-700' :
                          app.matchScore >= 60 ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {app.matchScore}%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4" style={{ zIndex: 9999 }}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Apply for {selectedJobTitle}</h2>
                <button
                  onClick={closeApplyModal}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition"
                >
                  <span className="text-2xl">×</span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Resume Upload */}
              <div className="border-2 border-dashed border-blue-300 rounded-xl p-6 bg-blue-50">
                <label className="block text-lg font-bold text-gray-800 mb-3">
                  📄 Upload Your Resume (PDF) <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleResumeUpload}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                  disabled={isUploading}
                />
                {resumeFile && (
                  <p className="mt-3 text-green-600 font-semibold">✓ {resumeFile.name}</p>
                )}
                {isUploading && (
                  <p className="mt-3 text-blue-600 font-semibold">🔄 Parsing resume...</p>
                )}
                <p className="mt-3 text-sm text-gray-600">
                  Upload your resume and we'll automatically extract your details using AI!
                </p>
              </div>

              {/* Extracted Information */}
              {profile.skills.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <h3 className="font-bold text-lg mb-3 text-gray-800">✨ Extracted Information</h3>
                  <div className="space-y-2">
                    <div>
                      <span className="text-gray-600 font-semibold">Skills:</span>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {profile.skills.map((skill, idx) => (
                          <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    {profile.education && (
                      <p><span className="text-gray-600 font-semibold">Education:</span> <span className="text-gray-800">{profile.education}</span></p>
                    )}
                    {profile.cgpa && (
                      <p><span className="text-gray-600 font-semibold">CGPA:</span> <span className="text-gray-800">{profile.cgpa}</span></p>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={closeApplyModal}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApplyJob}
                  disabled={!resumeFile || isUploading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {isUploading ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
