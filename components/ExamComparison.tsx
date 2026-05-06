import type { DecisionResult } from "@/lib/decisionEngine";

type ExamComparisonProps = {
  decision: DecisionResult;
};

export function ExamComparison({ decision }: ExamComparisonProps) {
  const scores = [
    { label: "PTE readiness", value: decision.pteScore },
    { label: "IELTS readiness", value: decision.ieltsScore },
  ];

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">PTE vs IELTS decision engine</p>
          <h2 className="mt-3 text-3xl font-black text-slate-950">Which exam is easier for you?</h2>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            This compares your current diagnostic risk against PTE and IELTS task demands. It is a readiness estimate, not a guarantee.
          </p>
          <div className="mt-5 rounded-lg bg-slate-950 p-5 text-white">
            <p className="text-sm font-bold text-slate-300">Recommended exam</p>
            <p className="mt-2 text-4xl font-black">{decision.recommendedExam}</p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {scores.map((score) => (
              <div key={score.label} className="rounded-lg bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-black text-slate-950">{score.label}</p>
                  <p className="text-2xl font-black text-slate-950">{score.value}</p>
                </div>
                <div className="mt-4 h-3 rounded-full bg-slate-200">
                  <div className="h-3 rounded-full bg-teal-500" style={{ width: `${score.value}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-slate-200 p-5">
            <p className="text-sm font-black text-slate-950">Why this recommendation</p>
            <ul className="mt-4 space-y-3">
              {decision.reasons.map((reason) => (
                <li key={reason} className="text-sm leading-6 text-slate-600">
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
