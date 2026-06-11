import { useState } from "react";

function FAQAccordion() {

  const [open, setOpen] = useState(null);

  const faqData = [
    {
      question: "Do you offer certified jewellery?",
      answer:
        "Yes, all jewellery comes with authenticity certification."
    },

    {
      question: "What is your return policy?",
      answer:
        "Returns are accepted within 7 days of delivery."
    },

    {
      question: "Do you provide international shipping?",
      answer:
        "Yes, worldwide shipping is available."
    }
  ];

  return (
    <section className="faq-section">

      <h2>Frequently Asked Questions</h2>

      {faqData.map((faq, index) => (

        <div
          key={index}
          className="faq-item"
        >

          <div
            className="faq-question"
            onClick={() =>
              setOpen(
                open === index
                  ? null
                  : index
              )
            }
          >
            {faq.question}
          </div>

          {open === index && (
            <div className="faq-answer">
              {faq.answer}
            </div>
          )}

        </div>

      ))}

    </section>
  );
}

export default FAQAccordion;