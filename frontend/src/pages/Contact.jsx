
import '../styles/contact.css'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import { Phone, Mail, MapPin } from 'lucide-react'

function Contact() {
    return (
        <main className="contact-page">
            <SiteHeader />

            {/* Hero Section */}

            {/* ==============================
    CONTACT HERO
============================== */}

            <section className="contact-hero">
                <div className="contact-hero-overlay"></div>

                <div className="contact-hero-content">
                    <p>WE ARE HERE TO HELP</p>
                    <h1>Contact Us</h1>
                    <span>
                        We'd love to hear from you.
                        Get in touch with our school community.
                    </span>
                </div>
            </section>

            {/* ==============================
    CONTACT INTRODUCTION
============================== */}

            <section className="contact-intro">
                <p className="contact-label">GET IN TOUCH</p>

                <h2>Let's Start a Conversation</h2>

                <p>
                    Whether you are a parent, student, former student
                    or visitor, we welcome your questions and enquiries.
                    Feel free to reach out to us.
                </p>
            </section>

            {/* ==============================
    CONTACT DETAILS
============================== */}

            <section className="contact-details">

                <div className="contact-details-header">
                    <p className="contact-label">OUR CONTACT DETAILS</p>
                    <h2>Find Us</h2>
                </div>

                <div className="contact-details-grid">

                    {/* PHONE */}
                    <div className="contact-card">
                        <div className="contact-icon">
                            <Phone size={25} strokeWidth={1.8} />
                        </div>

                        <h3>Telephone</h3>

                        <p>
                            <a href="tel:+94212055601">
                                021 2055601
                            </a>
                        </p>
                    </div>

                    {/* EMAIL */}
                    <div className="contact-card">
                        <div className="contact-icon">
                            <Mail size={25} strokeWidth={1.8} />
                        </div>

                        <h3>Email Address</h3>

                        <p>
                            <a href="mailto:thondaimanaruvid@gmail.com">
                                thondaimanaruvid@gmail.com
                            </a>
                        </p>
                    </div>

                    {/* ADDRESS */}
                    <div className="contact-card">
                        <div className="contact-icon">
                            <MapPin size={25} strokeWidth={1.8} />
                        </div>

                        <h3>School Address</h3>

                        <p>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Thondaimanaru%2C+Jaffna%2C+Northern+Province%2C+Sri+Lanka"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Thondaimanaru, Jaffna, Northern Province, Sri Lanka
                            </a>
                        </p>
                    </div>

                    {/* FACEBOOK */}
                    <div className="contact-card">
                        <div className="contact-icon">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="25"
                                height="25"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4z" />
                            </svg>
                        </div>

                        <h3>Facebook Page</h3>

                        <p>
                            <a
                                href="https://www.facebook.com/profile.php?id=61562446271060"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Visit our official Facebook page
                            </a>
                        </p>
                    </div>

                </div>
            </section>




            <SiteFooter />
        </main>
    )
}

export default Contact
