
import '../styles/schoolSong.css'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'

function SchoolSong() {
  return (
    <main className="school-song-page">
      <SiteHeader />

      {/* School Anthem Hero */}
      <section className="school-song-hero">
        <div className="school-song-hero-overlay"></div>

        <div className="school-song-hero-content">
          <p className="school-song-label">
            OUR SCHOOL · OUR PRIDE
          </p>

          <h1>School Anthem</h1>

          <p>
            A song that brings generations together.
          </p>
        </div>
      </section>

      {/* Anthem Content */}
      <section className="school-song-content">
        <div className="song-heading">
          <p>OUR HERITAGE</p>
          <h2>The School Anthem</h2>
        </div>

      
<div className="song-lyrics" lang="ta">
  <h3>பாடசாலைக் கீதம்</h3>

  <div className="lyrics-stanza">
    <p>
      வாழ்க நீ மாதா வளர்க நீ மாதா<br />
      ஆழ்கடல் மருவும் தொண்டைமானாற்று<br />
      மகா வித்தியாலயம் மாண்புடன் வாழ்க<br />
      வாழ்க நீமாதா வளர்க நீ மாதா
    </p>
    <span>(வாழ்க நீ...)</span>
  </div>

  <div className="lyrics-stanza">
    <p>
      கலை விஞ்ஞானம் கைத்தொழில் வர்த்தகம்<br />
      கடற்றொழில் கமத்தொழில் ஆகியவெல்லாம்<br />
      மலையென வளர்ந்து மாநிலம் செழிக்க<br />
      ஞான ஒளியே நாடெங்கிடும் பரவிட
    </p>
    <span>(வாழ்கநீ...)</span>
  </div>

  <div className="lyrics-stanza">
    <p>
      அல்லும் பகலும் உனை நினைந்திடுவோம்<br />
      அன்னையே உந்தன் அடிபணிந்திடுவோம்<br />
      எல்லையிற் கல்வி எங்கட்கு மூட்டி<br />
      எம் வாழ்வு வளம்பெறச் செய்தருள்வாயே
    </p>
    <span>(வாழ்க நீ...)</span>
  </div>

  <div className="lyrics-stanza">
    <p>
      நாடு நலம்பெற நல்லோர் மலிந்திட<br />
      காடு கரம்பைகள் களனிகளாகிட<br />
      பாடும் பாவலர் பண்டிதர் மல்கிட<br />
      ஈடும் எடுப்பும் என்றென்றும் வாழிய
    </p>
    <span>(வாழ்கநீ ...)</span>
  </div>

  <div className="lyrics-stanza">
    <p>
      சான்றோர் எனத்தகும் புதல்வரைப் பெற்று<br />
      சகல துறையிலும் துலங்கிடச் செய்து<br />
      ஈன்ற மைந்தனின் அன்பினைப் பெற்று<br />
      இன்பமாய் என்றென்றும் வாழிய வாழிய
    </p>
    <span>(வாழ்க நீ...)</span>
  </div>
</div>

      </section>

      <SiteFooter />
    </main>
  )
}

export default SchoolSong
