export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <a href="/" className="brand">
            <span className="brand-mark">S</span>
            <span className="brand-word">Slate<span>Lane</span><small>DISPATCH</small></span>
          </a>
          <p className="footer-copy" style={{maxWidth:420,marginTop:14}}>Dispatch support for owner-operators and small fleets across the United States.</p>
        </div>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#process">How it works</a>
          <a href="#contact">Contact</a>
          <a href="/workspace/sign-in">Client login</a>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} SlateLane Dispatch. All rights reserved.</p>
      </div>
    </footer>
  );
}
