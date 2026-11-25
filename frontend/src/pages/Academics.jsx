
import '../styles/academics.css'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

function Academics() {
    return (
        <main className="academics-page">
            <SiteHeader />

            {/* Academics Hero */}
            <section className="academics-hero">
                <div className="academics-hero-overlay"></div>

                <div className="academics-hero-content">
                    <p>KNOWLEDGE · CHARACTER · EXCELLENCE</p>
                    <h1>Academics & Achievements</h1>
                    <span>
                        Celebrating the pursuit of knowledge,
                        dedication and the accomplishments of our students.
                    </span>
                </div>
            </section>

            {/* Introduction */}
            <section className="academics-intro">
                <p className="academics-label">OUR PURSUIT OF EXCELLENCE</p>
                <h2>Learning Today, Leading Tomorrow</h2>
                <p>
                    Education is at the heart of our school community.
                    We encourage our students to develop their knowledge,
                    discover their abilities and strive for excellence
                    in every aspect of learning.
                </p>
            </section>

            {/* Academic Areas */}
            <section className="academic-areas">
                <div className="academics-section-heading">
                    <p>ACADEMIC LIFE</p>
                    <h2>Our Academic Journey</h2>
                </div>

                <div className="academic-grid">
                    <article className="academic-card">
                        <div className="academic-card-number">01</div>
                        <h3>Primary Education</h3>
                        <p>
                            Building strong foundations through
                            learning, exploration and discovery.
                        </p>
                    </article>

                    <article className="academic-card">
                        <div className="academic-card-number">02</div>
                        <h3>Secondary Education</h3>
                        <p>
                            Developing knowledge, skills and
                            confidence throughout the learning journey.
                        </p>
                    </article>

                    <article className="academic-card">
                        <div className="academic-card-number">03</div>
                        <h3>Advanced Level</h3>
                        <p>
                            Supporting students as they pursue
                            specialised academic pathways.
                        </p>
                    </article>
                </div>
            </section>

            {/* Achievements */}
            <section className="achievements-section">
                <div className="academics-section-heading">
                    <p>CELEBRATING SUCCESS</p>
                    <h2>Student Achievements</h2>
                    <span>
                        Recognising dedication, determination
                        and outstanding accomplishments.
                    </span>
                </div>

                <div className="achievements-placeholder">
                    <div className="achievement-icon">✦</div>
                    <h3>Every Achievement Has a Story</h3>
                    <p>
                        Academic results, awards, competition
                        achievements and student success stories
                        will be featured here.
                    </p>
                </div>
            </section>

            <SiteFooter />
        </main>
    )
}

export default Academics
