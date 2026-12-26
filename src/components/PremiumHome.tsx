"use client";

import { useEffect, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer";

const services = [
  { icon: "↗", title: "Freight sourcing", text: "Find freight opportunities that align with your lanes, equipment and business goals." },
  { icon: "⇄", title: "Rate negotiation", text: "Get support reviewing load details and negotiating with brokers before you commit." },
  { icon: "⌁", title: "Load coordination", text: "Keep pickup, delivery and communication details organized from dispatch to completion." },
  { icon: "◎", title: "Route planning", text: "Make informed decisions around lanes, distance, timing and the next move." },
  { icon: "▤", title: "Documentation", text: "Stay organized with rate confirmations, paperwork and essential load information." },
  { icon: "◌", title: "Driver support", text: "Have a dispatch partner to help coordinate the details while you focus on the road." },
];

const equipment = {
  "Dry van": { title: "Dry van operations", description: "Dispatch support for general freight and the everyday lanes that keep dry van equipment moving.", tag: "VERSATILE FREIGHT" },
  "Reefer": { title: "Temperature-controlled freight", description: "Coordinate refrigerated load details, timing requirements and communication throughout the move.", tag: "TIME-SENSITIVE LOADS" },
  "Flatbed": { title: "Flatbed freight", description: "Find and coordinate suitable flatbed opportunities with attention to load details and securement requirements.", tag: "SPECIALIZED EQUIPMENT" },
  "Box truck": { title: "Box truck opportunities", description: "Explore suitable freight opportunities for box truck operators and growing small fleets.", tag: "LOCAL & REGIONAL OPTIONS" },
};

export default function PremiumHome() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
    document.documentElement.classList.add("motion-ready");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  const [activeEquipment, setActiveEquipment] = useState<keyof typeof equipment>("Dry van");
  const active = equipment[activeEquipment];

  return (
    <main className="landing">
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy reveal">
            <span className="eyebrow">Dispatch, with direction</span>
            <h1>More than a load.<br /><span>A better way</span> to move.</h1>
            <p>Dispatch support built around your trucking business. We help owner-operators and small fleets source freight, coordinate the details and make every next move with greater clarity.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="https://calendly.com/contact-slatelanedispatch/free-dispatch-consultation" target="_blank" rel="noopener noreferrer" onClick={() => sendGAEvent({ event: "booking_cta_click", placement: "homepage" })}>Book your free consultation <span>↗</span></a>
              <a className="button button-outline" href="#services">Explore our services <span>↓</span></a>
            </div>
            <div className="hero-note"><span className="status-dot" /> Built for independent operators and growing fleets</div>
          </div>

          <div className="hero-visual" aria-label="Illustration of a freight route across a map">
            <div className="floating-chip chip-one"><span className="chip-icon">↗</span><span><strong>Lane focused</strong><small>Plan the next move</small></span></div>
            <div className="route-card">
              <div className="route-top"><span>SLATELANE / ROUTE VIEW</span><span className="route-live">● ROUTE CONCEPT</span></div>
              <div className="map-art">
                <svg viewBox="0 0 520 250" fill="none" role="img" aria-label="Stylized route map">
                  <g stroke="#557083" strokeOpacity=".22" strokeWidth="1">
                    <path d="M0 48H520M0 98H520M0 148H520M0 198H520M52 0V250M112 0V250M172 0V250M232 0V250M292 0V250M352 0V250M412 0V250M472 0V250"/>
                    <path d="M20 180L105 128L175 145L235 82L310 102L365 52L500 80M0 225L95 185L160 202L255 155L350 180L435 135L520 165" strokeDasharray="4 7"/>
                    <path d="M42 20L85 74L155 62L210 112L280 40L340 80L415 30L490 55M30 220L90 165L145 175L205 125L275 160L335 120L395 190L490 155"/>
                  </g>
                  <path d="M83 177C132 165 145 84 224 91C288 98 301 185 373 157C416 140 421 86 465 72" stroke="#5BC2EF" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 8"/>
                  <path d="M83 177C132 165 145 84 224 91C288 98 301 185 373 157C416 140 421 86 465 72" stroke="#5BC2EF" strokeOpacity=".2" strokeWidth="12" strokeLinecap="round"/>
                  <circle cx="83" cy="177" r="7" fill="#C8EF83" stroke="#C8EF83" strokeOpacity=".25" strokeWidth="12"/>
                  <circle cx="465" cy="72" r="7" fill="#5BC2EF" stroke="#5BC2EF" strokeOpacity=".25" strokeWidth="12"/>
                  <circle cx="224" cy="91" r="4" fill="#D9F2FF"/>
                  <g fill="#9EB3C3" fontSize="9" letterSpacing="1.4"><text x="52" y="205">ORIGIN</text><text x="420" y="48">DESTINATION</text></g>
                </svg>
              </div>
              <div className="route-bottom">
                <div className="route-point"><small>Dispatch focus</small><strong>Smarter load decisions</strong></div>
                <div className="route-point"><small>Working together</small><strong>One move at a time</strong></div>
              </div>
            </div>
            <div className="floating-chip chip-two"><span className="chip-icon">✓</span><span><strong>Details coordinated</strong><small>Keep the operation moving</small></span></div>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="trust-inner">
          <span className="trust-label">Dispatch support for</span>
          <span className="trust-item"><span>◆</span> Owner-operators</span>
          <span className="trust-item"><span>◆</span> Independent drivers</span>
          <span className="trust-item"><span>◆</span> Small fleets</span>
          <span className="trust-item"><span>◆</span> Growing operations</span>
        </div>
      </div>

      <section id="services" className="section">
        <div className="section-inner">
          <div className="section-heading center">
            <span className="eyebrow">What we take off your plate</span>
            <h2>Dispatch support that moves your business forward.</h2>
            <p>From finding freight to coordinating the paperwork, SlateLane helps bring structure to the moving parts of your operation.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" data-reveal key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="section process-section">
        <div className="section-inner">
          <div className="section-heading">
            <span className="eyebrow">A clear way forward</span>
            <h2>Simple to start.<br />Built around your operation.</h2>
            <p>Good dispatch starts with understanding the business behind the truck. Our process is designed to make expectations clear from the first conversation.</p>
          </div>
          <div className="process-grid">
            <article className="process-step" data-reveal><span className="step-number">01 / DISCOVER</span><h3>Tell us how you run</h3><p>Share your equipment, preferred lanes, schedule and what you want to improve.</p></article>
            <article className="process-step" data-reveal><span className="step-number">02 / ALIGN</span><h3>Build your dispatch plan</h3><p>Discuss fit, communication, operating preferences and the services you need.</p></article>
            <article className="process-step" data-reveal><span className="step-number">03 / MOVE</span><h3>Coordinate with confidence</h3><p>Work with your dispatch contact to review opportunities and coordinate each load.</p></article>
          </div>
        </div>
      </section>

      <section id="equipment" className="section">
        <div className="section-inner equipment-layout">
          <div className="equipment-copy">
            <span className="eyebrow">Equipment we support</span>
            <h2>Different trucks.<br /><span style={{color:"var(--blue)"}}>One clear focus.</span></h2>
            <p>Dispatch support should reflect the equipment you operate and the freight you want to run. Select a category to see how we approach it.</p>
            <div className="equipment-tabs" role="group" aria-label="Select equipment type">
              {(Object.keys(equipment) as Array<keyof typeof equipment>).map((item) => <button key={item} className="equipment-tab" aria-pressed={activeEquipment === item} onClick={() => { setActiveEquipment(item); sendGAEvent({ event: "equipment_interest_select", equipment_type: item }); }}>{item}</button>)}
            </div>
          </div>
          <div className="equipment-panel" data-reveal aria-live="polite">
            <div className="equipment-panel-content">
              <small>{active.tag}</small>
              <h3>{active.title}</h3>
              <p>{active.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta-inner">
          <div><span className="eyebrow">Your next move starts here</span><h2>Let's build a dispatch plan around your business.</h2></div>
          <a className="button button-primary" href="https://calendly.com/contact-slatelanedispatch/free-dispatch-consultation" target="_blank" rel="noopener noreferrer" onClick={() => sendGAEvent({ event: "booking_cta_click", placement: "homepage" })}>Talk with SlateLane <span>↗</span></a>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  );
}
