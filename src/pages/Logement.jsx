import { useState, useEffect } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import Slideshow from '../components/Slideshow'
import Tag from '../components/Tag'
import Rating from '../components/Rating'
import Collapse from '../components/Collapse'
import './Logement.scss'

function Logement() {
  const { id } = useParams()
  const [logements, setLogements] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('/logements.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur ' + response.status)
        }
        return response.json()
      })
      .then((data) => {
        setLogements(data)
        setIsLoading(false)
      })
      .catch(() => {
        setError(true)
        setIsLoading(false)
      })
  }, [])

  // Tant que les données ne sont pas arrivées, on ne peut pas savoir si l'id existe
  if (isLoading) {
    return (
      <main className="logement">
        <p className="logement__message">Chargement du logement...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="logement">
        <p className="logement__message">
          Le logement n'a pas pu être chargé. Veuillez réessayer plus tard.
        </p>
      </main>
    )
  }

  const logement = logements.find((item) => item.id === id)

  // Id inconnu : on renvoie vers la page 404
  // replace remplace l'adresse fausse dans l'historique, sinon le bouton retour ramène sur la 404
  if (!logement) {
    return <Navigate to="/404" replace />
  }

  // Le prénom et le nom de l'hôte s'affichent sur deux lignes
  const [firstName, lastName] = logement.host.name.split(' ')

  return (
    <main className="logement">
      <Slideshow pictures={logement.pictures} title={logement.title} />

      <section className="logement__infos">
        <div className="logement__main">
          <h1 className="logement__title">{logement.title}</h1>
          <p className="logement__location">{logement.location}</p>
          <ul className="logement__tags">
            {logement.tags.map((tag) => (
              <Tag key={tag} name={tag} />
            ))}
          </ul>
        </div>

        <div className="logement__side">
          <div className="logement__host">
            <p className="logement__host-name">
              <span>{firstName}</span>
              <span>{lastName}</span>
            </p>
            <img
              className="logement__host-picture"
              src={logement.host.picture}
              alt={logement.host.name}
            />
          </div>
          <Rating rating={logement.rating} />
        </div>
      </section>

      <section className="logement__details">
        <Collapse title="Description">
          <p>{logement.description}</p>
        </Collapse>
        <Collapse title="Équipements">
          <ul className="logement__equipments">
            {logement.equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>
        </Collapse>
      </section>
    </main>
  )
}

export default Logement
