export type CaseStudyImage = {
  id: string;
  number: string;
  src: string | null;
  alt: string;
  caption: string;
};

export const docWriterImages: CaseStudyImage[] = [
  ["01-hero-screens", "DocWriter overview", "The connected experience from finding a document to reviewing a generated preview."],
  ["02-current-workflow-loop", "The current workflow", "Every discrepancy sent users back through review and variable verification."],
  ["03-information-architecture", "Information architecture", "The architecture mirrors the validation lifecycle: Document Library, Preview Configuration, Preview Repository, Document Review."],
  ["04-user-flow", "End-to-end flow", "Three stages: discover and select, generate and access, validate and complete."],
  ["05-document-library", "Document Library", "Search, filter, upload TAR files and start a preview from one place."],
  ["06-preview-configuration", "Preview Configuration", "Configure a preview without leaving the library."],
  ["07-preview-repository", "Preview Repository", "Find and revisit generated outputs."],
  ["08-document-review-pdf", "Document Review", "Verify the generated PDF before publishing."],
].map(([id, alt, caption]) => ({ id, number: id.slice(0, 2), src: null, alt, caption }));

export const rtaDropOffReduction = 20;

export const caseStudies = [
  {
    id: "case-study-1",
    title: "[Case Study 1 Title]",
    tags: ["[Tag 1]", "[Tag 2]"],
    description: "[One line problem and outcome]",
    result: `${rtaDropOffReduction}% lower checkout drop-off`,
    images: [{ id: "image-01", number: "01", src: null, alt: "Case study image 01", caption: "Caption for image 01" }],
  },
  {
    id: "case-study-2",
    title: "Oracle Textura TPM · DocWriter",
    tags: ["Enterprise", "B2B", "Construction Payments"],
    description: "Designed a centralized workflow for validating and publishing construction payment documents with confidence.",
    result: "[Key result]",
    images: docWriterImages,
  },
] as const;

export type CaseStudy = typeof caseStudies[number];
