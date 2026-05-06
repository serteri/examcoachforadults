import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <Link href="/" className="text-lg font-black text-slate-950">
            ScorePath AI
          </Link>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
            Diagnostic scoring, gap analysis, and readiness estimates for adults preparing for global high-stakes exams. No guaranteed outcomes, just clearer preparation signals.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-600">
          <Link href="/exams" className="hover:text-slate-950">
            Exams
          </Link>
          <Link href="/pricing" className="hover:text-slate-950">
            Pricing
          </Link>
          <Link href="/diagnostic" className="hover:text-slate-950">
            Diagnostic
          </Link>
        </div>
      </div>
    </footer>
  );
}
