import { useParams, Navigate } from 'react-router-dom'
import Slideshow from '../components/Slideshow'
import Tag from '../components/Tag'
import Rating from '../components/Rating'
import logements from '../data/logements.json'
import './Logement.scss'

function Logement() {
  const { id } = useParams()
  const logement = logements.find((item) => item.id === id)

  // Id inconnu : on renvoie vers la page 404
  if (!logement) {
    return <Navigate to="/404" />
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
    </main>
  )
}

export default Logement
