import { useState, useEffect } from 'react'
import Banner from '../components/Banner'
import Card from '../components/Card'
import bannerHome from '../assets/banner-home.jpg'
import './Home.scss'

function Home() {
  const [logements, setLogements] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  // Les données sont récupérées une seule fois, au premier affichage de la page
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

  return (
    <main className="home">
      <Banner image={bannerHome} title="Chez vous, partout et ailleurs" />

      {isLoading && <p className="home__message">Chargement des logements...</p>}

      {error && (
        <p className="home__message">
          Les logements n'ont pas pu être chargés. Veuillez réessayer plus tard.
        </p>
      )}

      {!isLoading && !error && logements.length === 0 && (
        <p className="home__message">Aucun logement disponible pour le moment.</p>
      )}

      {logements.length > 0 && (
        <section className="home__gallery">
          {logements.map((logement) => (
            <Card
              key={logement.id}
              id={logement.id}
              title={logement.title}
              cover={logement.cover}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default Home
