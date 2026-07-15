import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center profile-dark">
      <div className="text-center max-w-lg px-6">
        <h1 className="text-4xl font-bold mb-4">
          Code<span style={{ color: 'var(--cyan-accent)' }}>Quest</span>
        </h1>
        <p className="text-lg mb-10" style={{ color: 'var(--text-secondary)' }}>
          Practice algorithms, earn XP, build streaks, and unlock your way through the skill tree.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/login"
            className="rounded px-6 py-3 font-semibold"
            style={{ background: 'var(--purple-mid)', color: 'white' }}
          >
            Log In
          </Link>
          <Link
            to="/signup"
            className="rounded px-6 py-3 font-semibold"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home