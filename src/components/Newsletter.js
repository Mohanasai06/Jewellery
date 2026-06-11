function Newsletter() {
  return (
    <section className="newsletter">

      <h2>Stay Updated</h2>

      <p>
        Subscribe for exclusive offers and new arrivals.
      </p>

      <div className="newsletter-form">

        <input
          type="email"
          placeholder="Enter your email"
        />

        <button>
          Subscribe
        </button>

      </div>

    </section>
  );
}

export default Newsletter;