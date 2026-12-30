import questionsJson from "./questions.json";

export type DatasetId = "6+" | "8+";

export type Question = {
  id: string;
  dataset: DatasetId;
  reportId: string;
  company: string;
  role: string;
  city: string;
  experienceYears: string;
  publicationDate: string;
  round: string;
  category: string;
  topic: string;
  question: string;
  promptType: string;
  reportedRoundMinutes: string;
};

export const questions = questionsJson as Question[];

export const sections = [
  { id: "overview", label: "Overview" },
  { id: "audit", label: "Audit" },
  { id: "categories", label: "Categories" },
  { id: "rounds", label: "Rounds" },
  { id: "dsa", label: "DSA" },
  { id: "prep", label: "Prep" },
  { id: "roadmap", label: "Roadmap" },
  { id: "verdicts", label: "Verdicts" },
  { id: "explorer", label: "Explorer" },
] as const;

export const prepScenarios = [
  {
    scenario: "6+ → ₹40 LPA",
    js: 20,
    react: 30,
    design: 15,
    dsa: 15,
    ownership: 10,
    other: 10,
  },
  {
    scenario: "7+ → ₹50 LPA",
    js: 15,
    react: 25,
    design: 20,
    dsa: 12,
    ownership: 15,
    other: 13,
  },
  {
    scenario: "8+ → ₹60 LPA",
    js: 12,
    react: 20,
    design: 25,
    dsa: 10,
    ownership: 18,
    other: 15,
  },
  {
    scenario: "FAANG-style",
    js: 10,
    react: 15,
    design: 20,
    dsa: 25,
    ownership: 10,
    other: 20,
  },
] as const;

export const roiSkills = [
  "Frontend system design",
  "Production ownership of complex UIs",
  "Advanced JS + React internals",
  "Machine coding under time pressure",
  "Clear communication of decisions and impact",
] as const;

export const roadmap = [
  {
    year: "Year 1",
    focus: "JS + machine coding foundation + light DSA + first production ownership",
  },
  {
    year: "Year 2",
    focus: "System design depth + accessibility/performance + larger ownership",
  },
  {
    year: "Year 3",
    focus: "Architectural decisions + storytelling + senior differentiation",
  },
] as const;

export const verdicts = [
  {
    title: "Machine coding and JavaScript remain elimination filters",
    body: "Product-company loops still drop candidates who cannot implement UI under time pressure or explain JavaScript fundamentals. The 6+ set records machine coding as a named round in 5 of 30 questions. The 8+ set shows fewer machine-coding labels, but Cloudflare still includes an app-coding round on an existing React and TypeScript repository. Treat the small 8+ machine-coding share as a sampling artefact, not a reason to skip timed implementation.",
  },
  {
    title: "System design and production ownership separate senior offers",
    body: "As compensation moves toward ₹40–70+ LPA, frontend system design and ownership of complex production UIs become the differentiators. System design is 3 of 30 questions in the 6+ set and 9 of 45 in the 8+ set. Behavioural and experience prompts rise with it: 1 of 30 at 6+, 13 of 45 at 8+. Highest-ROI prep is frontend system design, then production ownership.",
  },
  {
    title: "DSA is real and secondary on pure frontend tracks",
    body: "Algorithms sit near 10% in both sets: 3 of 30 at 6+, and 5 of 45 at 8+ when Algorithms and Data manipulation are combined. DSA still appears, including Flipkart LRU cache and House Robber, Kotak sliding window, and Compass tree, BST, and graph work. For most pure frontend targets, 50–75 medium problems is sufficient. FAANG-style loops are the exception and take a larger DSA allocation.",
  },
  {
    title: "Treat every percentage as directional",
    body: "Both CSVs are small and biased. The 6+ file has 30 questions from 8 reports; experience years are missing; Flipkart and Razorpay supply 22 of 30 rows. The 8+ file has 45 questions from 4 reports, three of them from 2021, and Compass alone contributes 15 of 45. Use the comparison to set emphasis, not as a market census.",
  },
] as const;

const CATEGORY_BUCKETS: Record<string, string> = {
  JavaScript: "JavaScript",
  React: "React / UI",
  "UI coding": "React / UI",
  CSS: "CSS / Browser",
  Browser: "CSS / Browser",
  Rendering: "CSS / Browser",
  "System design": "System design",
  Algorithms: "DSA",
  "Data manipulation": "DSA",
  Behavioural: "Behavioural / experience",
  Experience: "Behavioural / experience",
  "Machine coding": "Machine coding",
  Performance: "Performance",
  Architecture: "Architecture / ownership",
  "Engineering practice": "Architecture / ownership",
};

const ROUND_FAMILIES_6: Record<string, string> = {
  "Machine coding": "Machine coding",
  DSA: "DSA / algorithms",
  "UI technical": "JS / UI technical",
  "Code discussion": "Code discussion / review",
  "Code review": "Code discussion / review",
  "Online assessment": "Screening / assessment",
  "Round 1": "Screening / assessment",
  "Product sense": "System design",
  Design: "System design",
  "Round 3": "System design",
  "Round 2": "JS / UI technical",
  Managerial: "Hiring manager / behavioural",
};

const ROUND_FAMILIES_8: Record<string, string> = {
  "System design": "System design",
  "Hiring manager": "Hiring manager / behavioural",
  "Orange Cloud": "Hiring manager / behavioural",
  "Technical 1": "JS / UI technical",
  "Technical 2": "JS / UI technical",
  "Karat screening": "Screening / assessment",
  "Technical discussion": "Code discussion / review",
  "Coding 1": "DSA / algorithms",
  "Coding 2": "DSA / algorithms",
  "Technical coding": "Machine coding",
  "App coding": "Machine coding",
  "Technical phone screen": "Screening / assessment",
};

export const categoryOrder = [
  "JavaScript",
  "React / UI",
  "CSS / Browser",
  "System design",
  "DSA",
  "Behavioural / experience",
  "Machine coding",
  "Performance",
  "Architecture / ownership",
  "Other",
] as const;

export const roundOrder = [
  "JS / UI technical",
  "Machine coding",
  "Code discussion / review",
  "Screening / assessment",
  "System design",
  "DSA / algorithms",
  "Hiring manager / behavioural",
] as const;

export function companyLabel(company: string) {
  return company.trim() ? company : "Unspecified";
}

export function questionsFor(dataset?: DatasetId) {
  return dataset ? questions.filter((q) => q.dataset === dataset) : questions;
}

function countBy(rows: Question[], key: (row: Question) => string) {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const label = key(row);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return counts;
}

export function categoryBucket(category: string) {
  return CATEGORY_BUCKETS[category] ?? "Other";
}

export function roundFamily(row: Question) {
  const map = row.dataset === "6+" ? ROUND_FAMILIES_6 : ROUND_FAMILIES_8;
  return map[row.round] ?? row.round;
}

export function shareRows(
  order: readonly string[],
  sixCounts: Map<string, number>,
  eightCounts: Map<string, number>,
  sixTotal: number,
  eightTotal: number,
) {
  return order.map((label) => {
    const six = sixCounts.get(label) ?? 0;
    const eight = eightCounts.get(label) ?? 0;
    return {
      label,
      six,
      eight,
      sixPct: sixTotal ? (six / sixTotal) * 100 : 0,
      eightPct: eightTotal ? (eight / eightTotal) * 100 : 0,
    };
  });
}

const six = questionsFor("6+");
const eight = questionsFor("8+");

export const audit = {
  six: {
    questions: six.length,
    reports: new Set(six.map((q) => q.reportId)).size,
    companies: new Set(six.map((q) => companyLabel(q.company))).size,
    namedCompanies: ["Flipkart", "Razorpay", "Swiggy", "Kotak Mahindra Bank"],
    missingExperience: six.every((q) => !q.experienceYears),
    topCompanies: [...countBy(six, (q) => companyLabel(q.company)).entries()].sort(
      (a, b) => b[1] - a[1],
    ),
  },
  eight: {
    questions: eight.length,
    reports: new Set(eight.map((q) => q.reportId)).size,
    companies: new Set(eight.map((q) => q.company)).size,
    namedCompanies: ["Rippling", "Compass", "Gojek", "Cloudflare"],
    dominantCompany: "Compass",
    dominantCount: eight.filter((q) => q.company === "Compass").length,
    topCompanies: [...countBy(eight, (q) => q.company).entries()].sort(
      (a, b) => b[1] - a[1],
    ),
  },
};

export const categoryComparison = shareRows(
  categoryOrder,
  countBy(six, (q) => categoryBucket(q.category)),
  countBy(eight, (q) => categoryBucket(q.category)),
  six.length,
  eight.length,
);

export const roundComparison = shareRows(
  roundOrder,
  countBy(six, roundFamily),
  countBy(eight, roundFamily),
  six.length,
  eight.length,
);

export const machineCodingSignal = {
  sixRounds: six.filter((q) => q.round === "Machine coding").length,
  eightCategory: eight.filter((q) => q.category === "Machine coding").length,
  eightRounds: eight.filter((q) =>
    ["Technical coding", "App coding"].includes(q.round),
  ).length,
};

export const dsaQuestions = questions.filter(
  (q) =>
    q.category === "Algorithms" ||
    q.category === "Data manipulation" ||
    q.round === "DSA",
);

export const dsaShare = {
  six: dsaQuestions.filter((q) => q.dataset === "6+").length,
  eight: dsaQuestions.filter((q) => q.dataset === "8+").length,
};

export function formatPct(value: number) {
  return `${value.toFixed(1)}%`;
}
