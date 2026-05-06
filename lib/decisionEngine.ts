import type { ExamReportInput } from "@/lib/reportPrompt";

export type DecisionResult = {
  pteScore: number;
  ieltsScore: number;
  recommendedExam: "PTE" | "IELTS";
  reasons: string[];
};

function clampScore(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function riskPenalty(risk: string) {
  const penalties: Record<string, number> = {
    Low: 2,
    Medium: 7,
    High: 14,
    Critical: 22,
  };

  return penalties[risk] ?? 8;
}

function includesAny(value: string, terms: string[]) {
  const normalized = value.toLowerCase();

  return terms.some((term) => normalized.includes(term.toLowerCase()));
}

export function compareExams(input: ExamReportInput): DecisionResult {
  let pteScore = 78;
  let ieltsScore = 78;
  const reasons: string[] = [];
  const weakArea = input.weakArea;

  const sharedPenalty = riskPenalty(input.gapRisk) + riskPenalty(input.skillRisk) * 0.6;
  pteScore -= sharedPenalty;
  ieltsScore -= sharedPenalty;

  if (includesAny(weakArea, ["Speaking Fluency", "Read Aloud", "Repeat Sentence"])) {
    pteScore += 7;
    ieltsScore -= 4;
    reasons.push("Your speaking issue looks more controllable in PTE because machine-scored tasks can be drilled with tighter repetition.");
  }

  if (includesAny(weakArea, ["Writing Task 2", "Essay Structure", "Integrated Writing", "Issue Essay"])) {
    ieltsScore -= 9;
    pteScore -= 3;
    reasons.push("Writing structure weakness hurts IELTS more because Task 2 scoring can cap the band even when grammar is acceptable.");
  }

  if (input.confidence <= 2) {
    ieltsScore -= 8;
    pteScore -= 3;
    reasons.push(`Your confidence is ${input.confidence}/5, which is a bigger IELTS risk because live speaking and long written responses expose hesitation.`);
  }

  if (input.daysLeft <= 21 || input.timeRisk === "High" || input.timeRisk === "Critical") {
    pteScore += 6;
    ieltsScore -= 3;
    reasons.push(`You have ${input.daysLeft} days left, so PTE may be easier to repair quickly through narrower repeated task drills.`);
  }

  if (includesAny(weakArea, ["Listening Accuracy", "Listening Fill Blanks"])) {
    pteScore -= 5;
    ieltsScore -= 2;
    reasons.push("Listening accuracy remains a risk in both exams, but PTE integrated listening tasks can leak marks into multiple skill scores.");
  }

  if (includesAny(weakArea, ["Reading Timing"])) {
    ieltsScore -= 7;
    pteScore -= 3;
    reasons.push("Reading timing is more dangerous in IELTS because one slow passage can damage the whole reading band.");
  }

  if (reasons.length < 3) {
    reasons.push(`Your current weakest area is ${weakArea}, so the better exam is the one with the most predictable repair path for that task.`);
  }

  if (reasons.length < 3) {
    reasons.push(`Gap risk is ${input.gapRisk} and skill risk is ${input.skillRisk}, so the recommendation favors the exam with fewer open-ended scoring risks.`);
  }

  const finalPteScore = clampScore(pteScore);
  const finalIeltsScore = clampScore(ieltsScore);

  return {
    pteScore: finalPteScore,
    ieltsScore: finalIeltsScore,
    recommendedExam: finalPteScore >= finalIeltsScore ? "PTE" : "IELTS",
    reasons: reasons.slice(0, 3),
  };
}
