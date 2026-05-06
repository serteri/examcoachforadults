export type DiagnosticQuestionType = "scale" | "multipleChoice" | "yesNo";

export type DiagnosticMappedRisk = "gap" | "time" | "skill" | "confidence" | "strategy";

export type DiagnosticQuestion = {
  id: string;
  question: string;
  type: DiagnosticQuestionType;
  options?: string[];
  mappedRisk: DiagnosticMappedRisk;
  mappedWeakArea?: string;
};

const scaleOptions = ["1", "2", "3", "4", "5"];
const yesNoOptions = ["Yes", "No"];

export const diagnosticQuestionsByExam: Record<string, DiagnosticQuestion[]> = {
  IELTS: [
    { id: "ielts-writing-task2", question: "Can you write a Task 2 essay with a clear position, two developed ideas, and examples within 40 minutes?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Writing Task 2" },
    { id: "ielts-speaking-fluency", question: "When speaking, do you lose fluency when you need to give reasons or examples?", type: "yesNo", options: yesNoOptions, mappedRisk: "confidence", mappedWeakArea: "Speaking Fluency" },
    { id: "ielts-reading-timing", question: "Which reading task costs you the most time?", type: "multipleChoice", options: ["Matching headings", "True/False/Not Given", "Paragraph detail", "I usually finish on time"], mappedRisk: "time", mappedWeakArea: "Reading Timing" },
    { id: "ielts-listening-accuracy", question: "How often do you lose listening marks on numbers, names, plurals, or distractors?", type: "multipleChoice", options: ["Often", "Sometimes", "Rarely", "Not sure"], mappedRisk: "skill", mappedWeakArea: "Listening Accuracy" },
    { id: "ielts-strategy", question: "Do you review IELTS mistakes by band criteria, not just by correct answer?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "Writing Task 2" },
  ],
  PTE: [
    { id: "pte-read-aloud", question: "Can you complete Read Aloud with stable pace, clear endings, and no restarts?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Read Aloud" },
    { id: "pte-repeat-sentence", question: "How often do Repeat Sentence answers break after the first phrase?", type: "multipleChoice", options: ["Often", "Sometimes", "Rarely", "Not sure"], mappedRisk: "skill", mappedWeakArea: "Repeat Sentence" },
    { id: "pte-essay", question: "Do your essays use a fixed structure with a clear claim, reason, evidence, and consequence?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "Essay Structure" },
    { id: "pte-fill-blanks", question: "How often do Listening Fill Blanks errors come from spelling rather than understanding?", type: "multipleChoice", options: ["Often", "Sometimes", "Rarely", "Not sure"], mappedRisk: "skill", mappedWeakArea: "Listening Fill Blanks" },
    { id: "pte-confidence", question: "How confident are you that the microphone tasks reflect your real speaking level?", type: "scale", options: scaleOptions, mappedRisk: "confidence", mappedWeakArea: "Read Aloud" },
  ],
  TOEFL: [
    { id: "toefl-integrated-writing", question: "Can you write integrated responses using only source-supported points?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Integrated Writing" },
    { id: "toefl-speaking", question: "Do your speaking answers include a claim, support, and closing sentence?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "Speaking Structure" },
    { id: "toefl-listening", question: "What do your notes miss most often?", type: "multipleChoice", options: ["Purpose", "Attitude", "Contrast", "Facts", "Not sure"], mappedRisk: "skill", mappedWeakArea: "Listening Notes" },
    { id: "toefl-reading", question: "How often do inference questions feel like two options could be correct?", type: "multipleChoice", options: ["Often", "Sometimes", "Rarely", "Not sure"], mappedRisk: "gap", mappedWeakArea: "Reading Inference" },
    { id: "toefl-timing", question: "Do you finish each TOEFL section without rushing the final questions?", type: "yesNo", options: yesNoOptions, mappedRisk: "time", mappedWeakArea: "Reading Inference" },
  ],
  OET: [
    { id: "oet-letter-purpose", question: "Can you make the reader, purpose, and urgency clear in the first paragraph?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Referral Letter Purpose" },
    { id: "oet-roleplay", question: "Do your roleplays handle patient concerns while still giving clear clinical advice?", type: "yesNo", options: yesNoOptions, mappedRisk: "confidence", mappedWeakArea: "Roleplay Communication" },
    { id: "oet-listening", question: "Which clinical listening detail do you miss most?", type: "multipleChoice", options: ["Medication", "Symptoms", "Timeline", "Numbers", "Not sure"], mappedRisk: "skill", mappedWeakArea: "Clinical Listening" },
    { id: "oet-reading", question: "How often do Reading Part C questions require guessing between two close options?", type: "multipleChoice", options: ["Often", "Sometimes", "Rarely", "Not sure"], mappedRisk: "gap", mappedWeakArea: "Reading Part C" },
    { id: "oet-strategy", question: "Do you select case-note details based on the reader, not because they are available?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "Referral Letter Purpose" },
  ],
  NCLEX: [
    { id: "nclex-judgement", question: "Can you identify assessment cues before choosing an intervention?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Clinical Judgement" },
    { id: "nclex-pharm", question: "Which pharmacology issue costs you most?", type: "multipleChoice", options: ["Adverse effects", "Contraindications", "Nursing actions", "Drug classes", "Not sure"], mappedRisk: "skill", mappedWeakArea: "Pharmacology" },
    { id: "nclex-priority", question: "Do you consistently separate expected, urgent, and unstable findings?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "Prioritisation" },
    { id: "nclex-safety", question: "How confident are you on safety and infection-control decisions?", type: "scale", options: scaleOptions, mappedRisk: "confidence", mappedWeakArea: "Safety" },
    { id: "nclex-time", question: "Do long case items slow you down enough to affect later questions?", type: "yesNo", options: yesNoOptions, mappedRisk: "time", mappedWeakArea: "Clinical Judgement" },
  ],
  CPA: [
    { id: "cpa-reporting", question: "Can you apply recognition and measurement rules to scenarios without checking notes?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Financial Reporting" },
    { id: "cpa-audit", question: "Do you know why an audit procedure is used, not just its name?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "Audit Evidence" },
    { id: "cpa-tax", question: "Which tax issue creates the most misses?", type: "multipleChoice", options: ["Thresholds", "Exceptions", "Timing", "Classification", "Not sure"], mappedRisk: "skill", mappedWeakArea: "Tax Rules" },
    { id: "cpa-ethics", question: "How confident are you identifying independence or conflict issues in scenarios?", type: "scale", options: scaleOptions, mappedRisk: "confidence", mappedWeakArea: "Ethics Scenarios" },
    { id: "cpa-time", question: "Do calculation-heavy questions force you to rush later items?", type: "yesNo", options: yesNoOptions, mappedRisk: "time", mappedWeakArea: "Financial Reporting" },
  ],
  CFA: [
    { id: "cfa-ethics", question: "Can you name the ethics standard before choosing an answer?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Ethics Standards" },
    { id: "cfa-quant", question: "Do formula questions fail because you forget inputs or because you misread what they mean?", type: "multipleChoice", options: ["Forget inputs", "Misread meaning", "Both", "Rarely fail"], mappedRisk: "skill", mappedWeakArea: "Quant Formulas" },
    { id: "cfa-fsa", question: "Can you explain what a ratio means after calculating it?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "FSA Ratios" },
    { id: "cfa-portfolio", question: "How confident are you linking risk assumptions to portfolio conclusions?", type: "scale", options: scaleOptions, mappedRisk: "confidence", mappedWeakArea: "Portfolio Concepts" },
    { id: "cfa-time", question: "Do item sets take long enough that you rush the final questions?", type: "yesNo", options: yesNoOptions, mappedRisk: "time", mappedWeakArea: "Quant Formulas" },
  ],
  GMAT: [
    { id: "gmat-quant-time", question: "Can you abandon a Quant question before it damages the section timing?", type: "scale", options: scaleOptions, mappedRisk: "time", mappedWeakArea: "Quant Timing" },
    { id: "gmat-ds", question: "Do you solve Data Sufficiency questions more than necessary?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "Data Sufficiency" },
    { id: "gmat-cr", question: "Can you identify conclusion, evidence, and assumption before looking at answer choices?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Critical Reasoning" },
    { id: "gmat-sc", question: "Which Sentence Correction error costs you most?", type: "multipleChoice", options: ["Meaning", "Modifiers", "Parallelism", "Verb agreement", "Not sure"], mappedRisk: "skill", mappedWeakArea: "Sentence Correction" },
    { id: "gmat-confidence", question: "How confident are you when the first few questions feel harder than expected?", type: "scale", options: scaleOptions, mappedRisk: "confidence", mappedWeakArea: "Quant Timing" },
  ],
  GRE: [
    { id: "gre-text", question: "Can you prove text-completion answers from sentence clues, not vocabulary instinct?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Text Completion" },
    { id: "gre-reading", question: "How often do inference questions feel ambiguous?", type: "multipleChoice", options: ["Often", "Sometimes", "Rarely", "Not sure"], mappedRisk: "gap", mappedWeakArea: "Reading Inference" },
    { id: "gre-quant", question: "Do quant misses come from setup more than calculation?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "Quant Setup" },
    { id: "gre-essay", question: "Can you outline an Issue Essay with two specific examples in five minutes?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Issue Essay" },
    { id: "gre-time", question: "Do you finish Quant with enough time to check setup errors?", type: "yesNo", options: yesNoOptions, mappedRisk: "time", mappedWeakArea: "Quant Setup" },
  ],
  "Citizenship Tests": [
    { id: "cit-civics", question: "Can you recall civics facts without seeing the answer options first?", type: "scale", options: scaleOptions, mappedRisk: "skill", mappedWeakArea: "Civics Recall" },
    { id: "cit-history", question: "Which fact type do you confuse most?", type: "multipleChoice", options: ["Dates", "People", "Institutions", "Responsibilities", "Not sure"], mappedRisk: "gap", mappedWeakArea: "History Facts" },
    { id: "cit-government", question: "Can you separate government roles and responsibilities clearly?", type: "yesNo", options: yesNoOptions, mappedRisk: "strategy", mappedWeakArea: "Government Structure" },
    { id: "cit-wording", question: "Do you lose marks because of wording like not, except, who, or when?", type: "yesNo", options: yesNoOptions, mappedRisk: "skill", mappedWeakArea: "Question Wording" },
    { id: "cit-confidence", question: "How confident are you on fresh questions you have not memorised before?", type: "scale", options: scaleOptions, mappedRisk: "confidence", mappedWeakArea: "Civics Recall" },
  ],
};

export function getDiagnosticQuestions(exam: string) {
  return diagnosticQuestionsByExam[exam] ?? diagnosticQuestionsByExam.IELTS;
}
