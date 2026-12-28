import { useState, useEffect } from 'react'

const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

function App() {
  const [status, setStatus] = useState('Connecting...')

  useEffect(() => {
    fetch(`${apiUrl}/health`)
      .then((response) => {
        if (!response.ok) throw new Error('Backend health check failed')
        return response.json()
      })
      .then((data) => setStatus(data.status === 'ok' ? 'Connected' : 'Unavailable'))
      .catch(() => setStatus('Could not connect to the backend'))
  }, [])

  return (
    <main>
      <h1>StudyFlow</h1>
      <p>Early prototype</p>
      <p role="status">Backend status: {status}</p>
    </main>
  )
}

export default App
