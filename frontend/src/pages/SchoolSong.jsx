
import '../styles/schoolSong.css'
import SiteFooter from '../components/SiteFooter'
import SiteNavigation from '../components/SiteNavigation'
import SiteHeader from '../components/SiteHeader'

function SchoolSong() {
  return (
    <main className="school-song-page">
            <SiteHeader />

      <section className="school-song-hero">
        <p className="school-song-label">
          OUR SCHOOL · OUR PRIDE
        </p>

        <h1>School Song</h1>

        <p>
          A song that brings generations together.
        </p>
      </section>

      <section className="school-song-content">
        <div className="song-heading">
          <p>OUR HERITAGE</p>
          <h2>The School Anthem</h2>
        </div>

        <div className="song-placeholder">
          <p>Our School Song</p>
          <span>
            School song lyrics will be added here.
          </span>
        </div>
      </section>


      <SiteFooter />

    </main>
  )
}

export default SchoolSong
