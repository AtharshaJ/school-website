
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
    collection,
    onSnapshot,
    query,
    where,
} from 'firebase/firestore'

import { db } from '../firebase/firebase'
import '../styles/latest-highlights.css'

function LatestHighlights() {
    const [highlights, setHighlights] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const navigate = useNavigate()

    useEffect(() => {
        const contentQuery = query(
            collection(db, 'websiteContent'),
            where('status', '==', 'published')
        )

        const unsubscribe = onSnapshot(
            contentQuery,
            (snapshot) => {
                const latestPosts = snapshot.docs
                    .map((document) => ({
                        ...document.data(),
                        id: document.id,
                    }))
                    .filter((article) =>
                        ['News', 'Events', 'Achievements'].includes(
                            article.category
                        )
                    )
                    .sort((a, b) => {
                        const dateA = a.createdAt?.toMillis?.() || 0
                        const dateB = b.createdAt?.toMillis?.() || 0

                        return dateB - dateA
                    })
                    .slice(0, 5)

                setHighlights(latestPosts)
                setLoading(false)
                setError('')
            },
            (err) => {
                console.error('Error loading latest highlights:', err)
                setError('Unable to load the latest updates.')
                setLoading(false)
            }
        )

        return () => unsubscribe()
    }, [])

    const openArticle = (article) => {
        if (article.category === 'Achievements') {
            navigate(`/achievements/${article.id}`)
        } else {
            navigate(`/news/${article.id}`)
        }
    }

    const formatDate = (article) => {
        if (article.date) return article.date

        if (article.createdAt?.toDate) {
            return article.createdAt.toDate().toLocaleDateString(
                'en-GB',
                {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                }
            )
        }

        return ''
    }

    if (loading) {
        return (
            <section className="latest-highlights">
                <p className="highlights-message">
                    Loading latest updates...
                </p>
            </section>
        )
    }

    if (error) {
        return (
            <section className="latest-highlights">
                <p className="highlights-message">{error}</p>
            </section>
        )
    }

    if (highlights.length === 0) {
        return null
    }

    const featuredArticle = highlights[0]
    const otherArticles = highlights.slice(1)

    const renderCard = (article, featured = false) => (
        <button
            type="button"
            className={`highlight-card ${featured ? 'highlight-featured' : ''
                }`}
            onClick={() => openArticle(article)}
        >
            <div className="highlight-image">
                {article.imageUrl ? (
                    <>
                        <img
                            className="highlight-image-bg"
                            src={article.imageUrl}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                        />

                        <img
                            className="highlight-image-main"
                            src={article.imageUrl}
                            alt={article.title || 'School update'}
                            loading="lazy"
                        />
                    </>
                ) : (
                    <div className="highlight-image-placeholder">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="58"
                            height="58"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#D8BD83"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
                            <path d="M14 2v6h6" />
                            <path d="M8 13h8" />
                            <path d="M8 17h8" />
                            <path d="M8 9h2" />
                        </svg>
                    </div>
                )}
            </div>

            <div className="highlight-content">
                <div className="highlight-meta">
                    <span className="highlight-category">
                        {article.category}
                    </span>

                    <span className="highlight-date">
                        {formatDate(article)}
                    </span>
                </div>

                <h3>{article.title}</h3>

                {featured && article.content && (
                    <p>
                        {article.content.replace(/<[^>]*>/g, '').slice(0, 150)}
                        {article.content.length > 150 ? '...' : ''}
                    </p>
                )}

                <span className="highlight-read-more">
                    Read More →
                </span>
            </div>
        </button>
    )

    return (
        <section className="latest-highlights">
            <div className="highlights-heading">
                <div>
                    <span className="highlights-eyebrow">
                        STAY UPDATED
                    </span>

                    <h2>Latest News & Achievements</h2>

                    <p>
                        Discover the latest happenings and accomplishments
                        of our school.
                    </p>
                </div>

                <button
                    type="button"
                    className="highlights-view-all"
                    onClick={() => navigate('/news')}
                >
                    View All →
                </button>
            </div>

            <div className="highlights-layout">
                {renderCard(featuredArticle, true)}

                <div className="highlights-secondary">
                    {otherArticles.map((article) => (
                        <div key={article.id}>
                            {renderCard(article)}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default LatestHighlights
