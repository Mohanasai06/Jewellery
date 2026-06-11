import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div>
          <h2>LuxeGems</h2>
          <p>Luxury Jewellery For Every Occasion.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Collections</p>
          <p>About</p>
          <p>Contact</p>
        </div>

        <div>
          <h3>Contact</h3>
          <p>support@luxegems.com</p>
          <p>+91 9876543210</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 LuxeGems. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;