import testimonials from "../data/testimonials";
import TestimonialCard from "./TestimonialCard";

function Testimonials() {
  return (
    <section className="testimonials">

      <h2>Customer Reviews</h2>

      <div className="testimonial-grid">

        {testimonials.map((item) => (
          <TestimonialCard
            key={item.id}
            name={item.name}
            review={item.review}
          />
        ))}

      </div>

    </section>
  );
}

export default Testimonials;