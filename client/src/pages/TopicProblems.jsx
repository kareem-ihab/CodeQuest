import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

function TopicProblems() {
  const { topicId } = useParams()
  const [problems, setProblems] = useState([])
  const [answers, setAnswers] = useState({})
  const [results, setResults] = useState({})

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch(`http://localhost:4000/api/topics/${topicId}/problems`, {
      headers: { 'Authorization': `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setProblems(data))
  }, [topicId])

  async function submitAnswer(problemId) {
    const token = localStorage.getItem('token')
    const answer = answers[problemId] || ''

    const response = await fetch('http://localhost:4000/api/submissions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ problemId, answer }),
    })

    const data = await response.json()
    setResults((prev) => ({ ...prev, [problemId]: data }))

    if (data.isCorrect) {
      localStorage.setItem('user', JSON.stringify(data.user))
    }
  }

  return (
    <div className="min-h-screen profile-dark">
      <Navbar />
      <div className="p-8">
        <div className="max-w-2xl mx-auto space-y-4">
          <h1 className="text-2xl font-bold mb-2">Problems</h1>
          {problems.map((problem) => (
            <div key={problem.id} className="profile-card p-6">
              <p
                className="mb-4 whitespace-pre-wrap font-mono text-sm p-3 rounded"
                style={{ color: 'var(--text-primary)', background: 'rgba(255,255,255,0.03)' }}
              >
                {problem.question}
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={answers[problem.id] || ''}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [problem.id]: e.target.value }))
                  }
                  className="flex-1 rounded px-3 py-2"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                  }}
                  placeholder="Your answer"
                />
                <button
                  onClick={() => submitAnswer(problem.id)}
                  className="rounded px-4 py-2 font-semibold"
                  style={{ background: 'var(--purple-mid)', color: 'white' }}
                >
                  Submit
                </button>
              </div>
              {results[problem.id] && (
                <p
                  className="mt-3 font-semibold"
                  style={{ color: results[problem.id].isCorrect ? 'var(--green)' : '#f87171' }}
                >
                  {results[problem.id].isCorrect
                    ? `Correct! +${results[problem.id].xpGained} XP`
                    : 'Incorrect, try again'}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TopicProblems