const blocks = [
  ["NEON global network", "Demo listings currently show sourcing from India, China, Germany and Vietnam. Destinations are agreed for each enquiry.", "#worldwide", "Browse by country"],
  ["Trusted business partners", "A partner is named here only after verification and written permission. To partner with NEON, contact our trade team.", "#request-quote", "Partner enquiry"],
  ["Quality assurance", "Agree specifications, request samples or test reports, arrange pre-shipment inspection, then check documents before dispatch.", "#request-quote", "Ask about inspection"],
  ["Client testimonials", "Only genuine feedback from customers is published, with their permission. Share your experience with our team.", "#request-quote", "Contact us"],
  ["Industries we serve", "Manufacturing, agriculture, food, electronics, healthcare, automotive, construction, textiles, energy and logistics.", "#all-categories", "View categories"],
  ["Trade success stories", "Case studies are published after a project is completed and the customer approves it. Start your sourcing project with us.", "#request-quote", "Start an enquiry"],
];

export default function Trust() {
  return (
    <section className="wrap" id="trust">
      <h2>Trust and credibility</h2>
      <div className="grid">
        {blocks.map(([title, text, href, action]) => (
          <article className="card" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            <a className="outline" href={href}>{action}</a>
          </article>
        ))}
      </div>
    </section>
  );
}