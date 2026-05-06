"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getDiagnosticQuestions } from "@/lib/diagnosticQuestions";
import {
  currentLevels,
  getTargetScores,
  getWeaknessOptions,
  hasDiagnosticErrors,
  saveDiagnostic,
  studyTimes,
  validateDiagnosticForm,
  type DiagnosticFormErrors,
  type DiagnosticFormValues,
} from "@/lib/diagnostic";
import { exams } from "@/lib/exams";

const initialExam = "IELTS";

const initialValues: DiagnosticFormValues = {
  exam: initialExam,
  targetScore: getTargetScores(initialExam)[1] ?? getTargetScores(initialExam)[0],
  currentLevel: "",
  dailyStudyTime: "",
  examDate: "",
  mainWeakness: "",
  diagnosticResponses: [],
};

type FieldErrorProps = {
  message?: string;
};

function FieldError({ message }: FieldErrorProps) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-xs font-bold text-red-700">{message}</p>;
}

export function DiagnosticForm() {
  const router = useRouter();
  const [values, setValues] = useState<DiagnosticFormValues>(initialValues);
  const [errors, setErrors] = useState<DiagnosticFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const targetScores = useMemo(() => getTargetScores(values.exam), [values.exam]);
  const weaknessOptions = useMemo(() => getWeaknessOptions(values.exam), [values.exam]);
  const diagnosticQuestions = useMemo(() => getDiagnosticQuestions(values.exam), [values.exam]);

  function updateValue<Key extends keyof DiagnosticFormValues>(key: Key, value: DiagnosticFormValues[Key]) {
    setValues((current) => {
      const next = { ...current, [key]: value };

      if (key === "exam") {
        const exam = String(value);
        next.targetScore = getTargetScores(exam)[0];
        next.mainWeakness = "";
        next.diagnosticResponses = [];
      }

      return next;
    });
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function updateDiagnosticAnswer(questionId: string, answer: string) {
    setValues((current) => {
      const remainingResponses = current.diagnosticResponses.filter((response) => response.questionId !== questionId);

      return {
        ...current,
        diagnosticResponses: [...remainingResponses, { questionId, answer }],
      };
    });
    setErrors((current) => ({ ...current, diagnosticResponses: undefined }));
  }

  function getDiagnosticAnswer(questionId: string) {
    return values.diagnosticResponses.find((response) => response.questionId === questionId)?.answer ?? "";
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateDiagnosticForm(values);
    setErrors(nextErrors);

    if (hasDiagnosticErrors(nextErrors)) {
      return;
    }

    setIsSubmitting(true);
    saveDiagnostic(values);

    window.setTimeout(() => {
      router.push("/results");
    }, 450);
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-bold text-slate-950">Exam</span>
          <select className={inputClass} value={values.exam} onChange={(event) => updateValue("exam", event.target.value)}>
            {exams.map((exam) => (
              <option key={exam.name} value={exam.name}>
                {exam.name}
              </option>
            ))}
          </select>
          <FieldError message={errors.exam} />
        </label>

        <label className="block">
          <span className="text-sm font-bold text-slate-950">Target score</span>
          <select className={inputClass} value={values.targetScore} onChange={(event) => updateValue("targetScore", event.target.value)}>
            {targetScores.map((score) => (
              <option key={score} value={score}>
                {score}
              </option>
            ))}
          </select>
          <FieldError message={errors.targetScore} />
        </label>

        <label className="block">
          <span className="text-sm font-bold text-slate-950">Current level</span>
          <select className={inputClass} value={values.currentLevel} onChange={(event) => updateValue("currentLevel", event.target.value)}>
            <option value="">Select your current level</option>
            {currentLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          <FieldError message={errors.currentLevel} />
        </label>

        <label className="block">
          <span className="text-sm font-bold text-slate-950">Daily study time</span>
          <select className={inputClass} value={values.dailyStudyTime} onChange={(event) => updateValue("dailyStudyTime", event.target.value)}>
            <option value="">Select available time</option>
            {studyTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          <FieldError message={errors.dailyStudyTime} />
        </label>

        <label className="block">
          <span className="text-sm font-bold text-slate-950">Exam date</span>
          <input
            className={inputClass}
            type="date"
            value={values.examDate}
            onChange={(event) => updateValue("examDate", event.target.value)}
          />
          <FieldError message={errors.examDate} />
        </label>

        <label className="block">
          <span className="text-sm font-bold text-slate-950">Main weakness self-assessment</span>
          <select className={inputClass} value={values.mainWeakness} onChange={(event) => updateValue("mainWeakness", event.target.value)}>
            <option value="">Choose the biggest blocker</option>
            {weaknessOptions.map((weakness) => (
              <option key={weakness} value={weakness}>
                {weakness}
              </option>
            ))}
          </select>
          <FieldError message={errors.mainWeakness} />
        </label>
      </div>

      <div className="mt-8 rounded-lg bg-slate-50 p-5">
        <h2 className="text-base font-black text-slate-950">What happens next</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Your answers are saved in this browser only, then used to generate a personalised mock readiness dashboard.
        </p>
      </div>

      <section className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">{values.exam} mini diagnostic</p>
            <h2 className="mt-2 text-xl font-black text-slate-950">Answer 5 questions before results are generated.</h2>
          </div>
          <span className="text-sm font-bold text-slate-500">{values.diagnosticResponses.length}/5 answered</span>
        </div>
        <div className="mt-5 space-y-4">
          {diagnosticQuestions.map((question, index) => (
            <fieldset key={question.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <legend className="text-sm font-black text-slate-950">
                {index + 1}. {question.question}
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {(question.options ?? []).map((option) => {
                  const isSelected = getDiagnosticAnswer(question.id) === option;

                  return (
                    <label
                      key={option}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-sm font-bold transition ${
                        isSelected ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                      }`}
                    >
                      <input
                        className="sr-only"
                        type="radio"
                        name={question.id}
                        value={option}
                        checked={isSelected}
                        onChange={(event) => updateDiagnosticAnswer(question.id, event.target.value)}
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        <FieldError message={errors.diagnosticResponses} />
      </section>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-500"
      >
        {isSubmitting ? (
          <>
            <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            Generating results
          </>
        ) : (
          "Start diagnostic"
        )}
      </button>
    </form>
  );
}
