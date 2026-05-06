import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">Exam Outcome Engine</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Find out why you are not passing before you waste another exam fee.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            ScorePath AI diagnoses your exam risk, identifies your top failure patterns, and gives you a focused repair plan before your next attempt.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/diagnostic"
              className="inline-flex justify-center rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Start free diagnostic
            </Link>
            <Link
              href="/exams"
              className="inline-flex justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:border-slate-950"
            >
              Explore exams
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/10">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <p className="text-sm font-bold text-slate-950">Free readiness snapshot</p>
              <p className="text-xs font-semibold text-slate-500">Evidence-based mini diagnostic</p>
            </div>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Needs repair</span>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-950 p-5 text-white">
              <p className="text-sm text-slate-300">Readiness estimate</p>
              <p className="mt-3 text-4xl font-black">64%</p>
              <p className="mt-2 text-xs text-slate-400">Guidance only, not a guaranteed result</p>
            </div>
            <div className="rounded-lg bg-teal-50 p-5">
              <p className="text-sm font-bold text-teal-900">Top failure reason</p>
              <p className="mt-3 text-2xl font-black text-slate-950">Writing Task 2</p>
              <p className="mt-2 text-xs leading-5 text-slate-600">Unsupported claims are holding the target band down.</p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {["Score gap reality", "Risk flags", "7-day repair plan"].map((label, index) => (
              <div key={label}>
                <div className="flex justify-between text-xs font-bold text-slate-600">
                  <span>{label}</span>
                  <span>{[72, 58, 67][index]}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-teal-500" style={{ width: `${[72, 58, 67][index]}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
