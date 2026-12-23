const link = (text) => <a key={text} href={"#" + text.toLowerCase().replaceAll(" ", "-")}>{text}</a>;

export default function Navbar() {
  return (
    <header>
      <div className="top">
        <strong className="logo">NEON</strong>
        <span>Deliver to: <i className="flag" />IN</span>
        <span>🌐 English-INR</span>
        {link("Cart")}{link("Sign In")}
        <a className="create" href="#create-account">Create account</a>
      </div>
      <nav className="sub">
        <div>{["All categories", "Verified manufacturers", "Dropshipping"].map(link)}</div>
        <div>{["About Neon", "Help Center", "Get Quote", "Sell on Neon"].map(link)}</div>
      </nav>
    </header>
  );
}