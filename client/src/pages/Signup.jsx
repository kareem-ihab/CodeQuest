import { useState } from 'react'

function Signup() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const response = await fetch('http://localhost:4000/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    })

    const data = await response.json()

    if (!response.ok) {
      setError(data.error)
      return
    }

setError('')
    alert('Account created! You can now log in.')  }

  return (
    <div className="min-h-screen flex items-center justify-center profile-dark">
      <form onSubmit={handleSubmit} className="profile-card p-8 w-80">
        <h1 className="text-2xl font-bold mb-6 text-center">Sign Up</h1>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded px-3 py-2 mb-3"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded px-3 py-2 mb-3"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded px-3 py-2 mb-4"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
        />
        <button
          type="submit"
          className="w-full rounded py-2 font-semibold"
          style={{ background: 'var(--purple-mid)', color: 'white' }}
        >
          Sign Up
        </button>
        {error && <p className="text-sm mt-3 text-center" style={{ color: '#f87171' }}>{error}</p>}
      </form>
    </div>
  )
}

export default Signup