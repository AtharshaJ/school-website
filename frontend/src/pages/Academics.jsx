
import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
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

    const [currentPage, setCurrentPage] = useState(1)

    const achievementsPerPage = 6
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [selectedAchievement, setSelectedAchievement] = useState(null)
    const navigate = useNavigate()
    const location = useLocation()

    const filteredAchievements = achievements.filter((item) =>
        activeCategory === 'All' ||
        item.achievementType === activeCategory
    )

    const totalPages = Math.ceil(
        filteredAchievements.length / achievementsPerPage
    )

    const startIndex = (currentPage - 1) * achievementsPerPage

    const displayedAchievements = filteredAchievements.slice(
        startIndex,
        startIndex + achievementsPerPage
    )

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


    useEffect(() => {
        const achievementId = location.pathname.startsWith('/achievements/')
            ? decodeURIComponent(
                location.pathname.slice('/achievements/'.length)
            )
            : null

        if (!achievementId) {
            setSelectedAchievement(null)
            return
        }

        if (loading || error) return

        const achievement = achievements.find(
            (item) => item.id === achievementId
        )

        if (achievement) {
            setSelectedAchievement(achievement)
        } else {
            setSelectedAchievement(null)
            navigate('/achievements', { replace: true })
        }
    }, [location.pathname, achievements, loading, error, navigate])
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
                            onClick={() => navigate('/achievements')}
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

                            {/* STUDENT RESULTS */}

                            {selectedAchievement.studentResults?.length > 0 && (
                                <section className="achievement-student-results">

                                    <div className="achievement-student-heading">
                                        <p>
                                            {selectedAchievement.achievementType === 'Academics'
                                                ? 'ACADEMIC EXCELLENCE'
                                                : selectedAchievement.achievementType === 'Arts & Culture'
                                                    ? 'ARTISTIC EXCELLENCE'
                                                    : 'SPORTING EXCELLENCE'}
                                        </p>

                                        <h3>
                                            {selectedAchievement.achievementType === 'Academics'
                                                ? 'Outstanding Student Results'
                                                : selectedAchievement.achievementType === 'Arts & Culture'
                                                    ? 'Outstanding Arts & Culture Achievements'
                                                    : 'Outstanding Student Achievements'}
                                        </h3>

                                        <span>
                                            Celebrating the students behind this achievement.
                                        </span>
                                    </div>

                                    <div className="achievement-student-grid">

                                        {selectedAchievement.studentResults.map((student, index) => (
                                            <article
                                                className="achievement-student-card"
                                                key={index}
                                            >

                                                {student.photoUrl ? (
                                                    <img
                                                        src={student.photoUrl}
                                                        alt={student.name}
                                                        className="achievement-student-photo"
                                                        loading="lazy"
                                                    />
                                                ) : (
                                                    <div className="achievement-student-placeholder">
                                                        <span>👤</span>
                                                    </div>
                                                )}

                                                <div className="achievement-student-info">

                                                    <h4>{student.name}</h4>

                                                    {student.indexNumber && (
                                                        <p className="achievement-student-index">
                                                            Index No: {student.indexNumber}
                                                        </p>
                                                    )}

                                                    <div className="achievement-student-result">
                                                        {student.result}
                                                    </div>

                                                </div>

                                            </article>
                                        ))}

                                    </div>

                                </section>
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
                            <h2>Moments Of Pride</h2>
                            <span>
                                Recognising dedication, determination
                                and outstanding accomplishments.
                            </span>
                        </div>

                        <div className="achievement-filters">
                            {['All', 'Academics', 'Arts & Culture', 'Sports'].map((category) => (
                                <button
                                    key={category}
                                    className={
                                        activeCategory === category ? 'active' : ''
                                    }
                                    onClick={() => {
                                        setActiveCategory(category)
                                        setCurrentPage(1)
                                    }}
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

                                    {displayedAchievements.map((item) => (
                                        <article
                                            className="achievement-card"
                                            key={item.id}
                                            onClick={() => navigate(`/achievements/${item.id}`)}
                                        >


                                            <div className="achievement-card-content">

                                                <div className="achievement-card-header">
                                                    <span className="achievement-category">
                                                        {item.achievementType}
                                                    </span>

                                                    {item.date && (
                                                        <p className="achievement-date">
                                                            {item.date}
                                                        </p>
                                                    )}

                                                    <h3>{item.title}</h3>
                                                </div>

                                                <div className="achievement-card-body">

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

                                            </div>
                                        </article>
                                    ))}

                                </div>

                                {/* PAGINATION */}

                                {totalPages > 1 && (
                                    <div className="public-achievement-pagination">

                                        <button
                                            disabled={currentPage === 1}
                                            onClick={() => {
                                                setCurrentPage((previous) => previous - 1)
                                                window.scrollTo({
                                                    top: document.querySelector('.achievements-section')?.offsetTop || 0,
                                                    behavior: 'smooth',
                                                })
                                            }}
                                        >
                                            ← Previous
                                        </button>

                                        {Array.from(
                                            { length: totalPages },
                                            (_, index) => index + 1
                                        ).map((page) => (
                                            <button
                                                key={page}
                                                className={currentPage === page ? 'active' : ''}
                                                onClick={() => {
                                                    setCurrentPage(page)
                                                    window.scrollTo({
                                                        top: document.querySelector('.achievements-section')?.offsetTop || 0,
                                                        behavior: 'smooth',
                                                    })
                                                }}
                                            >
                                                {page}
                                            </button>
                                        ))}

                                        <button
                                            disabled={currentPage === totalPages}
                                            onClick={() => {
                                                setCurrentPage((previous) => previous + 1)
                                                window.scrollTo({
                                                    top: document.querySelector('.achievements-section')?.offsetTop || 0,
                                                    behavior: 'smooth',
                                                })
                                            }}
                                        >
                                            Next →
                                        </button>

                                    </div>
                                )}



                                {filteredAchievements.length === 0 && (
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
