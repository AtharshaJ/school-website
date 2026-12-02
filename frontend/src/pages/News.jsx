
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
import '../styles/news.css'

function News() {
    const [articles, setArticles] = useState([])
    const [activeCategory, setActiveCategory] = useState('All')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedArticle, setSelectedArticle] = useState(null)
    const navigate = useNavigate()
    const location = useLocation()
    const articlesPerPage = 6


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
                const publishedArticles = snapshot.docs
                    .map((document) => ({
                        ...document.data(),
                        id: document.id,
                    }))
                    .filter((article) =>
                        ['News', 'Events'].includes(article.category)
                    )
                    .sort((a, b) => {
                        const dateA = a.createdAt?.toMillis?.() || 0
                        const dateB = b.createdAt?.toMillis?.() || 0
                        return dateB - dateA
                    })

                setArticles(publishedArticles)
                setLoading(false)
                setError('')
            },
            (err) => {
                console.error('Error listening to news:', err)
                setError('Unable to load news. Please try again later.')
                setLoading(false)
            }
        )

        return () => unsubscribe()
    }, [])

    useEffect(() => {
        const articleId = location.pathname.startsWith('/news/')
            ? decodeURIComponent(location.pathname.slice('/news/'.length))
            : null

        if (!articleId) {
            setSelectedArticle(null)
            return
        }

        if (loading || error) return

        const article = articles.find(
            (item) => item.id === articleId
        )

        if (article) {
            setSelectedArticle(article)
        } else {
            setSelectedArticle(null)
            navigate('/news', { replace: true })
        }
    }, [location.pathname, articles, loading, error, navigate])


    const filteredArticles =
        activeCategory === 'All'
            ? articles
            : articles.filter(
                (article) => article.category === activeCategory
            )

    const totalPages = Math.ceil(
        filteredArticles.length / articlesPerPage
    )

    const displayedArticles = filteredArticles.slice(
        (currentPage - 1) * articlesPerPage,
        currentPage * articlesPerPage
    )


    const formatDate = (date) => {
        if (!date) return ''

        const parsedDate = new Date(`${date}T00:00:00`)

        if (Number.isNaN(parsedDate.getTime())) return ''

        return parsedDate.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        })
    }

    const handleCategoryChange = (category) => {
        setActiveCategory(category)
        setCurrentPage(1)
        navigate('/news')
    }

    const handlePageChange = (page) => {
        setCurrentPage(page)
        window.scrollTo({
            top: document.querySelector('.news-content')?.offsetTop || 0,
            behavior: 'smooth',
        })
    }

    return (
        <main className="news-page">
            <SiteHeader />

            {/* News Hero */}
            <section className="news-hero">
                <div className="news-hero-overlay"></div>

                <div className="news-hero-content">
                    <p>VEERAGATHTHIPPILLAI MAHA VIDYALAYAM</p>
                    <h1>News & Events</h1>
                    <span>
                        Discover the latest happenings, achievements
                        and stories from our school community.
                    </span>
                </div>
            </section>

            {/* News Content */}

            <section className="news-content">
                {selectedArticle ? (
                    /* Full Article View */
                    <div
                        key={`article-${selectedArticle.id}`}
                        className="news-article-detail news-view-enter"
                    >
                        <button
                            className="news-back-button"
                            onClick={() => navigate('/news')}
                        >
                            ← Back to News
                        </button>

                        <div className="news-article-detail-content">
                            <span className="news-category">
                                {selectedArticle.category}
                            </span>

                            {selectedArticle.date && (
                                <p className="news-date">
                                    {formatDate(selectedArticle.date)}
                                </p>
                            )}

                            <h1>{selectedArticle.title}</h1>

                            {selectedArticle.imageUrl && (
                                <div className="news-detail-image">
                                    <img
                                        src={selectedArticle.imageUrl}
                                        alt={selectedArticle.title}
                                    />
                                </div>
                            )}

                            {selectedArticle.content && (
                                <div className="news-full-content">
                                    {selectedArticle.content}
                                </div>
                            )}

                            {selectedArticle.pdfUrl && (
                                <div className="news-pdf-attachment">
                                    <div className="news-pdf-info">
                                        <span className="news-pdf-icon">📄</span>

                                        <div>
                                            <h3>Attached Document</h3>
                                            <p>View or download the attached PDF.</p>
                                        </div>
                                    </div>

                                    <div className="news-pdf-actions">
                                        <a
                                            href={selectedArticle.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            View PDF
                                        </a>

                                        <a
                                            href={selectedArticle.pdfUrl}
                                            download
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Download PDF
                                        </a>
                                    </div>
                                </div>
                            )}

                            {selectedArticle.postFormat === 'SocialLink' &&
                                selectedArticle.postUrl && (
                                    <a
                                        href={selectedArticle.postUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="news-read-more"
                                    >
                                        View Original Post ↗
                                    </a>
                                )}
                        </div>
                    </div>
                ) : (
                    <div
                        key="news-list"
                        className="news-list-view news-view-enter"
                    >
                        <div className="news-heading">
                            <p>STAY CONNECTED</p>
                            <h2>News, Events & Highlights</h2>
                        </div>

                        {/* News Categories */}
                        <div className="news-categories">
                            {['All', 'News', 'Events'].map((category) => (
                                <button
                                    key={category}
                                    className={
                                        activeCategory === category ? 'active' : ''
                                    }
                                    onClick={() => handleCategoryChange(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* Loading */}
                        {loading && (
                            <div className="news-message">
                                Loading latest news...
                            </div>
                        )}

                        {/* Error */}
                        {!loading && error && (
                            <div className="news-message news-error">
                                {error}
                            </div>
                        )}

                        {/* News Cards */}
                        {!loading && !error && (
                            <>
                                {filteredArticles.length > 0 ? (
                                    <>
                                        <div className="news-grid">
                                            {displayedArticles.map((article) => (
                                                <article
                                                    className="news-card"
                                                    key={article.id}
                                                >

                                                    <div className="news-card-content">

                                                        {/* Blue Title Header */}
                                                        <div className="news-card-header">
                                                            <span>{article.category}</span>
                                                            <h3>{article.title}</h3>
                                                        </div>

                                                        {/* Poster Image - Only for Poster Posts */}
                                                        {article.postFormat === 'Poster' && article.imageUrl && (
                                                            <div className="news-card-poster">
                                                                <img
                                                                    src={article.imageUrl}
                                                                    alt={article.title}
                                                                    loading="lazy"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* News Preview */}
                                                        <div className="news-card-body">
                                                            {article.date && (
                                                                <p className="news-date">
                                                                    {formatDate(article.date)}
                                                                </p>
                                                            )}

                                                            <p className="news-card-excerpt">
                                                                {article.content
                                                                    ? article.content.slice(0, 130) +
                                                                    (article.content.length > 130 ? '...' : '')
                                                                    : article.postFormat === 'Poster'
                                                                        ? 'View the latest school announcement.'
                                                                        : 'Discover more about this school update.'}
                                                            </p>

                                                            <button
                                                                className="news-read-more"
                                                                onClick={() => navigate(`/news/${article.id}`)}
                                                            >
                                                                Read More
                                                            </button>
                                                        </div>

                                                    </div>

                                                </article>
                                            ))}
                                        </div>

                                        {/* Pagination */}
                                        {totalPages > 1 && (
                                            <div className="news-pagination">
                                                <button
                                                    disabled={currentPage === 1}
                                                    onClick={() =>
                                                        handlePageChange(currentPage - 1)
                                                    }
                                                >
                                                    Previous
                                                </button>

                                                {Array.from(
                                                    { length: totalPages },
                                                    (_, index) => index + 1
                                                ).map((page) => (
                                                    <button
                                                        key={page}
                                                        className={
                                                            currentPage === page
                                                                ? 'active'
                                                                : ''
                                                        }
                                                        onClick={() =>
                                                            handlePageChange(page)
                                                        }
                                                    >
                                                        {page}
                                                    </button>
                                                ))}

                                                <button
                                                    disabled={currentPage === totalPages}
                                                    onClick={() =>
                                                        handlePageChange(currentPage + 1)
                                                    }
                                                >
                                                    Next
                                                </button>
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="news-empty">
                                        <h3>More Stories Coming Soon</h3>
                                        <p>
                                            School news and updates will be published here.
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

export default News
