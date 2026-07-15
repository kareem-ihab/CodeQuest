import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'

function Leaderboard() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://localhost:4000/api/leaderboard', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setUsers(data))
  }, [])

  return (
    <div className="min-h-screen profile-dark">
      <Navbar />
      <div className="p-8">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-6">Leaderboard</h1>
          <div className="profile-card" style={{ overflow: 'hidden' }}>
            {users.map((user, index) => (
              <div
                key={user.username}
                className="flex justify-between items-center p-4"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  #{index + 1} {user.username}
                </span>
                <span className="font-bold" style={{ color: 'var(--cyan-accent)' }}>{user.xp} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard