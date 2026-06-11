import CountUp from "react-countup";

function CounterSection() {
  return (
    <section className="counter-section">

      <div className="counter-box">
        <h2>
          <CountUp end={10000} duration={3} />
        </h2>

        <p>Happy Customers</p>
      </div>

      <div className="counter-box">
        <h2>
          <CountUp end={500} duration={3} />
        </h2>

        <p>Jewellery Designs</p>
      </div>

      <div className="counter-box">
        <h2>
          <CountUp end={15} duration={3} />
        </h2>

        <p>Years Experience</p>
      </div>

    </section>
  );
}

export default CounterSection;