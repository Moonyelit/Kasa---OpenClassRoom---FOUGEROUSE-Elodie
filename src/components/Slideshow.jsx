import { useState } from 'react'
import arrowLeft from '../assets/arrow-left.svg'
import arrowRight from '../assets/arrow-right.svg'
import './Slideshow.scss'

function Slideshow({ pictures, title }) {
  const [current, setCurrent] = useState(0)
  const total = pictures.length

  // Le carrousel tourne en boucle : après la dernière photo on revient à la première
  function showPrevious() {
    if (current === 0) {
      setCurrent(total - 1)
    } else {
      setCurrent(current - 1)
    }
  }

  function showNext() {
    if (current === total - 1) {
      setCurrent(0)
    } else {
      setCurrent(current + 1)
    }
  }

  return (
    <div className="slideshow">
      {/* Toutes les photos sont superposées, seule la photo courante est visible :
          le changement se fait en fondu, sans flash blanc entre deux photos */}
      {pictures.map((picture, index) => (
        <img
          key={index}
          className={
            index === current
              ? 'slideshow__image slideshow__image--active'
              : 'slideshow__image'
          }
          src={picture}
          alt={`${title} - photo ${index + 1}`}
        />
      ))}

      {/* Flèches et compteur seulement s'il y a plusieurs photos */}
      {total > 1 && (
        <>
          <button
            className="slideshow__arrow slideshow__arrow--left"
            type="button"
            onClick={showPrevious}
            aria-label="Photo précédente"
          >
            <img src={arrowLeft} alt="" />
          </button>
          <button
            className="slideshow__arrow slideshow__arrow--right"
            type="button"
            onClick={showNext}
            aria-label="Photo suivante"
          >
            <img src={arrowRight} alt="" />
          </button>
          <p className="slideshow__counter">
            {current + 1}/{total}
          </p>
        </>
      )}
    </div>
  )
}

export default Slideshow
