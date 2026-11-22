
import '../styles/History.css'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'

function History() {
  return (
    <main className="history-page">
      <SiteHeader />

      {/* History Hero */}
      <section className="history-hero">
        <div className="history-overlay"></div>

        <div className="history-hero-content">
          <p>OUR HERITAGE · SINCE 1912</p>
          <h1>Our History</h1>
          <span>A Legacy of Knowledge and Excellence</span>
        </div>
      </section>

      {/* Establishment */}
      <section className="history-intro">
        <p className="history-label">OUR BEGINNINGS</p>
        <h2>A Journey That Began in 1912</h2>

        <div className="history-year">1912</div>

        <p className="history-description">
          Established in 1912, Veeragaththippillai Maha Vidyalayam
          carries a proud legacy of education, dedication and
          service to generations of students.
        </p>
      </section>

      {/* Historical Timeline */}
      <section className="history-timeline">
        <div className="history-section-heading">
          <p>OUR JOURNEY</p>
          <h2>Milestones Through Time</h2>
        </div>

        <div className="timeline-item">
          <span>1912</span>
          <div>
            <h3>The Beginning</h3>
            <p>Veeragaththippillai Maha Vidyalayam was established.</p>
          </div>
        </div>

        <p className="history-note">
          More historical milestones and photographs will be
          added as they are collected.
        </p>
      </section>

      <SiteFooter />
    </main>
  )
}

export default History
