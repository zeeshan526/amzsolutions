import BlueprintBackdrop from "./BlueprintBackdrop";
import QuoteForm from "./QuoteForm";

/* The "Contact Us" band: heading, the three-step "what happens next" list and the office
   address on the left, the message form on the right, over an animated blueprint/airflow
   backdrop. The homepage shows it at #contact and /contact renders it as the whole page,
   so there is exactly one contact form layout on the site. Styles live under .amz-contact
   in globals.css. */

const STEPS = [
  { title: "You Describe the Symptom", text: "The system, the space and roughly when it started." },
  { title: "We Reply by Email", text: "With the questions we need answered before a visit." },
  { title: "We Come and Measure", text: "On site, with the readings shared back to you." },
];

export default function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section id="contact" className="amz-contact" aria-labelledby="amz-contact-title" data-screen-label="Contact Us">
      <BlueprintBackdrop />

      <div className="amz-contact__inner">
        <div>
          <Heading className="amz-contact__title" id="amz-contact-title">Tell Us What the Building Is Doing</Heading>
          <p className="amz-contact__lede">We&rsquo;ll come and measure.</p>

          <ol className="amz-contact__steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="amz-contact__num" aria-hidden="true">{i + 1}</span>
                <div><strong>{s.title}</strong><span>{s.text}</span></div>
              </li>
            ))}
          </ol>

          <address className="amz-contact__addr">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            100 W Oxford Street, Suite W1200, Philadelphia, PA 19122
          </address>
        </div>

        <QuoteForm />
      </div>
    </section>
  );
}
