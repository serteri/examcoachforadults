import Link from "next/link";

const navItems = [
  { href: "/diagnostic", label: "Diagnostic" },
  { href: "/results", label: "Results" },
  { href: "/exams", label: "Exams" },
  { href: "/pricing", label: "Pricing" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/88 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-sm font-black text-teal-200">
            SP
          </span>
          <span className="text-base font-black text-slate-950">ScorePath AI</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-slate-600 transition hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="/diagnostic"
          className="inline-flex rounded-lg bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800"
        >
          Start free
        </Link>
      </nav>
    </header>
  );
}
