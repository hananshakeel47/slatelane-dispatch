export default function WorkspaceHomePage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">Workspace overview</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Your dispatch workspace</h1>
      <p className="mt-3 max-w-2xl text-slate-400">The secure workspace foundation is active. Business analysis is available. Prospect discovery filters are being prepared; live carrier search will follow after data access controls are verified. AI outreach, campaigns, conversations, and analytics will follow in later increments.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["Business analyzer", "Review your dispatch operation and identify growth opportunities.", "/workspace/business-analyzer"],
          ["Prospect discovery", "Prepare FMCSA carrier searches and qualification filters.", "/workspace/prospect-discovery"],
          ["AI outreach", "Prepare personalized outreach for your review.", null],
          ["Campaigns", "Organize approved outreach into manageable campaigns.", null],
          ["Conversations", "Keep customer and prospect communication organized.", null],
          ["Analytics", "Measure workspace activity and performance.", null],
        ].map(([title, description, href]) => (
          <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="font-semibold text-white">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            {href ? <a href={href} className="mt-5 inline-flex rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs text-sky-100 hover:bg-sky-400/20">Open analyzer →</a> : <span className="mt-5 inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-200">Planned</span>}
          </article>
        ))}
      </div>
    </section>
  );
}
