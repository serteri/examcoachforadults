export type FocusAllocationInput = {
  area: string;
  percentage: number;
};

export type ExamReportInput = {
  exam: string;
  currentScore: string;
  targetScore: string;
  daysLeft: number;
  dailyStudy: number;
  weakArea: string;
  confidence: number;
  gapRisk: string;
  timeRisk: string;
  skillRisk: string;
  topRisks: string[];
  diagnosticEvidence: string[];
  recommendedFocusAllocation: FocusAllocationInput[];
  readinessVerdict: string;
};

export function assertNoPlaceholders(prompt: string) {
  if (/{{.*?}}/.test(prompt)) {
    throw new Error("Report prompt contains unresolved placeholder variables.");
  }
}

function listValues(values: string[]) {
  return values.length > 0 ? values.join("; ") : "No specific risks provided";
}

function listFocusAllocation(values: FocusAllocationInput[]) {
  if (values.length === 0) {
    return "No focus allocation provided";
  }

  return values.map((item) => `${item.area}: ${item.percentage}%`).join("; ");
}

export function buildExamReportPrompt(input: ExamReportInput): string {
  const prompt = `You are generating a premium exam readiness report.

User data:
- Exam: ${input.exam}
- Current score: ${input.currentScore}
- Target score: ${input.targetScore}
- Days until exam: ${input.daysLeft}
- Daily study time in minutes: ${input.dailyStudy}
- Weakest area: ${input.weakArea}
- Confidence level from 1 to 5: ${input.confidence}
- Gap risk: ${input.gapRisk}
- Time risk: ${input.timeRisk}
- Skill risk: ${input.skillRisk}
- Top risks: ${listValues(input.topRisks)}
- Diagnostic evidence: ${listValues(input.diagnosticEvidence)}
- Recommended focus allocation: ${listFocusAllocation(input.recommendedFocusAllocation)}
- Readiness verdict: ${input.readinessVerdict}

Generate a direct, practical assessment with these sections:
1. Score Gap Reality
2. Top 3 Reasons for Failure
3. Risk Flags
4. 7-Day Plan
5. Final Readiness Verdict

Do not motivate the user. Diagnose why they are not passing. Be blunt, specific, and practical.`;

  assertNoPlaceholders(prompt);

  return prompt;
}
