import { Question, QuestionCategory, QuestionDifficulty } from "@/types";

interface Seed {
  prompt: string;
  category: QuestionCategory;
  difficulty: QuestionDifficulty;
  tags: string[];
}

const seeds: Seed[] = [
  {
    prompt: "Tell me about a time you disagreed with a teammate. How did you handle it?",
    category: "behavioral",
    difficulty: "beginner",
    tags: ["conflict", "teamwork"],
  },
  {
    prompt: "Describe a project where you had to meet a tight deadline.",
    category: "behavioral",
    difficulty: "intermediate",
    tags: ["time-management"],
  },
  {
    prompt: "What is the difference between let, const, and var in JavaScript?",
    category: "technical",
    difficulty: "beginner",
    tags: ["javascript"],
  },
  {
    prompt: "Explain how React's virtual DOM reconciliation works.",
    category: "technical",
    difficulty: "intermediate",
    tags: ["react", "javascript"],
  },
  {
    prompt: "How would you optimize a slow-rendering FlashList with thousands of items?",
    category: "technical",
    difficulty: "advanced",
    tags: ["react-native", "performance"],
  },
  {
    prompt: "Design a URL shortening service like bit.ly.",
    category: "system-design",
    difficulty: "advanced",
    tags: ["scalability", "databases"],
  },
  {
    prompt: "How would you design the backend for a chat application?",
    category: "system-design",
    difficulty: "advanced",
    tags: ["websockets", "scalability"],
  },
  {
    prompt: "Describe your approach to caching in a high-traffic API.",
    category: "system-design",
    difficulty: "intermediate",
    tags: ["caching", "apis"],
  },
  {
    prompt: "Tell me about a time you had to lead a team through a difficult change.",
    category: "leadership",
    difficulty: "advanced",
    tags: ["change-management"],
  },
  {
    prompt: "How do you handle underperforming team members?",
    category: "leadership",
    difficulty: "intermediate",
    tags: ["management"],
  },
  {
    prompt: "How would you prioritize features for a new product launch?",
    category: "product",
    difficulty: "intermediate",
    tags: ["prioritization", "roadmap"],
  },
  {
    prompt: "Walk me through how you would validate a new product idea.",
    category: "product",
    difficulty: "beginner",
    tags: ["research"],
  },
  {
    prompt: "Why do you want to work here?",
    category: "hr-general",
    difficulty: "beginner",
    tags: ["motivation"],
  },
  {
    prompt: "Where do you see yourself in five years?",
    category: "hr-general",
    difficulty: "beginner",
    tags: ["career-goals"],
  },
  {
    prompt: "What is your greatest weakness?",
    category: "hr-general",
    difficulty: "beginner",
    tags: ["self-assessment"],
  },
  {
    prompt: "Tell me about a time you failed and what you learned from it.",
    category: "behavioral",
    difficulty: "intermediate",
    tags: ["growth"],
  },
  {
    prompt: "Explain the CAP theorem and its real-world implications.",
    category: "system-design",
    difficulty: "advanced",
    tags: ["distributed-systems"],
  },
  {
    prompt: "What's the difference between SQL and NoSQL databases?",
    category: "technical",
    difficulty: "beginner",
    tags: ["databases"],
  },
  {
    prompt: "How do you communicate technical trade-offs to non-technical stakeholders?",
    category: "leadership",
    difficulty: "intermediate",
    tags: ["communication"],
  },
  {
    prompt: "Describe how you'd measure the success of a new feature.",
    category: "product",
    difficulty: "advanced",
    tags: ["metrics", "analytics"],
  },
];

export const mockQuestions: Question[] = seeds.map((seed, index) => ({
  id: `q_${index + 1}`,
  prompt: seed.prompt,
  category: seed.category,
  difficulty: seed.difficulty,
  tags: seed.tags,
  hints: [
    "Use the STAR method: Situation, Task, Action, Result.",
    "Keep your answer under two minutes.",
    "Quantify the impact wherever possible.",
  ],
  modelAnswer:
    "A strong answer clearly sets up the context, explains the specific actions you took, and closes with a measurable outcome or lesson learned.",
  estimatedSeconds: 120,
  isBookmarked: index % 5 === 0,
  relatedQuestionIds: seeds
    .map((_, i) => `q_${i + 1}`)
    .filter((id, i) => seeds[i].category === seed.category && id !== `q_${index + 1}`)
    .slice(0, 3),
}));
