import { ExamCard } from "@/components/ExamCard";
import { SectionHeader } from "@/components/SectionHeader";
import { exams } from "@/lib/exams";

export default function ExamsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Global exam coverage"
        title="One outcome engine across high-stakes adult exams."
        description="IELTS and PTE are the MVP focus. The structure is ready to extend across language, professional, migration, career, and university entrance exams."
      />
      <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {exams.map((exam) => (
          <ExamCard key={exam.name} exam={exam} />
        ))}
      </section>
    </main>
  );
}
