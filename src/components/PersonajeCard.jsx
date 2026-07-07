const STATUS_COLOR = {
  Alive: '#55cc44',
  Dead: '#d63d2e',
  unknown: '#9e9e9e',
}

function PersonajeCard({ personaje }) {
  const dotColor = STATUS_COLOR[personaje.status] ?? '#9e9e9e'

  return (
    <div className="card">
      <img src={personaje.image} alt={personaje.name} className="card-img" />
      <div className="card-info">
        <h2 className="card-name">{personaje.name}</h2>
        <p className="card-detail">
          <span className="label">Especie:</span> {personaje.species}
        </p>
        <p className="card-detail">
          <span className="status-dot" style={{ backgroundColor: dotColor }}></span>
          <span className="label">Estado:</span> {personaje.status}
        </p>
        <p className="card-detail">
          <span className="label">Origen:</span> {personaje.origin.name}
        </p>
      </div>
    </div>
  )
}

export default PersonajeCard
