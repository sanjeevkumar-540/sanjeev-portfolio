import type { ReactNode } from "react";
import { caseStudies } from "./caseStudies";
import { body, Bullets, Callout, chip, FlowViewer, InfoCards, ProcessRail, Stage, surface, Table, title } from "./RtaCaseStudy";

const study = caseStudies[1];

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
  ["The problem", "As document customization grew, users spent most of their effort validating generated outputs and checking variable mappings before publishing, and every issue sent them back through the same review loop."],
  ["What I did", "Reframed the problem from creating documents to validating them, and designed one connected workflow: Document Library, Preview Configuration, Preview Repository and embedded PDF review."],
  ["The result", "A clearer, more confident path to publication with less review friction and easier document discovery. [Add measurable outcome.]"],
];

const metrics = [
  [6, "+", "business-critical workflows designed"],
  [4, undefined, "key design decisions, each with alternatives weighed"],
  [3, undefined, "research themes that reframed the problem"],
] as const;

export function DocWriterSummary({ count }: { count: (value: number, suffix?: "+") => ReactNode }) {
  return <>
    <section aria-labelledby="docwriter-summary" className="mt-8">
      <div className={`${surface} reveal border-[var(--card-hover-border)]! sm:p-6`}>
        <p className="mb-2 text-sm font-semibold text-[var(--accent-text)]">{study.tags.join(" · ")}</p>
        <h2 id="docwriter-summary" className="text-2xl font-bold tracking-tight text-[var(--heading)]">30-second summary</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {summary.map(([label, copy]) => <div key={label} className="border-t border-[var(--card-border)] pt-3">
            <h3 className={title}>{label}</h3><p className={`mt-2 ${body}`}>{copy}</p>
          </div>)}
        </div>
      </div>
    </section>
    <section aria-labelledby="docwriter-metrics" className="mt-[var(--section-group-gap)]">
      <h2 id="docwriter-metrics" className="mb-4 text-2xl font-bold tracking-tight text-[var(--heading)]">Key numbers</h2>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map(([value, suffix, label]) => <div key={value} data-spotlight className={`${surface} reveal flex flex-col`}>
          <dt className="order-2 text-sm font-semibold text-[var(--heading)]">{label}</dt>
          <dd className="mb-2 text-3xl font-bold tracking-tight text-[var(--lime)] sm:text-4xl">{count(value, suffix)}</dd>
        </div>)}
        <div className="card-frame reveal min-w-0 border-[var(--lime)]! bg-[var(--lime)] p-4 text-black sm:p-5">
          <dt className="text-base font-bold">[Add metric]</dt>
          <dd className="mt-2 text-sm">Measured outcome</dd>
        </div>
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
  ["A centralized location helps document-related work.", "A single starting point kept document access and validation together.", "Kept the Document Library as the primary entry point."],
  ["Users should generate previews without losing document context.", "The side panel kept the selected document in view during setup.", "Kept the side-panel preview workflow."],
  ["Generated previews should stay accessible after creation.", "Generated outputs needed a place separate from templates.", "Introduced a dedicated Preview Repository."],
  ["Validation should happen within the workflow.", "An embedded viewer removed the need to download a PDF just to check it.", "Integrated in-app PDF review."],
];

function CardList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return <ul className="grid gap-3 sm:grid-cols-2">
    {items.map((item, index) => <li key={item} data-spotlight className={`${surface} reveal flex gap-3 text-sm leading-relaxed`}>
      {numbered && <span aria-hidden="true" className="shrink-0 font-semibold tabular-nums text-[var(--accent-text)]">0{index + 1}</span>}
      <span>{item}</span>
    </li>)}
  </ul>;
}

function Decisions() {
  const labels = ["Challenge", "Alternative considered", "Why rejected", "Final decision", "Expected benefit"];
  return <div>
    <h3 className="mb-3 text-xl font-bold text-[var(--heading)]">Four key decisions</h3>
    <ol className="grid gap-3">
      {decisions.map((decision, index) => <li key={decision.title} data-spotlight className={`${surface} reveal`}>
        <h4 className={title}><span aria-hidden="true" className="mr-2 tabular-nums text-[var(--accent-text)]">0{index + 1}</span>{decision.title}</h4>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {decision.fields.map((field, position) => <div key={labels[position]} className={`min-w-0 rounded-xl border p-3 ${position === 3 ? "border-[var(--card-hover-border)] bg-[var(--primary)]/12" : "border-[var(--card-border)] bg-[var(--page)]"}`}>
            <dt className={`text-sm font-semibold ${position === 3 ? "text-[var(--accent-text)]" : "text-[var(--heading)]"}`}>{labels[position]}</dt>
            <dd className={`mt-1 ${position === 3 ? "text-sm leading-relaxed text-[var(--text)]" : body}`}>{field}</dd>
          </div>)}
        </dl>
      </li>)}
    </ol>
  </div>;
}

const stageProps = { steps, prefix: "docwriter" } as const;

export function DocWriterProcess({ image }: { image: (index: number) => ReactNode }) {
  return <ProcessRail {...stageProps} blackActiveText>
    <section aria-labelledby="docwriter-overview" data-ends-with-image="" className="grid gap-5">
      <h2 id="docwriter-overview" className="text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">Overview</h2>
      <InfoCards reveal items={[
        ["The challenge", "Textura TPM supports construction payment workflows where invoices and lien waivers must be generated, reviewed and published accurately. Generation was automated, but validating the generated output before publishing had become the bottleneck."],
        ["The objective", "Design a centralized document validation experience that streamlines review and publishing while improving confidence in document accuracy."],
      ]} />
      {image(0)}
    </section>

    <Stage {...stageProps} index={0} intro="I started with the business and the people who review these documents." endsWithImage>
      <div className="grid gap-3">
        <h3 className={title}>Stakeholder concerns</h3>
        <p className={body}>Discussions with the Product and TPM Business teams surfaced four concerns.</p>
        <CardList items={concerns} numbered />
      </div>
      <div className={surface}>
        <h3 className={title}>Primary user goals</h3>
        <ul className="mt-3 flex flex-wrap gap-2">{goals.map((goal) => <li key={goal} className={chip}>{goal}</li>)}</ul>
        <p className={`mt-4 ${body}`}>[Add research method and number of people spoken to.]</p>
      </div>
      <div className="grid gap-3">
        <h3 className={title}>Three research themes</h3>
        <InfoCards reveal columns="md:grid-cols-3" items={themes} />
      </div>
      {image(1)}
    </Stage>

    <Stage {...stageProps} index={1}>
      <div data-spotlight className={`${surface} reveal border-[var(--card-hover-border)]!`}>
        <h3 className="text-base font-semibold text-[var(--accent-text)]">Job to be done</h3>
        <blockquote className="mt-2 max-w-[70ch] leading-relaxed text-[var(--heading)]">“When reviewing a generated document, I need a fast way to verify that all dynamic values and business rules are right, so I can publish confidently without more review cycles.”</blockquote>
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
      <div className="grid gap-10">{image(2)}{image(3)}</div>
      <Decisions />
    </Stage>

    <Stage {...stageProps} index={3} endsWithImage>
      <FlowViewer image={image} steps={flow} prefix="docwriter" label="DocWriter validation workflow" stacked />
    </Stage>

    <Stage {...stageProps} index={4} intro="Validated through stakeholder and design reviews.">
      <div className="grid gap-3 sm:grid-cols-2">
        {validation.map(([assumption, finding, outcome]) => <article key={assumption} data-spotlight className={`${surface} reveal`}>
          <p className="text-sm font-semibold text-[var(--accent-text)]">Assumption</p>
          <h3 className={`mt-1 ${title}`}>{assumption}</h3>
          <dl className="mt-4 grid gap-3 border-t border-[var(--card-border)] pt-3">
            <div><dt className="text-sm font-semibold text-[var(--heading)]">What the review showed</dt><dd className={`mt-1 ${body}`}>{finding}</dd></div>
            <div><dt className="text-sm font-semibold text-[var(--heading)]">Outcome</dt><dd className={`mt-1 ${body}`}>{outcome}</dd></div>
          </dl>
        </article>)}
      </div>
      <InfoCards columns="grid-cols-1" items={[["Refinements", <Bullets items={[
        "Separated templates from previews.",
        "Grouped preview inputs into a side panel.",
        "Used embedded PDF review instead of a download-first flow.",
      ]} />]]} />
    </Stage>

    <section aria-labelledby="docwriter-impact" className="grid gap-5 border-t border-[var(--card-border)] pt-6">
      <h2 id="docwriter-impact" className="text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">Impact and learning</h2>
      <div data-spotlight className={`${surface} reveal border-[var(--lime)]/45!`}>
        <h3 className="text-xl font-semibold text-[var(--heading)]">Impact</h3>
        <p className={`mt-2 ${body}`}>[Key result and how it was measured]</p>
        <div className={`mt-4 border-t border-[var(--card-border)] pt-3 ${body}`}>
          <p className="mb-2 font-semibold text-[var(--heading)]">Qualitative outcomes</p>
          <Bullets items={["Reduced review friction", "Improved document discoverability", "A streamlined path from generation to publication"]} />
        </div>
      </div>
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
