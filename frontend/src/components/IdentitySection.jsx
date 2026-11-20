
import { useState } from 'react'
import '../styles/identity.css'

const identityCards = [
  {
    id: 1,
    title: 'Motto',
    tamilTitle: 'மகுட வாசகம்',
    englishText: 'TOWARDS LIGHT.',
    tamilText: 'ஒளியை காண்போம்.',
  },
  {
    id: 2,
    title: 'Vision',
    tamilTitle: 'தூரநோக்கு',
    englishText: 'Creating a citizen of the world.',
    tamilText: 'அகிலப்பிரசையை உருவாக்குவோம்.',
  },
  {
    id: 3,
    title: 'Mission',
    tamilTitle: 'நோக்கக்கூற்று',
    englishText: 'Developing pedagogy and resource management for quality assurance of education and creating a community capable of facing challenges.',
    tamilText: 'கல்வித்தர உறுதிப்பாட்டிற்கு ஆசிரியத்துவம், பௌதிகவளமுகாமை ஆகியவற்றை மேநிலைப்படுத்தி சவால்களுக்கு முகம் கொடுக்கும் சமூகம் ஒன்றைத் தோற்றுவித்தல்.',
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
                  View in Tamil →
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
                  ← ஆங்கிலத்தில் காண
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
