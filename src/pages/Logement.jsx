import { useParams, Navigate } from 'react-router-dom'
import logements from '../data/logements.json'

function Logement() {
  const { id } = useParams()
  const logement = logements.find((item) => item.id === id)

  // Id inconnu : on renvoie vers la page 404
  if (!logement) {
    return <Navigate to="/404" />
  }

  return (
    <main className="logement">
      <h1>{logement.title}</h1>
    </main>
  )
}

export default Logement
