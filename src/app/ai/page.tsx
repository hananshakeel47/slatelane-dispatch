import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SlateLane AI | Trucking Sales Intelligence",
  description:
    "An AI-powered workspace concept for trucking and freight businesses to research companies, organize prospects, and prepare more relevant outreach.",
  alternates: { canonical: "/ai" },
  openGraph: {
    title: "SlateLane AI | Find better freight relationships",
    description:
      "Trucking-focused business intelligence and sales workflow tools, being built for carriers, brokers, and dispatch teams.",
    url: "https://www.slatelanedispatch.com/ai",
    siteName: "SlateLane",
    type: "website",
  },
};

const capabilities = [
  {
    number: "01",
    icon: "⌕",
    title: "Business intelligence",
    description:
      "Turn a company website and a few details about your operation into a structured business profile and a clearer ideal-customer brief.",
    tag: "Understand your market",
  },
  {
    number: "02",
    icon: "◎",
    title: "Prospect discovery",
    description:
      "Organize relevant shippers, brokers, carriers, and logistics businesses using transparent search criteria and permitted data sources.",
    tag: "Find relevant companies",
  },
  {
    number: "03",
    icon: "▤",
    title: "Contact research",
    description:
      "Keep company information, role context, source references, and verification status together before anyone starts outreach.",
    tag: "Research with context",
  },
  {
    number: "04",
    icon: "✳",
    title: "Personalized outreach",
    description:
      "Draft concise, company-specific messages that reflect your services, equipment, lanes, and actual business capabilities.",
    tag: "Write with relevance",
  },
  {
    number: "05",
    icon: "↗",
    title: "Campaign workspace",
    description:
      "Plan outreach, review drafts, track follow-ups, and keep every prospect's communication history organized in one place.",
    tag: "Stay organized",
  },
  {
    number: "06",
    icon: "⌁",
    title: "Performance insights",
    description:
      "Understand activity, replies, interested prospects, and next actions with simple reporting built around your sales workflow.",
    tag: "Measure what matters",
  },
];

const audiences = [
  ["🚛", "Carriers & owner-operators", "Build relationships with relevant shippers and freight partners."],
  ["📦", "Freight brokers", "Organize carrier prospects and strengthen your business-development pipeline."],
  ["🧭", "Dispatch companies", "Find potential carrier customers and manage outreach with a repeatable process."],
  ["🏢", "Shippers & logistics teams", "Research transport partners and keep supplier conversations structured."],
];

const faqs = [
  [
    "Is SlateLane AI available now?",
    "This is the product's early public-facing page. The platform is being developed in stages; features will be identified as available when they have been built and tested.",
  ],
  [
    "Does it guarantee leads, loads, or customers?",
    "No. Prospect research and outreach tools can support business development, but they cannot guarantee replies, freight, revenue, or customer acquisition.",
  ],
  [
    "Will it send emails automatically?",
    "The initial workflow will prioritize human review and approval. Any later sending automation will include account authorization, opt-out handling, and appropriate sending limits.",
  ],
  [
    "Which trucking businesses is it for?",
    "The first product direction is US trucking and freight, including carriers, owner-operators, brokers, dispatch companies, and shippers.",
  ],
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-sky-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[590px]">
      <div className="absolute -inset-8 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1422] shadow-[0_35px_100px_-35px_rgba(14,165,233,0.35)]">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
            <span className="text-sm font-semibold text-white">SlateLane AI</span>
            <span className="rounded-md border border-sky-400/20 bg-sky-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300">
              Preview
            </span>
          </div>
          <span className="text-xs text-slate-500">Workspace overview</span>
        </div>
        <div className="grid grid-cols-[132px_1fr] sm:grid-cols-[158px_1fr]">
          <aside className="border-r border-white/10 bg-[#09111d] p-3 sm:p-4">
            <p className="mb-4 px-2 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-600">
              Workspace
            </p>
            {["Overview", "Company search", "Prospects", "Outreach", "Analytics"].map((item, index) => (
              <div
                key={item}
                className={`mb-1 rounded-lg px-2 py-2 text-[10px] sm:px-3 sm:text-xs ${index === 0 ? "bg-sky-400/10 font-semibold text-sky-300" : "text-slate-500"}`}
              >
                {item}
              </div>
            ))}
            <div className="mt-8 rounded-lg border border-white/5 bg-white/[0.03] p-2">
              <p className="text-[9px] text-slate-500">Workspace mode</p>
              <p className="mt-1 text-[10px] font-medium text-slate-300">Research preview</p>
            </div>
          </aside>
          <div className="min-w-0 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[10px] text-slate-500">MONDAY · WORKSPACE</p>
                <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">Your sales workspace</h3>
                <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">A clearer view of your business-development activity.</p>
              </div>
              <span className="rounded-lg border border-white/10 px-2.5 py-1.5 text-[10px] text-slate-400">Demo data</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {[
                ["Companies", "128", "+12 this week"],
                ["Reviewed", "46", "Research queue"],
                ["Drafts", "18", "Awaiting review"],
              ].map(([label, value, note]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/[0.025] p-2.5 sm:p-3">
                  <p className="text-[9px] text-slate-500 sm:text-[10px]">{label}</p>
                  <p className="mt-1 text-xl font-semibold text-white sm:text-2xl">{value}</p>
                  <p className="mt-1 text-[8px] text-slate-600 sm:text-[9px]">{note}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-white/10 p-3 sm:p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-200">Recent prospect research</p>
                <span className="text-[9px] text-sky-300">Illustrative</span>
              </div>
              <div className="mt-3 space-y-3">
                {[
                  ["Northstar Freight", "Freight brokerage · Midwest", "Needs review"],
                  ["Blue Ridge Transport", "Regional carrier · Southeast", "Profile ready"],
                  ["Summit Supply Co.", "Industrial shipper · Central", "Needs review"],
                ].map(([name, detail, status], index) => (
                  <div key={name} className="flex items-center gap-2 border-t border-white/5 pt-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-sky-300">
                      {name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-medium text-slate-200 sm:text-xs">{name}</p>
                      <p className="truncate text-[9px] text-slate-500">{detail}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-1 text-[8px] ${index === 1 ? "bg-emerald-400/10 text-emerald-300" : "bg-amber-400/10 text-amber-300"}`}>
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-center text-[9px] text-slate-600">
              Concept interface · Sample names and figures · Not live customer data
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SlateLaneAIPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070b12] text-white">
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#070b12]/90 backdrop-blur-xl">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/ai" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400 text-lg font-black text-slate-950">S</span>
            <span className="text-lg font-bold tracking-tight">SlateLane<span className="text-sky-400"> AI</span></span>
          </Link>
          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a className="transition hover:text-white" href="#capabilities">Capabilities</a>
            <a className="transition hover:text-white" href="#workflow">How it works</a>
            <a className="transition hover:text-white" href="#industries">Who it's for</a>
            <a className="transition hover:text-white" href="#faq">FAQ</a>
          </div>
          <a
            href="mailto:contact@slatelanedispatch.com?subject=SlateLane%20AI%20early%20access"
            className="rounded-full bg-sky-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-sky-300 sm:px-5 sm:text-sm"
          >
            Request early access <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="relative isolate">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_15%,rgba(14,165,233,0.16),transparent_42%),radial-gradient(ellipse_at_85%_65%,rgba(37,99,235,0.10),transparent_38%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              BUILT AROUND THE TRUCKING INDUSTRY
            </div>
            <h1 className="mt-7 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-[4.25rem]">
              Find the right business relationships.
              <span className="mt-2 block text-sky-400">Move your business forward.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              A focused AI workspace for trucking and freight teams to research companies, organize prospects, and prepare more relevant sales outreach — without losing the human touch.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="mailto:contact@slatelanedispatch.com?subject=SlateLane%20AI%20early%20access" className="inline-flex items-center justify-center gap-3 rounded-full bg-sky-400 px-7 py-4 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-300">
                Request early access <span aria-hidden="true">→</span>
              </a>
              <a href="#workflow" className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/[0.04]">
                See how it works
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-500">
              <span>✓ Trucking-focused workflows</span>
              <span>✓ Human-reviewed outreach</span>
              <span>✓ Built in stages</span>
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <section id="capabilities" className="border-y border-white/[0.06] bg-[#0a111c] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="One connected workflow"
            title="Business development, with less guesswork."
            description="The product is being designed around the real steps behind freight-industry sales: understand your market, research the right companies, and communicate with context."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <article key={item.number} className="group rounded-2xl border border-white/[0.08] bg-[#0d1725] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-[#101d2e]">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/[0.08] text-xl text-sky-300">{item.icon}</span>
                  <span className="font-mono text-xs text-slate-600">{item.number}</span>
                </div>
                <h3 className="mt-7 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 min-h-[88px] text-sm leading-7 text-slate-400">{item.description}</p>
                <p className="mt-5 border-t border-white/[0.07] pt-4 text-xs font-semibold text-sky-300">{item.tag} <span aria-hidden="true">↗</span></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="A practical process"
            title="From business profile to better conversations."
            description="A straightforward workflow that keeps your team in control at every step."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["01", "Tell us about your operation", "Describe your equipment, lanes, services, ideal customers, and the kind of relationships you want to build."],
              ["02", "Research and qualify prospects", "Use structured company research to review fit, capture source context, and decide which opportunities deserve attention."],
              ["03", "Prepare thoughtful outreach", "Generate a tailored draft, review it, and manage follow-ups with a clear record of each interaction."],
            ].map(([number, title, description]) => (
              <div key={number} className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.045] to-transparent p-7">
                <p className="font-mono text-sm text-sky-400">{number} / PROCESS</p>
                <h3 className="mt-8 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="border-y border-white/[0.06] bg-[#0a111c] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Designed for freight"
            title="One platform. Different roles across the supply chain."
            description="Start with the workflows trucking businesses already understand, then expand as the product and data partnerships mature."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map(([icon, title, description]) => (
              <article key={title} className="rounded-2xl border border-white/[0.08] bg-[#0d1725] p-6">
                <span className="text-3xl" aria-hidden="true">{icon}</span>
                <h3 className="mt-5 text-base font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-sky-400/20 bg-[radial-gradient(ellipse_at_top_right,rgba(14,165,233,0.18),transparent_50%),#0c1725] px-7 py-14 text-center sm:px-14 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Early access</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Build stronger freight relationships with a clearer process.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Help shape a trucking-focused sales workspace. Tell us about your operation and the prospecting work you want to improve.
          </p>
          <a href="mailto:contact@slatelanedispatch.com?subject=SlateLane%20AI%20early%20access" className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-sky-400 px-8 py-4 text-sm font-bold text-slate-950 transition hover:bg-sky-300">
            Talk to the team <span aria-hidden="true">↗</span>
          </a>
          <p className="mt-5 text-xs text-slate-600">No guaranteed leads, loads, or revenue claims.</p>
        </div>
      </section>

      <section id="faq" className="border-t border-white/[0.06] bg-[#0a111c] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Clear expectations from day one."
            description="What the product is, who it is for, and how we intend to build it responsibly."
          />
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-semibold text-slate-200 marker:hidden">
                  {question}
                  <span className="text-xl font-normal text-sky-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-3xl pt-4 text-sm leading-7 text-slate-400">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.07] px-5 py-9 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <Link href="/ai" className="text-base font-bold tracking-tight">SlateLane<span className="text-sky-400"> AI</span></Link>
            <p className="mt-1 text-xs text-slate-600">Trucking-focused business intelligence and outreach.</p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-slate-500">
            <a className="hover:text-white" href="#capabilities">Capabilities</a>
            <a className="hover:text-white" href="#faq">FAQ</a>
            <a className="hover:text-white" href="mailto:contact@slatelanedispatch.com">Contact</a>
            <Link className="hover:text-white" href="/">SlateLane Dispatch</Link>
          </div>
          <p className="text-xs text-slate-600">© {new Date().getFullYear()} SlateLane. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
