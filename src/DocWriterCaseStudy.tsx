import type { ReactNode } from "react";
import { caseStudies, docWriterProcessingReduction } from "./caseStudies";
import { body, Bullets, Callout, chip, FlowViewer, InfoCards, ProcessRail, Stage, supporting, surface, Table, title } from "./RtaCaseStudy";

const study = caseStudies[1];
type RenderCount = (value: number, suffix?: "+" | "%") => ReactNode;
const limeCard = "card-frame min-w-0 border-[var(--lime)]! bg-[var(--lime)] p-(--study-card-padding) text-black";
const limePill = "w-fit rounded-full bg-[var(--lime)] px-3 py-1 text-sm font-semibold text-black";

export const docWriterStudy = {
  title: study.title,
  subtitle: "Transforming document validation and publishing for construction payment workflows.",
  summary: [
    ["Role", "Senior UX Designer"],
    ["Platform", "Oracle Textura TPM"],
    ["Users", "General Contractors, Subcontractors, Textura Administrators"],
    ["Timeline", "[add]"],
  ],
};

export const docWriterResponsibilities = [
  "UX Strategy", "Information Architecture", "User Flows", "Interaction Design",
  "Wireframing", "High-Fidelity Design", "Redwood Design System",
];

const summary = [
  ["The problem", "In the legacy flow, users viewed generated documents in DocuSign. Every change meant restarting from the document inputs, and users spent most of their effort validating outputs and checking variable mappings before publishing."],
  ["What I did", "Analyzed existing research data with the Product and TPM Business teams, reframed the problem from creating documents to validating them, and designed DocWriter, a dedicated tool that separates generation, review and validation from the legacy application, as one connected workflow."],
  ["The result", `${docWriterProcessingReduction}% reduction in document processing time. With standard inputs available from the start, users can generate and view PDFs directly in DocWriter, preview changes instantly, and validate and publish with confidence.`],
];

const metrics = [
  [docWriterProcessingReduction, "%", "Lower document processing time", true],
  [6, "+", "business-critical workflows designed", false],
  [4, undefined, "key design decisions, each with alternatives weighed", false],
  [3, undefined, "research themes that reframed the problem", false],
] as const;

export function DocWriterSummary({ count }: { count: RenderCount }) {
  return <>
    <section aria-labelledby="docwriter-summary" className="mt-(--study-summary-gap)">
      <div className={`${surface} reveal border-[var(--card-hover-border)]!`}>
        <p className="mb-(--study-tag-gap) text-sm font-semibold text-[var(--accent-text)]">{study.tags.join(" · ")}</p>
        <h2 id="docwriter-summary" className="text-2xl font-bold tracking-tight text-[var(--heading)]">30-second summary</h2>
        <div className="mt-(--study-heading-content) grid gap-(--study-card-gap) md:grid-cols-3">
          {summary.map(([label, copy]) => <div key={label} className="border-t border-[var(--card-border)] pt-3">
            <h3 className={title}>{label}</h3><p className={`mt-(--study-card-copy-gap) ${body}`}>{copy}</p>
          </div>)}
        </div>
      </div>
    </section>
    <section aria-labelledby="docwriter-metrics" className="mt-(--study-metrics-gap)">
      <h2 id="docwriter-metrics" className="mb-(--study-heading-content) text-2xl font-bold tracking-tight text-[var(--heading)]">Key numbers</h2>
      <dl className="grid grid-cols-2 gap-(--study-metric-card-gap) lg:grid-cols-4">
        {metrics.map(([value, suffix, label, highlighted]) => <div key={label} data-spotlight={!highlighted || undefined} className={`${highlighted ? limeCard : surface} reveal flex flex-col`}>
          <dt className={`order-2 text-sm font-semibold ${highlighted ? "text-black" : "text-[var(--heading)]"}`}>{label}</dt>
          <dd className={`mb-2 text-3xl font-bold tracking-tight sm:text-4xl ${highlighted ? "text-black" : "text-[var(--lime)]"}`}>{count(value, suffix)}</dd>
        </div>)}
      </dl>
    </section>
  </>;
}

const steps = [
  ["research", "Research"],
  ["define", "Define"],
  ["strategy", "Strategy"],
  ["design", "Design"],
  ["validate", "Validate"],
] as const;

const concerns = [
  "Review cycles slowed publishing.",
  "Users spent significant effort validating generated outputs.",
  "Existing workflows made documents hard to review.",
  "Teams needed a faster, more centralized validation experience.",
];

const goals = ["Validate document outputs", "Verify variable mappings", "Review invoices and lien waivers", "Publish documents confidently"];

const themes = [
  ["Validation drives the workflow", "Users were not trying to generate documents. They were trying to decide whether a document was ready to publish."],
  ["Accuracy builds confidence", "Project details, contract information, variable mappings, signature sections and notarization content all needed checking."],
  ["Review cycles create friction", "Issues found late led to repeated validation rounds."],
] as const;

const questions = [
  "Validate outputs more efficiently?",
  "Simplify verifying variable mappings?",
  "Increase confidence before publishing?",
  "Create a centralized review experience without adding complexity?",
];

const principles = [
  "Centralize document activities",
  "Simplify preview generation",
  "Preserve user context",
  "Increase publishing confidence",
];

const decisions = [
  {
    title: "Document Library as the entry point",
    fields: ["Users needed one place to access documents and templates.", "Separate pages for management and preview.", "Added navigation effort and fragmented the workflow.", "Centralized Document Library.", "Access, review and start validation from one place."],
  },
  {
    title: "Side panel for preview generation",
    fields: ["Users had to provide contextual inputs before generating a preview.", "Full-page configuration.", "Removed document visibility and forced context switching.", "Contextual side panel.", "Configure previews while still seeing the selected document."],
  },
  {
    title: "Dedicated Preview Repository",
    fields: ["Previews and templates are different tasks.", "Combine them in one workspace.", "Added visual complexity and made the workspace harder to scale.", "Separate Preview Repository.", "Find generated outputs easily."],
  },
  {
    title: "Embedded PDF review",
    fields: ["Users needed an efficient way to validate outputs.", "Download the PDF to review it.", "Added steps that slowed review.", "Embedded PDF viewer.", "Validate faster without leaving the workflow."],
  },
];

const flow = [
  ["Document Library", "A central starting point with search, filters, document status, TAR upload and preview initiation."],
  ["Preview Configuration", "A side panel collects organization, project, contract and draw context, with options such as Notarization and Highlight Signatures, without leaving the library."],
  ["Preview Repository", "Generated previews live in one place, listed by status, document, project and contract, so users can revisit them."],
  ["Document Review", "The generated PDF opens in the platform so users check variable mappings, project details, contract information, signature areas and notarization sections before publishing."],
] as const;

const validation = [
  ["A centralized location helps document-related work.", "Kept the Document Library as the primary entry point."],
  ["Users should generate previews without losing document context.", "Kept the side-panel preview workflow."],
  ["Generated previews should stay accessible after creation.", "Introduced a dedicated Preview Repository."],
  ["Validation should happen within the workflow.", "Integrated in-app PDF review."],
];

const impactDrivers = [
  ["Standard inputs available from the start", "No need to re-enter document inputs for each document."],
  ["Direct PDF generation and viewing in DocWriter", "no separate DocuSign step to see the output"],
  ["Instant preview of changes", "One change no longer means repeating the whole process."],
  ["Real-time value checking in the preview", "Errors are caught before publishing."],
  ["Embedded PDF review", "Review happens inside the platform, with no download-and-open step."],
];

function Impact({ count }: { count: RenderCount }) {
  return <section aria-labelledby="docwriter-impact" className="study-blocks grid gap-(--study-block-gap)">
    <div>
      <p className="kicker mb-2">Impact</p>
      <h2 id="docwriter-impact" className="text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">Faster to publish, with fewer surprises.</h2>
    </div>
    <dl className="grid gap-(--study-card-gap) sm:grid-cols-[3fr_2fr]">
      <div className={`${limeCard} reveal flex flex-col justify-center`}>
        <dt className="order-2 text-base font-semibold">reduction in document processing time</dt>
        <dd className="mb-2 text-5xl font-bold leading-none tracking-tight sm:text-6xl">{count(docWriterProcessingReduction, "%")}</dd>
      </div>
      <div data-spotlight className={`${surface} reveal flex flex-col justify-center`}>
        <dt className={`order-2 ${supporting}`}>Changes are visible immediately in the preview</dt>
        <dd className="mb-2 text-3xl font-bold tracking-tight text-[var(--heading)]">Instant</dd>
      </div>
    </dl>
    <p className={supporting}><strong className="text-[var(--heading)]">How it was measured:</strong> Compared the time to produce a validated, publish-ready document in the legacy flow and in DocWriter, calculated across all lien waiver document types.</p>
    <div className="grid gap-(--study-subheading-gap)">
      <h3 className={title}>Before and after</h3>
      <article data-spotlight className={`${surface} reveal`}>
        <h4 className="w-fit rounded-full border border-rose-300/25 bg-rose-300/8 px-3 py-1 text-sm font-semibold text-rose-200">BEFORE · Legacy payment management</h4>
        <p className={`mt-(--study-tag-gap) ${body}`}>Users viewed generated documents in DocuSign. To check a single change, they had to repeat the entire process starting from the document inputs.</p>
      </article>
      <div className="flex items-center justify-center gap-2">
        <span aria-hidden="true" className="text-lg text-[var(--muted)]">↓</span>
        <p className={limePill}>{docWriterProcessingReduction}% lower processing time</p>
      </div>
      <article data-spotlight className={`${surface} reveal`}>
        <h4 className={limePill}>AFTER · DocWriter</h4>
        <p className={`mt-(--study-tag-gap) ${body}`}>Standard inputs are available from the start. Users generate and view PDFs directly in DocWriter, where changes appear instantly in the preview.</p>
      </article>
    </div>
    <div className="grid gap-(--study-subheading-gap)">
      <h3 className={title}>Why the time dropped</h3>
      <Table headers={["Cause", "Effect"]} rows={impactDrivers} stackCards />
    </div>
  </section>;
}

function CardList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return <ul className="grid gap-(--study-card-gap) sm:grid-cols-2">
    {items.map((item, index) => <li key={item} data-spotlight className={`${surface} reveal flex gap-3`}>
      {numbered && <span aria-hidden="true" className="shrink-0 font-semibold tabular-nums text-[var(--accent-text)]">0{index + 1}</span>}
      <span className={body}>{item}</span>
    </li>)}
  </ul>;
}

function Decisions() {
  const labels = ["Challenge", "Alternative considered", "Why rejected", "Final decision", "Expected benefit"];
  return <div>
    <h3 className="mb-(--study-subheading-gap) text-xl font-bold text-[var(--heading)]">Four key decisions</h3>
    <ol className="grid gap-(--study-decision-gap)">
      {decisions.map((decision, index) => <li key={decision.title} data-spotlight className={`${surface} reveal`}>
        <h4 className={title}><span aria-hidden="true" className="mr-2 tabular-nums text-[var(--accent-text)]">0{index + 1}</span>{decision.title}</h4>
        <dl className="mt-(--study-card-copy-gap) grid gap-(--study-decision-part-gap) sm:grid-cols-2 xl:grid-cols-5">
          {decision.fields.map((field, position) => <div key={labels[position]} className={`min-w-0 rounded-xl border p-3 ${position === 3 ? "border-[var(--card-hover-border)] bg-[var(--primary)]/12" : "border-[var(--card-border)] bg-[var(--page)]"}`}>
            <dt className={`text-sm font-semibold ${position === 3 ? "text-[var(--accent-text)]" : "text-[var(--heading)]"}`}>{labels[position]}</dt>
            <dd className={`mt-(--study-card-copy-gap) ${body}`}>{field}</dd>
          </div>)}
        </dl>
      </li>)}
    </ol>
  </div>;
}

const stageProps = { steps, prefix: "docwriter" } as const;

export function DocWriterProcess({ image, count }: { image: (index: number) => ReactNode; count: RenderCount }) {
  return <ProcessRail {...stageProps} blackActiveText>
    <section aria-labelledby="docwriter-overview" data-ends-with-image="" className="study-blocks grid gap-(--study-block-gap)">
      <h2 id="docwriter-overview" className="text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">Overview</h2>
      <InfoCards reveal items={[
        ["The challenge", "Textura TPM supports construction payment workflows where invoices and lien waivers must be generated, reviewed and published accurately. In the legacy flow, users viewed the generated output in DocuSign. Every change meant restarting from the document inputs. Validating the generated output before publishing had become the bottleneck."],
        ["The objective", "Design a centralized document validation experience that streamlines review and publishing while improving confidence in document accuracy. DocWriter separates document generation, review and validation from the main legacy application."],
      ]} />
      {image(0)}
    </section>

    <Stage {...stageProps} index={0} intro="I started with the research data we already had." endsWithImage>
      <div className="grid gap-3">
        <h3 className={title}>Stakeholder concerns</h3>
        <p className={body}>Discussions with the Product and TPM Business teams surfaced four concerns.</p>
        <CardList items={concerns} numbered />
      </div>
      <div className={surface}>
        <h3 className={title}>Primary user goals</h3>
        <ul className="mt-3 flex flex-wrap gap-2">{goals.map((goal) => <li key={goal} className={chip}>{goal}</li>)}</ul>
        <p className={`mt-(--study-paragraph-gap) ${supporting}`}>Textura TPM is an existing product, so I started with the research data already available and worked with the Product and TPM Business teams to analyze how General Contractors and Subcontractors review generated documents before publishing. The analysis showed where validation effort and delays built up, and led to designing DocWriter as a separate tool that takes document generation, review and validation out of the main legacy application.</p>
      </div>
      <div className="grid gap-3">
        <h3 className={title}>Three research themes</h3>
        <InfoCards reveal columns="md:grid-cols-3" items={themes} />
      </div>
      {image(1)}
    </Stage>

    <Stage {...stageProps} index={1}>
      <div data-spotlight className={`${surface} study-callout reveal border-[var(--card-hover-border)]! p-(--study-callout-padding)!`}>
        <h3 className="text-base font-semibold text-[var(--accent-text)]">Job to be done</h3>
        <blockquote className="mt-(--study-subheading-gap) max-w-(--study-measure) leading-(--study-body-leading) text-[var(--heading)]">“When reviewing a generated document, I need a fast way to verify that all dynamic values and business rules are right, so I can publish confidently without more review cycles.”</blockquote>
      </div>
      <InfoCards reveal columns="grid-cols-1" items={[
        ["Problem statement", "General Contractors and Subcontractors need a faster and more centralized way to validate generated document outputs, because existing review workflows make publishing time-consuming and hard to do with confidence."],
      ]} />
      <div className="grid gap-3"><h3 className={title}>How might we…</h3><CardList items={questions} /></div>
      <div className="grid gap-3">
        <h3 className={title}>Prioritized opportunities</h3>
        <Table headers={["Opportunity", "Priority"]} rows={[
          ["Document Validation", "High"], ["Preview Generation", "High"],
          ["Publishing Experience", "High"], ["Document Discovery", "Medium"],
        ]} />
      </div>
      <Callout><strong className="text-[var(--heading)]">Strategic signal:</strong> validation is the center of gravity.</Callout>
    </Stage>

    <Stage {...stageProps} index={2}>
      <div className="grid gap-3"><h3 className={title}>Design principles</h3><CardList items={principles} numbered /></div>
      <div className="study-image-group grid gap-(--study-image-before)">{image(2)}{image(3)}</div>
      <Decisions />
    </Stage>

    <Stage {...stageProps} index={3} endsWithImage>
      <FlowViewer image={image} steps={flow} prefix="docwriter" label="DocWriter validation workflow" stacked />
    </Stage>

    <Stage {...stageProps} index={4} intro="Validated through stakeholder and design reviews.">
      <div className="grid gap-(--study-card-gap) sm:grid-cols-2">
        {validation.map(([assumption, outcome]) => <article key={assumption} data-spotlight className={`${surface} reveal`}>
          <p className="text-sm font-semibold text-[var(--accent-text)]">Assumption</p>
          <h3 className={`mt-(--study-tag-gap) ${title}`}>{assumption}</h3>
          <dl className="mt-4 border-t border-[var(--card-border)] pt-3">
            <dt className="text-sm font-semibold text-[var(--heading)]">Outcome</dt><dd className={`mt-(--study-card-copy-gap) ${body}`}>{outcome}</dd>
          </dl>
        </article>)}
      </div>
      <InfoCards columns="grid-cols-1" items={[["Refinements", <Bullets items={[
        "Separated templates from previews.",
        "Grouped preview inputs into a side panel.",
        "Used embedded PDF review instead of a download-first flow.",
      ]} />]]} />
    </Stage>

    <Impact count={count} />

    <section aria-labelledby="docwriter-learning" className="study-blocks grid gap-(--study-block-gap)">
      <h2 id="docwriter-learning" className="text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">Learning</h2>
      <InfoCards reveal columns="md:grid-cols-3" items={[
        ["Design around the actual job", "Users spent more time validating outputs than managing documents."],
        ["Enterprise UX needs workflow thinking", "Design for how people move from one task to the next, not just for each screen in isolation."],
        ["Context matters more than features", "Keeping the selected document visible made preview setup part of the workflow instead of a detour."],
      ]} />
      <InfoCards reveal columns="grid-cols-1" items={[["What I'd explore next", <Bullets items={[
        "Side-by-side document comparison", "Review and approval workflows", "Version history", "Enhanced document status visibility",
      ]} />]]} />
    </section>
  </ProcessRail>;
}
