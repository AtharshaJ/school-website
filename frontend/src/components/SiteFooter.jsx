
import { Link } from 'react-router-dom'
import '../styles/footer.css'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">

        {/* School identity */}
        <div className="footer-brand">
          <img src="/school-logo.png" alt="School Logo" />

          <h2>
            VEERAGATHTHIPPILLAI<br />
            MAHA VIDYALAYAM
          </h2>

          <p>Towards the Light</p>


        </div>

        {/* Quick links */}
        <div className="footer-links">
          <h3>Explore</h3>

          <Link to="/">Home</Link>
          <Link to="/school-song">School Song</Link>
          <Link to="/news">News</Link>
          <Link to="/achievements">Achievements</Link>
          <Link to="/academic-programmes">Academic Programmes</Link>
          <Link to="/history">History</Link>
        </div>
        {/* Contact information */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <a
            href="https://www.google.com/maps/search/?api=1&query=VEERAGATHTHIPPILLAI%20MAHA%20VIDYALAYAM%2C%20Thondaimanaru%2C%20Jaffna%20District%2C%20Northern%20Province%2C%20Sri%20Lanka"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>📍</span>
            Thondaimanaru, Jaffna District,
            Northern Province, Sri Lanka
          </a>

          <a href="tel:+94212055601">
            <span>☎</span>
            021 2055601
          </a>

          <a href="mailto:thondaimanaruvid@gmail.com">
            <span>✉</span>
            thondaimanaruvid@gmail.com
          </a>
        </div>

      </div>


      <div className="footer-socials">
        <span>FOLLOW OUR JOURNEY</span>

        <a
          href="https://www.facebook.com/profile.php?id=61562446271060"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit our Facebook page"
          title="Facebook"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4z" />
          </svg>
        </a>
      </div>




      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Veeragaththippillai Maha Vidyalayam.
          All rights reserved.
        </p>

        <p>Knowledge · Character · Excellence</p>
      </div>
    </footer>
  )
}

export default SiteFooter
