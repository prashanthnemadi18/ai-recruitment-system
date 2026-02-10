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
  const [activeTab, setActiveTab] = useState<'profile' | 'jobs' | 'applications'>('profile')
  const [isUploading, setIsUploading] = useState(false)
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
  const [skillInput, setSkillInput] = useState('')
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    fetchJobs()
    fetchProfile()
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

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return
    
    const file = e.target.files[0]
    setIsUploading(true)

    try {
      // Parse resume using AI module
      const formData = new FormData()
      formData.append('resume', file)

      const response = await fetch('http://localhost:5000/api/parse-resume', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const result = await response.json()
        const parsedData = result.data

        // Auto-fill profile fields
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

        alert('✅ Resume parsed successfully! Profile fields auto-filled.')
      }
    } catch (error) {
      console.error('Error parsing resume:', error)
      alert('Error parsing resume. Please fill manually.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleAddSkill = () => {
    if (skillInput.trim() && !profile.skills.includes(skillInput.trim())) {
      setProfile(prev => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()]
      }))
      setSkillInput('')
    }
  }

  const handleRemoveSkill = (skill: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }))
  }

  const handleSaveProfile = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(profile)
      })

      if (response.ok) {
        alert('✅ Profile updated successfully!')
      }
    } catch (error) {
      console.error('Error saving profile:', error)
      alert('Error saving profile')
    }
  }

  const handleApplyJob = async (jobId: string) => {
    try {
      const response = await fetch('http://localhost:8081/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          jobId,
          skills: profile.skills.join(', '),
          cgpa: profile.cgpa,
          education: profile.education
        })
      })

      if (response.ok) {
        alert('✅ Application submitted successfully!')
      }
    } catch (error) {
      console.error('Error applying:', error)
      alert('Error submitting application')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">JobPortal</h1>
            <div className="flex items-center gap-6">
              <span className="text-gray-700">Welcome, {user?.name}</span>
              <button
                onClick={logout}
                className="text-red-600 hover:text-red-700 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-4 px-2 border-b-2 font-medium ${
                activeTab === 'profile'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              My Profile
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`py-4 px-2 border-b-2 font-medium ${
                activeTab === 'jobs'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Browse Jobs
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`py-4 px-2 border-b-2 font-medium ${
                activeTab === 'applications'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              My Applications
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-8">
        {activeTab === 'profile' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6">Complete Your Profile</h2>

              {/* Resume Upload */}
              <div className="mb-8 p-6 bg-blue-50 rounded-lg border-2 border-dashed border-blue-300">
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  📄 Upload Resume (Auto-Fill Profile)
                </label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleResumeUpload}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-white"
                  disabled={isUploading}
                />
                {isUploading && (
                  <p className="mt-2 text-blue-600">🔄 Parsing resume...</p>
                )}
                <p className="mt-2 text-sm text-gray-600">
                  Upload your resume and we'll automatically fill your profile details!
                </p>
              </div>

              {/* Profile Form */}
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Location</label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="City, Country"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Professional Headline</label>
                  <input
                    type="text"
                    value={profile.headline}
                    onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Full Stack Developer | Java & React Expert"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">About / Summary</label>
                  <textarea
                    value={profile.about}
                    onChange={(e) => setProfile({ ...profile, about: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    rows={4}
                    placeholder="Tell us about yourself, your experience, and what you're looking for..."
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Skills</label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                      className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="Add a skill (press Enter)"
                    />
                    <button
                      onClick={handleAddSkill}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full flex items-center gap-2"
                      >
                        {skill}
                        <button
                          onClick={() => handleRemoveSkill(skill)}
                          className="text-blue-600 hover:text-blue-800 font-bold"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Education</label>
                    <input
                      type="text"
                      value={profile.education}
                      onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="B.Tech Computer Science"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">CGPA / GPA</label>
                    <input
                      type="text"
                      value={profile.cgpa}
                      onChange={(e) => setProfile({ ...profile, cgpa: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="8.5 / 10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Experience</label>
                  <input
                    type="text"
                    value={profile.experience}
                    onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="2 years"
                  />
                </div>

                <button
                  onClick={handleSaveProfile}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold text-lg"
                >
                  Save Profile
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Available Jobs</h2>
            <div className="grid gap-6">
              {jobs.map((job: any) => (
                <div key={job.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{job.title}</h3>
                  <p className="text-gray-600 mb-4">{job.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      <span className="mr-4">📍 {job.location || 'Remote'}</span>
                      <span>💰 {job.salary || 'Competitive'}</span>
                    </div>
                    <button
                      onClick={() => handleApplyJob(job.id)}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
              {jobs.length === 0 && (
                <p className="text-center text-gray-500 py-12">No jobs available at the moment</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">My Applications</h2>
            <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
              <p>Your applications will appear here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
