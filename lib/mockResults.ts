export type WeakArea = {
  name: string;
  score: number;
};

export type StudyPlanItem = {
  day: string;
  task: string;
};

export type MistakePattern = {
  title: string;
  description: string;
};

export const mockResults = {
  exam: "IELTS Academic",
  targetScore: "Overall 7.0",
  readinessScore: 64,
  passProbability: 58,
  readinessSummary:
    "You are close enough to improve quickly, but current writing and speaking patterns create risk against the target score.",
  recommendedNextAction:
    "Spend the next 7 days fixing writing task response and speaking answer structure before adding more full practice tests.",
  weakestAreas: [
    { name: "Writing task response", score: 48 },
    { name: "Speaking coherence", score: 54 },
    { name: "Listening detail accuracy", score: 61 },
    { name: "Reading time control", score: 66 },
  ] satisfies WeakArea[],
  studyPlan: [
    { day: "Day 1", task: "Rewrite two weak essays with stronger topic sentences and clearer support." },
    { day: "Day 2", task: "Drill speaking Part 2 answers using a beginning, detail, and reflection structure." },
    { day: "Day 3", task: "Review mistake bank patterns and create correction rules for grammar accuracy." },
    { day: "Day 4", task: "Complete one timed reading passage and analyze lost minutes by question type." },
    { day: "Day 5", task: "Practice listening detail extraction with transcript review after each attempt." },
    { day: "Day 6", task: "Complete one writing task and compare against the target band criteria." },
    { day: "Day 7", task: "Run a mini diagnostic and update the next recommended focus area." },
  ] satisfies StudyPlanItem[],
  mistakePatterns: [
    {
      title: "Unsupported claims",
      description: "Ideas are stated clearly but often lack examples or explanation.",
    },
    {
      title: "Overlong answers",
      description: "Speaking responses lose structure when answers continue past the main point.",
    },
    {
      title: "Detail misses",
      description: "Listening errors cluster around names, dates, and contrast words.",
    },
  ] satisfies MistakePattern[],
};
