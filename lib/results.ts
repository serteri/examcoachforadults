import type { DiagnosticAnswers } from "@/lib/diagnostic";
import { getDiagnosticQuestions, type DiagnosticMappedRisk } from "@/lib/diagnosticQuestions";
import { getExamCriteria } from "@/lib/examCriteria";
import type { MistakePattern, StudyPlanItem, WeakArea } from "@/lib/mockResults";
import { buildExamReportPrompt, type ExamReportInput } from "@/lib/reportPrompt";
import { generateDeterministicExamReport, type ExamReadinessReport } from "@/lib/reportTemplates";

export type PersonalisedResults = {
  exam: string;
  targetScore: string;
  currentEstimatedLevel: string;
  readinessScore: number;
  passProbability: number;
  readinessSummary: string;
  recommendedNextAction: string;
  scoreGap: ScoreGapAnalysis;
  studyFocusAllocation: StudyFocusAllocation[];
  riskFlags: RiskFlag[];
  bookingRecommendation: BookingRecommendation;
  reportInput: ExamReportInput;
  examReport: ExamReadinessReport;
  weakestAreas: WeakArea[];
  studyPlan: StudyPlanItem[];
  mistakePatterns: MistakePattern[];
};

type DiagnosticSignal = {
  readinessAdjustment: number;
  riskCounts: Record<DiagnosticMappedRisk, number>;
  weakAreaHits: Record<string, number>;
  evidence: string[];
};

export type GapSeverity = "Low" | "Medium" | "High" | "Critical";

export type ScoreGapAnalysis = {
  currentEstimatedLevel: string;
  targetScore: string;
  severity: GapSeverity;
  explanation: string;
};

export type StudyFocusAllocation = {
  area: string;
  percentage: number;
  rationale: string;
};

export type RiskFlag = {
  title: string;
  severity: GapSeverity;
  description: string;
};

export type BookingRecommendationStatus =
  | "Not ready to book"
  | "Book only if you improve weak areas"
  | "Likely ready with focused revision";

export type BookingRecommendation = {
  status: BookingRecommendationStatus;
  explanation: string;
};

const weaknessAreaMap: Record<string, string[]> = {
  Writing: ["Task response", "Paragraph progression", "Grammar accuracy"],
  Speaking: ["Answer structure", "Fluency control", "Pronunciation clarity"],
  Reading: ["Question targeting", "Time control", "Inference accuracy"],
  Listening: ["Detail accuracy", "Distractor control", "Note-taking speed"],
  Timing: ["Pacing decisions", "Question triage", "Review discipline"],
  "Question strategy": ["Question type recognition", "Elimination strategy", "Error review"],
  "Content knowledge": ["Core concepts", "Applied recall", "Priority topics"],
  "Test anxiety": ["Exam routine", "Confidence recovery", "Timed practice tolerance"],
};

function clampScore(value: number) {
  return Math.max(28, Math.min(88, value));
}

function getDaysUntilExam(examDate: string) {
  const target = new Date(`${examDate}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (Number.isNaN(target.getTime())) {
    return 30;
  }

  return Math.max(0, Math.ceil((target.getTime() - today.getTime()) / 86_400_000));
}

function getCurrentEstimatedLevel(readinessScore: number, exam: string) {
  if (exam === "IELTS") {
    if (readinessScore >= 78) {
      return "Band 7.5-8.0 range";
    }

    if (readinessScore >= 66) {
      return "Band 7.0 range";
    }

    if (readinessScore >= 54) {
      return "Band 6.0-6.5 range";
    }

    return "Below Band 6.0 range";
  }

  if (exam === "PTE") {
    if (readinessScore >= 78) {
      return "79+ range";
    }

    if (readinessScore >= 66) {
      return "65-78 range";
    }

    return "Below 65 range";
  }

  if (readinessScore >= 76) {
    return "Likely near target range";
  }

  if (readinessScore >= 60) {
    return "Developing toward target";
  }

  return "Below target range";
}

function getBaseReadiness(currentLevel: string) {
  const levelScores: Record<string, number> = {
    Beginner: 42,
    "Below target": 55,
    "Near target": 69,
    "Previously failed": 52,
    "Not sure": 58,
  };

  return levelScores[currentLevel] ?? 56;
}

function getStudyTimeAdjustment(dailyStudyTime: string) {
  const adjustments: Record<string, number> = {
    "30 minutes": -5,
    "45 minutes": 0,
    "60 minutes": 5,
    "90+ minutes": 9,
  };

  return adjustments[dailyStudyTime] ?? 0;
}

function getDailyStudyMinutes(dailyStudyTime: string) {
  const minutes: Record<string, number> = {
    "30 minutes": 30,
    "45 minutes": 45,
    "60 minutes": 60,
    "90+ minutes": 90,
  };

  return minutes[dailyStudyTime] ?? 45;
}

function getConfidenceScore(currentLevel: string) {
  const confidence: Record<string, number> = {
    Beginner: 1,
    "Below target": 2,
    "Near target": 4,
    "Previously failed": 2,
    "Not sure": 2,
  };

  return confidence[currentLevel] ?? 3;
}

function getTargetDifficultyAdjustment(targetScore: string) {
  if (targetScore.includes("8") || targetScore.includes("84") || targetScore.includes("740") || targetScore.includes("330")) {
    return -10;
  }

  if (targetScore.includes("7.5") || targetScore.includes("79") || targetScore.includes("700") || targetScore.includes("320")) {
    return -7;
  }

  if (targetScore.includes("7.0") || targetScore.includes("73") || targetScore.includes("100")) {
    return -4;
  }

  return 0;
}

function getTargetDifficulty(targetScore: string) {
  const adjustment = Math.abs(getTargetDifficultyAdjustment(targetScore));

  if (adjustment >= 10) {
    return "high";
  }

  if (adjustment >= 7) {
    return "elevated";
  }

  if (adjustment >= 4) {
    return "moderate";
  }

  return "standard";
}

function getUrgencyAdjustment(daysUntilExam: number) {
  if (daysUntilExam <= 7) {
    return -10;
  }

  if (daysUntilExam <= 21) {
    return -5;
  }

  if (daysUntilExam >= 60) {
    return 5;
  }

  return 0;
}

function getAnswerRiskPenalty(answer: string) {
  if (answer === "1" || answer === "2" || answer === "Often" || answer === "No" || answer === "Both" || answer === "Not sure") {
    return 6;
  }

  if (answer === "3" || answer === "Sometimes" || answer === "Forget inputs" || answer === "Misread meaning") {
    return 3;
  }

  return 0;
}

function buildDiagnosticSignals(answers: DiagnosticAnswers): DiagnosticSignal {
  const questions = getDiagnosticQuestions(answers.exam);
  const responses = new Map(answers.diagnosticResponses.map((response) => [response.questionId, response.answer]));
  const riskCounts: Record<DiagnosticMappedRisk, number> = {
    gap: 0,
    time: 0,
    skill: 0,
    confidence: 0,
    strategy: 0,
  };
  const weakAreaHits: Record<string, number> = {};
  const evidence: string[] = [];
  let penalty = 0;

  questions.forEach((question) => {
    const answer = responses.get(question.id);

    if (!answer) {
      return;
    }

    const answerPenalty = getAnswerRiskPenalty(answer);

    if (answerPenalty > 0) {
      penalty += answerPenalty;
      riskCounts[question.mappedRisk] += 1;

      if (question.mappedWeakArea) {
        weakAreaHits[question.mappedWeakArea] = (weakAreaHits[question.mappedWeakArea] ?? 0) + 1;
      }

      evidence.push(`You answered "${answer}" to: ${question.question}`);
    } else {
      evidence.push(`You gave a stronger answer on: ${question.question}`);
    }
  });

  return {
    readinessAdjustment: -Math.min(18, penalty),
    riskCounts,
    weakAreaHits,
    evidence: evidence.slice(0, 5),
  };
}

function buildWeakAreas(exam: string, mainWeakness: string, readinessScore: number, weakAreaHits: Record<string, number>): WeakArea[] {
  const criteriaLabels = getExamCriteria(exam).recommendedWeakAreaLabels;
  const relatedAreas = weaknessAreaMap[mainWeakness];
  const diagnosticAreas = Object.entries(weakAreaHits)
    .sort(([, first], [, second]) => second - first)
    .map(([area]) => area);
  const areas = [...diagnosticAreas, ...(relatedAreas ?? [mainWeakness]), ...criteriaLabels].filter(
    (area, index, allAreas) => allAreas.indexOf(area) === index,
  );

  return areas.slice(0, 3).map((name, index) => ({
    name,
    score: clampScore(readinessScore - 18 + index * 7 - (weakAreaHits[name] ?? 0) * 4),
  }));
}

function getGapSeverity(readinessScore: number, daysUntilExam: number): GapSeverity {
  if (readinessScore < 48 || daysUntilExam <= 7) {
    return "Critical";
  }

  if (readinessScore < 60 || daysUntilExam <= 21) {
    return "High";
  }

  if (readinessScore < 72) {
    return "Medium";
  }

  return "Low";
}

function buildGapAnalysis(
  answers: DiagnosticAnswers,
  readinessScore: number,
  daysUntilExam: number,
): ScoreGapAnalysis {
  const severity = getGapSeverity(readinessScore, daysUntilExam);
  const currentEstimatedLevel = getCurrentEstimatedLevel(readinessScore, answers.exam);
  const explanations: Record<GapSeverity, string> = {
    Low: `Your estimated level is close to ${answers.targetScore}. The main job now is protecting accuracy under exam conditions and avoiding preventable mistakes.`,
    Medium: `You have a meaningful gap to close before ${answers.targetScore}. Focused revision should come before adding more full-length tests.`,
    High: `The gap is large enough that broad study is risky. Your next sessions should concentrate on ${answers.mainWeakness.toLowerCase()} and the highest-loss task types.`,
    Critical: `Your current timeline or readiness signal creates a serious risk against ${answers.targetScore}. Treat this as a focused recovery plan before relying on a booking decision.`,
  };

  return {
    currentEstimatedLevel,
    targetScore: answers.targetScore,
    severity,
    explanation: explanations[severity],
  };
}

function buildStudyFocusAllocation(answers: DiagnosticAnswers, weakAreas: WeakArea[]): StudyFocusAllocation[] {
  const secondary = weakAreas[1]?.name ?? "Accuracy control";
  const tertiary = weakAreas[2]?.name ?? "Exam strategy";

  return [
    {
      area: answers.mainWeakness,
      percentage: 40,
      rationale: "Primary self-assessed blocker and highest-impact diagnostic signal.",
    },
    {
      area: secondary,
      percentage: 30,
      rationale: "Second weak area to improve score stability.",
    },
    {
      area: tertiary,
      percentage: 20,
      rationale: "Supporting skill that reduces avoidable score loss.",
    },
    {
      area: "Exam strategy",
      percentage: 10,
      rationale: "Timing, review habits, and task selection discipline.",
    },
  ];
}

function buildRiskFlags(
  answers: DiagnosticAnswers,
  readinessScore: number,
  daysUntilExam: number,
  diagnosticSignal: DiagnosticSignal,
): RiskFlag[] {
  const flags: RiskFlag[] = [];
  const targetDifficulty = getTargetDifficulty(answers.targetScore);

  if (daysUntilExam <= 7) {
    flags.push({
      title: "Very close exam date",
      severity: "Critical",
      description: "There may not be enough time for broad revision. Prioritize one or two high-yield fixes only.",
    });
  } else if (daysUntilExam <= 21) {
    flags.push({
      title: "Short preparation runway",
      severity: "High",
      description: "The exam date is close enough that every study session needs a specific weakness target.",
    });
  }

  if (answers.currentLevel === "Beginner" || answers.currentLevel === "Below target" || answers.currentLevel === "Previously failed") {
    flags.push({
      title: "Current confidence below target",
      severity: answers.currentLevel === "Beginner" ? "High" : "Medium",
      description: "Your current level suggests the plan should emphasize accuracy and repeatable task routines before full tests.",
    });
  }

  if (targetDifficulty === "high" || targetDifficulty === "elevated") {
    flags.push({
      title: "Ambitious target score",
      severity: targetDifficulty === "high" ? "High" : "Medium",
      description: `${answers.targetScore} leaves less room for repeated mistakes, especially in your selected weak area.`,
    });
  }

  if (answers.dailyStudyTime === "30 minutes" || answers.dailyStudyTime === "45 minutes") {
    flags.push({
      title: "Limited daily study time",
      severity: answers.dailyStudyTime === "30 minutes" ? "High" : "Medium",
      description: "Short sessions can work, but only if they are tightly focused and reviewed immediately.",
    });
  }

  flags.push({
    title: `${answers.mainWeakness} concentration risk`,
    severity: readinessScore < 60 ? "High" : "Medium",
    description: `Your self-assessed ${answers.mainWeakness.toLowerCase()} weakness should be treated as the first score-loss pattern to fix.`,
  });

  if (diagnosticSignal.riskCounts.skill >= 2) {
    flags.push({
      title: "Mini diagnostic skill risk",
      severity: "High",
      description: "Your diagnostic answers show repeated task-specific weaknesses, not just a broad confidence problem.",
    });
  }

  if (diagnosticSignal.riskCounts.strategy >= 1) {
    flags.push({
      title: "Strategy weakness confirmed",
      severity: "Medium",
      description: "Your diagnostic answers suggest your task approach or review method is helping the same mistakes repeat.",
    });
  }

  return flags.slice(0, 5);
}

function buildBookingRecommendation(readinessScore: number, severity: GapSeverity): BookingRecommendation {
  if (severity === "Critical" || readinessScore < 55) {
    return {
      status: "Not ready to book",
      explanation:
        "This readiness estimate suggests the risk is too high right now. Improve the top weak areas first, then recheck readiness before booking.",
    };
  }

  if (severity === "High" || readinessScore < 72) {
    return {
      status: "Book only if you improve weak areas",
      explanation:
        "Booking may be reasonable only after a focused improvement cycle. This is a planning signal, not a guaranteed exam outcome.",
    };
  }

  return {
    status: "Likely ready with focused revision",
    explanation:
      "Your readiness estimate is stronger, but final preparation should still protect weak areas and timing under exam conditions.",
  };
}

function getTimeRisk(daysUntilExam: number, dailyStudyMinutes: number): GapSeverity {
  const totalHours = (daysUntilExam * dailyStudyMinutes) / 60;

  if (daysUntilExam <= 7 || totalHours < 6) {
    return "Critical";
  }

  if (daysUntilExam <= 14 || totalHours < 12) {
    return "High";
  }

  if (daysUntilExam <= 30 || totalHours < 25) {
    return "Medium";
  }

  return "Low";
}

function getSkillRisk(weakestAreas: WeakArea[]): GapSeverity {
  const lowestScore = weakestAreas[0]?.score ?? 50;

  if (lowestScore < 45) {
    return "Critical";
  }

  if (lowestScore < 55) {
    return "High";
  }

  if (lowestScore < 68) {
    return "Medium";
  }

  return "Low";
}

function buildReportInput(
  answers: DiagnosticAnswers,
  scoreGap: ScoreGapAnalysis,
  weakestAreas: WeakArea[],
  studyFocusAllocation: StudyFocusAllocation[],
  riskFlags: RiskFlag[],
  bookingRecommendation: BookingRecommendation,
  daysUntilExam: number,
  diagnosticEvidence: string[],
): ExamReportInput {
  const dailyStudyMinutes = getDailyStudyMinutes(answers.dailyStudyTime);

  return {
    exam: answers.exam || "Selected exam",
    currentScore: scoreGap.currentEstimatedLevel || "Current estimated level unavailable",
    targetScore: answers.targetScore || "Target score unavailable",
    daysLeft: daysUntilExam,
    dailyStudy: dailyStudyMinutes,
    weakArea: answers.mainWeakness || "Selected weak area",
    confidence: getConfidenceScore(answers.currentLevel),
    gapRisk: scoreGap.severity,
    timeRisk: getTimeRisk(daysUntilExam, dailyStudyMinutes),
    skillRisk: getSkillRisk(weakestAreas),
    topRisks: riskFlags.map((flag) => `${flag.title}: ${flag.description}`),
    diagnosticEvidence,
    recommendedFocusAllocation: studyFocusAllocation.map((item) => ({
      area: item.area,
      percentage: item.percentage,
    })),
    readinessVerdict: bookingRecommendation.status,
  };
}

function buildStudyPlan(answers: DiagnosticAnswers, weakAreas: WeakArea[], daysUntilExam: number): StudyPlanItem[] {
  const pace = daysUntilExam <= 14 ? "timed" : "focused";
  const examLabel = answers.exam === "Citizenship Tests" ? "citizenship test" : answers.exam;

  return [
    { day: "Day 1", task: `Review your ${answers.mainWeakness.toLowerCase()} errors and write three correction rules for ${examLabel}.` },
    { day: "Day 2", task: `Drill ${weakAreas[0].name.toLowerCase()} with a ${pace} practice set and mark every repeated mistake.` },
    { day: "Day 3", task: `Complete one short ${answers.exam} task, then compare your answer against the ${answers.targetScore} target.` },
    { day: "Day 4", task: `Practice ${weakAreas[1].name.toLowerCase()} for ${answers.dailyStudyTime} and log missed patterns.` },
    { day: "Day 5", task: `Run a mixed review set and pause after each error to label the cause, not just the answer.` },
    { day: "Day 6", task: `Reattempt the weakest task type and aim for cleaner execution under exam timing.` },
    { day: "Day 7", task: "Take a mini diagnostic and update your next recommended focus area before adding more full tests." },
  ];
}

function buildMistakePatterns(mainWeakness: string): MistakePattern[] {
  const primary = weaknessAreaMap[mainWeakness]?.[0] ?? "Question strategy";

  return [
    {
      title: `${primary} repeats`,
      description: `Your self-assessment points to ${mainWeakness.toLowerCase()} as the first pattern to isolate.`,
    },
    {
      title: "Practice without review",
      description: "More questions will help less until each error is tagged and corrected.",
    },
    {
      title: "Target mismatch",
      description: "Your work needs to be checked against the selected target, not only against completion.",
    },
  ];
}

export function generatePersonalisedResults(answers: DiagnosticAnswers): PersonalisedResults {
  const daysUntilExam = getDaysUntilExam(answers.examDate);
  const diagnosticSignal = buildDiagnosticSignals(answers);
  const readinessScore = clampScore(
    getBaseReadiness(answers.currentLevel) +
      getStudyTimeAdjustment(answers.dailyStudyTime) +
      getTargetDifficultyAdjustment(answers.targetScore) +
      getUrgencyAdjustment(daysUntilExam) +
      diagnosticSignal.readinessAdjustment,
  );
  const passProbability = clampScore(readinessScore - 7 + (answers.currentLevel === "Near target" ? 6 : 0) - diagnosticSignal.riskCounts.confidence * 3);
  const weakestAreas = buildWeakAreas(answers.exam, answers.mainWeakness, readinessScore, diagnosticSignal.weakAreaHits);
  const scoreGap = buildGapAnalysis(answers, readinessScore, daysUntilExam);
  const studyFocusAllocation = buildStudyFocusAllocation(answers, weakestAreas);
  const riskFlags = buildRiskFlags(answers, readinessScore, daysUntilExam, diagnosticSignal);
  const bookingRecommendation = buildBookingRecommendation(readinessScore, scoreGap.severity);
  const reportInput = buildReportInput(
    answers,
    scoreGap,
    weakestAreas,
    studyFocusAllocation,
    riskFlags,
    bookingRecommendation,
    daysUntilExam,
    diagnosticSignal.evidence,
  );
  buildExamReportPrompt(reportInput);
  const examReport = generateDeterministicExamReport(reportInput);
  const urgencyText = daysUntilExam <= 14 ? "Your exam date is close, so the plan prioritizes high-yield fixes over broad revision." : "You have enough runway to build accuracy before increasing full-test volume.";

  return {
    exam: answers.exam,
    targetScore: answers.targetScore,
    currentEstimatedLevel: scoreGap.currentEstimatedLevel,
    readinessScore,
    passProbability,
    readinessSummary: `${answers.exam} target ${answers.targetScore}: your current signal is strongest when study time is spent on ${answers.mainWeakness.toLowerCase()}. ${urgencyText}`,
    recommendedNextAction: `Start with ${weakestAreas[0].name.toLowerCase()} today, then retest a small ${answers.exam} task before moving to full practice tests.`,
    scoreGap,
    studyFocusAllocation,
    riskFlags,
    bookingRecommendation,
    reportInput,
    examReport,
    weakestAreas,
    studyPlan: buildStudyPlan(answers, weakestAreas, daysUntilExam),
    mistakePatterns: buildMistakePatterns(answers.mainWeakness),
  };
}
