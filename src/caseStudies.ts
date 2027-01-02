import { assetPath } from "./utils/assetPath";

const heroScreens = assetPath("assets/docwriter/01-hero-screens.webp");
const currentWorkflowLoop = assetPath("assets/docwriter/02-current-workflow-loop.webp");
const informationArchitecture = assetPath("assets/docwriter/03-information-architecture.webp");
const userFlow = assetPath("assets/docwriter/04-user-flow.webp");
import documentLibrary from "./assets/case-studies/docwriter/05-document-library.webp";
import previewConfiguration from "./assets/case-studies/docwriter/06-preview-configuration.webp";
import previewRepository from "./assets/case-studies/docwriter/07-preview-repository.webp";
import documentReview from "./assets/case-studies/docwriter/08-document-review-pdf.webp";

export type CaseStudyImage = {
  id: string;
  number: string;
  src: string | null;
  width: number;
  height: number;
  alt: string;
  caption: string;
  captionLead?: string;
};

const docWriterSources = [
  [1600, 946, heroScreens],
  [1600, 946, currentWorkflowLoop],
  [undefined, undefined, informationArchitecture],
  [undefined, undefined, userFlow],
  [1920, 946, documentLibrary],
  [1920, 946, previewConfiguration],
  [1920, 946, previewRepository],
  [1920, 946, documentReview],
] as const;

export const docWriterImages: CaseStudyImage[] = ([
  ["01-hero-screens", "DocWriter overview", "The connected experience from finding a document to reviewing a generated preview."],
  ["02-current-workflow-loop", "The current workflow", "every discrepancy sent users back through review and variable verification.", "The current workflow:"],
  ["03-information-architecture", "Information architecture", "Document Library, Preview Configuration, Preview Repository, Document Review.", "The architecture mirrors the validation lifecycle:"],
  ["04-user-flow", "End-to-end flow", "discover and select, generate and access, validate and complete.", "End-to-end flow in 3 stages:"],
  ["05-document-library", "Document Library", "Search, filter, upload TAR files and start a preview from one place."],
  ["06-preview-configuration", "Preview Configuration", "Configure a preview without leaving the library."],
  ["07-preview-repository", "Preview Repository", "Find and revisit generated outputs."],
  ["08-document-review-pdf", "Document Review", "Verify the generated PDF before publishing."],
] as const).map(([id, alt, caption, captionLead], index) => ({
  id,
  number: id.slice(0, 2),
  width: docWriterSources[index][0],
  height: docWriterSources[index][1],
  src: docWriterSources[index][2],
  alt,
  caption,
  captionLead,
}));

export const rtaDropOffReduction = 20;
export const docWriterProcessingReduction = 40;

export const caseStudies = [
  {
    id: "case-study-1",
    title: "[Case Study 1 Title]",
    tags: ["[Tag 1]", "[Tag 2]"],
    description: "[One line problem and outcome]",
    result: `${rtaDropOffReduction}% lower checkout drop-off`,
    images: [{ id: "image-01", number: "01", src: null, width: 1600, height: 900, alt: "Case study image 01", caption: "Caption for image 01" }],
  },
  {
    id: "case-study-2",
    title: "Oracle Textura TPM · DocWriter",
    tags: ["Enterprise", "B2B", "Construction Payments"],
    description: "Designed a centralized workflow for validating and publishing construction payment documents with confidence.",
    result: `${docWriterProcessingReduction}% faster document processing`,
    images: docWriterImages,
  },
] as const;

export type CaseStudy = typeof caseStudies[number];
