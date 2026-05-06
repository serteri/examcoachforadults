export type ExamStatus = "MVP focus" | "Available soon";

export type Exam = {
  name: string;
  category: string;
  targetUser: string;
  painPoint: string;
  status: ExamStatus;
};

export const exams: Exam[] = [
  {
    name: "IELTS",
    category: "Language exam",
    targetUser: "Adults applying for study, work, registration, or migration pathways.",
    painPoint: "Repeated attempts without knowing which writing, speaking, reading, or listening gaps are costing bands.",
    status: "MVP focus",
  },
  {
    name: "PTE",
    category: "Language exam",
    targetUser: "Candidates who need a computer-delivered English score for global mobility or study.",
    painPoint: "Unclear scoring patterns across fluency, pronunciation, grammar, and integrated tasks.",
    status: "MVP focus",
  },
  {
    name: "TOEFL",
    category: "Language exam",
    targetUser: "University and professional applicants needing academic English evidence.",
    painPoint: "Difficulty translating practice into targeted score gains across integrated skills.",
    status: "Available soon",
  },
  {
    name: "OET",
    category: "Healthcare language exam",
    targetUser: "Healthcare professionals preparing for registration or employment requirements.",
    painPoint: "Profession-specific writing and speaking tasks need precise, exam-aligned feedback.",
    status: "Available soon",
  },
  {
    name: "NCLEX",
    category: "Professional exam",
    targetUser: "Nursing candidates preparing for licensing requirements.",
    painPoint: "Broad content review can hide weak clinical judgment and question-strategy patterns.",
    status: "Available soon",
  },
  {
    name: "CPA",
    category: "Professional exam",
    targetUser: "Accounting professionals balancing exam preparation with work.",
    painPoint: "Large syllabi make it hard to identify the highest-risk topics before exam day.",
    status: "Available soon",
  },
  {
    name: "CFA",
    category: "Professional exam",
    targetUser: "Finance professionals preparing for demanding staged assessments.",
    painPoint: "Candidates need topic-level readiness signals across dense, cumulative material.",
    status: "Available soon",
  },
  {
    name: "GMAT",
    category: "University entrance exam",
    targetUser: "Business school applicants seeking targeted preparation.",
    painPoint: "Practice volume often outpaces analysis of reasoning errors and timing decisions.",
    status: "Available soon",
  },
  {
    name: "GRE",
    category: "University entrance exam",
    targetUser: "Graduate school applicants preparing around work and deadlines.",
    painPoint: "Verbal, quant, and writing gaps require different fixes, not one generic plan.",
    status: "Available soon",
  },
  {
    name: "Citizenship Tests",
    category: "Migration and civic exam",
    targetUser: "Applicants preparing for citizenship knowledge assessments in different countries.",
    painPoint: "Learners need structured practice without legal or immigration advice claims.",
    status: "Available soon",
  },
];
