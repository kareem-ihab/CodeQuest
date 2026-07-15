import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'

function Profile() {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://localhost:4000/api/profile', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setProfile(data))
  }, [])

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <p className="p-8 text-gray-500">Loading...</p>
      </div>
    )
  }

  const joinedDate = new Date(profile.joinedAt).toLocaleDateString()
  const initial = profile.username.charAt(0).toUpperCase()

  return (
    <div className="min-h-screen profile-dark">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-8 space-y-6">

        {/* Header card */}
        <section className="profile-card p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="avatar-ring" style={{ width: 96, height: 96, flexShrink: 0 }}>
              <div className="avatar-circle" style={{ width: 96, height: 96 }}>
                <span className="text-3xl font-bold" style={{ color: 'var(--purple-light)' }}>
                  {initial}
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold tracking-tight">{profile.username}</h1>
              <p className="mono text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
                {profile.email}
              </p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                <i className="fa-solid fa-calendar mr-2"></i>Joined {joinedDate}
              </p>
            </div>

            <div className="flex sm:flex-col gap-6 sm:gap-4 sm:items-end flex-shrink-0">
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: 'var(--cyan-accent)' }}>
                  {profile.level}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Level</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: 'var(--green)' }}>
                  {profile.xp}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>XP</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: 'var(--orange)' }}>
                  <span className="streak-flame">🔥</span> {profile.streak}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Day Streak</div>
              </div>
            </div>
          </div>
        </section>

        {/* Topic progress */}
        <section className="profile-card p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Topic Progress</h2>
            <span className="mono text-sm" style={{ color: 'var(--text-muted)' }}>
              {profile.totalSolved} / {profile.totalProblems} total
            </span>
          </div>
          <div className="space-y-5">
            {profile.topicProgress.map((t) => {
              const pct = t.total > 0 ? (t.solved / t.total) * 100 : 0
              return (
                <div key={t.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{t.name}</span>
                    <span className="mono text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {t.solved} / {t.total}
                    </span>
                  </div>
                  <div className="stat-bar-track">
                    <div
                      className="stat-bar-fill"
                      style={{
                        width: `${pct}%`,
                        background: 'linear-gradient(90deg, var(--purple-mid), var(--cyan-accent))',
                      }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Achievements */}
        <section className="profile-card p-8">
          <h2 className="text-lg font-bold mb-6">Achievements</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '16px',
            }}
          >
            {profile.achievements.map((a) => (
              <div
                key={a.title}
                className="badge-card"
                style={{
                  background: a.unlocked ? 'rgba(124,58,237,0.1)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${a.unlocked ? 'rgba(124,58,237,0.25)' : 'var(--border)'}`,
                  opacity: a.unlocked ? 1 : 0.4,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'rgba(124,58,237,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                  }}
                >
                  <i className={a.icon} style={{ color: 'var(--purple-light)', fontSize: 16 }}></i>
                </div>
                <div className="font-semibold text-sm mb-1">{a.title}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{a.desc}</div>
                {!a.unlocked && (
                  <div className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                    <i className="fa-solid fa-lock mr-1"></i>Locked
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}

export default Profile