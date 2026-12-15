import starActive from '../assets/star-active.svg'
import starInactive from '../assets/star-inactive.svg'
import './Rating.scss'

const stars = [1, 2, 3, 4, 5]

function Rating({ rating }) {
  // La note arrive en texte dans le JSON ("4"), on la transforme en nombre
  const note = Number(rating)

  return (
    // role="img" : les 5 étoiles sont lues comme une seule image, avec la note en description
    <div className="rating" role="img" aria-label={`Note : ${note} sur 5`}>
      {stars.map((star) => (
        <img
          key={star}
          className="rating__star"
          src={star <= note ? starActive : starInactive}
          alt=""
        />
      ))}
    </div>
  )
}

export default Rating
