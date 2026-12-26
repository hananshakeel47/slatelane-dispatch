"use client";

import { useState } from "react";

const states = ["Any state", "CA", "FL", "GA", "IL", "NJ", "NY", "OH", "PA", "TX"];

export default function ProspectDiscovery() {
  const [company, setCompany] = useState("");
  const [state, setState] = useState("Any state");
  const [fleet, setFleet] = useState("Any fleet size");
  const [authority, setAuthority] = useState("Active authority");
  const [contact, setContact] = useState("Any contact availability");

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <a href="/workspace" className="text-sm text-sky-300 hover:text-sky-200">← Workspace overview</a>
      <div className="mt-7 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">Carrier lead research</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">Prospect discovery</h1>
        <p className="mt-3 leading-7 text-slate-400">
          Define a carrier search using FMCSA business attributes. The search interface is being prepared;
          live results will be enabled after workspace-level access controls and the FMCSA data connection
          are verified.
        </p>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">Search criteria</h2>
            <p className="mt-1 text-sm text-slate-500">Choose the carrier profile you want to find.</p>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="block text-sm font-medium text-slate-200">Company name or keyword</span>
              <input value={company} onChange={(event) => setCompany(event.target.value)} maxLength={100} placeholder="e.g. ABC Transport" className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-3 py-3 text-sm text-white outline-none focus:border-sky-400/60" />
            </label>
            <label className="block">
              <span className="block text-sm font-medium text-slate-200">State</span>
              <select value={state} onChange={(event) => setState(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-3 py-3 text-sm text-white outline-none focus:border-sky-400/60">
                {states.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="block text-sm font-medium text-slate-200">Fleet size</span>
              <select value={fleet} onChange={(event) => setFleet(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-3 py-3 text-sm text-white outline-none focus:border-sky-400/60">
                {["Any fleet size", "1–5 power units", "6–10 power units", "11–25 power units", "26–50 power units", "51+ power units"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="block text-sm font-medium text-slate-200">Operating authority</span>
              <select value={authority} onChange={(event) => setAuthority(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-3 py-3 text-sm text-white outline-none focus:border-sky-400/60">
                {["Active authority", "Any authority status", "Inactive authority"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="block text-sm font-medium text-slate-200">Contact availability</span>
              <select value={contact} onChange={(event) => setContact(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-3 py-3 text-sm text-white outline-none focus:border-sky-400/60">
                {["Any contact availability", "Phone available", "Email available", "Phone and email available"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" disabled className="cursor-not-allowed rounded-xl bg-sky-400/30 px-5 py-3 text-sm font-semibold text-sky-100/60">Search carriers — connection pending</button>
            <button type="button" onClick={() => { setCompany(""); setState("Any state"); setFleet("Any fleet size"); setAuthority("Active authority"); setContact("Any contact availability"); }} className="rounded-xl border border-white/15 px-5 py-3 text-sm text-slate-300 hover:bg-white/5">Reset filters</button>
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500">Your filter selections stay in this page only. No carrier records are queried, saved, or exported by this screen.</p>
        </section>

        <aside className="rounded-2xl border border-sky-400/20 bg-sky-400/[0.045] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">Connection checklist</p>
          <h2 className="mt-3 text-lg font-semibold text-white">Before live search</h2>
          <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-300">
            <li><span className="font-medium text-white">FMCSA census data</span><br /><span className="text-slate-400">Confirm imported fields, freshness and source attribution.</span></li>
            <li><span className="font-medium text-white">Workspace authorization</span><br /><span className="text-slate-400">Restrict lead access to approved staff or tenant-scoped records.</span></li>
            <li><span className="font-medium text-white">Lead quality</span><br /><span className="text-slate-400">Apply authority, fleet-size and contact validation rules.</span></li>
            <li><span className="font-medium text-white">CRM handoff</span><br /><span className="text-slate-400">Prevent duplicate leads and preserve existing outreach safeguards.</span></li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
