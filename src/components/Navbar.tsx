"use client";

import { useState } from "react";

const consultationUrl = "https://calendly.com/contact-slatelanedispatch/free-dispatch-consultation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/" className="text-2xl font-black tracking-tight text-white" aria-label="SlateLane Dispatch home">
          Slate<span className="text-sky-400">Lane</span>
          <span className="ml-2 text-base font-medium text-gray-400">Dispatch</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#services" className="text-gray-300 transition hover:text-sky-400">Services</a>
          <a href="#contact" className="text-gray-300 transition hover:text-sky-400">Contact</a>
          <a href={consultationUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-400">Schedule a Call</a>
        </div>

        <button type="button" className="inline-flex items-center justify-center rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold text-white md:hidden" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-white/10 bg-black px-6 py-5 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            <a href="#services" onClick={() => setMenuOpen(false)} className="py-2 text-gray-200 hover:text-sky-400">Services</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="py-2 text-gray-200 hover:text-sky-400">Contact</a>
            <a href={consultationUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-sky-500 px-5 py-3 text-center font-semibold text-white hover:bg-sky-400">Schedule a Call</a>
          </div>
        </div>
      )}
    </nav>
  );
}
