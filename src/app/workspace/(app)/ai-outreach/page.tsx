"use client";

import { useMemo, useState } from "react";

export default function AIOutreachPage() {
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [fact, setFact] = useState("");
  const [service, setService] = useState("Dispatch support");
  const [tone, setTone] = useState("Professional");
  const [draft, setDraft] = useState(false);

  const message = useMemo(
    () =>
      `Subject: Support for ${company || "[Company]"}

Hi ${name || "there"},

I’m reaching out from SlateLane Dispatch. ${fact || "[Add a verified, source-backed reason for contacting this company.]"} We provide ${service.toLowerCase()} for owner-operators and small fleets.

Would you be open to a brief conversation to see whether this could be useful?

Regards,
SlateLane Dispatch

[Review recipient eligibility and suppression status before any use.]`,
    [company, name, fact, service],
  );

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <a href="/workspace" className="text-sm text-sky-300">← Workspace</a>
      <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-sky-300">Human-approved messaging</p>
      <h1 className="mt-3 text-3xl font-bold text-white">AI outreach drafts</h1>
      <p className="mt-3 max-w-2xl leading-7 text-slate-400">
        Prepare a personalized draft using facts you provide. Nothing is sent, enrolled, or saved. Verify every claim and recipient before use.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.025] p-6">
          <h2 className="font-semibold text-white">Draft inputs</h2>
          <label className="block text-sm text-slate-200">
            Company
            <input value={company} onChange={(event) => setCompany(event.target.value)} maxLength={300} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] p-3 text-white" />
          </label>
          <label className="block text-sm text-slate-200">
            Contact first name
            <input value={name} onChange={(event) => setName(event.target.value)} maxLength={100} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] p-3 text-white" />
          </label>
          <label className="block text-sm text-slate-200">
            Verified business fact
            <input value={fact} onChange={(event) => setFact(event.target.value)} maxLength={500} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] p-3 text-white" />
          </label>
          <label className="block text-sm text-slate-200">
            Service
            <select value={service} onChange={(event) => setService(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] p-3 text-white">
              {["Dispatch support", "Broker negotiation", "Route planning", "Back-office support"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="block text-sm text-slate-200">
            Tone
            <select value={tone} onChange={(event) => setTone(event.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] p-3 text-white">
              <option>Professional</option>
              <option>Concise</option>
              <option>Consultative</option>
            </select>
          </label>
          <button onClick={() => setDraft(true)} className="rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950">
            Generate local draft
          </button>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#080e19] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white">Message preview</h2>
            <span className="text-xs text-slate-500">{tone}</span>
          </div>
          <pre className="mt-5 whitespace-pre-wrap font-sans text-sm leading-7 text-slate-300">
            {draft ? message : "Enter the company details and generate a draft to preview it here."}
          </pre>
          <p className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-100">
            Draft only. Sending is deliberately unavailable until authorization, recipient verification, unsubscribe/suppression checks, and approval logging are implemented.
          </p>
        </section>
      </div>
    </main>
  );
}
