
import { useState } from 'react'
import '../styles/identity.css'

const identityCards = [
  {
    id: 1,
    title: 'Our Motto',
    tamilTitle: 'எங்கள் குறிக்கோள்',
    englishText: 'The guiding principles of our school.',
    tamilText: 'எமது பாடசாலையின் வழிகாட்டும் கொள்கைகள்.',
  },
  {
    id: 2,
    title: 'Our Vision',
    tamilTitle: 'எங்கள் தொலைநோக்குப் பார்வை',
    englishText: 'Our hopes and aspirations for the future.',
    tamilText: 'எதிர்காலத்திற்கான எமது இலட்சியங்களும் நோக்கங்களும்.',
  },
  {
    id: 3,
    title: 'Our Mission',
    tamilTitle: 'எங்கள் பணிக்கூற்று',
    englishText: 'Our commitment to education and excellence.',
    tamilText: 'கல்வி மற்றும் சிறப்பிற்கான எமது அர்ப்பணிப்பு.',
  },
]

function IdentitySection() {
  const [flippedCards, setFlippedCards] = useState([])

  const toggleCard = (id) => {
    setFlippedCards((current) =>
      current.includes(id)
        ? current.filter((cardId) => cardId !== id)
        : [...current, id]
    )
  }

  return (
    <section className="identity-section">
      <div className="identity-heading">
        <p>WHO WE ARE</p>
        <h2>Our Identity</h2>
      </div>

      <div className="identity-cards">
        {identityCards.map((card) => (
          <button
            type="button"
            className={`identity-card ${
              flippedCards.includes(card.id) ? 'flipped' : ''
            }`}
            key={card.id}
            onClick={() => toggleCard(card.id)}
            aria-label={`Flip ${card.title} card`}
            aria-pressed={flippedCards.includes(card.id)}
          >
            <span className="identity-card-inner">
              <span className="identity-card-front">
                <span className="card-number">
                  0{card.id}
                </span>
                <span className="card-title">
                  {card.title}
                </span>
                <span className="card-description">
                  {card.englishText}
                </span>
                <span className="card-hint">
                  Hover or tap to discover →
                </span>
              </span>

              <span className="identity-card-back" lang="ta">
                <span className="card-number">
                  0{card.id}
                </span>
                <span className="card-title">
                  {card.tamilTitle}
                </span>
                <span className="card-description">
                  {card.tamilText}
                </span>
                <span className="card-hint">
                  மீண்டும் பார்க்க ←
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default IdentitySection
