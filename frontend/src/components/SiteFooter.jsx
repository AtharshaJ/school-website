
import { Link } from 'react-router-dom'
import '../styles/footer.css'

function SiteFooter() {
  return (
    <footer className="site-footer">

      <div className="footer-main">

        {/* School identity */}
        <div className="footer-brand">
          <img src="/school-logo.png" alt="School Logo" />

          <h2>VEERAGATHTHIPPILLAI<br />MAHA VIDYALAYAM</h2>

          <p>
            Towards the Light
          </p>
        </div>

        {/* Quick links */}
        <div className="footer-links">
          <h3>Explore</h3>

          <Link to="/">Home</Link>
          <Link to="/school-song">School Song</Link>
          <a href="/#news">News</a>
          <a href="/#history">History</a>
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

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Veeragaththippillai Maha Vidyalayam.
          All rights reserved.
        </p>

        <p>
          Knowledge · Character · Excellence
        </p>
      </div>

    </footer>
  )
}

export default SiteFooter
