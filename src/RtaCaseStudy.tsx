import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { rtaDropOffReduction } from "./caseStudies";
import type { CaseStudyImage } from "./caseStudies";
import rtaHero from "./assets/case-studies/dubai-rta/image-01-final-screens.webp";
import rtaJourney from "./assets/case-studies/dubai-rta/image-02-journey-map.webp";
import rtaFlow from "./assets/case-studies/dubai-rta/image-03-user-flow.webp";
import rtaArchitecture from "./assets/case-studies/dubai-rta/IA-finepayment.webp";
import rtaSearch from "./assets/case-studies/dubai-rta/image-05-search.webp";
import rtaReview from "./assets/case-studies/dubai-rta/image-06-review-select.webp";
import rtaConfirm from "./assets/case-studies/dubai-rta/image-07-confirm-pay.webp";
import rtaSuccess from "./assets/case-studies/dubai-rta/image-08-payment-success.webp";
import rtaEvidence from "./assets/case-studies/dubai-rta/image-09-fine-evidence.webp";
import rtaWireframe from "./assets/case-studies/dubai-rta/image-10-before-wireframe.webp";
import rtaFinalUi from "./assets/case-studies/dubai-rta/image-11-after-final-ui.webp";

export const rtaStudy = {
  title: "Improving Fines Payment, Dubai RTA",
  tags: "Government · Finance · Payments",
  description: "Redesigned the public transport fine payment journey into a simple, transparent 3-step flow.",
  subtitle: "Redesigned the Public Transport Fine Payment experience, improving search discoverability, payment transparency and user confidence through a simplified multi-step flow.",
  summary: [
    ["Role", "Lead Product / UX Designer"],
    ["Timeline", "4 months (Q3 2026)"],
    ["Tools", "Figma, Figjam, Gen AI"],
    ["Team", "Product Owner · Business Analyst · UX · Development · QA"],
  ],
};

export const rtaImages: CaseStudyImage[] = ([
  ["image-01", "Final screens", "The three steps of the redesigned fine payment journey.", rtaHero, 1600, 900],
  ["image-02", "Journey map", "Fine verification was the point of highest anxiety.", rtaJourney, 1340, 818],
  ["image-03", "User flow diagram", "Flexible search methods converge on a single guided payment flow.", rtaFlow, 1500, 1300],
  ["image-04", "Information architecture", "Search for fines → Review and select → Confirm and pay → Payment result", rtaArchitecture, 1500, 1300],
  ["image-05", "Search", "Search cards make the available identifiers explicit.", rtaSearch, 1600, 997],
  ["image-06", "Review and Select", "Users choose which fines to pay and verify the details.", rtaReview, 1400, 1961],
  ["image-07", "Confirm and Pay", "The itemized total is visible before users commit.", rtaConfirm, 1200, 2200],
  ["image-08", "Payment Success", "Transaction details and a receipt provide immediate confirmation.", rtaSuccess, 1600, 533],
  ["image-09", "Fine Evidence", "Photographic evidence can be reviewed without leaving the flow.", rtaEvidence, 1600, 933],
  ["image-10", "Before · Wireframe", "The wireframe establishes the order of information and actions.", rtaWireframe, 1536, 1024],
  ["image-11", "After · Final UI", "The final UI emphasizes verification and the next action.", rtaFinalUi, 2160, 1101],
] as const).map(([id, alt, caption, src, width, height]) => ({
  id, number: id.slice(-2), alt, caption, src, width, height,
}));

const stages = [
  ["empathize", "Empathize"],
  ["define", "Define"],
  ["ideate", "Ideate"],
  ["design", "Design"],
  ["test", "Test"],
] as const;

const interviewRows = [
  ["How do users identify fines?", "They rely on different identifiers and forget fine numbers", "Multi-search options"],
  ["How do users verify fines?", "They need visual proof and violation details", "Fine review plus image"],
  ["How do users pay multiple fines?", "They want to choose which fines to settle", "Selectable fines"],
  ["What concerns users before payment?", "Confusion about fees and the total amount", "Fee breakdown"],
  ["What happens after payment?", "Users look for proof of the transaction", "Download receipt"],
];

const questions = [
  ["Fine Retrieval", "Quickly retrieve fines using the information users already have?", "Fine Number, Emirates ID and Passport search"],
  ["Verification Before Payment", "Help users verify the displayed fines are accurate?", "Fine details, violation information, View Image"],
  ["Managing Multiple Fines", "Give users flexibility when paying multiple fines?", "Select individual fines, pay selected fines"],
  ["Payment Transparency", "Clarify payable amounts before users commit?", "Fee breakdown, total amount visibility, review screen"],
  ["Post-Payment Confidence", "Reassure users after payment?", "Success screen, transaction details, receipt download"],
];

const decisions = [
  ["Search", "Single field, dropdown, or visual search cards", "Visual search cards"],
  ["Verification", "Summary only, expandable details, or full violation details", "Full violation details"],
  ["Multiple fines", "Force total payment, separate per-fine flows, or selectable list", "Selectable fine list"],
  ["Transparency", "Total only or itemized", "Itemized fee breakdown"],
  ["After payment", "Simple message or transaction screen", "Success screen with receipt"],
];

const flow = [
  ["Search", "Card-based search lets users choose Fine Number, Emirates ID or Passport. The input appears dynamically and Next stays disabled until the value is valid."],
  ["Review and Select", "Users see status, amount and supporting details, can pay all or only selected fines, and confirm contact details for notifications."],
  ["Confirm and Pay", "One screen shows selected fines, fine amount, service charges and the total. Terms must be accepted before Confirm and Pay is enabled."],
  ["Payment Success", "A clear success message with transaction details and a prominent Download Receipt action reinforces trust."],
  ["Fine Evidence", "View Image opens a distraction-free modal so users can verify the violation without leaving the flow."],
] as const;

const observations = [
  ["Users hesitated before choosing a search method", "Increased emphasis on the selected search card"],
  ["Some overlooked the View Image action", "Improved button visibility and placement on the fine card"],
  ["Users reviewed the fee breakdown before confirming", "Kept a separate fee summary"],
  ["All expected a receipt right after payment", "Kept Download Receipt prominent on the success screen"],
];

const comparisons = [
  ["Search", "Dropdown", "Card-based", "Cards helped users identify the search method faster."],
  ["Fine display", "Table", "Cards", "Cards were easier to scan."],
  ["Fee summary", "Inline", "Dedicated section", "A dedicated summary gave users more confidence."],
];

const accessibility = [
  "Color contrast", "Keyboard navigation", "Visible focus states", "Clear form labels",
  "Error messages tied to inputs", "Disabled buttons that communicate the needed action", "Readable typography and spacing",
];

const impactMeasurement = "A 20% relative reduction in payment task drop-off was observed by comparing task completion rates between the existing and redesigned payment flows across two usability testing sessions involving 20 participants.";
const impactRows = [
  ["Users forgot fine numbers and used different identifiers", "Search by Fine Number, Emirates ID or Passport (48% of survey respondents preferred Emirates ID, 31% Fine Number, 21% Passport)", "Removed the first dead end, where users could not start"],
  ["72% wanted violation details and 61% wanted photo evidence before paying", "Full violation details and a View Image modal", "Reduced hesitation about paying the wrong fine"],
  ["67% preferred paying selected fines (not all)", "Selectable fines list", "Stopped the all-or-nothing payment that put people off"],
  ["Hidden or unclear amounts caused doubt", "Itemized fee breakdown and one confirmation screen", "Removed the surprise at the last step"],
  ["84% wanted a receipt immediately", "Success screen with Download Receipt", "Gave closure and reduced support requests"],
];
const impactValidation = [
  ["15", "participants completed the journey independently"],
  ["3 of 3", "A/B comparisons favored the redesigned version"],
  ["7/7", "accessibility criteria passed"],
] as const;

export const surface = "card-frame min-w-0 bg-[var(--surface)] p-(--study-card-padding)";
export const body = "study-prose";
export const supporting = "study-muted";
export const title = "text-base font-semibold text-[var(--heading)]";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]";
export const chip = "rounded-full border border-[var(--card-border)] bg-[var(--page)] px-3 py-1 text-sm";
const limeChip = "rounded-full bg-[var(--lime)] px-3 py-1 text-sm font-semibold text-[var(--ink)]";

type RenderImage = (index: number) => ReactNode;
type RenderCount = (value: number, suffix?: "%" | "/7") => ReactNode;

export function InfoCards({ items, columns = "sm:grid-cols-2", reveal = false }: { items: readonly (readonly [string, ReactNode])[]; columns?: string; reveal?: boolean }) {
  return <div className={`grid gap-(--study-card-gap) ${columns}`}>
    {items.map(([heading, copy]) => (
      <article key={heading} className={reveal ? `${surface} reveal` : surface} data-spotlight>
        <h3 className={title}>{heading}</h3>
        <div className={`mt-(--study-card-copy-gap) ${body}`}>{copy}</div>
      </article>
    ))}
  </div>;
}

export function Callout({ children }: { children: ReactNode }) {
  return <p className={`study-callout rounded-2xl border border-[var(--card-hover-border)] bg-[var(--surface)] p-(--study-callout-padding) ${body}`}>{children}</p>;
}

export function Table({ headers, rows, stackCards = false }: { headers: string[]; rows: string[][]; stackCards?: boolean }) {
  return (
    <div className={stackCards ? "overflow-hidden md:rounded-[var(--card-radius)] md:border md:border-[var(--card-border)] md:bg-[var(--surface)]" : "card-frame overflow-hidden bg-[var(--surface)]"}>
      <table role="table" className="block w-full table-fixed border-collapse text-left text-sm md:table">
        <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
          <tr role="row" className="bg-[var(--page)]">
            {headers.map((label) => <th key={label} scope="col" className="px-(--study-cell-x) py-(--study-cell-y) font-semibold wrap-anywhere">{label}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup" className={stackCards ? "grid gap-(--study-card-gap) md:table-row-group md:divide-y md:divide-[var(--card-border)]" : "block divide-y divide-[var(--card-border)] md:table-row-group"}>
          {rows.map((row) => (
            <tr role="row" key={row[0]} className={`grid gap-(--study-card-copy-gap) px-(--study-cell-x) py-(--study-cell-y) md:table-row md:p-0 ${stackCards ? "max-md:rounded-[var(--card-radius)] max-md:border max-md:border-[var(--card-border)] max-md:bg-[var(--surface)]" : ""}`}>
              {row.map((value, index) => (
                <td role="cell" key={headers[index]} className={`block align-top leading-(--study-muted-leading) wrap-anywhere md:table-cell md:px-(--study-cell-x) md:py-(--study-cell-y) ${index === 0 ? "font-semibold text-[var(--heading)]" : "text-(length:--study-muted-size) text-[var(--muted)]"}`}>
                  <span aria-hidden="true" className="block font-semibold text-[var(--accent-text)] md:hidden">{headers[index]}</span>{value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return <ul className="study-bullets list-disc space-y-(--study-list-item-gap) pl-5">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function RtaSummary({ count }: { count: RenderCount }) {
  const metrics = [
    { value: 3, label: "Steps", detail: "Search, Review and Select, Confirm and Pay" },
    { value: rtaDropOffReduction, suffix: "%" as const, label: "Lower checkout drop-off", highlighted: true },
    { value: 20, label: "Usability participants" },
    { value: 7, suffix: "/7" as const, label: "Accessibility criteria passed" },
  ];
  const survey = [
    [72, "wanted violation details before paying"],
    [61, "wanted photo evidence"],
    [67, "preferred paying selected fines"],
    [84, "wanted a receipt immediately"],
  ] as const;

  return <>
    <section aria-labelledby="rta-summary" className={`${surface} mt-(--study-summary-gap) border-[var(--card-hover-border)]!`}>
      <p className="mb-(--study-tag-gap) text-sm font-semibold text-[var(--accent-text)]">{rtaStudy.tags}</p>
      <h2 id="rta-summary" className="text-2xl font-bold tracking-tight text-[var(--heading)]">30-second summary</h2>
      <p className={`mt-(--study-heading-intro) ${body}`}>{rtaStudy.description}</p>
      <div className="mt-(--study-heading-content) grid gap-(--study-card-gap) md:grid-cols-3">
        {[
          ["The problem", "Users could pay fines online, but struggled to find fines, verify violations, understand amounts and trust the outcome."],
          ["What I did", "Led research, defined 5 problem areas, designed a guided 3-step flow with flexible search, evidence view, selectable fines and a transparent fee breakdown, and validated it with 20 participants."],
          ["The result", `${rtaDropOffReduction}% reduction in checkout drop-off, with every key decision backed by research and validated in usability testing. All 7 accessibility criteria passed.`],
        ].map(([heading, copy]) => (
          <div key={heading} className="border-t border-[var(--card-border)] pt-3">
            <h3 className={title}>{heading}</h3>
            <p className={`mt-(--study-card-copy-gap) ${body}`}>{copy}</p>
          </div>
        ))}
      </div>
    </section>
    <section aria-labelledby="rta-metrics" className="mt-(--study-metrics-gap)">
      <h2 id="rta-metrics" className="mb-(--study-heading-content) text-2xl font-bold tracking-tight text-[var(--heading)]">Key numbers</h2>
      <dl className="grid grid-cols-2 gap-(--study-metric-card-gap) lg:grid-cols-4">
        {metrics.map(({ value, suffix, label, detail, highlighted }) => (
          <div key={label} className="reveal min-w-0">
            <div className={`${surface} flex h-full flex-col ${highlighted ? "border-[var(--lime)]/45!" : ""}`} data-spotlight>
              <dt className="order-2 text-sm font-semibold text-[var(--heading)]">{label}</dt>
              <dd className="mb-2 text-3xl font-bold tracking-tight text-[var(--lime)] sm:text-4xl">{count(value, suffix)}</dd>
              {detail && <dd className={`order-3 mt-(--study-card-copy-gap) ${supporting}`}>{detail}</dd>}
            </div>
          </div>
        ))}
      </dl>
      <h3 className={`mt-(--study-after-metrics) mb-(--study-subheading-gap) ${title}`}>Survey findings</h3>
      <ul className="grid grid-cols-2 gap-(--study-card-gap) border-y border-[var(--card-border)] py-4 lg:grid-cols-4">
        {survey.map(([value, label]) => <li key={value} className={supporting}><strong className="mr-1 text-[var(--heading)]">{value}%</strong> {label}</li>)}
      </ul>
    </section>
  </>;
}

function ResearchAccordion() {
  const [expanded, setExpanded] = useState(true);
  const [expansionSettled, setExpansionSettled] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const panel = useRef<HTMLElement>(null);
  const panelContent = useRef<HTMLDivElement>(null);
  const incoming = useRef<HTMLDivElement>(null);
  const outgoing = useRef<HTMLDivElement>(null);
  const previousHeight = useRef(0);
  const keyboardOpen = useRef(false);
  useEffect(() => {
    if (!expanded) return;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300;
    const timer = window.setTimeout(() => setExpansionSettled(true), delay);
    return () => window.clearTimeout(timer);
  }, [expanded]);
  const stakeholderSummary = "Business and support teams wanted a simple, self-service flow. Common requests were fine verification, receipts and payment confirmation. Partial payment is supported, and users may identify themselves with different identifiers.";
  const cells = [
    ["User interview Q&A", "What helps users trust a fine? Violation details and photo evidence. What confirms payment? An immediate receipt."],
    ["Stakeholder interviews", stakeholderSummary],
    ["Empathy map", "Users seek certainty before paying and proof afterward. Anxiety builds when the violation or payable total is unclear."],
    ["Affinity mapping", "Fine Retrieval, Verification and Trust, Payment Control, Transparency, Post-Payment Confidence."],
  ];
  const interviews = [
    {
      question: "What are the primary business goals for this service?",
      responses: ["Increase digital service adoption.", "Encourage self-service payments."],
      finding: "The flow should be simple and efficient.",
      decision: "Keep process limited to 3 steps.",
    },
    {
      question: "What are the most common customer support requests?",
      responses: ["Fine verification queries.", "Receipt requests.", "Payment confirmation questions."],
      finding: "Users need more visibility and reassurance.",
      decision: "Detailed fine review and enhanced success screen.",
    },
    {
      question: "Are users allowed to pay selected fines?",
      responses: ["Yes, partial payment is supported."],
      finding: "Users need payment flexibility.",
      decision: "Selectable fine list.",
    },
    {
      question: "Are there any constraints around user identification?",
      responses: ["Users may search using different identifiers."],
      finding: "Search should not depend on a single identifier.",
      decision: "Three search options.",
    },
  ];
  const userInterviews = [
    { question: "What helps users trust a fine?", responses: ["Violation details and photo evidence."], finding: interviewRows[1][1], decision: interviewRows[1][2] },
    { question: "What confirms payment?", responses: ["An immediate receipt."], finding: interviewRows[4][1], decision: interviewRows[4][2] },
    { question: interviewRows[0][0], responses: [interviewRows[0][1]], finding: "Users need flexible retrieval methods.", decision: questions[0][2] },
    { question: interviewRows[2][0], responses: [interviewRows[2][1]], finding: "Users need control over which fines they pay.", decision: interviewRows[2][2] },
  ];
  const empathy = [
    ["Thinks", ["I hope this is the correct fine.", "I do not want to pay the wrong violation.", "How much do I need to pay in total?", "Can I pay only the fines I want?"]],
    ["Feels", ["Uncertain before payment.", "Cautious when reviewing fines.", "Relieved after successful payment."]],
    ["Sees", ["Multiple fines.", "Different payment statuses.", "Violation details.", "Payment amounts."]],
    ["Does", ["Searches using Emirates ID.", "Reviews details carefully.", "Checks fee breakdown.", "Downloads receipt."]],
    ["Pains", ["Does not remember fine numbers.", "Unsure whether a fine is valid.", "Confused when multiple fines exist."]],
    ["Gains", ["Flexible search options.", "Fine verification.", "Transparent payment summary.", "Downloadable receipt."]],
  ] as const;
  const takeaways = [
    ["Verification", "Users need confidence before payment", "Fine verification and review screens"],
    ["Transparency", "Users need payment transparency", "Detailed fee breakdown screen"],
    ["Confirmation", "Users need reassurance after payment", "Transaction summary and receipt download"],
    ["Flexibility", "Users need flexible retrieval methods", "Fine number, Emirates ID and Passport search"],
  ];
  const themes = [
    ["Fine Retrieval", ["Users forget fine numbers.", "Users use Emirates ID.", "Users use Passport.", "Multiple retrieval behaviors observed."], "Retrieval behavior is inconsistent."],
    ["Verification and Trust", ["Users want proof before payment.", "Users review details multiple times.", "Payment confidence is important."], "Trust decreases before payment commitment."],
    ["Payment Control", ["Users sometimes pay selected fines.", "Users review payable items carefully.", "Users don't always want to pay everything."], "Users need control over payment decisions."],
    ["Transparency", ["Users want clear fee information.", "Users want total amount visibility.", "Support tickets arise from payment confusion."], "Payment transparency affects confidence."],
    ["Post-Payment Confidence", ["Receipt requests are common.", "Users want proof of payment.", "Users need transaction references."], "Users require reassurance after payment."],
  ] as const;

  useEffect(() => {
    const target = panel.current;
    if (!expanded || active === null || !target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const content = panelContent.current;
    const options = { duration: reduce ? 0 : 180, easing: "ease-out" };
    const animations = previous === null ? [] : [
      incoming.current?.animate([{ opacity: 0 }, { opacity: 1 }], options),
      outgoing.current?.animate([{ opacity: 1 }, { opacity: 0 }], { ...options, fill: "forwards" }),
      content?.animate([{ height: `${previousHeight.current}px` }, { height: `${incoming.current?.offsetHeight ?? 0}px` }], { duration: reduce ? 0 : 300, easing: "ease-out" }),
    ];
    const scroll = window.setTimeout(() => {
      const navbarBottom = document.querySelector(".navbar")?.getBoundingClientRect().bottom ?? 0;
      const rail = document.querySelector<HTMLElement>('[aria-label="Case study process"]');
      const railHeight = window.innerWidth < 1024 ? (rail?.offsetHeight ?? 0) : 0;
      if (keyboardOpen.current) target.focus({ preventScroll: true });
      window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - navbarBottom - 24 - railHeight, behavior: reduce ? "instant" : "smooth" });
    }, reduce ? 0 : 300);
    return () => {
      window.clearTimeout(scroll);
      animations.forEach((animation) => animation?.cancel());
    };
  }, [active, expanded, previous]);

  function selectDetails(index: number, fromKeyboard: boolean) {
    if (index === active) {
      setActive(null);
      setPrevious(null);
      return;
    }
    previousHeight.current = panelContent.current?.getBoundingClientRect().height ?? 0;
    keyboardOpen.current = fromKeyboard;
    setPrevious(active);
    setShown(index);
    setActive(index);
  }

  const pill = "inline-flex rounded-full bg-[var(--primary)]/15 px-3 py-1 text-sm font-semibold text-[var(--accent-text)]";
  const blockLabel = "mb-2 text-sm font-semibold uppercase";
  const detailCard = "min-w-0 rounded-[20px] bg-[#1E1E26] p-7 wrap-anywhere";
  const list = (items: readonly string[]) => <ul className={`list-disc space-y-1 pl-5 ${supporting}`}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;

  function renderDetails(index: number) {
    if (index < 2) return (
      <div className="grid gap-5">
        {index === 1 && <p className={supporting}>{stakeholderSummary}</p>}
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
          {(index === 0 ? userInterviews : interviews).map(({ question, responses, finding, decision }, number) => (
            <article key={question} className={`${detailCard} grid content-start gap-3`}>
              <header><span className={pill}>Q{number + 1}</span><h3 className={`mt-(--study-tag-gap) ${title}`}>{question}</h3></header>
              <div className="rounded-xl bg-[var(--page)] p-3"><h4 className={`${blockLabel} text-[var(--heading)]`}>Sample responses</h4>{list(responses)}</div>
              <div className="rounded-xl bg-teal-400/8 p-3"><h4 className={`${blockLabel} text-teal-200`}>Finding</h4><p className={supporting}>{finding}</p></div>
              <div className="rounded-xl bg-[var(--primary)]/12 p-3"><h4 className={`${blockLabel} text-[var(--accent-text)]`}>Design decision</h4><p className={supporting}>{decision}</p></div>
            </article>
          ))}
        </div>
      </div>
    );
    if (index === 2) return (
      <div className="grid gap-5">
        <div className="grid gap-3">
          <p className={supporting}>Mapping Ahmed's thoughts, feelings and actions through the fine payment journey to uncover friction points and design opportunities.</p>
          <p className={`w-fit ${pill}`}>User: Ahmed, public transport user</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {empathy.map(([label, items]) => (
            <article key={label} className={detailCard}>
              <div className={`h-full rounded-xl p-3 ${label === "Pains" ? "bg-orange-300/8" : label === "Gains" ? "bg-emerald-300/8" : "bg-[var(--page)]"}`}>
                <h3 className={`${blockLabel} ${label === "Pains" ? "text-orange-200" : label === "Gains" ? "text-emerald-200" : "text-[var(--heading)]"}`}>{label}</h3>
                {list(items)}
              </div>
            </article>
          ))}
        </div>
        <p className={`${detailCard} ${body}`}><strong className="text-[var(--heading)]">Strategic outcome:</strong> Ahmed's cautious mindset shows that transparency is the most critical factor for his trust. Evidence-based review and flexible payment directly resolve his main fear of paying the 'wrong violation.'</p>
        <div className="grid gap-3">
          <h3 className={title}>Key takeaways</h3>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {takeaways.map(([tag, statement, result], number) => (
              <article key={tag} className={`${detailCard} grid content-start gap-3`}>
                <span className={`w-fit ${pill}`}>{String(number + 1).padStart(2, "0")}</span>
                <h4 className={title}>{tag}</h4>
                <p className={supporting}>{statement}</p>
                <p className={supporting}><strong className="text-[var(--heading)]">Led to:</strong> {result}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
    return (
      <div className="grid gap-5">
        <p className={supporting}>Five themes emerged from clustering research observations, each revealing a distinct pattern in how users experience the fine payment journey.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map(([theme, notes, pattern], number) => (
            <article key={theme} className={`${detailCard} flex flex-col gap-3`}>
              <span className={`w-fit ${pill}`}>THEME {number + 1}</span>
              <h3 className={title}>{theme}</h3>
              <div className="grow"><h4 className={`${blockLabel} text-[var(--heading)]`}>Sticky notes</h4>{list(notes)}</div>
              <div className="border-t border-white/[0.06] pt-3">
                <h4 className={`${blockLabel} text-[var(--heading)]`}>Pattern</h4>
                <p className="text-[15px] leading-relaxed font-semibold text-[var(--accent-text)]">{pattern}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card-frame bg-[var(--surface)]">
      <button type="button" aria-expanded={expanded} aria-controls="rta-research" onClick={() => { setExpansionSettled(false); setExpanded(!expanded); }} className={`flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 rounded-[var(--card-radius)] p-(--study-card-padding) text-left ${title} ${focus}`}>
        See the full research <span aria-hidden="true" className="text-xl text-[var(--accent-text)]">{expanded ? "−" : "+"}</span>
      </button>
      <div id="rta-research" inert={!expanded} aria-hidden={!expanded} className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className={`min-h-0 ${expansionSettled ? "" : "overflow-clip"}`}>
          <div className="grid px-(--study-card-padding) pt-2 pb-(--study-card-padding) sm:grid-cols-2">
            {cells.map(([label, summary], index) => (
              <div key={label} style={{ order: index * 2 }} className={`relative flex min-w-0 flex-col items-start p-7 text-left motion-safe:transition-colors motion-safe:duration-200 ${active === index ? "bg-[#8B7CFF]/8 hover:bg-[#8B7CFF]/8" : "hover:bg-white/3"}`}>
                {index > 0 && <span aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.06] ${index === 1 ? "sm:hidden" : ""}`} />}
                {index % 2 === 1 && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-px bg-white/[0.06] sm:block" />}
                {active === index && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-[#A5A0FF]" />}
                <h3 className="text-lg font-semibold text-white" id={`rta-research-topic-${index}`}>{label}</h3>
                <p className={`mt-(--study-card-copy-gap) ${supporting}`}>{summary}</p>
                <button type="button" aria-expanded={active === index} aria-controls="rta-research-details" aria-describedby={`rta-research-topic-${index}`} onClick={(event) => selectDetails(index, event.detail === 0)} className={`mt-auto inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm text-sm font-medium text-[#A5A0FF] hover:underline ${focus}`}>
                  {active === index ? "Hide details" : "View details"}
                  <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`motion-safe:transition-transform motion-safe:duration-300 ${active === index ? "-rotate-90" : "rotate-90"}`}><path d="M2.5 8h10m-4-4 4 4-4 4" /></svg>
                </button>
              </div>
            ))}
            <div style={{ order: shown * 2 + 1 }} className={`grid min-w-0 motion-safe:transition-[grid-template-rows] motion-safe:duration-300 sm:order-last! sm:col-span-2 ${active === null ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}>
              <div className="min-h-0 overflow-clip">
                <section ref={panel} id="rta-research-details" aria-labelledby={`rta-research-topic-${shown}`} inert={active === null} aria-hidden={active === null} tabIndex={-1} className={`relative border-t border-white/[0.06] p-8 ${focus}`}>
                  <span aria-hidden="true" className={`absolute top-0 left-1/2 h-1.5 w-3 -translate-x-1/2 bg-[#A5A0FF] [clip-path:polygon(50%_0,100%_100%,0_100%)] ${shown % 2 === 0 ? "sm:left-1/4" : "sm:left-3/4"}`} />
                  <div ref={panelContent} className="relative overflow-clip">
                    {previous !== null && <div key={`previous-${previous}`} ref={outgoing} inert aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0">{renderDetails(previous)}</div>}
                    <div key={`current-${shown}`} ref={incoming}>{renderDetails(shown)}</div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FlowViewer({ image, steps = flow, prefix = "rta", label = "Final payment flow", imageOffset = 4, stacked = false }: {
  image: RenderImage;
  steps?: readonly (readonly [string, string])[];
  prefix?: string;
  label?: string;
  imageOffset?: number;
  stacked?: boolean;
}) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className={surface}>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {steps.map(([label], index) => (
          <button
            ref={(element) => { buttons.current[index] = element; }}
            key={label}
            type="button"
            id={`${prefix}-tab-${index}`}
            role="tab"
            data-interaction-sound="click"
            aria-selected={index === active}
            aria-controls={`${prefix}-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            className={`min-h-11 cursor-pointer rounded-full border px-3 text-sm font-semibold ${index === active ? "border-[var(--accent-text)] text-[var(--heading)]" : "border-[var(--card-border)] text-[var(--muted)] hover:text-[var(--heading)]"} ${focus}`}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const next = event.key === "Home" ? 0 : event.key === "End" ? steps.length - 1
                : event.key === "ArrowRight" ? (index + 1) % steps.length
                : event.key === "ArrowLeft" ? (index + steps.length - 1) % steps.length : null;
              if (next === null) return;
              event.preventDefault();
              setActive(next);
              buttons.current[next]?.focus();
            }}
          >{label}</button>
        ))}
      </div>
      {steps.map(([label, copy], index) => (
        <div key={label} id={`${prefix}-panel-${index}`} role="tabpanel" aria-labelledby={`${prefix}-tab-${index}`} hidden={index !== active} className={index === active ? `mt-(--study-heading-content) grid gap-x-(--study-card-gap) gap-y-(--study-image-before)${stacked ? "" : " lg:grid-cols-[2fr_3fr] lg:items-center"}` : "hidden"}>
          <div><h3 className={title}>{label}</h3><p className={`mt-(--study-subheading-gap) ${body}`}>{copy}</p></div>
          {image(index + imageOffset)}
        </div>
      ))}
    </div>
  );
}

type ProcessStages = readonly (readonly [string, string])[];

export function Stage({ index, intro, endsWithImage, children, steps = stages, prefix = "rta" }: { index: number; intro?: string; endsWithImage?: boolean; children: ReactNode; steps?: ProcessStages; prefix?: string }) {
  const [id, name] = steps[index];
  return (
    <section id={`${prefix}-${id}`} aria-labelledby={`${prefix}-${id}-title`} data-ends-with-image={endsWithImage ? "" : undefined} className="scroll-mt-20 lg:scroll-mt-4">
      <p className="kicker">Stage 0{index + 1}</p>
      <h2 id={`${prefix}-${id}-title`} tabIndex={-1} className="mt-2 text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">{name}</h2>
      {intro && <p className={`mt-(--study-heading-intro) ${body}`}>{intro}</p>}
      <div className={`study-blocks grid gap-(--study-block-gap) ${intro ? "mt-(--study-intro-gap)" : "mt-(--study-heading-content)"}`}>{children}</div>
    </section>
  );
}

function Impact({ count }: { count: RenderCount }) {
  return (
    <section aria-labelledby="rta-impact" className="study-blocks grid gap-(--study-block-gap)">
      <header>
        <p className="kicker">Impact</p>
        <h2 id="rta-impact" className="mt-2 text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">Less hesitation, fewer drop-offs.</h2>
      </header>
      <div className="reveal">
        <div className={`${surface} border-[var(--lime)]/45!`} data-spotlight>
          <p className="text-5xl leading-none font-bold tracking-tight text-[var(--lime)] sm:text-6xl">{count(rtaDropOffReduction, "%")}</p>
          <p className="mt-3 text-xl font-semibold text-[var(--heading)]">reduction in checkout drop-off</p>
          <p className={`mt-(--study-paragraph-gap) border-t border-[var(--card-border)] pt-3 ${supporting}`}><strong className="font-semibold">How it was measured:</strong> {impactMeasurement}</p>
        </div>
      </div>
      <div>
        <h3 className={`mb-3 ${title}`}>Why the number moved</h3>
        <Table headers={["Research finding", "Design decision", "Drop-off risk addressed"]} rows={impactRows} stackCards />
      </div>
      <div>
        <h3 className={`mb-3 ${title}`}>Validated before launch</h3>
        <ul className="grid gap-(--study-card-gap) md:grid-cols-3">
          {impactValidation.map(([value, label]) => (
            <li key={value} className={`${surface} reveal`}>
              <strong className="text-2xl font-bold text-[var(--heading)]">{value}</strong>
              <p className={`mt-(--study-card-copy-gap) ${supporting}`}>{label}</p>
            </li>
          ))}
        </ul>
      </div>
      <figure className={`${surface} study-callout border-s-2! p-(--study-callout-padding)!`}>
        <blockquote className="max-w-(--study-measure) text-base leading-(--study-body-leading) text-[var(--heading)]">“The redesign didn't just improve the interface — it streamlined the fine payment journey, making payments faster, clearer, and easier for users.”</blockquote>
        <figcaption className={`mt-(--study-caption-gap) ${supporting}`}>Beta user feedback</figcaption>
      </figure>
    </section>
  );
}

export function ProcessRail({ steps = stages, prefix = "rta", blackActiveText = false, children }: { steps?: ProcessStages; prefix?: string; blackActiveText?: boolean; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const rail = useRef<HTMLElement>(null);
  const railButtons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const sections = steps.map(([id]) => document.getElementById(`${prefix}-${id}`));
    let frame = 0;
    const measure = () => {
      frame = 0;
      const bar = rail.current;
      if (!bar) return;
      const bounds = bar.getBoundingClientRect();
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const offset = Math.min(desktop ? bounds.top + 56 : bounds.bottom + 24, window.innerHeight * .5);
      let next = 0;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= offset) next = index;
      });
      setActive(next);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [prefix, steps]);

  useEffect(() => {
    const bar = rail.current;
    const item = railButtons.current[active];
    if (!bar || !item || bar.scrollWidth <= bar.clientWidth) return;
    const viewport = bar.getBoundingClientRect();
    const bounds = item.getBoundingClientRect();
    if (bounds.left < viewport.left + 8 || bounds.right > viewport.right - 8) {
      bar.scrollLeft += bounds.left - viewport.left - (bar.clientWidth - bounds.width) / 2;
    }
  }, [active]);

  return (
    <div className={`study-process grid min-w-0 items-start gap-6 lg:grid-cols-[var(--study-rail-width)_minmax(0,1fr)] lg:gap-(--study-rail-gap) ${prefix === "rta" ? "mt-(--study-block-gap)" : "mt-(--study-after-metrics)"}`}>
      <nav ref={rail} aria-label="Case study process" className="card-frame sticky top-[var(--nav-offset,98px)] z-20 flex min-w-0 gap-1 overflow-x-auto bg-[var(--surface)] p-2 lg:flex-col lg:overflow-visible">
        <p className="hidden px-3 pt-2 pb-1 text-sm font-semibold text-[var(--muted)] lg:block">Process</p>
        {steps.map(([id, label], index) => (
          <button
            ref={(element) => { railButtons.current[index] = element; }}
            key={id}
            type="button"
            aria-current={active === index ? "step" : undefined}
            data-interaction-sound="click"
            aria-controls={`${prefix}-${id}`}
            className={`flex min-h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-3 text-left text-sm font-semibold motion-safe:transition-colors motion-safe:duration-200 lg:rounded-xl ${focus} ${active === index ? `bg-[var(--lime)] font-semibold! ${blackActiveText ? "text-black!" : "text-[var(--page)]!"}` : "text-[var(--muted)] hover:bg-white/6 hover:text-[var(--heading)]!"}`}
            onClick={() => {
              const section = document.getElementById(`${prefix}-${id}`);
              section?.scrollIntoView();
              document.getElementById(`${prefix}-${id}-title`)?.focus({ preventScroll: true });
            }}
          ><span className="tabular-nums">0{index + 1}</span>{label}</button>
        ))}
      </nav>
      <div className="study-stages grid min-w-0">
        {children}
      </div>
    </div>
  );
}

export function RtaProcess({ image, count }: { image: RenderImage; count: RenderCount }) {
  return (
    <ProcessRail>
        <section aria-labelledby="rta-overview" data-ends-with-image="" className="study-blocks grid gap-(--study-block-gap)">
          <h2 id="rta-overview" className="text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">Overview</h2>
          <InfoCards items={[
            ["The challenge", "While the existing service supported online fine payments, users struggled to locate fines, review violation details, understand payable amounts and confirm that payment succeeded. The challenge was a more transparent, confidence-driven experience without adding process complexity."],
            ["The objective", "Design a guided 3-step experience that simplifies fine retrieval, improves violation verification, increases payment transparency and reassures users after payment."],
          ]} />
          {image(0)}
        </section>
        <Stage index={0} intro="I listened to users and stakeholders before designing anything.">
          <InfoCards columns="md:grid-cols-3" items={[
            ["User interviews", "Individual public transport users"],
            ["Stakeholder interviews", "Business partners and operational stakeholders"],
            ["Survey", "Residents and visitors"],
          ]} />
          <Table headers={["Question", "Finding", "Design impact"]} rows={interviewRows} />
          <InfoCards items={[
            ["Ahmed · 34", <><p className="mb-2">Primary persona · Frequent transit user</p><Bullets items={["Goals: Find fines quickly; pay only selected fines.", "Pain points: Forgetting fine numbers; unclear fees."]} /></>],
            ["Michael · 41", <><p className="mb-2">Secondary persona · Occasional visitor</p><Bullets items={["Goals: Search with a passport; download proof of payment.", "Pain points: Unfamiliar identifiers; difficulty verifying a violation."]} /></>],
          ]} />
          <ResearchAccordion />
          <Callout><strong className="text-[var(--heading)]">Strategic outcome:</strong> transparency is the most critical factor for user trust.</Callout>
        </Stage>
        <Stage index={1}>
          {image(1)}
          <Callout>Anxiety peaks during fine verification, so I strengthened the Verify Fines phase with photographic evidence.</Callout>
          <ol className={`${surface} divide-y divide-[var(--card-border)]`}>
            {questions.map(([heading, question, outcome], index) => (
              <li key={heading} className="grid gap-2 py-3 first:pt-0 last:pb-0 md:grid-cols-[1fr_1.4fr_1fr]">
                <h3 className={title}><span className="mr-2 text-[var(--accent-text)]">0{index + 1}</span>{heading}</h3>
                <p className={body}><strong className="text-[var(--heading)]">How might we</strong> {question}</p>
                <p className={body}><strong className="text-[var(--heading)]">Led to:</strong> {outcome}</p>
              </li>
            ))}
          </ol>
          <InfoCards items={[
            ["In scope", <Bullets items={["Fine retrieval and review", "Fine selection", "Payment confirmation and receipt access"]} />],
            ["Out of scope", <Bullets items={["Dispute process and gateway redesign", "Fine generation", "Backend calculation logic"]} />],
          ]} />
        </Stage>
        <Stage index={2} endsWithImage>
          <div>
            <h3 className={title}>Decisions I made</h3>
            <div className="mt-(--study-subheading-gap) grid gap-(--study-decision-gap) sm:grid-cols-2 xl:grid-cols-3">
              {decisions.map(([heading, options, chosen]) => (
                <article key={heading} className={surface} data-spotlight>
                  <h4 className={title}>{heading}</h4>
                  <p className={`mt-(--study-card-copy-gap) ${body}`}>{options}</p>
                  <p className="mt-(--study-decision-part-gap) text-sm font-semibold text-[var(--accent-text)]">Chosen: {chosen}</p>
                </article>
              ))}
            </div>
            <p className={`mt-3 ${body}`}>Facilitated with the product owner, business analyst and customer support.</p>
          </div>
          <div className="study-image-group grid gap-(--study-image-before)">{image(2)}{image(3)}</div>
        </Stage>
        <Stage index={3} endsWithImage>
          <div className="mb-1 sm:mb-0"><FlowViewer image={image} /></div>
          <div>
            <h3 className={`mb-3 ${title}`}>Wireframe to final UI</h3>
            <div className="mt-(--study-image-before) grid gap-(--study-image-before)">{image(9)}{image(10)}</div>
          </div>
        </Stage>
        <Stage index={4}>
          <InfoCards columns="md:grid-cols-3" items={[
            ["Participants", "20 participants: UAE residents and international visitors."],
            ["Scenarios", "Search with Emirates ID, review multiple fines and pay only one, verify using View Image, pay and download the receipt."],
            ["Objective", "Can users search, review and pay without guidance?"],
          ]} />
          <div><h3 className={`mb-3 ${title}`}>What I observed and changed</h3><Table headers={["Observation", "Design change"]} rows={observations} /></div>
          <div>
            <h3 className={`mb-3 ${title}`}>A/B results</h3>
            <InfoCards columns="md:grid-cols-3" items={comparisons.map(([heading, a, b, finding]) => [heading, <>
              <p>Version A: {a}</p>
              <p className="mt-1 font-semibold text-[var(--lime)]">Version B: {b} · Winner</p>
              <p className="mt-2">{finding}</p>
            </>])} />
          </div>
          <div className={surface}>
            <div className="flex flex-wrap items-center gap-3"><h3 className={title}>Accessibility</h3><span className={limeChip}>7/7 criteria passed</span></div>
            <ul className="mt-3 flex flex-wrap gap-2">{accessibility.map((criterion) => <li key={criterion} className={chip}>{criterion}</li>)}</ul>
          </div>
          <Callout>Participants completed the payment journey independently, and the design was ready for developer handoff with only minor refinements.</Callout>
        </Stage>
        <Impact count={count} />
        <section aria-labelledby="rta-outcome" className="study-blocks grid gap-(--study-block-gap)">
          <h2 id="rta-outcome" className="text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">Outcome and reflection</h2>
          <div className={surface} data-spotlight>
            <h3 className={title}>Result</h3>
            <p className={`mt-(--study-card-copy-gap) ${body}`}><strong className="text-[var(--heading)]">{rtaDropOffReduction}% reduction in checkout drop-off</strong></p>
          </div>
          <InfoCards items={[
            ["What worked", <ul className="list-disc space-y-3 pl-5">
              <li>Redesigned the Public Transport Fine Payment experience into a <strong>simplified multi-step flow</strong>, improving <strong>search discoverability, payment transparency and user confidence</strong>.</li>
              <li>In <strong>Search for Fines</strong>, added <strong>Fine Number, Emirates ID and Passport</strong> as clearly visible cards with <strong>radio selection</strong>, so users can find their fines <strong>without remembering a specific fine number</strong>.</li>
            </ul>],
            ["What I'd do next", <>
              <p className={supporting}>Building on this flow, the next phase covers:</p>
              <ul role="list" className="mt-(--study-list-gap) grid gap-3">
                {[
                  ["Bulk payment", "M5 16H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v1M8 8h12a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm-1 4h14"],
                  ["Installments", "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-2v4m10-4v4M3 10h18"],
                  ["Refunds", "m8 5-5 5 5 5m-5-5h11a5 5 0 0 1 0 10h-3"],
                  ["Approvals", "m5 12 4 4L19 6"],
                ].map(([label, path]) => (
                  <li key={label} className="flex items-center gap-2.5">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[var(--accent-text)]"><path d={path} /></svg>
                    <strong>{label}</strong>
                  </li>
                ))}
              </ul>
            </>],
          ]} />
        </section>
    </ProcessRail>
  );
}
