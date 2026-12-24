const imageIds = [
  "image-01", "image-02", "image-03", "image-04", "image-05", "image-06", "image-07", "image-08",
  "image-09", "image-10", "image-11", "image-12", "image-13", "image-14", "image-15", "image-16",
] as const;

export type CaseStudyImage = {
  id: typeof imageIds[number];
  number: string;
  src: string | null;
  alt: string;
  caption: string;
};

// Fill in the corresponding entry for each study. Image 01 is also its cover.
const imageSlots = (): CaseStudyImage[] => imageIds.map((id) => {
  const number = id.slice(-2);
  return { id, number, src: null, alt: `Case study image ${number}`, caption: `Caption for image ${number}` };
});

export const caseStudyStages = [
  { name: "Context", description: "[Set the scene and explain what was at stake.]", first: 1, last: 2 },
  { name: "Research", description: "[Show what you learned and how it shaped the direction.]", first: 3, last: 5 },
  { name: "Flows & Structure", description: "[Explain how you organized the experience and why.]", first: 6, last: 8 },
  { name: "Design", description: "[Highlight the key decisions, iterations, and trade-offs.]", first: 9, last: 14 },
  { name: "Outcome", description: "[Show the final experience and what changed.]", first: 15, last: 16 },
] as const;

const placeholderDetails = () => ({
  tags: ["[Tag 1]", "[Tag 2]"],
  description: "[One line problem and outcome]",
  result: "[Key result]",
  subtitle: "[One-line case study subtitle]",
  summary: [
    ["Role", "[Your role]"],
    ["Team", "[Team members]"],
    ["Timeline", "[Project timeline]"],
    ["Tools", "[Tools used]"],
  ],
  // These numbers illustrate the count-up treatment; they are not project claims.
  metricsNote: "Example figures · replace with verified project results",
  metrics: [
    { value: 20, suffix: "%" as const, label: "[Primary outcome]" },
    { value: 30, suffix: "%" as const, label: "[Secondary outcome]" },
  ],
  problem: "[Explain the problem, who it affected, and why it mattered.]",
  outcome: "[Summarize the solution and what changed as a result.]",
  images: imageSlots(),
});

export const rtaDropOffReduction = 20;

export const caseStudies = [
  { id: "case-study-1", number: "01", title: "[Case Study 1 Title]", ...placeholderDetails(), result: `${rtaDropOffReduction}% lower checkout drop-off` },
  { id: "case-study-2", number: "02", title: "[Case Study 2 Title]", ...placeholderDetails() },
] as const;

export type CaseStudy = typeof caseStudies[number];
