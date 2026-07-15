import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

function Topics() {
  const [topics, setTopics] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://localhost:4000/api/topics', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setTopics(data))
  }, [])

  return (
    <div className="min-h-screen profile-dark">
      <Navbar />
      <div className="p-8">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-6">Topics</h1>
          <div className="space-y-3">
            {topics.map((topic) => (
              <div key={topic.id} className="profile-card p-4">
                <div className="flex justify-between items-center mb-2">
                  {topic.locked ? (
                    <span style={{ color: 'var(--text-muted)' }}>{topic.name} 🔒</span>
                  ) : (
                    <button
                      onClick={() => navigate(`/topics/${topic.id}`)}
                      className="font-semibold hover:underline"
                      style={{ color: 'var(--cyan-accent)' }}
                    >
                      {topic.name}
                    </button>
                  )}
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    {topic.solvedCount}/{topic.totalCount}
                  </span>
                </div>
                <div className="stat-bar-track">
                  <div
                    className="stat-bar-fill"
                    style={{
                      width: `${(topic.solvedCount / topic.totalCount) * 100}%`,
                      background: 'linear-gradient(90deg, var(--purple-mid), var(--cyan-accent))',
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Topics