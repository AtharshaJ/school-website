
import '../styles/contact.css'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

function Contact() {
    return (
        <main className="contact-page">
            <SiteHeader />

            {/* Hero Section */}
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

            {/* Contact Introduction */}
            <section className="contact-intro">
                <p className="contact-label">GET IN TOUCH</p>
                <h2>Let's Start a Conversation</h2>
                <p>
                    Whether you are a parent, student, former student
                    or visitor, we welcome your questions and enquiries.
                    Feel free to reach out to us.
                </p>
            </section>

            {/* Contact Details and Form will go here */}

            <SiteFooter />
        </main>
    )
}

export default Contact
