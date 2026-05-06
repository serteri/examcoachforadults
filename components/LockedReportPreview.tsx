const lockedItems = [
  {
    title: "Detailed mistake bank",
    description: "A scored log of repeated errors, causes, and correction rules.",
  },
  {
    title: "Section-by-section score breakdown",
    description: "Estimated section risks and which criteria are pulling the score down.",
  },
  {
    title: "14-day repair plan",
    description: "A longer plan with task sequencing, retest points, and review checkpoints.",
  },
  {
    title: "Exam booking recommendation",
    description: "A clearer booking signal based on readiness trend and unresolved risks.",
  },
  {
    title: "AI speaking/writing feedback",
    description: "Structured feedback on high-impact responses and score-limiting patterns.",
  },
  {
    title: "Weekly readiness prediction",
    description: "A week-by-week view of whether the target is becoming more realistic.",
  },
];

export function LockedReportPreview() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Full report preview</p>
          <h2 className="mt-3 text-3xl font-black text-slate-950">What the paid report unlocks</h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
            The free report identifies the main problem. The full report turns that diagnosis into deeper feedback, a longer repair path, and a clearer readiness estimate before booking.
          </p>
        </div>
        <div className="rounded-lg bg-slate-50 p-4 text-sm">
          <p className="font-black text-slate-950">Full readiness report</p>
          <p className="mt-1 text-slate-600">$99 one-time</p>
          <p className="mt-3 font-black text-slate-950">Score repair plan</p>
          <p className="mt-1 text-slate-600">$29/month</p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {lockedItems.map((item) => (
          <article key={item.title} className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="absolute right-4 top-4 rounded-full bg-slate-950 px-3 py-1 text-xs font-black text-white">
              Locked
            </div>
            <div className="pointer-events-none select-none blur-[1px]">
              <p className="text-sm font-black text-slate-950">{item.title}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              <div className="mt-5 space-y-2">
                <div className="h-2 w-full rounded-full bg-slate-200" />
                <div className="h-2 w-4/5 rounded-full bg-slate-200" />
                <div className="h-2 w-2/3 rounded-full bg-slate-200" />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 grid gap-4 rounded-lg bg-slate-950 p-5 text-white md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h3 className="text-xl font-black">Go deeper when you need a decision, not just a snapshot.</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Readiness estimates are guidance only and do not guarantee exam results.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <a
            href="/pricing"
            className="inline-flex justify-center rounded-lg bg-teal-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-200"
          >
            Unlock full readiness report
          </a>
          <a
            href="/pricing"
            className="inline-flex justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:border-white"
          >
            Start 7-day score repair plan
          </a>
        </div>
      </div>
    </section>
  );
}
