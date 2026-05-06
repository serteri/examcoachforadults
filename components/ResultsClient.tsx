"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { readStoredDiagnostic, type DiagnosticAnswers } from "@/lib/diagnostic";
import { compareExams } from "@/lib/decisionEngine";
import { generatePersonalisedResults } from "@/lib/results";
import { ExamComparison } from "@/components/ExamComparison";
import { ExamReadinessReport } from "@/components/ExamReadinessReport";
import { LockedReportPreview } from "@/components/LockedReportPreview";
import { ReadinessDashboard } from "@/components/ReadinessDashboard";
import {
  BookingReadinessRecommendation,
  RiskFlags,
  ScoreGapAnalysis,
  StudyFocusAllocation,
  UpgradeReportCta,
} from "@/components/ReportInsights";
import { SectionHeader } from "@/components/SectionHeader";

export function ResultsClient() {
  const [diagnostic, setDiagnostic] = useState<DiagnosticAnswers | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setDiagnostic(readStoredDiagnostic());
    setHasLoaded(true);
  }, []);

  const results = useMemo(() => {
    if (!diagnostic) {
      return null;
    }

    return generatePersonalisedResults(diagnostic);
  }, [diagnostic]);

  const examDecision = useMemo(() => {
    if (!results || (results.exam !== "IELTS" && results.exam !== "PTE")) {
      return null;
    }

    return compareExams(results.reportInput);
  }, [results]);

  if (!hasLoaded) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <div className="h-4 w-40 animate-pulse rounded-full bg-slate-200" />
          <div className="mt-5 h-10 max-w-xl animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-4 h-4 max-w-2xl animate-pulse rounded-full bg-slate-100" />
        </div>
      </main>
    );
  }

  if (!diagnostic || !results) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">No diagnostic yet</p>
          <h1 className="mt-4 text-3xl font-black text-slate-950 sm:text-4xl">Start with your exam target.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600">
            Results are generated from your diagnostic answers in this browser. Complete the short setup first to see a personalised readiness estimate and 7-day plan.
          </p>
          <Link
            href="/diagnostic"
            className="mt-8 inline-flex justify-center rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            Start free diagnostic
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow="Personalised mock results"
          title={`${results.exam} readiness dashboard`}
          description={`Target: ${results.targetScore}. Based on your ${diagnostic.currentLevel.toLowerCase()} level, ${diagnostic.dailyStudyTime.toLowerCase()} daily study time, and self-assessed weakness in ${diagnostic.mainWeakness.toLowerCase()}.`}
        />
        <Link
          href="/pricing"
          className="inline-flex justify-center rounded-lg bg-teal-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-200"
        >
          Upgrade for deeper analysis
        </Link>
      </div>

      <div className="mt-6 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm sm:grid-cols-3">
        <div>
          <span className="font-bold text-slate-950">Exam date:</span> {diagnostic.examDate}
        </div>
        <div>
          <span className="font-bold text-slate-950">Main weakness:</span> {diagnostic.mainWeakness}
        </div>
        <div>
          <span className="font-bold text-slate-950">Study time:</span> {diagnostic.dailyStudyTime}
        </div>
      </div>

      {examDecision ? (
        <div className="mt-10">
          <ExamComparison decision={examDecision} />
        </div>
      ) : null}

      <div className="mt-10">
        <ReadinessDashboard results={results} />
      </div>

      <div className="mt-8">
        <ExamReadinessReport report={results.examReport} />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <ScoreGapAnalysis results={results} />
        <StudyFocusAllocation results={results} />
      </div>

      <div className="mt-8">
        <RiskFlags results={results} />
      </div>

      <div className="mt-8">
        <BookingReadinessRecommendation results={results} />
      </div>

      <div className="mt-8">
        <UpgradeReportCta />
      </div>

      <div className="mt-8">
        <LockedReportPreview />
      </div>
    </main>
  );
}
