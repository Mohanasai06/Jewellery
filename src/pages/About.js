import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CounterSection from "../components/CounterSection";

import "../styles/About.css";

import storyImage from "../assets/images/about-story.jpg";
import team1 from "../assets/images/team1.jpg";
import team2 from "../assets/images/team2.jpg";
import team3 from "../assets/images/team3.jpg";

function About() {
  return (
    <>
      <Navbar />

      <section className="about-hero">
        <h1>Our Story</h1>
        <p>
          Crafting timeless luxury jewellery since 2010
        </p>
      </section>

      <section className="brand-story">

        <div className="story-image">
          <img
            src={storyImage}
            alt="Brand Story"
          />
        </div>

        <div className="story-content">

          <h2>Luxury Crafted With Passion</h2>

          <p>
            At LuxeGems, every jewellery piece is
            designed to celebrate beauty, elegance,
            and unforgettable moments.

            We combine premium craftsmanship,
            timeless designs, and exceptional quality
            to create jewellery that lasts forever.
          </p>

        </div>

      </section>

      <section className="why-us">

        <h2>Why Choose Us</h2>

        <div className="why-grid">

          <div className="why-card">
            <h3>💎 Certified Jewellery</h3>
            <p>
              Authentic and certified products.
            </p>
          </div>

          <div className="why-card">
            <h3>✨ Premium Materials</h3>
            <p>
              Finest diamonds and precious metals.
            </p>
          </div>

          <div className="why-card">
            <h3>🚚 Fast Delivery</h3>
            <p>
              Secure and quick shipping.
            </p>
          </div>

          <div className="why-card">
            <h3>❤️ Lifetime Support</h3>
            <p>
              Dedicated customer assistance.
            </p>
          </div>

        </div>

      </section>

      <CounterSection />

      <section className="team-section">

        <h2>Meet Our Experts</h2>

        <div className="team-grid">

          <div className="team-card">
            <img src={team1} alt="" />
            <h3>Emma Wilson</h3>
            <p>Creative Director</p>
          </div>

          <div className="team-card">
            <img src={team2} alt="" />
            <h3>Sophia Brown</h3>
            <p>Jewellery Designer</p>
          </div>

          <div className="team-card">
            <img src={team3} alt="" />
            <h3>Olivia Davis</h3>
            <p>Brand Manager</p>
          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default About;