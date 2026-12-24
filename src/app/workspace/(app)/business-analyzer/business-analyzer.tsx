"use client";

import { useMemo, useState } from "react";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-2 text-xs leading-5 text-slate-500">{detail}</p>
    </article>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
  min = 0,
  step = "any",
  suffix,
}: {
  label: string;
  hint: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  step?: string;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-200">{label}</span>
      <span className="mt-1 block text-xs leading-5 text-slate-500">{hint}</span>
      <span className="mt-3 flex items-center rounded-xl border border-white/10 bg-[#080e19] focus-within:border-sky-400/60">
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(event) => onChange(Math.max(0, Number(event.target.value) || 0))}
          className="w-full min-w-0 bg-transparent px-3 py-3 text-sm text-white outline-none"
        />
        {suffix ? <span className="pr-3 text-sm text-slate-500">{suffix}</span> : null}
      </span>
    </label>
  );
}

export default function BusinessAnalyzer() {
  const [loads, setLoads] = useState(0);
  const [averageLoadValue, setAverageLoadValue] = useState(0);
  const [feePercent, setFeePercent] = useState(5);
  const [variableCost, setVariableCost] = useState(0);
  const [fixedCosts, setFixedCosts] = useState(0);
  const [targetProfit, setTargetProfit] = useState(0);

  const results = useMemo(() => {
    const dispatchRevenuePerLoad = averageLoadValue * (feePercent / 100);
    const contributionPerLoad = dispatchRevenuePerLoad - variableCost;
    const dispatchRevenue = loads * dispatchRevenuePerLoad;
    const totalVariableCosts = loads * variableCost;
    const totalCosts = totalVariableCosts + fixedCosts;
    const operatingProfit = dispatchRevenue - totalCosts;
    const breakEvenLoads =
      contributionPerLoad > 0 ? Math.ceil(fixedCosts / contributionPerLoad) : null;
    const targetLoads =
      contributionPerLoad > 0
        ? Math.ceil((fixedCosts + targetProfit) / contributionPerLoad)
        : null;
    return {
      dispatchRevenue,
      totalVariableCosts,
      totalCosts,
      operatingProfit,
      margin: dispatchRevenue > 0 ? (operatingProfit / dispatchRevenue) * 100 : null,
      contributionPerLoad,
      breakEvenLoads,
      targetLoads,
      loadGap: targetLoads === null ? null : Math.max(0, targetLoads - loads),
    };
  }, [loads, averageLoadValue, feePercent, variableCost, fixedCosts, targetProfit]);

  const positive = results.operatingProfit >= 0;

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <a href="/workspace" className="text-sm text-sky-300 hover:text-sky-200">← Workspace overview</a>
      <div className="mt-7 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">Operations &amp; profitability</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">Business analyzer</h1>
        <p className="mt-3 leading-7 text-slate-400">
          Model your dispatch operation using your own monthly figures. Calculations run in this page;
          nothing is saved or sent to a server.
        </p>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">Your monthly assumptions</h2>
            <p className="mt-1 text-sm text-slate-500">Enter USD amounts and your average monthly volume.</p>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Loads dispatched" hint="Total completed loads per month." value={loads} onChange={setLoads} step="1" />
            <Field label="Average load value" hint="Average gross freight value per load, not your dispatch revenue." value={averageLoadValue} onChange={setAverageLoadValue} suffix="USD" />
            <Field label="Dispatch fee" hint="Your fee as a percentage of gross load value." value={feePercent} onChange={setFeePercent} suffix="%" />
            <Field label="Variable cost per load" hint="Costs that increase with each dispatched load." value={variableCost} onChange={setVariableCost} suffix="USD" />
            <Field label="Fixed monthly costs" hint="Software, payroll, rent, subscriptions and other overhead." value={fixedCosts} onChange={setFixedCosts} suffix="USD" />
            <Field label="Target monthly operating profit" hint="The profit target used to calculate required load volume." value={targetProfit} onChange={setTargetProfit} suffix="USD" />
          </div>
          <button
            type="button"
            onClick={() => {
              setLoads(0);
              setAverageLoadValue(0);
              setFeePercent(5);
              setVariableCost(0);
              setFixedCosts(0);
              setTargetProfit(0);
            }}
            className="mt-6 rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
          >
            Reset assumptions
          </button>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">Monthly estimate</h2>
              <p className="mt-1 text-sm text-slate-500">Based only on the figures entered on the left.</p>
            </div>
            <span className={`rounded-full border px-3 py-1 text-xs ${positive ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200" : "border-amber-400/20 bg-amber-400/10 text-amber-200"}`}>
              {positive ? "Non-negative result" : "Operating loss"}
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Metric label="Dispatch fee revenue" value={money.format(results.dispatchRevenue)} detail="Loads × average load value × fee percentage." />
            <Metric label="Estimated operating profit" value={money.format(results.operatingProfit)} detail="Dispatch revenue less variable and fixed costs." />
            <Metric label="Total estimated costs" value={money.format(results.totalCosts)} detail={`Includes ${money.format(results.totalVariableCosts)} in variable costs.`} />
            <Metric label="Operating margin" value={results.margin === null ? "—" : `${number.format(results.margin)}%`} detail="Operating profit divided by dispatch fee revenue." />
            <Metric label="Contribution per load" value={money.format(results.contributionPerLoad)} detail="Dispatch fee revenue per load less variable cost per load." />
            <Metric label="Break-even load volume" value={results.breakEvenLoads === null ? "Not available" : number.format(results.breakEvenLoads)} detail="Estimated loads required to cover fixed costs." />
          </div>

          <div className="mt-3 rounded-2xl border border-sky-400/20 bg-sky-400/[0.06] p-5">
            <p className="text-sm font-medium text-sky-100">Target-profit planning</p>
            {results.targetLoads === null ? (
              <p className="mt-2 text-sm leading-6 text-slate-400">Enter an average load value and a fee/cost combination that produces positive contribution per load to calculate the required volume.</p>
            ) : (
              <>
                <p className="mt-2 text-2xl font-semibold text-white">{number.format(results.targetLoads)} loads / month</p>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Required to cover fixed costs and reach your {money.format(targetProfit)} target. {results.loadGap === 0 ? "Your current volume meets or exceeds this target." : `You need approximately ${number.format(results.loadGap ?? 0)} additional loads per month.`}
                </p>
              </>
            )}
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">
            Planning estimate only. It assumes one average fee rate and one average variable cost per load.
            It excludes taxes, bad debt, financing, irregular expenses and differences between lanes or customers.
            It is not a forecast or accounting statement.
          </p>
        </section>
      </div>
    </section>
  );
}
