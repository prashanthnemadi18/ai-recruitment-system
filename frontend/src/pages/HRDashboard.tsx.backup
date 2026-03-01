import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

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

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md p-4 flex justify-between">
        <h1 className="text-xl font-bold">HR Dashboard</h1>
        <button onClick={logout} className="text-red-600">Logout</button>
      </nav>
      <div className="container mx-auto p-8">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-bold mb-4">Create Job Posting</h2>
          <form onSubmit={handleCreateJob}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Job Title</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Required Skills</label>
              <input
                type="text"
                value={requiredSkills}
                onChange={(e) => setRequiredSkills(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="Java, Spring Boot, MongoDB"
              />
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Post Job
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Applications</h2>
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Candidate</th>
                <th className="text-left p-2">Skills</th>
                <th className="text-left p-2">CGPA</th>
                <th className="text-left p-2">AI Match Score</th>
                <th className="text-left p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id} className="border-b">
                  <td className="p-2">{app.candidateName}</td>
                  <td className="p-2">{app.skills.join(', ')}</td>
                  <td className="p-2">{app.cgpa}</td>
                  <td className="p-2">
                    <span className="font-bold text-green-600">{app.matchScore}%</span>
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => handleShortlist(app.id)}
                      className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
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
  )
}
