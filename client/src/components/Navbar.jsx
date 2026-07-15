import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav
      className="px-8 py-4 flex justify-between items-center"
      style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}
    >
      <div className="flex gap-6">
        <Link to="/dashboard" className="font-semibold hover:opacity-80" style={{ color: 'var(--text-primary)' }}>
          Dashboard
        </Link>
        <Link to="/topics" className="font-semibold hover:opacity-80" style={{ color: 'var(--text-primary)' }}>
          Topics
        </Link>
        <Link to="/leaderboard" className="font-semibold hover:opacity-80" style={{ color: 'var(--text-primary)' }}>
          Leaderboard
        </Link>
        <Link to="/profile" className="font-semibold hover:opacity-80" style={{ color: 'var(--cyan-accent)' }}>
          Profile
        </Link>
      </div>
      <button
        onClick={handleLogout}
        className="text-sm font-semibold hover:underline"
        style={{ color: 'var(--text-muted)' }}
      >
        Log Out
      </button>
    </nav>
  )
}

export default Navbar