export default function Footer() {
  return (
    <footer id="about-neon" className="footer">
      <div className="grid">
        <div>
          <h3>About NEON</h3>
          <p>An export and import marketplace for finding products and suppliers.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <a href="#all-categories">Product categories</a>
          <a href="#products">Products</a>
          <a href="#verified-manufacturers">Suppliers</a>
          <a href="#compare">Compare products</a>
        </div>
        <div>
          <h3>Buyer support</h3>
          <a href="#request-quote">Contact our trade team</a>
          <a href="#wishlist">Saved products</a>
        </div>
        <div>
          <h3>Policies</h3>
          <details><summary>Privacy policy</summary>Enquiry details you submit are stored to respond to your request.</details>
          <details><summary>Terms and conditions</summary>Listings are demo data. An enquiry is not a confirmed quotation or order.</details>
        </div>
      </div>
    </footer>
  );
}