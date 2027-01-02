import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, RefObject } from "react";
import { preload } from "react-dom";
import image6 from "@/imports/Image__6_.jpg";
import googleLogo from "@/imports/material-icon-theme_google1.png";
import { caseStudies } from "./caseStudies";
import type { CaseStudy, CaseStudyImage } from "./caseStudies";
import { RtaProcess, RtaSummary, chip, rtaImages, rtaStudy } from "./RtaCaseStudy";
import { DocWriterProcess, DocWriterSummary, docWriterResponsibilities, docWriterStudy } from "./DocWriterCaseStudy";
import { assetPath } from './utils/assetPath';
import { useInteractionSound } from "./useInteractionSound";
import "./caseStudyRhythm.css";

type IconName =
  | "arrow"
  | "behance"
  | "business"
  | "consumer"
  | "download"
  | "enterprise"
  | "figma"
  | "figjam"
  | "finance"
  | "flows"
  | "linkedin"
  | "mail"
  | "menu"
  | "miro"
  | "prototype"
  | "research"
  | "sparkles"
  | "systems"
  | "testing"
  | "wireframe"
  | "accessibility"
  | "x";

const selectedWorkIconStroke = "rgb(168, 159, 255)";

function Icon({ name, size = 20, shapeStroke }: { name: IconName; size?: number; shapeStroke?: string }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    behance: <><path d="M3 7h6.5a3 3 0 0 1 0 6H3V7Zm0 6h7a3.5 3.5 0 0 1 0 7H3v-7ZM15 8h6M14.5 15.5h7s.2-5.5-3.5-5.5c-4 0-4.5 4.2-4.5 5.5s.8 4.5 4.5 4.5c2.5 0 3.5-1.5 3.5-1.5" /></>,
    business: <><rect x="3" y="7" width="18" height="13" rx="2" stroke={shapeStroke} /><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" stroke={shapeStroke} /></>,
    consumer: <><path d="M20.8 8.5c0 5.1-8.8 10.5-8.8 10.5S3.2 13.6 3.2 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.8 1.5Z" /></>,
    download: <><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" /></>,
    enterprise: <><path d="M4 21V5l8-3 8 3v16M9 8h1m4 0h1M9 12h1m4 0h1M9 16h1m4 0h1M2 21h20" stroke={shapeStroke} /></>,
    figma: <><path d="M8 3h4v6H8a3 3 0 0 1 0-6Z" /><path d="M12 3h4a3 3 0 1 1 0 6h-4V3ZM12 9h4a3 3 0 1 1-4 0ZM8 9h4v6H8a3 3 0 1 1 0-6ZM8 15h4v3a3 3 0 1 1-3-3Z" /></>,
    figjam: <><path d="M6 4h12v16H6zM9 8h6M9 12h6M9 16h3" /></>,
    finance: <><path d="M4 19V9m5 10V5m6 14v-7m5 7V3M2 21h20" stroke={shapeStroke} /></>,
    flows: <><rect x="8" y="3" width="8" height="5" rx="1" /><path d="M12 8v5m-7 3v-3h14v3" /><rect x="2" y="16" width="6" height="5" rx="1" /><rect x="16" y="16" width="6" height="5" rx="1" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v2a5 5 0 0 1 2-3ZM2 9h4v12H2z" /><path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    miro: <path d="M4 20 8 4m1 16 5-16m0 16 6-16" />,
    prototype: <><circle cx="12" cy="12" r="3" /><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M18.4 5.6l-2.1 2.1m-8.6 8.6-2.1 2.1" /></>,
    research: <><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6M10 7v6M7 10h6" /></>,
    sparkles: <path d="M10 3 12 9l6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm9 12v6m-3-3h6M19 3v4m-2-2h4" />,
    systems: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    testing: <><path d="M9 3h6l1 4H8l1-4ZM7 7h10l2 14H5L7 7Z" /><path d="m9 14 2 2 4-5" /></>,
    wireframe: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
    accessibility: <><circle cx="12" cy="4" r="2" /><path d="M5 8h14M12 8v5m0 0-4 8m4-8 4 8" /></>,
    x: <path d="M6 6l12 12M18 6 6 18" />,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const navItems = [
  ["work", "Work"],
  ["skills", "Skills"],
  ["certifications", "Certifications"],
  ["contact", "Contact"],
];

const domains: { name: string; description: string; tags: string[]; icon: IconName }[] = [
  {
    name: "B2B",
    description: "Streamlined dashboards and workflows for business teams, built to reduce complexity and save time.",
    tags: ["Dashboards", "Workflows", "Admin Tools"],
    icon: "business",
  },
  {
    name: "B2C",
    description: "Engaging, user-friendly web and mobile experiences designed around real customer needs.",
    tags: ["Mobile Apps", "Web", "User Journeys"],
    icon: "consumer",
  },
  {
    name: "Enterprise",
    description: "Scalable, accessible design systems and complex product experiences for large organizations.",
    tags: ["Design Systems", "Complex Flows", "Accessibility"],
    icon: "enterprise",
  },
  {
    name: "Finance",
    description: "Clear, trustworthy interfaces for financial products, making data-heavy tasks simple and secure.",
    tags: ["Data Visualization", "Transactions", "Security"],
    icon: "finance",
  },
];

type SkillItem = { name: string; icon: IconName };

const tools: (SkillItem & { description: string; primary?: boolean })[] = [
  { name: "Figma", icon: "figma", description: "Design, prototyping, systems", primary: true },
  { name: "FigJam", icon: "figjam", description: "Workshops and flow mapping" },
  { name: "Miro", icon: "miro", description: "Research synthesis" },
  { name: "Gen AI", icon: "sparkles", description: "Faster ideation" },
];

const skillPanels: (SkillItem & { description: string; items: SkillItem[] })[] = [
  {
    name: "Research & Strategy", icon: "research", description: "Understanding people and framing the right problem.",
    items: [{ name: "User Research", icon: "research" }, { name: "Design Thinking", icon: "figjam" }, { name: "Usability Testing", icon: "testing" }],
  },
  {
    name: "Design & Craft", icon: "prototype", description: "Turning insights into clear, intuitive experiences.",
    items: [{ name: "Interaction Design", icon: "prototype" }, { name: "User Flows", icon: "flows" }, { name: "Wireframing & Prototyping", icon: "wireframe" }],
  },
  {
    name: "Systems & Inclusion", icon: "systems", description: "Building consistent, accessible, scalable products.",
    items: [{ name: "Design Systems", icon: "systems" }, { name: "Accessibility", icon: "accessibility" }, { name: "Developer Handoff", icon: "arrow" }],
  },
];

const skillsGroupLabel = "mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--muted)]";
const skillsSurface = "card-frame bg-[var(--surface)]";

function SkillsIconTile({ icon }: { icon: IconName }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--primary)]/15 text-[var(--accent-text)] transition-shadow duration-300 group-hover:shadow-[var(--hover-shadow)]">
      <Icon name={icon} size={21} />
    </span>
  );
}

function SkillsShowcase() {
  return (
    <div className="grid gap-[var(--section-group-gap)]">
      <div role="group" aria-labelledby="tools-group-label">
        <p id="tools-group-label" className={`${skillsGroupLabel} reveal`}>Tools</p>
        <ul data-spotlight className={`${skillsSurface} reveal grid grid-cols-1 min-[681px]:grid-cols-2 lg:grid-cols-4`}>
          {tools.map((tool) => (
            <li key={tool.name} className="flex min-w-0 items-center gap-3 border-t border-[var(--surface-line)] px-4 py-3 first:border-t-0 min-[681px]:even:border-l min-[681px]:nth-2:border-t-0 lg:min-h-22 lg:border-t-0 lg:not-first:border-l">
              <SkillsIconTile icon={tool.icon} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p className="text-sm leading-5 font-bold text-[var(--heading)]">{tool.name}</p>
                  {tool.primary && <span className="rounded-full bg-[var(--lime)] px-2 py-0.5 text-xs leading-4 font-bold text-[var(--ink)]">Primary</span>}
                </div>
                <p className="text-sm leading-5 text-[var(--muted)]">{tool.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div role="group" aria-labelledby="skills-group-label">
        <p id="skills-group-label" className={`${skillsGroupLabel} reveal`}>Skills</p>
        <ul className="grid grid-cols-1 gap-5 min-[681px]:grid-cols-2 lg:grid-cols-3">
          {skillPanels.map((panel) => (
            <li key={panel.name} className="reveal min-w-0 min-[681px]:last:col-span-2 lg:last:col-span-1">
              <div data-spotlight className={`${skillsSurface} group h-full p-4 sm:p-5`}>
                <SkillsIconTile icon={panel.icon} />
                <p className="mt-2 text-base leading-6 font-bold text-[var(--heading)]">{panel.name}</p>
                <p className="mt-1 text-sm leading-5 text-[var(--muted)] lg:min-h-10">{panel.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2 border-t border-[var(--surface-line)] pt-3">
                  {panel.items.map((item) => (
                    <li key={item.name} className="flex min-h-9 max-w-full items-center gap-2 rounded-full border border-[var(--surface-line)] bg-[var(--page)] px-3 py-1 text-sm leading-5 font-medium text-[var(--text)] transition-colors duration-300 hover:border-[var(--accent-text)] hover:bg-[var(--primary)]/15">
                      <span className="shrink-0 text-[var(--accent-text)]"><Icon name={item.icon} size={16} /></span>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Add cards here; supply a certificate URL and an uploaded logo path when ready.
const certifications = [
  { id: "google-1", organization: "Google", title: "Google UX Design ", url: "https://coursera.org/share/04b1915b1dccc73d29fcd4ce16e7ca88", logo: "" },
  ...Array.from({ length: 5 }, (_, index) => ({
    id: `ixdf-${index + 1}`, organization: "IxDF",
    title: [
      "AI for Designers",
      "UX Design for Augmented Reality",
      "Object-Oriented UI Design: Build Interfaces Users Love",
      "Gestalt Psychology and Web Design: The Ultimate Guide",
      "In progress : Human computer interaction",
    ][index],
    url: index === 0
      ? "https://ixdf.org/members/sanjeev-kumar-nakkina/certificate/course/978b6eb0-e60a-4f21-9f26-61939638f4ae"
      : index === 1 ? "https://ixdf.org/members/sanjeev-kumar-nakkina/certificate/course/59ab6713-be45-4a43-b5c1-0896aef3c799"
      : index === 2 ? "https://ixdf.org/members/sanjeev-kumar-nakkina/certificate/course/98536d7f-61fc-4445-9e04-169583f0f436"
      : index === 3 ? "https://ixdf.org/members/sanjeev-kumar-nakkina/certificate/course/711cb5f7-98ed-4254-a2a5-6b13a2bac2f6"
      : "https://ixdf.org/members/sanjeev-kumar-nakkina/certificate/course/ca513b45-2ce0-4d60-b238-2a3c626bccfd",
    logo: "",
  })),
];

function CertificationCard({ course }: { course: typeof certifications[number] }) {
  const [logoFailed, setLogoFailed] = useState(false);
  return (
    <article data-spotlight className="card-frame card-frame--certification group relative flex h-full min-w-0 flex-col bg-[var(--surface)] p-5 shadow-[var(--surface-shadow)] hover:-translate-y-1 motion-reduce:transform-none sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="grid size-[56px] shrink-0 place-items-center overflow-hidden rounded-[14px] border border-white/12 bg-white p-[6px] [&>img]:size-full [&>img]:rounded-[10px] [&>img]:object-contain [&>img]:object-center">
        {course.organization === "IxDF" && !logoFailed ? (
          <img src={`${import.meta.env.BASE_URL}assets/ixdf-logo.png`} alt="Interaction Design Foundation (IxDF) logo"onError={() => setLogoFailed(true)}/>
        ) : course.organization === "IxDF" ? (
          <span className="text-sm font-bold text-[var(--ink)]" role="img" aria-label="IxDF logo unavailable">IxDF</span>
        ) : course.id === "google-1" && !logoFailed ? (
          <img src={googleLogo} alt="Google logo" onError={() => setLogoFailed(true)} />
        ) : course.logo && !logoFailed ? (
          <img src={course.logo} alt={`${course.organization} logo`} onError={() => setLogoFailed(true)} />
        ) : (
          <svg className="h-8 w-8 shrink-0 text-[var(--primary)]" viewBox="0 0 32 32" fill="none" role="img" aria-label={`${course.organization} logo placeholder`}>
            <rect x="3" y="3" width="26" height="26" rx="5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="m9 20 5-6 4 4 3-3 3 5M11 10h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        </div>
        <span aria-hidden="true" className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--control-line)] text-lg text-[var(--accent-text)] transition-colors group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white group-focus-within:bg-[var(--primary)] group-focus-within:text-white">↗</span>
      </div>
      <p className="m-0 mb-2 text-sm font-medium text-[var(--muted)]">{course.organization}</p>
      <h3 style={{ boxShadow: "none" }} className="m-0 line-clamp-2 text-xl leading-7 font-bold tracking-[-0.03em] text-white">{course.title}</h3>
      {course.url ? (
        <a className="absolute inset-0 rounded-[var(--card-radius)] focus-visible:outline-none" href={course.url} target="_blank" rel="noopener noreferrer" draggable={false} aria-label={`View certificate for ${course.title.trim()} (opens in a new tab)`} />
      ) : (
        <span className="absolute inset-0 cursor-not-allowed rounded-[var(--card-radius)]" role="link" aria-disabled="true" aria-label={`Certificate for ${course.title}: URL not added yet`} title="Certificate URL will be added soon" />
      )}
    </article>
  );
}

function AmbientLayer() {
  return (
    <div aria-hidden="true" className="ambient-layer pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {[1, 2, 3, 4, 5].map((blob) => <div key={blob} className={`ambient-blob ambient-blob--${blob}`} />)}
      <div className="ambient-grain" />
    </div>
  );
}

function Certifications() {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef({ hover: false, touch: false, focus: false });
  const drag = useRef<{ x: number; scroll: number } | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [manuallyPaused, setManuallyPaused] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    element.querySelectorAll<HTMLElement>('[data-duplicate="true"] a').forEach((link) => { link.tabIndex = -1; });
    if (reducedMotion || manuallyPaused) return;
    let frame = 0;
    let previous = performance.now();
    let offset = element.scrollLeft;
    const tick = (now: number) => {
      const elapsed = Math.min(now - previous, 64);
      previous = now;
      if (!paused.current.hover && !paused.current.touch && !paused.current.focus && !document.hidden) {
        const first = element.firstElementChild as HTMLElement | null;
        const duplicate = element.children[certifications.length] as HTMLElement | undefined;
        const cycle = first && duplicate ? duplicate.offsetLeft - first.offsetLeft : 0;
        if (cycle > 0) {
          offset = (offset + elapsed * 0.045) % cycle;
          element.scrollLeft = offset;
        }
      } else offset = element.scrollLeft;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, manuallyPaused]);
  return (
    <section id="certifications" aria-labelledby="certifications-title" tabIndex={-1}>
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] min-[681px]:w-[calc(100%-48px)]">
        <SectionTitle
          headingId="certifications-title"
          kicker="Certifications"
          title="Always learning, always growing."
          copy="Formal training in UX and interaction design that backs up my hands-on work, and I keep learning."
        />
        <div className="relative reveal">
        {!reducedMotion && <button className="sr-only z-20 min-h-11 rounded-full bg-[var(--surface)] px-4 text-sm text-[var(--accent-text)] focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:outline-2 focus:outline-[var(--accent-text)]" aria-pressed={manuallyPaused} onClick={() => setManuallyPaused((value) => !value)}>{manuallyPaused ? "Resume carousel" : "Pause carousel"}</button>}
        <div ref={track} id="certifications-track" role="region" aria-roledescription="carousel" aria-label="Certifications" tabIndex={0}
          className="flex gap-5 overflow-x-auto py-6 [--carousel-fade:6%] min-[681px]:[--carousel-fade:8%] [mask-image:linear-gradient(to_right,transparent_0%,#000_var(--carousel-fade),#000_calc(100%_-_var(--carousel-fade)),transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,#000_var(--carousel-fade),#000_calc(100%_-_var(--carousel-fade)),transparent_100%)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-text)]"
          onMouseEnter={() => { paused.current.hover = true; }}
          onMouseLeave={() => { paused.current.hover = false; }}
          onTouchStart={() => { paused.current.touch = true; }}
          onTouchEnd={() => { paused.current.touch = false; }}
          onTouchCancel={() => { paused.current.touch = false; }}
          onFocusCapture={() => { paused.current.focus = true; }}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) paused.current.focus = false; }}
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse" || (event.target as HTMLElement).closest("button")) return;
            drag.current = { x: event.clientX, scroll: event.currentTarget.scrollLeft };
            event.currentTarget.style.scrollSnapType = "none";
          }}
          onPointerMove={(event) => {
            if (drag.current && Math.abs(event.clientX - drag.current.x) > 6) {
              event.currentTarget.setPointerCapture(event.pointerId);
              event.currentTarget.scrollLeft = drag.current.scroll - (event.clientX - drag.current.x);
            }
          }}
          onPointerLeave={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
              drag.current = null;
              event.currentTarget.style.scrollSnapType = "";
            }
          }}
          onPointerUp={(event) => { drag.current = null; event.currentTarget.style.scrollSnapType = ""; }}
          onPointerCancel={(event) => { drag.current = null; event.currentTarget.style.scrollSnapType = ""; }}
        >
          {(reducedMotion ? certifications : [...certifications, ...certifications]).map((course, index) => (
            <div key={`${course.id}-${index}`} data-duplicate={index >= certifications.length} aria-hidden={index >= certifications.length || undefined} role="group" aria-roledescription="slide" aria-label={`${index % certifications.length + 1} of ${certifications.length}`} className="w-[82%] shrink-0 select-none md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]">
              <CertificationCard course={course} />
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, copy, headingId }: { kicker: string; title: string; copy?: string; headingId?: string }) {
  return (
    <div className="section-heading">
      <p className="kicker reveal">{kicker}</p>
      <div>
        <h2 className="reveal" id={headingId}>{title}</h2>
        {copy && <p className="section-copy reveal">{copy}</p>}
      </div>
    </div>
  );
}

// Pexels (payments, gaming, cinema): 6347729, 3165335, 7991579.
const contactPhotos = [
  { file: "workspace", label: "Design workspace", chip: "Enterprise UX", alt: "A laptop displaying wireframes beside sticky notes, a workflow sketchbook, and a cup of coffee on a dark desk.", crop: "object-center" },
  { file: "payments", label: "Mobile finance", chip: "Payments", alt: "Hands tapping a finance app on a phone in front of a laptop.", crop: "object-[50%_64%]" },
  { file: "gaming", label: "Gaming", alt: "A game controller and headphones on a dark desk lit in purple.", crop: "object-[12%_85%]" },
  { file: "cinema", label: "Cinema", alt: "Rows of red seats facing a glowing screen in a warmly lit movie theater.", crop: "object-[50%_57%]" },
];

function ContactPhoto({ photo, index }: { photo: typeof contactPhotos[number]; index: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={`card-frame reveal group relative m-0 min-h-0 min-w-0 overflow-hidden bg-[var(--surface)] shadow-[var(--surface-shadow)] ${index === 0 ? "min-[681px]:row-span-3" : ""}`} style={{ transitionDelay: `${index * 85}ms, ${index * 85}ms, 0ms` }}>
      {failed ? (
        <div role="img" aria-label={`${photo.alt} Image unavailable.`} className="grid h-full place-content-center px-3 text-center text-sm font-semibold text-[var(--text)]">{photo.label} · Photo unavailable</div>
      ) : (
        <img src={`${import.meta.env.BASE_URL}assets/contact/${photo.file}.jpg`} alt={photo.alt} decoding="async" onError={() => setFailed(true)} className={`absolute inset-0 h-full w-full object-cover brightness-[0.92] sepia-[0.12] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03] ${photo.crop}`}/>
      )}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#5B4CF0]/[0.12]" />
      {photo.chip && <figcaption className="absolute bottom-4 left-4 hidden rounded-full bg-[#D7F36B] px-3.5 py-2 text-xs font-bold text-black shadow-[0_4px_14px_rgba(0,0,0,0.20)] min-[681px]:block">{photo.chip}</figcaption>}
    </figure>
  );
}

function ContactCollage() {
  return (
    <div className="grid h-[340px] min-w-0 grid-cols-2 grid-rows-2 gap-4 self-center min-[681px]:h-[500px] min-[681px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] min-[681px]:grid-rows-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
      {contactPhotos.map((photo, index) => <ContactPhoto key={photo.file} photo={photo} index={index} />)}
    </div>
  );
}

function CountUp({ value, suffix }: { value: number; suffix?: "+" | "%" | "/7" }) {
  return (
    <span className="count-up">
      <span className="sr-only">{value}{suffix}</span>
      <span aria-hidden="true"><span className="count-up-digits" data-count-to={value} style={{ minInlineSize: `${String(value).length}ch` }}>{value}</span>{suffix}</span>
    </span>
  );
}

function usePortfolioReveals(scope?: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window)) return;
    const groups = scope
      ? scope.current?.querySelectorAll<HTMLElement>("section")
      : document.querySelectorAll<HTMLElement>("main:not([data-case-study]) > section, .site-content > footer");
    const pending = new Set<HTMLElement>();
    const delays = new Map<Element, number>();
    const counters = scope
      ? scope.current?.querySelectorAll<HTMLElement>("[data-count-to]")
      : document.querySelectorAll<HTMLElement>("main:not([data-case-study]) [data-count-to]");
    const counts = new Map<HTMLElement, { from: number; to: number; shown: number }>();
    const observedCounts = new Set<HTMLElement>();
    let frame = 0;

    const startReveal = (element: HTMLElement) => {
      if (pending.delete(element)) {
        element.classList.remove("reveal-pending");
        element.classList.add("reveal-enter");
      }
    };

    const tick = (now: number) => {
      frame = 0;
      for (const [element, count] of counts) {
        const elapsed = Math.max(0, Math.min(1, (now - count.from) / 1600));
        const value = Math.floor(count.to * (1 - (1 - elapsed) ** 3));
        if (value !== count.shown) element.textContent = String(count.shown = value);
        if (elapsed === 1) counts.delete(element);
      }
      if (counts.size) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries) => {
      if (motion.matches) return;
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.15) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        if (!observedCounts.delete(element)) {
          startReveal(element);
          continue;
        }
        const reveal = element.closest(".reveal");
        const delay = reveal ? delays.get(reveal) ?? 0 : 0;
        element.textContent = "0";
        counts.set(element, { from: performance.now() + delay, to: Number(element.dataset.countTo), shown: 0 });
        if (!frame) frame = requestAnimationFrame(tick);
      }
    }, { threshold: 0.15 });

    const showFinal = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      counts.clear();
      observedCounts.clear();
      pending.clear();
      for (const element of delays.keys()) {
        element.classList.remove("reveal-pending", "reveal-enter");
        (element as HTMLElement).style.removeProperty("--reveal-delay");
      }
      counters?.forEach((counter) => { counter.textContent = counter.dataset.countTo ?? ""; });
    };
    const onPreference = () => { if (motion.matches) showFinal(); };
    const finishReveal = (event: AnimationEvent) => {
      if (event.animationName === "portfolio-reveal" && event.target instanceof HTMLElement) {
        event.target.classList.remove("reveal-enter");
      }
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      const element = event.target.closest<HTMLElement>(".reveal");
      if (!element) return;
      pending.delete(element);
      observer.unobserve(element);
      element.classList.remove("reveal-pending", "reveal-enter");
    };
    motion.addEventListener("change", onPreference);
    document.addEventListener("animationend", finishReveal);
    document.addEventListener("focusin", onFocus);
    if (!motion.matches) {
      groups?.forEach((group) => {
        group.querySelectorAll<HTMLElement>(".reveal").forEach((element, index) => {
          const studyImage = element.classList.contains("study-image");
          if (studyImage && delays.has(element)) return;
          const delay = studyImage ? 0 : Math.min(index * 80, 600);
          delays.set(element, delay);
          element.style.setProperty("--reveal-delay", `${delay}ms`);
          pending.add(element);
          if (group.id === "home") startReveal(element);
          else {
            observer.observe(element);
            element.classList.add("reveal-pending");
          }
        });
      });
      counters?.forEach((counter) => {
        observedCounts.add(counter);
        observer.observe(counter);
      });
    }
    return () => {
      showFinal();
      motion.removeEventListener("change", onPreference);
      document.removeEventListener("animationend", finishReveal);
      document.removeEventListener("focusin", onFocus);
    };
  }, [scope]);
}

function PortfolioScrollProgress() {
  const fill = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (motion.matches) return;
      const root = document.documentElement;
      const range = root.scrollHeight - root.clientHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      if (fill.current) fill.current.style.transform = `scaleX(${progress})`;
      if (tip.current) {
        tip.current.style.transform = `translate3d(${progress * root.clientWidth}px, 0, 0)`;
        tip.current.style.opacity = progress > 0 ? "1" : "0";
      }
    };
    const schedule = () => { if (!frame && !motion.matches) frame = requestAnimationFrame(update); };
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    resize?.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    motion.addEventListener("change", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);
  return <div className="portfolio-progress" aria-hidden="true"><div ref={fill} className="portfolio-progress-fill" /><div ref={tip} className="portfolio-progress-tip" /></div>;
}

function useMagneticButtons(menuOpen: boolean) {
  useEffect(() => {
    const enabled = window.matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const buttons = [...document.querySelectorAll<HTMLElement>("[data-enhance-button]")];
    const shell = document.querySelector<HTMLElement>(".site-shell");
    const active = new Set<HTMLElement>();
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    const reset = () => {
      pointer = null;
      cancelAnimationFrame(frame);
      frame = 0;
      for (const button of active) {
        button.style.removeProperty("--magnet-x");
        button.style.removeProperty("--magnet-y");
      }
      active.clear();
    };
    const update = () => {
      frame = 0;
      if (!pointer || !enabled.matches) return;
      const { x, y } = pointer;
      const positions = buttons.map((button) => {
        const box = button.getBoundingClientRect();
        if (!box.width || !box.height || (menuOpen && !button.closest(".mobile-menu"))) return { button, dx: 0, dy: 0 };
        const [tx = 0, ty = 0] = getComputedStyle(button).translate.split(" ").map((value) => parseFloat(value) || 0);
        const distance = Math.hypot(Math.max(box.left - tx - x, x - box.right + tx, 0), Math.max(box.top - ty - y, y - box.bottom + ty, 0));
        const strength = Math.max(0, 1 - distance / 60);
        const dx = x - (box.left + box.width / 2 - tx);
        const dy = y - (box.top + box.height / 2 - ty);
        const weight = Math.min(0.18, 8 / (Math.hypot(dx, dy) || 1)) * strength;
        return { button, dx: dx * weight, dy: dy * weight };
      });
      for (const { button, dx, dy } of positions) {
        if (dx || dy) {
          active.add(button);
          button.style.setProperty("--magnet-x", `${dx.toFixed(2)}px`);
          button.style.setProperty("--magnet-y", `${dy.toFixed(2)}px`);
        } else if (active.delete(button)) {
          button.style.removeProperty("--magnet-x");
          button.style.removeProperty("--magnet-y");
        }
      }
    };
    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      if (shell && !shell.hasAttribute("data-mouse-input")) shell.setAttribute("data-mouse-input", "");
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(update);
    };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) reset(); };
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        shell?.removeAttribute("data-mouse-input");
        reset();
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("blur", reset);
    enabled.addEventListener("change", reset);
    return () => {
      reset();
      shell?.removeAttribute("data-mouse-input");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("blur", reset);
      enabled.removeEventListener("change", reset);
    };
  }, [menuOpen]);
}

function AvailabilityPill() {
  return <div className="availability-pill"><span className="availability-dot" aria-hidden="true" />Open to opportunities</div>;
}

const focusAreas = ["Enterprise UX", "Payments", "Design Systems", "User Research", "Interaction Design", "Accessibility"];

function FocusMarquee() {
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [hidden, setHidden] = useState(() => document.hidden);
  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  return (
    <div
      className="focus-marquee"
      data-paused={paused || touched || hidden ? "" : undefined}
      onPointerDown={(event) => { if (event.pointerType !== "mouse") setTouched(true); }}
      onPointerUp={() => setTouched(false)}
      onPointerCancel={() => setTouched(false)}
      onPointerLeave={() => setTouched(false)}
    >
      <button type="button" className="focus-marquee-toggle" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
        {paused ? "Resume focus areas animation" : "Pause focus areas animation"}
      </button>
      <div className="focus-marquee-window">
        <div className="focus-marquee-track">
          {[0, 1].map((copy) => (
            <ul className="focus-marquee-list" key={copy} aria-hidden={copy ? true : undefined}>
              {focusAreas.map((area) => <li key={area}>{area}<span aria-hidden="true">✦</span></li>)}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

const testimonials = [
  { tone: "featured", initials: "WA", name: "William Abboud", role: "Business and Development Director, RTA Dubai", quote: "Sanjeev has that rare ability to hold the entire system in his head while still caring deeply about every interaction. Our product is measurably better because of him." },
  { tone: "dark", initials: "BG", name: "Balakrishna Gubba", role: "Sr Director, Quadrant Technologies", quote: "He brought clarity to an incredibly complex space and made the whole team feel part of the solution." },
  { tone: "coral", initials: "BB", name: "Bhaskar Rao barla", role: "Sr Project Manager, Oracle", quote: "Thoughtful, collaborative, and relentlessly focused on the people using the product." },
];

function KindWords() {
  const track = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const hovering = useRef(false);
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-width: 1023px)").matches);
  const [index, setIndex] = useState(0);
  const carousel = narrow || testimonials.length > 3;
  const last = Math.max(0, testimonials.length - (narrow ? 1 : 3));
  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px)");
    const sync = () => { setNarrow(query.matches); setIndex(0); if (track.current) track.current.scrollLeft = 0; };
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const positionAt = (element: HTMLElement, slide: number) => {
    const first = element.children[0] as HTMLElement | undefined;
    const item = element.children[slide] as HTMLElement | undefined;
    return first && item ? Math.min(item.offsetLeft - first.offsetLeft, element.scrollWidth - element.clientWidth) : 0;
  };

  const currentAt = (element: HTMLElement) => {
    let nearest = 0;
    for (let i = 1; i <= last; i++) {
      if (Math.abs(positionAt(element, i) - element.scrollLeft) < Math.abs(positionAt(element, nearest) - element.scrollLeft)) nearest = i;
    }
    return nearest;
  };

  const goTo = (slide: number, smooth: boolean) => {
    const element = track.current;
    if (element) element.scrollTo({ left: positionAt(element, slide), behavior: smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant" });
  };

  useEffect(() => {
    const element = track.current;
    if (!carousel || !last || !element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = !("IntersectionObserver" in window);
    const observer = visible ? null : new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio >= 0.25; }, { threshold: 0.25 });
    observer?.observe(element);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || motion.matches || interacted.current || hovering.current || element.parentElement?.contains(document.activeElement)) return;
      const current = currentAt(element);
      goTo(current >= last ? 0 : current + 1, current < last);
    }, 6000);
    return () => { observer?.disconnect(); window.clearInterval(timer); };
  }, [carousel, last]);

  return (
    <section className="testimonials section" aria-label="Kind words">
      <SectionTitle kicker="Kind words" title="Better work happens together." />
      <div>
        <div
          ref={track}
          className={`quote-grid${testimonials.length > 3 ? " quote-grid--many" : ""}`}
          role={carousel ? "region" : undefined}
          aria-roledescription={carousel ? "carousel" : undefined}
          aria-label={carousel ? "Testimonials" : undefined}
          tabIndex={carousel ? 0 : undefined}
          onScroll={(event) => { if (carousel) setIndex(currentAt(event.currentTarget)); }}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") hovering.current = true; }}
          onPointerLeave={() => { hovering.current = false; }}
          onPointerDown={(event) => { if (event.pointerType === "touch" || event.pointerType === "pen") interacted.current = true; }}
          onKeyDown={(event) => {
            if (!carousel || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
            event.preventDefault();
            interacted.current = true;
            goTo(Math.max(0, Math.min(last, index + (event.key === "ArrowRight" ? 1 : -1))), true);
          }}
        >
          {testimonials.map(({ tone, initials, name, role, quote }) => (
            <blockquote key={name} className={`card-frame quote-card reveal${tone === "dark" ? "" : ` quote-${tone}`}`} data-spotlight={tone === "dark" ? "" : undefined}>
              <span className="quote-mark">“</span>
              <p>{quote}</p>
              <footer><p className="quote-initials bg-[var(--line)]">{initials}</p><div><p className="quote-name">{name}</p><p className="quote-role">{role}</p></div></footer>
            </blockquote>
          ))}
        </div>
        {carousel && (
          <div className="quote-pagination" role="group" aria-label="Testimonial pages">
            {testimonials.slice(0, last + 1).map(({ name }, slide) => (
              <button key={name} type="button" aria-label={`Show testimonial page ${slide + 1}`} aria-current={index === slide ? "true" : undefined} onClick={() => { interacted.current = true; goTo(slide, true); }} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function PointerDetails() {
  const overlay = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    let point: { x: number; y: number } | null = null;
    let ringPoint: { x: number; y: number } | null = null;
    let spotlight: HTMLElement | null = null;
    let frame = 0;
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      point = ringPoint = null;
      overlay.current?.removeAttribute("data-visible");
      spotlight?.removeAttribute("data-spotlight-active");
      spotlight = null;
    };
    const tick = () => {
      frame = 0;
      if (!point || document.hidden || !mouse.matches) { clear(); return; }
      const { x, y } = point;
      const target = document.elementFromPoint(x, y);
      const card = target?.closest<HTMLElement>("[data-spotlight]") ?? null;
      if (spotlight !== card) {
        spotlight?.removeAttribute("data-spotlight-active");
        spotlight = card;
      }
      if (card) {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${x - bounds.left}px`);
        card.style.setProperty("--my", `${y - bounds.top}px`);
        card.setAttribute("data-spotlight-active", "");
      }
      const control = target?.closest("a, button, [role=button], [role=link]");
      const field = target?.closest("input, textarea, select, [contenteditable=true]");
      const text = target?.closest("h1, h2, h3, h4, p, .availability-pill");
      if (!desktop.matches || !target || field || (text && !control)) {
        overlay.current?.removeAttribute("data-visible");
        ringPoint = null;
        return;
      }
      const expanded = Boolean(control || target.closest(".card-frame, [aria-roledescription=carousel]"));
      overlay.current?.setAttribute("data-visible", expanded ? "active" : "rest");
      if (!ringPoint) ringPoint = { x, y };
      ringPoint.x += (x - ringPoint.x) * 0.22;
      ringPoint.y += (y - ringPoint.y) * 0.22;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${ringPoint.x}px, ${ringPoint.y}px, 0)`;
      if (Math.hypot(x - ringPoint.x, y - ringPoint.y) > 0.25) frame = requestAnimationFrame(tick);
    };
    const schedule = () => { if (point && !frame) frame = requestAnimationFrame(tick); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !mouse.matches) return;
      point = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) clear(); };
    const touch = (event: PointerEvent) => { if (event.pointerType !== "mouse") clear(); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("pointerdown", touch, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", clear);
    mouse.addEventListener("change", clear);
    desktop.addEventListener("change", clear);
    return () => {
      clear();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("pointerdown", touch);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("blur", clear);
      document.removeEventListener("visibilitychange", clear);
      mouse.removeEventListener("change", clear);
      desktop.removeEventListener("change", clear);
    };
  }, []);
  return <div className="pointer-details" ref={overlay} aria-hidden="true"><span ref={dot} className="pointer-dot" /><span ref={ring} className="pointer-ring" /></div>;
}

const caseFocus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-text)]";

function isPlainClick(event: ReactMouseEvent<HTMLAnchorElement>) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

type OpenStudy = (event: ReactMouseEvent<HTMLAnchorElement>, study: CaseStudy) => void;
type LeaveStudy = (event: ReactMouseEvent<HTMLAnchorElement>) => void;
const studyFromHash = () => caseStudies.find((study) => `#${study.id}` === window.location.hash) ?? null;

function useCaseStudyRoute() {
  const [study, setStudy] = useState(studyFromHash);
  const active = useRef(study);
  const saved = useRef<{ top: number; trigger?: HTMLElement } | null>(null);
  const destination = useRef<{ section: string; restore: boolean } | null>(null);

  const select = (next: CaseStudy | null) => {
    active.current = next;
    setStudy(next);
  };

  useEffect(() => {
    const sync = () => {
      const next = studyFromHash();
      if (active.current?.id === next?.id) return;
      if (active.current && !next) {
        const section = window.location.hash.slice(1) || "work";
        destination.current = { section, restore: section === "work" || Boolean(saved.current && !window.location.hash) };
      } else if (next && !active.current) {
        const top = window.history.state?.portfolioWorkTop;
        saved.current = typeof top === "number" ? { top } : null;
      }
      select(next);
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useLayoutEffect(() => {
    if (study) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("case-study-title")?.focus({ preventScroll: true });
      return;
    }
    const target = destination.current;
    if (!target) return;
    destination.current = null;
    if (target.restore && saved.current) {
      window.scrollTo({ top: saved.current.top, behavior: "instant" });
      saved.current.trigger?.focus({ preventScroll: true });
    } else {
      const section = document.getElementById(target.section);
      section?.scrollIntoView({ behavior: "instant" });
      section?.focus({ preventScroll: true });
    }
  }, [study]);

  const open: OpenStudy = (event, next) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    if (!active.current) saved.current = { top: window.scrollY, trigger: event.currentTarget };
    const portfolioWorkTop = saved.current?.top ?? window.history.state?.portfolioWorkTop;
    window.history.pushState({ portfolioWorkTop }, "", `#${next.id}`);
    select(next);
  };

  const leave = (section: string, restore = false) => {
    const top = window.history.state?.portfolioWorkTop;
    if (restore && !saved.current && typeof top === "number") saved.current = { top };
    destination.current = { section, restore };
    window.history.replaceState(null, "", `#${section}`);
    select(null);
  };

  return { study, open, leave };
}

const studyImageRequests = new Map<string, Promise<void>>();

function prefetchStudyImage(src: string) {
  const queued = studyImageRequests.get(src);
  if (queued) return queued;
  const request = new Promise<void>((resolve) => {
    const image = new Image();
    image.fetchPriority = "low";
    image.onload = () => { resolve(); };
    image.onerror = () => { resolve(); };
    image.src = src;
  });
  studyImageRequests.set(src, request);
  return request;
}

function StudyImage({ slot, mode = "gallery", sizing, maxHeight, eager, hero, enlargeHint, onImageLoad }: {
  slot: CaseStudyImage;
  mode?: "cover" | "gallery" | "lightbox";
  sizing?: string;
  maxHeight?: number;
  eager?: boolean;
  hero?: boolean;
  enlargeHint?: boolean;
  onImageLoad?: (image: HTMLImageElement) => void;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const gallery = mode === "gallery";
  const ratio = `${slot.width} / ${slot.height}`;
  const immediate = eager || mode === "lightbox";

  useEffect(() => {
    const img = imageRef.current;
    if (!img || !gallery || immediate || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      img.loading = "eager";
      observer.disconnect();
    }, { rootMargin: "800px 0px" });
    observer.observe(img);
    return () => observer.disconnect();
  }, [gallery, immediate, slot.src]);

  return (
    <>
    <div
      className={gallery ? "relative mx-auto w-full" : sizing ? "relative w-full" : "absolute inset-0"}
      style={gallery ? { aspectRatio: ratio, maxWidth: maxHeight ? maxHeight * slot.width / slot.height : undefined } : sizing && !slot.src ? { aspectRatio: ratio, maxHeight: "100cqh" } : undefined}
    >
      {(!loaded || failed) && <div aria-hidden="true" className={`absolute inset-0 bg-[var(--page)]${slot.src && !failed ? " study-image-loading" : ""}`} />}
      {slot.src && <img
        ref={imageRef}
        className={`${sizing ?? (gallery ? "relative block h-auto w-full object-contain" : `absolute inset-0 h-full w-full ${mode === "cover" ? "object-cover" : "object-contain"}`)}${failed ? " invisible" : ""}`}
        style={gallery ? { aspectRatio: ratio } : undefined}
        src={slot.src}
        alt={slot.alt}
        width={slot.width}
        height={slot.height}
        loading={immediate ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : undefined}
        decoding="async"
        onLoad={(event) => { setLoaded(true); onImageLoad?.(event.currentTarget); }}
        onError={() => setFailed(true)}
      />}
    </div>
    {loaded && enlargeHint && <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-[var(--page)] px-3 py-1 text-sm font-medium text-[var(--text)] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">Click to enlarge</span>}
    </>
  );
}

function FeaturedStudies({ open }: { open: OpenStudy }) {
  const cards = useRef<HTMLDivElement>(null);
  function warmStudy(id: string) {
    const images = id === "case-study-1" ? rtaImages : caseStudies[1].images;
    images.slice(0, 4).forEach(({ src }) => { if (src) void prefetchStudyImage(src); });
  }
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        warmStudy((entry.target as HTMLElement).dataset.studyCard ?? "");
        observer.unobserve(entry.target);
      }
    });
    cards.current?.querySelectorAll("[data-study-card]").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="mt-[var(--section-group-gap)] [&_.kicker]:text-xs">
      <SectionTitle kicker="Featured case studies" title="Selected work, in depth." />
      <div ref={cards} className="grid auto-rows-fr gap-5 min-[681px]:grid-cols-2">
        {caseStudies.map((study) => {
          const isRta = study.id === "case-study-1";
          const cover = isRta ? rtaImages[0] : study.images[0];
          return <div key={study.id} className="reveal min-w-0">
            <a href={`#${study.id}`} onClick={(event) => open(event, study)} onPointerEnter={() => warmStudy(study.id)} onFocus={() => warmStudy(study.id)} data-study-card={study.id} data-spotlight data-interaction-sound="whoosh" className={`card-frame group flex h-full min-h-[420px] flex-col bg-[var(--surface)] shadow-[var(--surface-shadow)] motion-safe:transition-[translate,border-color]! motion-safe:duration-300! before:z-1! motion-safe:hover:-translate-y-[4px] ${caseFocus}`}>
              <div aria-hidden="true" className="relative aspect-video min-h-48 shrink-0 overflow-hidden rounded-t-[calc(var(--card-radius)-1px)] bg-[var(--page)]">
                <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"><StudyImage slot={cover} mode="cover" /></div>
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[var(--primary)]/10" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                <p className="text-sm font-medium text-[var(--accent-text)]">{isRta ? rtaStudy.tags : study.tags.join(" · ")}</p>
                <h3 className="line-clamp-2 text-xl font-bold text-[var(--heading)]">{isRta ? rtaStudy.title : study.title}</h3>
                <p className="line-clamp-2 max-w-[70ch] text-sm text-[var(--muted)]">{isRta ? rtaStudy.description : study.description}</p>
                <div className="mt-auto flex flex-col items-start gap-3">
                  <span className="rounded-full bg-[var(--lime)] px-3 py-1 text-xs font-semibold text-black">{study.result}</span>
                  <span className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-text)]">View case study <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"><Icon name="arrow" size={18} /></span></span>
                </div>
              </div>
            </a>
          </div>;
        })}
      </div>
    </div>
  );
}

function AdaptiveLightboxImage({ slot }: { slot: CaseStudyImage }) {
  const viewport = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement | null>(null);
  const [canExpand, setCanExpand] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const measure = () => {
    const area = viewport.current;
    const asset = image.current;
    if (!area || !asset?.naturalWidth) return;
    const fullHeight = asset.naturalHeight * Math.min(1, area.clientWidth / asset.naturalWidth);
    const scrollable = fullHeight > area.clientHeight + 1;
    setCanExpand(scrollable);
    if (!scrollable) setExpanded(false);
  };

  useEffect(() => {
    if (!viewport.current) return;
    const observer = new ResizeObserver(measure);
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);

  const viewer = <StudyImage
    slot={slot}
    mode="lightbox"
    sizing={`relative mx-auto block h-auto w-auto! max-w-full object-contain ${expanded ? "" : "max-h-[100cqh]"}`}
    onImageLoad={(asset) => { image.current = asset; measure(); }}
  />;

  return (
    <div ref={viewport} className="h-full overflow-auto overscroll-contain [container-type:size]">
      <div className="flex min-h-full items-center justify-center">
        {slot.src ? (
          <button
            type="button"
            disabled={!canExpand}
            aria-label={expanded ? "Fit image to viewer" : "Enlarge image to scroll"}
            title={canExpand ? (expanded ? "Fit image to viewer" : "Enlarge image to scroll") : undefined}
            onClick={() => {
              setExpanded(!expanded);
              if (viewport.current) viewport.current.scrollTop = 0;
            }}
            className={`relative block w-full ${canExpand ? (expanded ? "cursor-zoom-out" : "cursor-zoom-in") : "cursor-default"} focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent-text)]`}
          >
            {viewer}
            {canExpand && <span aria-hidden="true" className="absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-[var(--page)] text-xl font-semibold">{expanded ? "−" : "+"}</span>}
          </button>
        ) : viewer}
      </div>
    </div>
  );
}

function StudyLightbox({ images, index, setIndex, close, adaptive = false }: { images: CaseStudyImage[]; index: number; setIndex: (index: number) => void; close: () => void; adaptive?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slot = images[index];
  const total = images.length;
  const move = (direction: number) => setIndex((index + direction + total) % total);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      data-interaction-sound="close"
      aria-labelledby="study-image-viewer"
      className={`card-frame m-auto bg-[var(--surface)] p-4 text-[var(--text)] backdrop:bg-black/85 sm:p-6 ${adaptive ? "h-[90dvh] max-h-[90dvh] w-[90vw] max-w-[90vw] overflow-auto open:flex open:flex-col" : "max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-6xl overflow-auto"}`}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="flex shrink-0 items-center justify-between gap-3 pb-3">
        <p id="study-image-viewer" className="text-sm font-semibold">Case study images</p>
        <button ref={closeButton} type="button" className={`icon-button ${caseFocus}`} aria-label="Close image viewer" data-interaction-sound="close" onClick={close}><Icon name="x" /></button>
      </div>
      <div
        className={`relative w-full touch-pan-y overflow-hidden rounded-2xl bg-[var(--page)] ${adaptive ? "min-h-24 flex-1" : "aspect-video max-h-[62dvh]"}`}
        onTouchStart={(event) => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={(event) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = event.changedTouches[0].clientX - start.x;
          const dy = event.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        }}
      >
        {adaptive ? <AdaptiveLightboxImage key={slot.id} slot={slot} /> : <StudyImage key={slot.id} slot={slot} mode="lightbox" />}
      </div>
      <div className="mt-3 flex shrink-0 items-center justify-between gap-2">
        <button type="button" className={`icon-button shrink-0 ${caseFocus}`} aria-label="Previous image" onClick={() => move(-1)}><span className="rotate-180"><Icon name="arrow" /></span></button>
        <div className="min-w-0 text-center" aria-live="polite">
          <p className="text-sm font-semibold tabular-nums">{index + 1} / {total}</p>
          <p className="text-sm text-[var(--muted)]">{slot.captionLead && <strong className="text-[var(--heading)]">{slot.captionLead} </strong>}{slot.caption}</p>
        </div>
        <button type="button" className={`icon-button shrink-0 ${caseFocus}`} aria-label="Next image" onClick={() => move(1)}><Icon name="arrow" /></button>
      </div>
    </dialog>
  );
}

function CaseStudyPage({ study, open, back }: { study: CaseStudy; open: OpenStudy; back: LeaveStudy }) {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const next = caseStudies.find((item) => item.id !== study.id)!;
  const isRta = study.id === "case-study-1";
  const details = isRta ? rtaStudy : docWriterStudy;
  const images = isRta ? rtaImages : study.images;
  const hero = images[0].src;
  if (hero) preload(hero, { as: "image", fetchPriority: "high" });
  useEffect(() => {
    let cancelled = false;
    const warm = async () => {
      for (const { src } of images.slice(1)) {
        if (cancelled) break;
        if (src) await prefetchStudyImage(src);
      }
    };
    const idle = typeof window.requestIdleCallback === "function";
    const task = idle ? window.requestIdleCallback(() => { void warm(); }, { timeout: 1000 }) : window.setTimeout(() => { void warm(); }, 1000);
    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(task);
      else window.clearTimeout(task);
    };
  }, [images]);
  const renderImage = (index: number) => {
    const slot = images[index];
    const isTallScreen = slot.id === "image-06" || slot.id === "image-07";
    const isDiagram = slot.id === "image-03" || slot.id === "image-04";
    const maxHeight = !isRta || isTallScreen ? 720 : isDiagram ? 820 : undefined;
    return (
      <figure id={isRta ? undefined : slot.id} className="study-image reveal min-w-0">
        <button type="button" disabled={!slot.src} onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); setSelected(index); }} data-spotlight data-interaction-sound="whoosh" aria-label={`Open image: ${slot.alt}`} className={`card-frame group relative block w-full cursor-pointer overflow-hidden rounded-2xl! bg-[var(--surface)] p-(--study-image-padding) before:z-1! disabled:cursor-default ${caseFocus}`}>
          <StudyImage
            slot={slot}
            hero={index === 0}
            eager={index < 3}
            maxHeight={maxHeight}
            enlargeHint={!isRta || isTallScreen}
          />
        </button>
        <figcaption className="study-muted mt-(--study-caption-gap) w-full"><strong className="text-[var(--heading)]">{slot.captionLead ?? `${slot.alt}.`}</strong> {slot.caption}</figcaption>
      </figure>
    );
  };
  usePortfolioReveals(root);
  return (
    <main data-case-study={study.id} ref={root} className="section max-w-(--study-width) pt-[calc(var(--navbar-bottom,82px)+var(--study-back-gap))]! pb-(--study-section-space) [&_.kicker]:text-xs">
      <section aria-labelledby="case-study-title">
        <a href="#work" onClick={back} data-interaction-sound="close" className={`flex min-h-11 w-fit items-center gap-2 rounded-lg text-sm font-semibold text-[var(--accent-text)] ${caseFocus}`}><span aria-hidden="true" className="rotate-180"><Icon name="arrow" size={18} /></span>Back to Work</a>
        <header className="section-heading mt-(--study-title-gap) mb-(--study-heading-content)!">
          <p className="kicker">Case study</p>
          <div className="min-w-0 wrap-anywhere">
            <h1 id="case-study-title" tabIndex={-1} className="focus-visible:outline-none">{details.title}</h1>
            <p className="section-copy study-muted mt-(--study-heading-intro)!">{details.subtitle}</p>
          </div>
        </header>
        <dl data-spotlight className="card-frame grid grid-cols-2 gap-(--study-card-gap) bg-[var(--surface)] p-(--study-card-padding) md:grid-cols-4">
          {details.summary.map(([label, value]) => <div key={label} className="min-w-0 wrap-anywhere"><dt className="text-sm font-medium uppercase tracking-wide text-[var(--muted)]">{label}</dt><dd className="mt-(--study-tag-gap) font-semibold text-[var(--heading)]">{value}</dd></div>)}
        </dl>
        {!isRta && <ul aria-label="Responsibilities" className="mt-4 flex flex-wrap gap-2">
          {docWriterResponsibilities.map((item) => <li key={item} className={chip}>{item}</li>)}
        </ul>}
      </section>
      {isRta ? <>
        <RtaSummary count={(value, suffix) => <CountUp value={value} suffix={suffix} />} />
        <RtaProcess image={renderImage} count={(value, suffix) => <CountUp value={value} suffix={suffix} />} />
      </> : <>
        <DocWriterSummary count={(value, suffix) => <CountUp value={value} suffix={suffix} />} />
        <DocWriterProcess image={renderImage} count={(value, suffix) => <CountUp value={value} suffix={suffix} />} />
      </>}
      <nav className="mt-(--study-section-space)" aria-label="Case study navigation">
        <a href={`#${next.id}`} onClick={(event) => open(event, next)} data-spotlight data-interaction-sound="whoosh" className={`card-frame group flex min-h-24 flex-wrap items-center justify-between gap-4 bg-[var(--surface)] p-(--study-card-padding) ${caseFocus}`}>
          <div><p className="text-sm font-semibold text-[var(--accent-text)]">Next case study</p><p className="mt-(--study-tag-gap) text-xl font-bold text-[var(--heading)]">{isRta ? next.title : rtaStudy.title}</p></div>
          <span className="text-[var(--accent-text)] motion-safe:transition-transform motion-safe:group-hover:translate-x-1"><Icon name="arrow" /></span>
        </a>
        <a href="#work" onClick={back} data-interaction-sound="close" className={`mt-4 inline-flex min-h-11 items-center rounded-lg text-sm font-semibold text-[var(--accent-text)] ${caseFocus}`}>Back to Work</a>
      </nav>
      {selected !== null && <StudyLightbox adaptive images={images} index={selected} setIndex={setSelected} close={() => setSelected(null)} />}
    </main>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navbar = useRef<HTMLElement>(null);
  const mobileDestination = useRef<string | null>(null);
  const caseRoute = useCaseStudyRoute();
  const navSection = caseRoute.study ? "work" : activeSection;
  const backToWork: LeaveStudy = (event) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    caseRoute.leave("work", true);
  };
  const routeNav = (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    if (!caseRoute.study || !isPlainClick(event)) return;
    event.preventDefault();
    caseRoute.leave(id, id === "work");
  };

  useEffect(() => {
    const sections = navItems
      .map(([id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
      .reverse();
    const root = document.documentElement;
    const bar = navbar.current;
    if (!bar) return;
    let offset = 0;
    const updateActive = () => {
      const scroll = window.scrollY;
      const max = root.scrollHeight - root.clientHeight;
      if (scroll <= 1) setActiveSection("home");
      else if (scroll >= max - 1) setActiveSection("contact");
      else setActiveSection(sections.find((section) => section.getBoundingClientRect().top <= offset + 1)?.id ?? "home");
    };
    const measure = () => {
      const bottom = bar.getBoundingClientRect().bottom;
      root.style.setProperty("--navbar-bottom", `${bottom}px`);
      offset = Math.ceil(bottom) + 16;
      root.style.setProperty("--nav-offset", `${offset}px`);
      updateActive();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    observer.observe(document.body);
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", measure);
      root.style.removeProperty("--nav-offset");
      root.style.removeProperty("--navbar-bottom");
    };
  }, []);

  usePortfolioReveals();
  useMagneticButtons(menuOpen);
  useInteractionSound();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen && mobileDestination.current) {
      const id = mobileDestination.current;
      mobileDestination.current = null;
      if (caseRoute.study) {
        caseRoute.leave(id, id === "work");
        return;
      }
      if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
      const section = document.getElementById(id);
      section?.focus({ preventScroll: true });
      section?.scrollIntoView();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, caseRoute.study]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView();
  };

  return (
    <div className="site-shell">
      <AmbientLayer />
      <PortfolioScrollProgress />
      <PointerDetails />
      <div className="site-content relative z-1">
      <header className="navbar" ref={navbar}>
        <a className="brand" href="#home" onClick={(event) => routeNav(event, "home")} data-interaction-sound="click" aria-label="Sanjeev Kumar — Home" aria-current={navSection === "home" ? "location" : undefined}>
          <span className="brand-mark">SK</span>
          <span>Sanjeev Kumar</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={(event) => routeNav(event, id)} data-interaction-sound="click" className={navSection === id ? "active" : ""} aria-current={navSection === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 pl-11 max-[900px]:ml-auto max-[680px]:gap-0 max-[680px]:pl-9">
          <a className="button button-small button-outline desktop-resume" data-enhance-button="down" data-interaction-sound="click" href={`${import.meta.env.BASE_URL}sanjeev-ux-resume.docx`} download>
            Resume <Icon name="download" size={16} />
          </a>
          <button className="menu-button min-[681px]:ml-4" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Icon name="menu" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-top">
            <span className="brand"><span className="brand-mark">SK</span><span>Sanjeev Kumar</span></span>
            <button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><Icon name="x" /></button>
          </div>
          <nav>
            {navItems.map(([id, label], index) => (
              <a key={id} href={`#${id}`} data-interaction-sound="click" aria-current={navSection === id ? "location" : undefined} onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                mobileDestination.current = id;
                setMenuOpen(false);
              }}><span>0{index + 1}</span>{label}</a>
            ))}
          </nav>
          <a className="button button-primary" data-enhance-button="down" data-interaction-sound="click" href={`${import.meta.env.BASE_URL}sanjeev-ux-resume.docx`} download>Download resume <Icon name="download" /></a>
        </div>
      )}

      <main hidden={Boolean(caseRoute.study)}>
        <section className="hero" id="home">
          <div className="hero-copy min-w-0">
            <div className="hero-eyebrow-row">
              <p className="eyebrow reveal">Hi, I'm Sanjeev</p>
              <AvailabilityPill />
            </div>
            <h1 className="text-balance reveal">Sr. UX Designer Simplifying Complex Workflows</h1>
            <div className="hero-bio mt-6! [&>p>strong]:font-bold [&>p>strong]:text-white">
              <p className="hero-bio-lead reveal">I'm a multidisciplinary UI/UX designer who loves untangling messy problems and turning them into experiences that feel effortless.</p>
              <p className="mt-6! reveal">With <CountUp value={6} suffix="+" /> years designing enterprise and government products, I turn complex workflows into clear, trustworthy experiences. At <strong>Oracle</strong>, I simplified Textura DocWriter's document validation, review and publishing across <strong><CountUp value={6} suffix="+" /> business-critical workflows</strong>, reducing review and publishing effort for contractors and subcontractors. At <strong>Quadrant</strong>, I redesigned the RTA Dubai payment flow, cutting checkout drop-off by <strong><CountUp value={20} suffix="%" /></strong>, and introduced <strong>bulk payment</strong> so users can pay multiple fines in one go. Off the clock, gaming and movies inspire how I design: great storytelling, creativity and attention to detail.</p>
            </div>
            <div className="hero-facts reveal mt-7! flex! flex-wrap items-start justify-start gap-3!">
              {([
                ["Location", "Hyderabad, Telangana"],
                ["Experience", <><CountUp value={6} suffix="+" /> years</>],
                ["Currently", "Quadrant Technologies"],
                ["Favorite tools", "Figma, FigJam, Miro, Gen AI"],
              ] as const).map(([label, value]) => (
                <div key={label} className="min-h-11 max-w-full flex-wrap gap-y-1! rounded-full! px-4! py-2!"><span>{label}</span><p className="fact-value">{value}</p></div>
              ))}
            </div>
            <div className="hero-actions reveal @container mt-8! flex-row! flex-wrap items-center! gap-3!">
              <button className="button button-primary min-h-14! w-full! @min-[365px]:w-auto!" data-enhance-button="right" data-interaction-sound="click" onClick={() => scrollTo("work")}>View my work <Icon name="arrow" /></button>
              <a className="button hero-resume min-h-14! w-full! @min-[365px]:w-auto!" data-enhance-button="down" data-interaction-sound="click" href={`${import.meta.env.BASE_URL}sanjeev-ux-resume.docx`} download>Download resume <Icon name="download" size={17} /></a>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="portrait-wrap">
              <div className="portrait-accent" />
              <img
                className="hero-portrait"
                src={image6}
                alt="Sanjeev Kumar, UI/UX designer"
                style={{ transition: "filter 300ms ease" }}
                onMouseEnter={(event) => { event.currentTarget.style.filter = "grayscale(0) contrast(1)"; }}
                onMouseLeave={(event) => { event.currentTarget.style.filter = "grayscale(1) contrast(1.05)"; }}
              />
              <span className="photo-chip chip-problem">Asks "Why?" 🤔</span>
              <span className="photo-chip chip-why">Problem-Solving Skills 🧩</span>
              <span className="photo-chip chip-empathy">Empathy ❤️</span>
              <span className="photo-chip chip-research">Research 🔍</span>
            </div>
          </div>
        </section>

        <section className="work section" id="work" tabIndex={-1}>
          <SectionTitle kicker="Areas of focus" title="Work" copy="Designing intuitive, scalable products across enterprise, B2B, government and finance." />
          <div className="domain-grid" style={{ gridAutoRows: "1fr" }}>
            <article data-spotlight data-interaction-sound="click" className="card-frame domain-card reveal" style={{ transitionDelay: "0ms" }}>
              <span className="domain-icon" style={{ backgroundColor: "rgba(91, 76, 240, 0.15)" }}><Icon name="enterprise" size={28} shapeStroke={selectedWorkIconStroke} /></span>
              <h3>Enterprise</h3>
              <span style={{ display: "block", margin: "-6px 0 14px", color: "var(--muted)", fontSize: "12px", fontWeight: 600 }}>Oracle</span>
              <p>Redesigned <strong style={{ fontWeight: 700 }}>Oracle Textura DocWriter</strong> document workflows, from validation to review and publishing, for General Contractors and Subcontractors. Delivered UX across <strong style={{ fontWeight: 700 }}><CountUp value={6} suffix="+" /> business-critical workflows</strong> and <strong style={{ fontWeight: 700 }}>reduced review and publishing effort</strong> with simpler steps and navigation.</p>
              <div className="domain-tags">
                <span>Complex Workflows</span>
                <span>Enterprise UX</span>
                <span>Task Efficiency</span>
              </div>
            </article>
            <article data-spotlight data-interaction-sound="click" className="card-frame domain-card reveal" style={{ transitionDelay: "60ms, 60ms, 0ms" }}>
              <span className="domain-icon" style={{ backgroundColor: "rgba(91, 76, 240, 0.15)" }}><Icon name="business" size={28} shapeStroke={selectedWorkIconStroke} /></span>
              <h3>B2B</h3>
              <span style={{ display: "block", margin: "-6px 0 14px", color: "var(--muted)", fontSize: "12px", fontWeight: 600 }}>Oracle · Quadrant Technologies</span>
              <p>Ran research and design workshops with <strong style={{ fontWeight: 700 }}><CountUp value={30} suffix="+" /> stakeholders</strong> at Oracle and <strong style={{ fontWeight: 700 }}><CountUp value={20} suffix="+" /> stakeholders</strong> at Quadrant, and contributed to <strong style={{ fontWeight: 700 }}><CountUp value={6} suffix="+" /> RFPs and client proposals</strong> with wireframes, workflows and prototypes that supported business wins.</p>
              <div className="domain-tags">
                <span>Stakeholder Workshops</span>
                <span>RFPs</span>
                <span>Prototyping</span>
              </div>
            </article>
            <article data-spotlight data-interaction-sound="click" className="card-frame domain-card reveal" style={{ transitionDelay: "120ms, 120ms, 0ms" }}>
              <span className="domain-icon" style={{ backgroundColor: "rgba(91, 76, 240, 0.15)" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 10h18M5 10v8m4-8v8m6-8v8m4-8v8M2 21h20M12 3 2 8h20L12 3Z" stroke={selectedWorkIconStroke} />
                </svg>
              </span>
              <h3>Government</h3>
              <span style={{ display: "block", margin: "-6px 0 14px", color: "var(--muted)", fontSize: "12px", fontWeight: 600 }}>Quadrant Technologies</span>
              <p>Led UX across <strong style={{ fontWeight: 700 }}><CountUp value={5} suffix="+" /> enterprise and government products</strong>, including <strong style={{ fontWeight: 700 }}>RTA Dubai apps</strong>, delivering <strong style={{ fontWeight: 700 }}><CountUp value={100} suffix="+" /> wireframes and high-fidelity screens</strong> across web and mobile, backed by a scalable design system.</p>
              <div className="domain-tags">
                <span>Public Sector</span>
                <span>Web &amp; Mobile</span>
                <span>Design Systems</span>
              </div>
            </article>
            <article data-spotlight data-interaction-sound="click" className="card-frame domain-card reveal" style={{ transitionDelay: "180ms, 180ms, 0ms" }}>
              <span className="domain-icon" style={{ backgroundColor: "rgba(91, 76, 240, 0.15)" }}><Icon name="finance" size={28} shapeStroke={selectedWorkIconStroke} /></span>
              <h3>Finance &amp; Payments</h3>
              <span style={{ display: "block", margin: "-6px 0 14px", color: "var(--muted)", fontSize: "12px", fontWeight: 600 }}>Quadrant Technologies · RTA Dubai</span>
              <p>Redesigned the payment flow and <strong style={{ fontWeight: 700 }}>cut checkout drop-off by <CountUp value={20} suffix="%" /></strong>. Introduced <strong style={{ fontWeight: 700 }}>bulk payment</strong>, so users can select and pay multiple fines in a single transaction.</p>
              <div className="domain-tags">
                <span>Checkout Flows</span>
                <span>Bulk Payment</span>
                <span>Conversion</span>
              </div>
            </article>
          </div>
          <FeaturedStudies open={caseRoute.open} />
          <div className="work-cta reveal">
            <p>Detailed case studies and project visuals are available on my Behance profile.</p>
            <a className="button button-primary" data-enhance-button="right" data-interaction-sound="click" href="https://www.behance.net/sanjeevkumar412" target="_blank" rel="noreferrer">
              View Full Portfolio&nbsp;&nbsp;&nbsp;<Icon name="arrow" />
            </a>
          </div>
        </section>

        <section className="skills section" id="skills" tabIndex={-1}>
          <SectionTitle kicker="Skills & tools" title="From first question to final pixel." copy="I move comfortably between strategy and execution, bringing the right methods to each stage of the product journey." />
          <SkillsShowcase />
        </section>

        <FocusMarquee />
        <Certifications />
        <KindWords />

        <section className="contact section" id="contact" tabIndex={-1}>
          <div className="contact-intro">
            <p className="kicker reveal">Let’s connect</p>
            <h2 className="reveal">Have a problem worth <em>solving?</em></h2>
            <p className="reveal">I’m always open to hearing about thoughtful products, ambitious teams, and interesting design challenges.</p>
            <a className="email-link reveal" href="mailto:sanjeevkumar200598@gmail.com"><Icon name="mail" /> sanjeevkumar200598@gmail.com</a>
            <div className="socials reveal">
              <a href="https://www.linkedin.com/in/sanjeev-k-1334a11a7/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
              <a href="https://www.behance.net/sanjeevkumar412" target="_blank" rel="noreferrer" aria-label="Behance"><Icon name="behance" /></a>
            </div>
          </div>
          <ContactCollage />
        </section>
      </main>
      {caseRoute.study && <CaseStudyPage key={caseRoute.study.id} study={caseRoute.study} open={caseRoute.open} back={backToWork} />}

      <footer className="footer">
        <div className="brand reveal"><span className="brand-mark">SK</span><span>Sanjeev Kumar</span></div>
        <p className="reveal">© 2026 Sanjeev Kumar. Designed with curiosity.</p>
        <button className="reveal" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top <span>↑</span></button>
      </footer>
      </div>
    </div>
  );
}
