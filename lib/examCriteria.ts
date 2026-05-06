export type ExamCriterion = {
  sections: string[];
  commonFailurePatterns: string[];
  scoreInterpretation: string;
  recommendedWeakAreaLabels: string[];
  examSpecificRiskFlags: string[];
  repairLanguage: string[];
};

export const examCriteria: Record<string, ExamCriterion> = {
  IELTS: {
    sections: ["Listening", "Reading", "Writing Task 1", "Writing Task 2", "Speaking"],
    commonFailurePatterns: [
      "Writing answers address the topic but do not fully answer the task.",
      "Speaking fluency drops when answers need examples or contrast.",
      "Reading timing collapses on matching headings and true/false/not given questions.",
      "Listening errors cluster around distractors, plurals, names, and numbers.",
    ],
    scoreInterpretation:
      "IELTS bands move when performance is consistent across criteria, not when one answer looks strong in isolation.",
    recommendedWeakAreaLabels: ["Writing Task 2", "Speaking Fluency", "Listening Accuracy", "Reading Timing"],
    examSpecificRiskFlags: [
      "IELTS writing can cap your band if task response is weak, even with good grammar.",
      "Speaking answers that sound fluent but lack structure still lose coherence marks.",
      "Reading timing errors can erase gains from stronger vocabulary.",
    ],
    repairLanguage: [
      "write one Task 2 plan with position, two main reasons, and specific examples",
      "record a Part 2 answer and mark pauses, repetition, and unsupported claims",
      "drill one listening section for distractors and exact-word traps",
      "complete one timed reading passage and log slow question types",
    ],
  },
  PTE: {
    sections: ["Speaking", "Writing", "Reading", "Listening", "Integrated tasks"],
    commonFailurePatterns: [
      "Read Aloud loses marks from unclear phrasing and unstable pace.",
      "Repeat Sentence fails because memory chunking breaks after the first clause.",
      "Essay Structure is present but too formulaic or underdeveloped.",
      "Listening Fill Blanks errors come from spelling and weak prediction before the audio.",
    ],
    scoreInterpretation:
      "PTE scores are heavily affected by repeated micro-errors in integrated tasks, pronunciation, fluency, and spelling.",
    recommendedWeakAreaLabels: ["Read Aloud", "Repeat Sentence", "Essay Structure", "Listening Fill Blanks"],
    examSpecificRiskFlags: [
      "PTE integrated tasks can damage more than one skill score at once.",
      "Speaking fluency drops are punished quickly because the scoring is machine-sensitive.",
      "Spelling errors in listening and writing can create avoidable score leakage.",
    ],
    repairLanguage: [
      "record ten Read Aloud items and check phrasing, pace, and endings",
      "drill Repeat Sentence in chunks of 3-5 words before full sentence attempts",
      "rewrite one essay with a fixed claim, reason, evidence, and consequence structure",
      "complete Fill Blanks audio and review spelling before checking meaning",
    ],
  },
  TOEFL: {
    sections: ["Reading", "Listening", "Speaking", "Writing"],
    commonFailurePatterns: [
      "Integrated writing misses source relationships rather than grammar alone.",
      "Speaking answers run out of structure before the final point.",
      "Listening notes capture facts but miss purpose, attitude, and contrast.",
      "Reading errors come from inference and function questions.",
    ],
    scoreInterpretation:
      "TOEFL score movement depends on integrated academic skills and whether answers use evidence from source material correctly.",
    recommendedWeakAreaLabels: ["Integrated Writing", "Speaking Structure", "Listening Notes", "Reading Inference"],
    examSpecificRiskFlags: [
      "TOEFL integrated tasks punish weak note selection, not just weak English.",
      "Speaking responses lose points when examples do not connect to the question.",
      "Reading inference errors usually repeat unless you review why the wrong option was attractive.",
    ],
    repairLanguage: [
      "summarise one lecture and mark claims, evidence, and contrast signals",
      "record two speaking answers with a claim, support, and closing sentence",
      "rewrite one integrated paragraph using only source-supported points",
      "drill inference questions and explain why each wrong option is wrong",
    ],
  },
  OET: {
    sections: ["Listening", "Reading", "Writing", "Speaking"],
    commonFailurePatterns: [
      "Writing includes clinical details but misses audience, purpose, or urgency.",
      "Speaking roleplays sound polite but do not manage the patient concern clearly.",
      "Reading Part C errors come from author attitude and implication questions.",
      "Listening misses specific clinical details under speed.",
    ],
    scoreInterpretation:
      "OET rewards healthcare communication that is clinically relevant, audience-aware, and task-specific.",
    recommendedWeakAreaLabels: ["Referral Letter Purpose", "Roleplay Communication", "Clinical Listening", "Reading Part C"],
    examSpecificRiskFlags: [
      "OET writing can fail when clinical details are accurate but poorly selected for the reader.",
      "Roleplay performance drops if empathy replaces clear clinical explanation.",
      "Reading Part C requires interpretation of attitude, not keyword matching.",
    ],
    repairLanguage: [
      "rewrite one referral letter opening with reader, purpose, and urgency clear",
      "record one roleplay and mark where patient concern was not handled",
      "drill clinical listening details and compare notes to transcript",
      "complete Reading Part C questions and label evidence lines",
    ],
  },
  NCLEX: {
    sections: ["Clinical judgement", "Management of care", "Safety", "Pharmacology", "Physiological adaptation"],
    commonFailurePatterns: [
      "Clinical Judgement errors come from jumping to interventions before assessment.",
      "Pharmacology misses focus on adverse effects, contraindications, and nursing actions.",
      "Prioritisation errors confuse urgent, expected, and unstable findings.",
      "Safety questions are missed when infection control and risk reduction cues are ignored.",
    ],
    scoreInterpretation:
      "NCLEX readiness is about clinical decision quality across scenarios, not memorising isolated facts.",
    recommendedWeakAreaLabels: ["Clinical Judgement", "Pharmacology", "Prioritisation", "Safety"],
    examSpecificRiskFlags: [
      "NCLEX punishes unsafe decisions even when content recall is decent.",
      "Prioritisation mistakes usually repeat until you use a consistent decision framework.",
      "Pharmacology gaps are dangerous when they affect adverse effect and safety choices.",
    ],
    repairLanguage: [
      "answer clinical judgement items and write the cue that proves the correct action",
      "drill pharmacology questions by adverse effect, contraindication, and nursing action",
      "sort prioritisation items into unstable, expected, and urgent categories",
      "review safety questions and identify the risk-reduction cue",
    ],
  },
  CPA: {
    sections: ["Financial reporting", "Audit", "Tax", "Business law", "Ethics"],
    commonFailurePatterns: [
      "Financial reporting mistakes come from applying rules without checking recognition and measurement conditions.",
      "Audit errors confuse evidence quality, risk assessment, and procedure purpose.",
      "Tax questions are missed when thresholds and exceptions are not separated.",
      "Ethics answers fail when independence or conflict issues are recognised too late.",
    ],
    scoreInterpretation:
      "CPA performance improves when rules are applied to scenarios, not just recalled from notes.",
    recommendedWeakAreaLabels: ["Financial Reporting", "Audit Evidence", "Tax Rules", "Ethics Scenarios"],
    examSpecificRiskFlags: [
      "CPA scenario questions punish shallow rule recall.",
      "Audit evidence questions require purpose, not just procedure names.",
      "Tax exceptions can erase marks if you revise only the general rule.",
    ],
    repairLanguage: [
      "complete scenario questions and state the rule, condition, and exception",
      "drill audit evidence items and write the procedure purpose",
      "build a tax exception table from missed questions",
      "answer ethics scenarios and identify the conflict trigger",
    ],
  },
  CFA: {
    sections: ["Ethics", "Quant", "Economics", "Financial statement analysis", "Portfolio management"],
    commonFailurePatterns: [
      "Ethics errors come from recognising the topic but missing the standard being tested.",
      "Quant mistakes happen when formulas are memorised without interpreting inputs.",
      "Financial statement analysis errors come from ratio meaning, not arithmetic alone.",
      "Portfolio questions fail when risk and return assumptions are not connected.",
    ],
    scoreInterpretation:
      "CFA readiness depends on applying concepts under pressure across item sets and avoiding ethics leakage.",
    recommendedWeakAreaLabels: ["Ethics Standards", "Quant Formulas", "FSA Ratios", "Portfolio Concepts"],
    examSpecificRiskFlags: [
      "CFA ethics can pull down the result if scenarios are reviewed too casually.",
      "Formula memory is weak if you cannot explain what the input means.",
      "FSA ratio questions punish arithmetic without interpretation.",
    ],
    repairLanguage: [
      "answer ethics vignettes and name the standard before choosing an option",
      "redo quant misses by writing formula, input meaning, and decision",
      "drill FSA ratio interpretation from item sets",
      "review portfolio questions by linking risk assumption to conclusion",
    ],
  },
  GMAT: {
    sections: ["Quant", "Verbal", "Data Insights"],
    commonFailurePatterns: [
      "Quant Timing errors come from staying too long on low-return questions.",
      "Data Sufficiency mistakes happen when candidates solve more than needed.",
      "Critical Reasoning errors come from missing conclusion, evidence, or assumption.",
      "Sentence Correction misses meaning and logic while chasing grammar rules.",
    ],
    scoreInterpretation:
      "GMAT gains come from decision quality, timing discipline, and recognising question traps quickly.",
    recommendedWeakAreaLabels: ["Quant Timing", "Data Sufficiency", "Critical Reasoning", "Sentence Correction"],
    examSpecificRiskFlags: [
      "GMAT timing mistakes are score killers because one stubborn question can damage the whole section.",
      "Data Sufficiency punishes over-solving and assumption leakage.",
      "Critical Reasoning misses usually come from not naming the conclusion first.",
    ],
    repairLanguage: [
      "do a timed Quant set and force a decision at the two-minute mark",
      "drill Data Sufficiency without solving fully unless necessary",
      "mark conclusion, evidence, and assumption in Critical Reasoning items",
      "review Sentence Correction by meaning before grammar",
    ],
  },
  GRE: {
    sections: ["Verbal reasoning", "Quant reasoning", "Analytical writing"],
    commonFailurePatterns: [
      "Text completion errors come from choosing words by tone without sentence logic.",
      "Reading comprehension misses inference and function questions.",
      "Quant errors come from setup, not just calculation.",
      "Analytical writing loses force when examples are vague.",
    ],
    scoreInterpretation:
      "GRE improvement requires precise reasoning and error review across verbal logic, quant setup, and writing argument control.",
    recommendedWeakAreaLabels: ["Text Completion", "Reading Inference", "Quant Setup", "Issue Essay"],
    examSpecificRiskFlags: [
      "GRE verbal traps punish vocabulary guesses without sentence logic.",
      "Quant setup errors repeat if you only check the final calculation.",
      "Issue essays need specific examples, not broad claims.",
    ],
    repairLanguage: [
      "complete text completion items and write the clue that proves the word",
      "drill inference questions and identify the exact evidence sentence",
      "redo quant misses by writing the setup before calculating",
      "outline one Issue essay with two specific examples",
    ],
  },
  "Citizenship Tests": {
    sections: ["Civics knowledge", "History", "Government", "Rights and responsibilities", "Test procedure"],
    commonFailurePatterns: [
      "Facts are memorised but confused across institutions, dates, and responsibilities.",
      "Practice focuses on easy recall while weak categories remain untouched.",
      "Applicants rush questions and miss wording such as not, except, or who.",
      "Mock scores are inflated by repeating the same question bank.",
    ],
    scoreInterpretation:
      "Citizenship test readiness depends on reliable recall across categories and careful reading of question wording.",
    recommendedWeakAreaLabels: ["Civics Recall", "History Facts", "Government Structure", "Question Wording"],
    examSpecificRiskFlags: [
      "Repeating the same question bank can hide weak recall.",
      "Government structure errors repeat if roles and responsibilities are not separated.",
      "Question wording mistakes can cost easy marks even when content knowledge is adequate.",
    ],
    repairLanguage: [
      "sort missed questions by civics, history, government, or rights",
      "create a one-page table of institutions and responsibilities",
      "redo wrong questions with wording traps highlighted",
      "take a fresh mixed quiz rather than repeating memorised items",
    ],
  },
};

export function getExamCriteria(exam: string) {
  return examCriteria[exam] ?? examCriteria.IELTS;
}

export function getExamWeakAreaLabels(exam: string) {
  return getExamCriteria(exam).recommendedWeakAreaLabels;
}
