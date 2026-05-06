import type { PersonalisedResults, GapSeverity } from "@/lib/results";

type ReportInsightsProps = {
  results: PersonalisedResults;
};

function severityClass(severity: GapSeverity) {
  const classes: Record<GapSeverity, string> = {
    Low: "bg-teal-100 text-teal-900 border-teal-200",
    Medium: "bg-amber-100 text-amber-900 border-amber-200",
    High: "bg-orange-100 text-orange-900 border-orange-200",
    Critical: "bg-red-100 text-red-900 border-red-200",
  };

  return classes[severity];
}

export function ScoreGapAnalysis({ results }: ReportInsightsProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Score gap analysis</p>
          <h2 className="mt-3 text-2xl font-black text-slate-950">Current estimate vs target</h2>
        </div>
        <span className={`inline-flex w-fit rounded-full border px-3 py-1 text-xs font-black ${severityClass(results.scoreGap.severity)}`}>
          {results.scoreGap.severity} gap
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Current estimated level</p>
          <p className="mt-3 text-2xl font-black text-slate-950">{results.scoreGap.currentEstimatedLevel}</p>
        </div>
        <div className="rounded-lg bg-slate-950 p-5 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-300">Target score</p>
          <p className="mt-3 text-2xl font-black">{results.scoreGap.targetScore}</p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-6 text-slate-600">{results.scoreGap.explanation}</p>
    </section>
  );
}

export function StudyFocusAllocation({ results }: ReportInsightsProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Study focus allocation</p>
      <h2 className="mt-3 text-2xl font-black text-slate-950">Where your next study hours should go</h2>
      <div className="mt-6 space-y-4">
        {results.studyFocusAllocation.map((item) => (
          <div key={item.area}>
            <div className="flex items-center justify-between gap-4 text-sm font-bold">
              <span className="text-slate-800">{item.area}</span>
              <span className="text-slate-950">{item.percentage}%</span>
            </div>
            <div className="mt-2 h-3 rounded-full bg-slate-100">
              <div className="h-3 rounded-full bg-teal-500" style={{ width: `${item.percentage}%` }} />
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">{item.rationale}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function RiskFlags({ results }: ReportInsightsProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Exam risk flags</p>
      <h2 className="mt-3 text-2xl font-black text-slate-950">What could affect your outcome</h2>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {results.riskFlags.map((flag) => (
          <article key={flag.title} className="rounded-lg border border-slate-200 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-black text-slate-950">{flag.title}</h3>
              <span className={`rounded-full border px-2.5 py-1 text-xs font-black ${severityClass(flag.severity)}`}>
                {flag.severity}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{flag.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BookingReadinessRecommendation({ results }: ReportInsightsProps) {
  return (
    <section className="rounded-lg border border-teal-200 bg-teal-50 p-6">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-800">Booking readiness recommendation</p>
      <h2 className="mt-3 text-3xl font-black text-slate-950">{results.bookingRecommendation.status}</h2>
      <p className="mt-4 text-sm leading-6 text-slate-700">{results.bookingRecommendation.explanation}</p>
      <p className="mt-4 text-xs font-bold leading-5 text-slate-500">
        Readiness recommendations are estimates for planning and do not guarantee an exam result.
      </p>
    </section>
  );
}

export function UpgradeReportCta() {
  const benefits = [
    "Detailed writing/speaking feedback",
    "Personalised mistake bank",
    "Weekly readiness prediction",
    "Exam booking recommendation",
  ];

  return (
    <section className="rounded-lg bg-slate-950 p-6 text-white shadow-sm sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-200">Premium report</p>
          <h2 className="mt-3 text-3xl font-black">Unlock full readiness report</h2>
          <ul className="mt-5 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3">
                <span className="font-black text-teal-300">✓</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
        <a
          href="/pricing"
          className="inline-flex justify-center rounded-lg bg-teal-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-200"
        >
          View report options
        </a>
      </div>
    </section>
  );
}
