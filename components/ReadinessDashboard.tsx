import type { PersonalisedResults } from "@/lib/results";

type ReadinessDashboardProps = {
  results: PersonalisedResults;
};

export function ReadinessDashboard({ results }: ReadinessDashboardProps) {
  return (
    <section className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="space-y-5">
        <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Readiness score</p>
          <div className="mt-5 flex items-end gap-3">
            <span className="text-6xl font-black text-slate-950">{results.readinessScore}</span>
            <span className="pb-2 text-xl font-bold text-slate-500">/100</span>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">{results.readinessSummary}</p>
        </article>
        <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-slate-950">Pass probability estimate</p>
          <p className="mt-3 text-4xl font-black text-slate-950">{results.passProbability}%</p>
          <div className="mt-4 h-3 rounded-full bg-slate-100">
            <div className="h-3 rounded-full bg-teal-500" style={{ width: `${results.passProbability}%` }} />
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">This is a readiness estimate, not a guaranteed result.</p>
        </article>
        <article className="rounded-lg border border-teal-200 bg-teal-50 p-6">
          <p className="text-sm font-bold text-teal-950">Recommended next action</p>
          <p className="mt-3 text-lg font-black text-slate-950">{results.recommendedNextAction}</p>
        </article>
      </div>

      <div className="space-y-5">
        <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-slate-950">Weakest areas</h2>
          <div className="mt-5 space-y-4">
            {results.weakestAreas.map((area) => (
              <div key={area.name}>
                <div className="flex justify-between gap-4 text-sm font-bold">
                  <span className="text-slate-800">{area.name}</span>
                  <span className="text-slate-500">{area.score}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-amber-500" style={{ width: `${area.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-slate-950">7-day study plan</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {results.studyPlan.map((item) => (
              <div key={item.day} className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm font-black text-slate-950">{item.day}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.task}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-slate-950">Mistake patterns</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {results.mistakePatterns.map((pattern) => (
              <div key={pattern.title} className="rounded-lg border border-slate-200 p-4">
                <p className="text-sm font-black text-slate-950">{pattern.title}</p>
                <p className="mt-2 text-xs leading-5 text-slate-600">{pattern.description}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
