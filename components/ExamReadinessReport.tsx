import type { ExamReadinessReport as ExamReadinessReportData } from "@/lib/reportTemplates";

type ExamReadinessReportProps = {
  report: ExamReadinessReportData;
};

export function ExamReadinessReport({ report }: ExamReadinessReportProps) {
  return (
    <section className="space-y-6">
      <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Score gap reality</p>
        <h2 className="mt-3 text-2xl font-black text-slate-950">{report.gapReality.heading}</h2>
        <p className="mt-4 text-sm leading-6 text-slate-600">{report.gapReality.explanation}</p>
      </article>

      <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Top 3 reasons you are not passing</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {report.failureReasons.map((reason, index) => (
            <div key={reason.title} className="rounded-lg border border-slate-200 p-4">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">Reason {index + 1}</p>
              <h3 className="mt-2 text-base font-black text-slate-950">{reason.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{reason.explanation}</p>
              <p className="mt-3 text-sm font-bold leading-6 text-slate-950">{reason.action}</p>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Diagnostic evidence</p>
        <ul className="mt-5 space-y-3">
          {report.diagnosticEvidence.map((evidence) => (
            <li key={evidence} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-800">
              {evidence}
            </li>
          ))}
        </ul>
      </article>

      <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Risk flags</p>
        <ul className="mt-5 space-y-3">
          {report.riskFlags.map((flag) => (
            <li key={flag} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-800">
              {flag}
            </li>
          ))}
        </ul>
      </article>

      <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">7-day repair plan</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {report.sevenDayPlan.map((day) => (
            <div key={day.day} className="rounded-lg bg-slate-50 p-4">
              <h3 className="text-sm font-black text-slate-950">{day.day}</h3>
              <ul className="mt-3 space-y-2">
                {day.tasks.map((task) => (
                  <li key={task} className="text-sm leading-6 text-slate-600">
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Likely mistake patterns</p>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {report.mistakePatterns.map((pattern) => (
            <li key={pattern} className="rounded-lg border border-slate-200 p-4 text-sm leading-6 text-slate-700">
              {pattern}
            </li>
          ))}
        </ul>
      </article>

      <article className="rounded-lg border border-slate-900 bg-slate-950 p-6 text-white shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-200">Final readiness verdict</p>
        <h2 className="mt-3 text-3xl font-black">{report.readinessVerdict.verdict}</h2>
        <p className="mt-4 text-sm leading-6 text-slate-300">{report.readinessVerdict.explanation}</p>
      </article>
    </section>
  );
}
