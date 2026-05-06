import { assertNoPlaceholders, type ExamReportInput } from "@/lib/reportPrompt";
import { getExamCriteria } from "@/lib/examCriteria";

export type FailureReason = {
  title: string;
  explanation: string;
  action: string;
};

export type GapReality = {
  heading: string;
  explanation: string;
};

export type RepairPlanDay = {
  day: string;
  tasks: string[];
};

export type ReadinessVerdictReport = {
  verdict: string;
  explanation: string;
};

export type ExamReadinessReport = {
  gapReality: GapReality;
  diagnosticEvidence: string[];
  failureReasons: FailureReason[];
  riskFlags: string[];
  sevenDayPlan: RepairPlanDay[];
  readinessVerdict: ReadinessVerdictReport;
  mistakePatterns: string[];
};

function safeText(value: string | undefined, fallback: string) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

function safeNumber(value: number | undefined, fallback: number) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function totalStudyHours(input: ExamReportInput) {
  const daysLeft = safeNumber(input.daysLeft, 0);
  const dailyStudy = safeNumber(input.dailyStudy, 0);

  return Math.round((daysLeft * dailyStudy) / 60);
}

function joinReportText(report: ExamReadinessReport) {
  return JSON.stringify(report);
}

function assertReportSafe(report: ExamReadinessReport) {
  assertNoPlaceholders(joinReportText(report));
}

function isHighTarget(targetScore: string) {
  return /8\.0|84|740|330|110|Grade A|High confidence/i.test(targetScore);
}

export function generateGapAnalysis(input: ExamReportInput): GapReality {
  const exam = safeText(input.exam, "the exam");
  const criteria = getExamCriteria(exam);
  const currentScore = safeText(input.currentScore, "current estimated level unavailable");
  const targetScore = safeText(input.targetScore, "target score unavailable");
  const daysLeft = safeNumber(input.daysLeft, 0);
  const dailyStudy = safeNumber(input.dailyStudy, 0);
  const hours = totalStudyHours(input);
  const gapRisk = safeText(input.gapRisk, "Unknown");

  return {
    heading: `${gapRisk} score gap: ${currentScore} to ${targetScore}`,
    explanation: `For ${exam}, this is not a small adjustment. You have ${daysLeft} days left and ${dailyStudy} minutes per day, which is about ${hours} total study hours. ${criteria.scoreInterpretation} If the gap risk is ${gapRisk.toLowerCase()}, those hours need to repair score-losing patterns in ${criteria.sections.slice(0, 3).join(", ")}, not add more general revision.`,
  };
}

export function generateThreeFailureReasons(input: ExamReportInput): FailureReason[] {
  const exam = safeText(input.exam, "the exam");
  const criteria = getExamCriteria(exam);
  const weakArea = safeText(input.weakArea, "your weakest area");
  const targetScore = safeText(input.targetScore, "your target score");
  const daysLeft = safeNumber(input.daysLeft, 0);
  const dailyStudy = safeNumber(input.dailyStudy, 0);
  const hours = totalStudyHours(input);

  return [
    {
      title: `${weakArea} is causing repeated score loss`,
      explanation: `${criteria.commonFailurePatterns[0]} Your selected blocker is ${weakArea.toLowerCase()}, so the issue is probably recurring across ${exam} tasks instead of appearing once or twice.`,
      action: `Spend the largest study block on ${weakArea.toLowerCase()} until the same ${exam} mistake stops appearing in timed work.`,
    },
    {
      title: `Your timeline gives you about ${hours} study hours`,
      explanation: `${daysLeft} days at ${dailyStudy} minutes per day is not enough for broad ${exam} coverage if the gap is still meaningful.`,
      action: `Stop rotating through ${criteria.sections.join(", ")}. Use each session to fix one named ${exam} error pattern and retest it immediately.`,
    },
    {
      title: `${targetScore} requires consistency, not one good attempt`,
      explanation: `${criteria.scoreInterpretation} A strong practice result does not matter if your average result is still below target.`,
      action: "Track the average of recent timed attempts and only count progress when the weak area improves twice in a row.",
    },
  ];
}

export function generateRiskFlags(input: ExamReportInput): string[] {
  const criteria = getExamCriteria(safeText(input.exam, "IELTS"));
  const flags: string[] = [];
  const daysLeft = safeNumber(input.daysLeft, 0);
  const dailyStudy = safeNumber(input.dailyStudy, 0);
  const hours = totalStudyHours(input);
  const weakArea = safeText(input.weakArea, "your weakest area");
  const confidence = safeNumber(input.confidence, 3);
  const targetScore = safeText(input.targetScore, "your target score");
  const gapRisk = safeText(input.gapRisk, "unknown");

  if (daysLeft <= 14 || dailyStudy <= 45) {
    flags.push(`You have ${daysLeft} days left and ${dailyStudy} minutes per day. That gives you about ${hours} total study hours, which is thin for a ${gapRisk.toLowerCase()} gap.`);
  }

  if (confidence <= 2) {
    flags.push(`Your confidence is ${confidence}/5. That usually means timed performance is unstable, especially when the exam task changes slightly.`);
  }

  if (isHighTarget(targetScore)) {
    flags.push(`${targetScore} is an ambitious target. Repeated mistakes in ${weakArea.toLowerCase()} will leave very little margin.`);
  }

  flags.push(`${weakArea} is the named weak area. If it stays unresolved, more full tests will mainly confirm the same ${safeText(input.exam, "exam")} problem.`);

  flags.push(...criteria.examSpecificRiskFlags.slice(0, 2));

  if (input.topRisks.length > 0) {
    flags.push(`Your strongest existing risk signal is: ${input.topRisks[0]}.`);
  }

  return flags.slice(0, 5);
}

export function generateSevenDayPlan(input: ExamReportInput): RepairPlanDay[] {
  const exam = safeText(input.exam, "the exam");
  const criteria = getExamCriteria(exam);
  const weakArea = safeText(input.weakArea, "the weakest area");
  const dailyStudy = safeNumber(input.dailyStudy, 45);
  const focus = input.recommendedFocusAllocation[0]?.area ?? weakArea;

  return [
    {
      day: "Day 1",
      tasks: [
        `Complete one timed ${weakArea.toLowerCase()} task for ${dailyStudy} minutes.`,
        `Use ${exam} criteria: ${criteria.sections.slice(0, 4).join(", ")}. Label every mistake as skill, timing, question reading, or careless execution.`,
        "Choose the single mistake pattern costing the most marks.",
      ],
    },
    {
      day: "Day 2",
      tasks: [
        `Redo the same task type and attack only the biggest ${focus.toLowerCase()} error.`,
        criteria.repairLanguage[0],
        "Write three correction rules and keep them beside you during review.",
      ],
    },
    {
      day: "Day 3",
      tasks: [
        `Run two short ${exam} drills focused on ${weakArea.toLowerCase()}, not a full mock test.`,
        criteria.repairLanguage[1],
        "Retest only the questions or responses you got wrong.",
      ],
    },
    {
      day: "Day 4",
      tasks: [
        `Complete one ${exam} task under strict timing.`,
        criteria.repairLanguage[2],
        "Compare the result against the target criteria and mark exactly where points were lost.",
      ],
    },
    {
      day: "Day 5",
      tasks: [
        `Spend 70% of the session fixing ${weakArea.toLowerCase()} and 30% on exam strategy.`,
        criteria.repairLanguage[3],
        "Build a five-item checklist of errors you are not allowed to repeat.",
      ],
    },
    {
      day: "Day 6",
      tasks: [
        `Run a mini ${exam} section, not a full exam.`,
        "Review only mistakes that would directly affect the target score.",
      ],
    },
    {
      day: "Day 7",
      tasks: [
        `Retest ${weakArea.toLowerCase()} under timing.`,
        "Compare the result with Day 1 and decide whether the main pattern has actually improved.",
      ],
    },
  ];
}

export function generateReadinessVerdict(input: ExamReportInput): ReadinessVerdictReport {
  const verdict = safeText(input.readinessVerdict, "Risky attempt");
  const gapRisk = safeText(input.gapRisk, "Unknown");
  const timeRisk = safeText(input.timeRisk, "Unknown");
  const skillRisk = safeText(input.skillRisk, "Unknown");

  return {
    verdict,
    explanation: `${verdict}. Gap risk is ${gapRisk}, time risk is ${timeRisk}, and skill risk is ${skillRisk}. This is a readiness estimate for planning, not a guarantee of the exam result.`,
  };
}

export function generateMistakePatterns(input: ExamReportInput): string[] {
  const criteria = getExamCriteria(safeText(input.exam, "IELTS"));
  const weakArea = safeText(input.weakArea, "the weakest area");

  return [
    ...criteria.commonFailurePatterns.slice(0, 3),
    `Repeating the same ${weakArea.toLowerCase()} mistake after review.`,
    `Completing ${weakArea.toLowerCase()} tasks without checking them against ${safeText(input.exam, "exam")} scoring criteria.`,
    "Using full practice tests to measure the problem instead of repairing it.",
  ].slice(0, 5);
}

export function generateDeterministicExamReport(input: ExamReportInput): ExamReadinessReport {
  const report: ExamReadinessReport = {
    gapReality: generateGapAnalysis(input),
    diagnosticEvidence: input.diagnosticEvidence.length > 0 ? input.diagnosticEvidence : ["No mini diagnostic evidence was available, so this report uses the basic setup only."],
    failureReasons: generateThreeFailureReasons(input),
    riskFlags: generateRiskFlags(input),
    sevenDayPlan: generateSevenDayPlan(input),
    readinessVerdict: generateReadinessVerdict(input),
    mistakePatterns: generateMistakePatterns(input),
  };

  assertReportSafe(report);

  return report;
}
