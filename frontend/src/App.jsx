import { useState, useEffect } from 'react'

function App() {
  const [status, setStatus] = useState('chargement...')

  useEffect(() => {
    fetch('http://127.0.0.1:8000/health')
      .then((response) => response.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('erreur de connexion au backend'))
  }, [])

  return (
    <div>
      <h1>StudyFlow</h1>
      <p>Statut du backend : {status}</p>
    </div>
  )
}

export default App