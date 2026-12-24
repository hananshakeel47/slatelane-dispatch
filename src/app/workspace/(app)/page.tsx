export default function WorkspaceHomePage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">Workspace overview</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Your dispatch workspace</h1>
      <p className="mt-3 max-w-2xl text-slate-400">The secure workspace foundation is active. Business analysis, prospect discovery, AI outreach, campaign management, conversations, and analytics will be added in subsequent Phase 2 increments.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["Business analyzer", "Review your dispatch operation and identify growth opportunities."],
          ["Prospect discovery", "Find trucking businesses and qualified prospects."],
          ["AI outreach", "Prepare personalized outreach for your review."],
          ["Campaigns", "Organize approved outreach into manageable campaigns."],
          ["Conversations", "Keep customer and prospect communication organized."],
          ["Analytics", "Measure workspace activity and performance."],
        ].map(([title, description]) => (
          <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="font-semibold text-white">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            <span className="mt-5 inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-200">Planned</span>
          </article>
        ))}
      </div>
    </section>
  );
}
