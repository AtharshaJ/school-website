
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


      {/* Founder Section */}
      <section className="history-founder">

        <div className="history-founder-image">
          <img
            src="/founder.webp"
            alt="C. Veerakaththipillai, founder of the school"
          />
        </div>

        <div className="history-founder-content">

          <p className="history-label">
            THE VISIONARY BEHIND OUR BEGINNINGS
          </p>

          <h2>C. Veerakaththipillai</h2>

          <span className="history-founder-role">
            Founder · Philanthropist · Champion of Education
          </span>

          <p>
            The foundation of our school was built upon the
            generosity and vision of C. Veerakaththipillai.
            Recognising the importance of education for future
            generations, he dedicated his resources to creating
            better learning opportunities for the children
            of Thondaimanaru.
          </p>

          <p>
            His commitment extended beyond the establishment
            of the school. His continued support and lasting
            contributions helped shape an institution that
            would serve generations to come.
          </p>

          <blockquote className="history-founder-quote">
            A vision that began with a small group of students
            became a legacy that continues to inspire.
          </blockquote>

        </div>

      </section>


      {/* Establishment */}
      <section className="history-intro">
        <p className="history-label">OUR BEGINNINGS</p>

        <h2>A Journey That Began in 1912</h2>

        <div className="history-year">1912</div>

        <p className="history-description">
          Situated in Thondaimanaru, Veerakaththipillai Maha
          Vidyalayam has a proud history shaped by the vision
          and generosity of C. Veerakaththipillai, a prominent
          maritime trader and philanthropist who dedicated
          much of his wealth to the advancement of education
          among the Tamil community.

          <br /><br />

          Recognising the importance of education for future
          generations, he took the initiative to establish a
          school that would provide children in the area with
          opportunities for learning and development.
        </p>
      </section>

      {/* Historical Timeline */}
      <section className="history-timeline">

        <div className="history-section-heading">
          <p>OUR JOURNEY</p>
          <h2>Milestones Through Time</h2>
        </div>

        {/* 1912 */}
        <div className="timeline-item">
          <span>1912</span>

          <div>
            <h3>The Beginning</h3>

            <p>
              Veerakaththipillai Maha Vidyalayam was established
              through the vision and generosity of C.
              Veerakaththipillai. Initially, classes were
              conducted at the residence of his brother,
              Ramasamy, with around 20 students. Vellupillai
              served as the school's first teacher.
            </p>
          </div>
        </div>

        {/* 1914 */}
        <div className="timeline-item">
          <span>1914</span>

          <div>
            <h3>A New School Building</h3>

            <p>
              As the school continued to grow, a larger
              building was established at Paruththiyadaippu.
              C. Veerakaththipillai supported the development
              by providing furniture and meeting the teachers'
              salaries.
            </p>
          </div>
        </div>

        {/* 1920 */}
        <div className="timeline-item">
          <span>1920</span>

          <div>
            <h3>Continued Guidance</h3>

            <p>
              M. B. Subathy took responsibility for overseeing
              the school's affairs, contributing to the
              continuation of the institution's educational
              mission.
            </p>
          </div>
        </div>

        {/* 1933 */}
        <div className="timeline-item">
          <span>1933</span>

          <div>
            <h3>A Lasting Legacy</h3>

            <p>
              C. Veerakaththipillai passed away, leaving behind
              a remarkable legacy of generosity and commitment
              to education. Through his will, he allocated
              income from three business properties belonging
              to Veerakaththipillai &amp; Sons for the benefit
              of the school and charitable purposes.
              His son, Irasaratnam, became the trustee.
            </p>
          </div>
        </div>

        {/* 1935 */}
        <div className="timeline-item">
          <span>1935</span>

          <div>
            <h3>Moving to the Present Site</h3>

            <p>
              The school moved from Paruththiyadaippu to its
              present location. Karavetti Chinnaththamby
              served as the headmaster during this period,
              guiding the institution through an important
              stage of its development.
            </p>
          </div>
        </div>

        {/* 1941 */}
        <div className="timeline-item">
          <span>1941</span>

          <div>
            <h3>Educational Leadership</h3>

            <p>
              M. Irasenthiram, BA, assumed the position of
              headmaster, continuing the school's commitment
              to providing education to the children of
              the community.
            </p>
          </div>
        </div>

        {/* 1975 */}
        <div className="timeline-item">
          <span>1975</span>

          <div>
            <h3>A Period of Challenges</h3>

            <p>
              The school faced a difficult period when its
              buildings suffered damage during military
              operations. Despite these challenges, the
              commitment of individuals including
              S. K. Krishnasamy, Jeganathan and
              V. Irasenthiram helped support the school's
              continued development.
            </p>
          </div>
        </div>

        {/* 1979–1980 */}
        <div className="timeline-item">
          <span>1979–80</span>

          <div>
            <h3>A New Chapter</h3>

            <p>
              The founder's family continued its support
              for the institution. The school's official
              name, Veerakaththipillai Maha Vidyalayam,
              came into effect on 31 January 1980,
              marking an important milestone in its history.
            </p>
          </div>
        </div>

        {/* 1981 */}
        <div className="timeline-item">
          <span>1981</span>

          <div>
            <h3>Formal Naming Ceremony</h3>

            <p>
              A formal naming ceremony was held on
              21 January 1981 under the leadership of
              Acting Principal K. Jeyarasa, with
              Professor Chandrasekaram presiding over
              the occasion.
            </p>
          </div>
        </div>

        {/* Centenary */}
        <div className="timeline-item">
          <span>100 Years</span>

          <div>
            <h3>Celebrating a Century of Education</h3>

            <p>
              The school's centenary marked a significant
              celebration of its long-standing contribution
              to education. A statue of the founder,
              C. Veerakaththipillai, was unveiled in
              recognition of his vision, generosity and
              lasting contribution to the institution.
            </p>
          </div>
        </div>

        {/* Closing note */}
        <p className="history-note">
          From its humble beginnings with a small group of
          students, the school has continued to carry forward
          the founder's vision of education and service
          to generations of learners.
        </p>

      </section>

      <SiteFooter />
    </main>
  )
}

export default History
