
import '../styles/news.css'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

function News() {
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
                <div className="news-heading">
                    <p>STAY CONNECTED</p>
                    <h2>Latest From Our School</h2>
                </div>

                {/* Featured News */}
                <div className="featured-news">
                    <div className="featured-news-image">
                        <img
                            src="/school-gate.jpg"
                            alt="Veeragaththippillai Maha Vidyalayam"
                        />
                    </div>

                    <div className="featured-news-details">
                        <span className="news-category">FEATURED STORY</span>
                        <h2>Welcome to Our School News</h2>
                        <p>
                            Stay updated with the latest announcements,
                            achievements and memorable moments of
                            Veeragaththippillai Maha Vidyalayam.
                        </p>
                    </div>
                </div>

                {/* News Categories */}
                <div className="news-categories">
                    <button className="active">All</button>
                    <button>News</button>
                    <button>Events</button>
                </div>
                {/* Latest News */}
                <div className="news-grid">
                    <div className="news-empty">
                        <h3>More Stories Coming Soon</h3>
                        <p>
                            School news and updates will be published here.
                        </p>
                    </div>
                </div>
            </section>

            <SiteFooter />
        </main>
    )
}

export default News
