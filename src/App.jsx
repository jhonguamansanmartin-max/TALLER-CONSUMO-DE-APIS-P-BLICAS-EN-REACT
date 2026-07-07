import { useState, useEffect } from 'react'
import PersonajeCard from './components/PersonajeCard'

function App() {
  const [personajes, setPersonajes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(res => res.json())
      .then(data => setPersonajes(data.results))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>Rick &amp; Morty</h1>
        <p>Personajes de la serie</p>
      </header>
      {loading ? (
        <div className="loading">Cargando personajes...</div>
      ) : (
        <div className="grid">
          {personajes.map(personaje => (
            <PersonajeCard key={personaje.id} personaje={personaje} />
          ))}
        </div>
      )}
    </div>
  )
}

export default App
