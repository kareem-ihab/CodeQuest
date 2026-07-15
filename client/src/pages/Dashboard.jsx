import Navbar from '../components/Navbar.jsx'

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'))

  return (
    <div className="min-h-screen profile-dark">
      <Navbar />
      <div className="p-8">
        <div className="max-w-md mx-auto profile-card p-8">
          <h1 className="text-2xl font-bold mb-6">Welcome, {user.username}</h1>
          <div className="space-y-2">
            <p style={{ color: 'var(--text-secondary)' }}>
              Level: <span className="font-semibold" style={{ color: 'var(--cyan-accent)' }}>{user.level}</span>
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              XP: <span className="font-semibold" style={{ color: 'var(--green)' }}>{user.xp}</span>
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              Streak: <span className="font-semibold" style={{ color: 'var(--orange)' }}>{user.streak}</span> 🔥
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard