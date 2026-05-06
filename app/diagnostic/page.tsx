import { DiagnosticForm } from "@/components/DiagnosticForm";
import { SectionHeader } from "@/components/SectionHeader";

export default function DiagnosticPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Free diagnostic"
        title="Set your target before you start practicing."
        description="This mock flow is structured for a future backend: exam, target result, available time, and confidence level are captured as clean inputs."
      />

      <section className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="rounded-lg border border-slate-200 bg-slate-950 p-6 text-white">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-200">Diagnostic setup</p>
          <h2 className="mt-4 text-3xl font-black">No generic plans. Start with the outcome you need.</h2>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            ScorePath AI will later use this setup to choose tasks, estimate readiness, and recommend the next focus area.
          </p>
        </aside>

        <DiagnosticForm />
      </section>
    </main>
  );
}
