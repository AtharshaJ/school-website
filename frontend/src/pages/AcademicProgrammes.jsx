
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import '../styles/AcademicProgrammes.css'

const programmes = [
    {
        id: 'primary',
        number: '01',
        level: 'PRIMARY EDUCATION',
        title: 'Building Strong Foundations',
        description:
            'Our primary section welcomes young learners from Grade 1 to Grade 5. During these important early years, students develop essential knowledge, practical skills and positive learning habits that prepare them for the next stages of their education.',
        image: '/primary-students.jpg',
        imageAlt: 'Students in the primary section',
        imageSide: 'right',
    },
    {
        id: 'ordinary-level',
        number: '02',
        level: 'G.C.E. ORDINARY LEVEL',
        title: 'Growing Through Knowledge',
        description:
            'The Ordinary Level section guides students through an important stage of their academic journey. Students study a broad range of subjects, strengthen their understanding and prepare for the G.C.E. Ordinary Level examination.',
        image: '/ol-students.webp',
        imageAlt: 'Students studying in the Ordinary Level section',
        imageSide: 'left',
    },
    {
        id: 'arts',
        number: '03',
        level: 'ADVANCED LEVEL · ARTS',
        title: 'Exploring Ideas and Perspectives',
        description:
            'The Arts stream provides students with opportunities to explore humanities and related fields of study. It encourages critical thinking, communication and a deeper understanding of society, culture and the world around us.',
        image: '/arts-students.webp',
        imageAlt: 'Students in the Advanced Level Arts stream',
        imageSide: 'right',
    },
    {
        id: 'commerce',
        number: '04',
        level: 'ADVANCED LEVEL · COMMERCE',
        title: 'Understanding the World of Business',
        description:
            'The Commerce stream introduces students to the foundations of business, accounting and economic activity. It helps learners develop analytical skills and an understanding of the principles that shape the world of commerce.',
        image: '/commerce-students.jpg',
        imageAlt: 'Students in the Advanced Level Commerce stream',
        imageSide: 'left',
    },
]

function AcademicProgrammes() {
    return (
        <main className="academic-programmes-page">
            <SiteHeader />

            <section className="programmes-hero">
                <div className="programmes-hero-overlay"></div>

                <div className="programmes-hero-content">
                    <p className="programmes-eyebrow">
                        LEARNING · GROWTH · OPPORTUNITY
                    </p>

                    <h1>Learning Today,<br />Leading Tomorrow</h1>

                    <p>
                        Discover the educational pathways that support our students
                        at every stage of their learning journey.
                    </p>
                </div>
            </section>

            <section className="programmes-intro">
                <p className="programmes-section-label">OUR ACADEMIC JOURNEY</p>

                <h2>Every Stage. A New Opportunity.</h2>

                <p>
                    From the first steps in primary education to the opportunities
                    of Advanced Level studies, we guide our students as they learn,
                    grow and prepare for the future.
                </p>
            </section>

            <section className="programmes-list">
                {programmes.map((programme) => (
                    <article
                        className={`programme-row image-${programme.imageSide}`}
                        key={programme.id}
                        id={programme.id}
                    >
                        <div className="programme-text">
                            <span className="programme-number">{programme.number}</span>

                            <p className="programme-level">{programme.level}</p>

                            <h2>{programme.title}</h2>

                            <p className="programme-description">
                                {programme.description}
                            </p>
                        </div>

                        <div className="programme-image-wrap">
                            <div className="programme-image-oval">
                                <img
                                    src={programme.image}
                                    alt={programme.imageAlt}
                                    loading="lazy"
                                />
                            </div>
                            <span className="programme-image-decoration"></span>
                        </div>
                    </article>
                ))}
            </section>

            <section className="programmes-closing">
                <p>OUR COMMITMENT</p>
                <h2>Inspiring Every Learner to Reach Their Potential</h2>
            </section>

            <SiteFooter />
        </main>
    )
}

export default AcademicProgrammes
