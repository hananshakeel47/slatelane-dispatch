"use client";

import { useState } from "react";\nimport { sendGAEvent } from "@next/third-parties/google";

const links = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#process" },
  { label: "Equipment", href: "#equipment" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-nav">
      <nav className="nav-shell" aria-label="Main navigation">
        <a href="/" className="brand" aria-label="SlateLane Dispatch home">
          <span className="brand-mark">S</span>
          <span className="brand-word">Slate<span>Lane</span><small>DISPATCH</small></span>
        </a>

        <div className="desktop-links">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>

        <div className="nav-actions">
          <a className="nav-login" href="/workspace/sign-in">Client login</a>
          <a className="button button-small button-primary" href="https://calendly.com/contact-slatelanedispatch/free-dispatch-consultation" target="_blank" rel="noopener noreferrer">
            Book a strategy call <span aria-hidden="true">↗</span>
          </a>
        </div>

        <button type="button" className="mobile-menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-controls="mobile-navigation" aria-expanded={open} onClick={() => { setOpen(!open); sendGAEvent({ event: "mobile_navigation_toggle", expanded: !open }); }}>
          <span /><span />
        </button>
      </nav>

      {open && (
        <div id="mobile-navigation" className="mobile-menu">
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a href="/workspace/sign-in" onClick={() => setOpen(false)}>Client login</a>
          <a className="button button-primary" href="https://calendly.com/contact-slatelanedispatch/free-dispatch-consultation" target="_blank" rel="noopener noreferrer" onClick={() => sendGAEvent({ event: "booking_cta_click", placement: "mobile_menu" })}>Book a strategy call ↗</a>
        </div>
      )}
    </header>
  );
}
