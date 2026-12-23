const info = [
  ["Incoterms and trade terms", "Incoterms 2020 rules define delivery responsibilities. Buyer and seller agree the term in the quotation.",
    ["EXW, FCA, CPT, CIP, DAP, DPU, DDP: any transport mode", "FAS, FOB, CFR, CIF: sea and inland waterway only"]],
  ["Shipping and logistics", "The freight mode depends on cargo, destination and urgency.",
    ["Ocean, air, road and rail freight", "Shipment coordination and cargo handling", "Transit time is confirmed per shipment"]],
  ["Customs and documentation", "Required documents vary by product and country.",
    ["Commercial invoice and packing list", "Certificate of origin", "Bill of lading or air waybill", "Customs declarations and permits"]],
  ["Payment terms", "Methods are agreed for each transaction.",
    ["Advance payment", "Letter of credit, where supported", "Documentary collection, where supported"]],
  ["Quality inspection", "Buyers can request checks before dispatch.",
    ["Product inspection and testing", "Pre-shipment inspection", "Destination market requirements"]],
  ["Why choose NEON", "Support across the sourcing journey.",
    ["Sourcing and supplier coordination", "Export and import assistance", "Logistics coordination", "Customer support"]],
  ["Trade process", "From discovery to delivery.",
    ["1. Product discovery", "2. Buyer enquiry", "3. Supplier coordination", "4. Quotation", "5. Order confirmation", "6. Documentation", "7. Shipping", "8. Delivery"]],
];

const faqs = [
  ["How do I get a quotation?", "Fill in the request a quotation form with product, quantity and destination."],
  ["What is MOQ?", "Minimum order quantity: the smallest order a supplier accepts."],
  ["Is an enquiry an order?", "No. An order starts only after you confirm a quotation."],
  ["Which documents are needed?", "It depends on the product and destination country."],
  ["How can I become a supplier?", "Send an enquiry to the trade team with your company and product details."],
];

export default function Info() {
  return (
    <div className="wrap">
      <section>
        <h2>Trade information</h2>
        <div className="grid">
          {info.map(([title, text, points]) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul>{points.map(x => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section id="help-center">
        <h2>Frequently asked questions</h2>
        {faqs.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
    </div>
  );
}