import type { Exam } from "@/lib/exams";

type ExamCardProps = {
  exam: Exam;
};

export function ExamCard({ exam }: ExamCardProps) {
  const isFocus = exam.status === "MVP focus";

  return (
    <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">{exam.category}</p>
          <h3 className="mt-2 text-2xl font-black text-slate-950">{exam.name}</h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            isFocus ? "bg-teal-100 text-teal-900" : "bg-slate-100 text-slate-700"
          }`}
        >
          {exam.status}
        </span>
      </div>
      <dl className="mt-6 space-y-4 text-sm">
        <div>
          <dt className="font-bold text-slate-950">Target user</dt>
          <dd className="mt-1 leading-6 text-slate-600">{exam.targetUser}</dd>
        </div>
        <div>
          <dt className="font-bold text-slate-950">Key pain point</dt>
          <dd className="mt-1 leading-6 text-slate-600">{exam.painPoint}</dd>
        </div>
      </dl>
    </article>
  );
}
