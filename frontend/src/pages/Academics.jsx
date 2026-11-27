
import { useEffect, useState } from 'react'

import {
    collection,
    onSnapshot,
    query,
    where,
} from 'firebase/firestore'

import { db } from '../firebase/firebase'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import '../styles/academics.css'

function Academics() {

    const [achievements, setAchievements] = useState([])
    const [activeCategory, setActiveCategory] = useState('All')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [selectedAchievement, setSelectedAchievement] = useState(null)

    useEffect(() => {
        setLoading(true)
        setError('')

        const contentQuery = query(
            collection(db, 'websiteContent'),
            where('status', '==', 'published')
        )

        const unsubscribe = onSnapshot(
            contentQuery,
            (snapshot) => {
                const publishedAchievements = snapshot.docs
                    .map((document) => ({
                        ...document.data(),
                        id: document.id,
                    }))
                    .filter((item) =>
                        item.category === 'Achievements'
                    )
                    .sort((a, b) => {
                        const dateA = a.createdAt?.toMillis?.() || 0
                        const dateB = b.createdAt?.toMillis?.() || 0
                        return dateB - dateA
                    })

                setAchievements(publishedAchievements)
                setLoading(false)
                setError('')
            },
            (err) => {
                console.error('Error listening to achievements:', err)
                setError('Unable to load achievements. Please try again later.')
                setLoading(false)
            }
        )

        return () => unsubscribe()
    }, [])

    return (
        <main className="academics-page">
            <SiteHeader />

            {/* Academics Hero */}
            <section className="academics-hero">
                <div className="academics-hero-overlay"></div>

                <div className="academics-hero-content">
                    <p>DEDICATION · TALENT · EXCELLENCE</p>
                    <h1>Achievements</h1>
                    <span>
                        Celebrating the dedication, talent and outstanding
                        accomplishments of our students.
                    </span>
                </div>
            </section>






            {/* Achievements */}
            <section className="achievements-section">

                {selectedAchievement ? (
                    <div
                        key={`achievement-${selectedAchievement.id}`}
                        className="achievement-detail achievement-view-enter"
                    >

                        <button
                            className="achievement-back-button"
                            onClick={() => setSelectedAchievement(null)}
                        >
                            ← Back to Achievements
                        </button>

                        <div className="achievement-detail-content">

                            <span className="achievement-category">
                                {selectedAchievement.achievementType}
                            </span>

                            {selectedAchievement.date && (
                                <p className="achievement-date">
                                    {selectedAchievement.date}
                                </p>
                            )}

                            <h2>{selectedAchievement.title}</h2>

                            {selectedAchievement.imageUrl && (
                                <div className="achievement-detail-image">
                                    <img
                                        src={selectedAchievement.imageUrl}
                                        alt={selectedAchievement.title}
                                    />
                                </div>
                            )}

                            {selectedAchievement.content && (
                                <div className="achievement-full-content">
                                    {selectedAchievement.content}
                                </div>
                            )}

                            {selectedAchievement.pdfUrl && (
                                <div className="achievement-pdf-attachment">

                                    <div>
                                        <h3>Attached Document</h3>
                                        <p>
                                            View or download the achievement document.
                                        </p>
                                    </div>

                                    <div className="achievement-pdf-actions">
                                        <a
                                            href={selectedAchievement.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            View PDF
                                        </a>

                                        <a
                                            href={selectedAchievement.pdfUrl}
                                            download
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Download PDF
                                        </a>
                                    </div>

                                </div>
                            )}

                        </div>
                    </div>
                ) : (
                    <div
                        key="achievement-list"
                        className="achievement-list-view achievement-view-enter"
                    >
                        <div className="academics-section-heading">
                            <p>CELEBRATING SUCCESS</p>
                            <h2>Student Achievements</h2>
                            <span>
                                Recognising dedication, determination
                                and outstanding accomplishments.
                            </span>
                        </div>

                        <div className="achievement-filters">
                            {['All', 'Sports', 'Academics'].map((category) => (
                                <button
                                    key={category}
                                    className={
                                        activeCategory === category ? 'active' : ''
                                    }
                                    onClick={() => setActiveCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {loading && (
                            <div className="achievements-message">
                                <p>Loading achievements...</p>
                            </div>
                        )}

                        {!loading && error && (
                            <div className="achievements-message error">
                                <p>{error}</p>
                            </div>
                        )}

                        {!loading && !error && (
                            <>
                                <div className="achievements-grid">
                                    {achievements
                                        .filter((item) =>
                                            activeCategory === 'All' ||
                                            item.achievementType === activeCategory
                                        )
                                        .map((item) => (
                                            <article
                                                className="achievement-card"
                                                key={item.id}
                                                onClick={() => setSelectedAchievement(item)}
                                            >
                                                {item.imageUrl && (
                                                    <div className="achievement-card-image">
                                                        <img
                                                            src={item.imageUrl}
                                                            alt={item.title || 'School achievement'}
                                                            loading="lazy"
                                                        />
                                                    </div>
                                                )}

                                                <div className="achievement-card-content">
                                                    <span className="achievement-category">
                                                        {item.achievementType}
                                                    </span>

                                                    {item.date && (
                                                        <p className="achievement-date">
                                                            {item.date}
                                                        </p>
                                                    )}

                                                    <h3>{item.title}</h3>

                                                    {item.content && (
                                                        <p className="achievement-excerpt">
                                                            {item.content.length > 140
                                                                ? `${item.content.slice(0, 140)}...`
                                                                : item.content}
                                                        </p>
                                                    )}

                                                    <span className="achievement-read-more">
                                                        View Achievement →
                                                    </span>
                                                </div>
                                            </article>
                                        ))}
                                </div>

                                {achievements.filter((item) =>
                                    activeCategory === 'All' ||
                                    item.achievementType === activeCategory
                                ).length === 0 && (
                                        <div className="achievements-message">
                                            <div className="achievement-icon">✦</div>
                                            <h3>No Achievements Yet</h3>
                                            <p>
                                                Achievements will be displayed here
                                                as they are published.
                                            </p>
                                        </div>
                                    )}
                            </>
                        )}
                    </div>
                )}

            </section>



            <SiteFooter />
        </main>
    )
}

export default Academics
