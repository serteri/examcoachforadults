import { getDiagnosticQuestions } from "@/lib/diagnosticQuestions";
import { getExamWeakAreaLabels } from "@/lib/examCriteria";

export const diagnosticStorageKey = "scorepath-ai-diagnostic";

export type DiagnosticQuestionAnswer = {
  questionId: string;
  answer: string;
};

export type DiagnosticAnswers = {
  exam: string;
  targetScore: string;
  currentLevel: string;
  dailyStudyTime: string;
  examDate: string;
  mainWeakness: string;
  diagnosticResponses: DiagnosticQuestionAnswer[];
  submittedAt: string;
};

export type DiagnosticFormValues = Omit<DiagnosticAnswers, "submittedAt">;

export type DiagnosticFormErrors = Partial<Record<keyof DiagnosticFormValues | "diagnosticResponses", string>>;

export const targetScoresByExam: Record<string, string[]> = {
  IELTS: ["Band 6.5", "Band 7.0", "Band 7.5", "Band 8.0"],
  PTE: ["Score 65", "Score 73", "Score 79", "Score 84"],
  TOEFL: ["Score 90", "Score 100", "Score 110"],
  OET: ["Grade B", "Grade A"],
  NCLEX: ["Pass threshold"],
  CPA: ["Pass threshold", "75+"],
  CFA: ["Pass threshold", "70% practice benchmark"],
  GMAT: ["650", "700", "740+"],
  GRE: ["310", "320", "330+"],
  "Citizenship Tests": ["Pass threshold", "High confidence pass"],
};

export const currentLevels = ["Beginner", "Below target", "Near target", "Previously failed", "Not sure"];

export const studyTimes = ["30 minutes", "45 minutes", "60 minutes", "90+ minutes"];

export const weaknessOptions = [
  "Writing",
  "Speaking",
  "Reading",
  "Listening",
  "Timing",
  "Question strategy",
  "Content knowledge",
  "Test anxiety",
];

export function getWeaknessOptions(exam: string) {
  return getExamWeakAreaLabels(exam);
}

export function getTargetScores(exam: string) {
  return targetScoresByExam[exam] ?? ["Pass threshold"];
}

export function validateDiagnosticForm(values: DiagnosticFormValues) {
  const errors: DiagnosticFormErrors = {};

  if (!values.exam) {
    errors.exam = "Choose an exam.";
  }

  if (!values.targetScore) {
    errors.targetScore = "Choose a target score.";
  }

  if (!values.currentLevel) {
    errors.currentLevel = "Choose your current level.";
  }

  if (!values.dailyStudyTime) {
    errors.dailyStudyTime = "Choose your daily study time.";
  }

  if (!values.examDate) {
    errors.examDate = "Add your planned exam date.";
  } else {
    const selectedDate = new Date(`${values.examDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(selectedDate.getTime())) {
      errors.examDate = "Use a valid exam date.";
    } else if (selectedDate < today) {
      errors.examDate = "Choose today or a future date.";
    }
  }

  if (!values.mainWeakness) {
    errors.mainWeakness = "Choose the weakness that feels most urgent.";
  }

  const questions = getDiagnosticQuestions(values.exam);
  const answeredQuestionIds = new Set(values.diagnosticResponses.map((response) => response.questionId));

  if (questions.some((question) => !answeredQuestionIds.has(question.id))) {
    errors.diagnosticResponses = "Answer all 5 diagnostic questions.";
  }

  return errors;
}

export function hasDiagnosticErrors(errors: DiagnosticFormErrors) {
  return Object.keys(errors).length > 0;
}

export function readStoredDiagnostic(): DiagnosticAnswers | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(diagnosticStorageKey);

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<DiagnosticAnswers>;

    if (
      typeof parsed.exam === "string" &&
      typeof parsed.targetScore === "string" &&
      typeof parsed.currentLevel === "string" &&
      typeof parsed.dailyStudyTime === "string" &&
      typeof parsed.examDate === "string" &&
      typeof parsed.mainWeakness === "string" &&
      Array.isArray(parsed.diagnosticResponses) &&
      typeof parsed.submittedAt === "string"
    ) {
      return {
        ...parsed,
        diagnosticResponses: parsed.diagnosticResponses.filter(
          (response): response is DiagnosticQuestionAnswer =>
            typeof response === "object" &&
            response !== null &&
            typeof response.questionId === "string" &&
            typeof response.answer === "string",
        ),
      } as DiagnosticAnswers;
    }
  } catch {
    return null;
  }

  return null;
}

export function saveDiagnostic(values: DiagnosticFormValues) {
  const payload: DiagnosticAnswers = {
    ...values,
    submittedAt: new Date().toISOString(),
  };

  window.localStorage.setItem(diagnosticStorageKey, JSON.stringify(payload));

  return payload;
}
