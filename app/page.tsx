import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { exams } from "@/lib/exams";

const trustItems = [
  "Why you are not passing",
  "Top 3 failure reasons",
  "Evidence-based diagnostic",
  "Readiness estimate",
];

const brokenPrepPoints = [
  {
    title: "Practice volume is not diagnosis",
    body: "More questions can hide the real issue if the same scoring pattern keeps failing.",
  },
  {
    title: "Weak areas need proof",
    body: "ScorePath AI uses exam-specific questions to turn vague confidence into concrete risk signals.",
  },
  {
    title: "Booking needs a readiness signal",
    body: "Before paying another exam fee, see whether your current gap, time, and weak area make the attempt risky.",
  },
];

const steps = [
  "Take a 5-question exam-specific diagnostic",
  "Get your top 3 failure reasons",
  "See your readiness estimate",
  "Follow a 7-day repair plan",
  "Unlock a full readiness report when you need deeper guidance",
];

const reportCards = [
  {
    title: "Score Gap Reality",
    body: "See current estimated level versus target score, with a blunt explanation of how large the gap really is.",
  },
  {
    title: "Top 3 Failure Reasons",
    body: "Get the three most likely reasons you are not passing, based on your exam, weak area, and diagnostic answers.",
  },
  {
    title: "Risk Flags",
    body: "Identify timeline, confidence, strategy, and skill risks before they become another failed attempt.",
  },
  {
    title: "7-Day Plan",
    body: "Follow a short repair plan focused on high-impact fixes instead of broad revision.",
  },
  {
    title: "Final Verdict",
    body: "Get a readiness estimate: not ready, risky attempt, or likely ready with focused revision.",
  },
];

const premiumBenefits = [
  "Detailed mistake bank",
  "Section-by-section score breakdown",
  "14-day repair plan",
  "Exam booking recommendation",
  "AI speaking/writing feedback",
  "Weekly readiness prediction",
];

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="border-y border-slate-200/80 bg-white/72">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-5 sm:grid-cols-4 sm:px-6 lg:px-8">
          {trustItems.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-center text-sm font-semibold text-slate-700"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <SectionHeader
            eyebrow="The difference"
            title="Most exam prep apps give you more practice. We show you what is actually broken."
            description="ScorePath AI is built for adults who need to know why they are missing the target before they spend more time, money, and energy on another attempt."
          />
          <div className="grid gap-4">
            {brokenPrepPoints.map((point) => (
              <article key={point.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-base font-black text-slate-950">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How it works"
            title="From five diagnostic answers to a repair plan."
            description="The free report is not a generic study plan. It connects exam-specific diagnostic evidence to failure reasons, readiness risk, and next actions."
            inverted
          />
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {steps.map((step, index) => (
              <div key={step} className="rounded-lg border border-white/12 bg-white/6 p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-300 text-sm font-bold text-slate-950">
                  {index + 1}
                </div>
                <p className="mt-5 text-sm font-semibold leading-6 text-slate-100">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Sample report"
          title="A readiness report that tells you what to fix."
          description="The report is deliberately blunt: it shows the gap, the likely failure patterns, the risk flags, and the next seven days of repair work."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {reportCards.map((card) => (
            <article key={card.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-black text-slate-950">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <SectionHeader
              eyebrow="Premium full report"
              title="Useful free diagnosis. Deeper guidance when the decision matters."
              description="The paid report is for users who need more than a snapshot: deeper evidence, longer planning, and stronger booking guidance before another attempt."
            />
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-3 sm:grid-cols-2">
                {premiumBenefits.map((benefit) => (
                  <div key={benefit} className="rounded-lg bg-slate-50 p-4 text-sm font-bold text-slate-800">
                    {benefit}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Exam coverage"
            title="Built for global high-stakes exams."
            description="Each exam has its own weak-area labels, diagnostic questions, failure patterns, and repair language."
          />
          <Link
            href="/exams"
            className="inline-flex justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:border-slate-950"
          >
            Explore exams
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {exams.map((exam) => (
            <div key={exam.name} className="rounded-lg border border-slate-200 bg-white p-4 text-center shadow-sm">
              <p className="text-base font-black text-slate-950">{exam.name}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{exam.status}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-slate-950 px-6 py-10 text-white sm:px-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-200">Start with evidence</p>
              <h2 className="mt-3 text-3xl font-black">Find the failure pattern before your next attempt.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                ScorePath AI provides readiness guidance and study planning. It does not guarantee exam outcomes.
              </p>
            </div>
            <Link
              href="/diagnostic"
              className="inline-flex justify-center rounded-lg bg-teal-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-200"
            >
              Start free diagnostic
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
