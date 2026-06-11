import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FAQAccordion from "../components/FAQAccordion";

import "../styles/Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you
        </p>
      </section>

      <section className="contact-section">

        <div className="contact-form">

          <h2>Send Message</h2>

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button>
              Send Message
            </button>

          </form>

        </div>

        <div className="contact-info">

          <div className="info-card">
            <h3>📍 Address</h3>
            <p>
              123 Luxury Street,
              Mumbai, India
            </p>
          </div>

          <div className="info-card">
            <h3>📧 Email</h3>
            <p>
              support@luxegems.com
            </p>
          </div>

          <div className="info-card">
            <h3>📞 Phone</h3>
            <p>
              +91 9876543210
            </p>
          </div>

        </div>

      </section>

      <section className="map-section">

        <h2>Our Location</h2>

        <div className="map-box">
          Google Map Here
        </div>

      </section>

      <FAQAccordion />

      <Footer />
    </>
  );
}

export default Contact;