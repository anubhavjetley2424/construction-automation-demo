"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CircleAlert,
  FileText,
  LoaderCircle,
  Play,
  RotateCcw,
} from "lucide-react";

type ModuleKey =
  | "documents"
  | "contract"
  | "sow"
  | "planning"
  | "costing"
  | "invoice"
  | "timesheet"
  | "discovery"
  | "validation"
  | "ffe"
  | "client-review"
  | "documentation";
type ModuleInfo = {
  id: ModuleKey;
  label: string;
  subtitle: string;
  finding: string;
  evidence: string;
  source: string;
  action: string;
};
const pre: ModuleInfo[] = [
  {
    id: "documents",
    label: "Documents",
    subtitle: "Shared documents",
    finding: "",
    evidence: "",
    source: "",
    action: "",
  },
  {
    id: "contract",
    label: "Contract Check",
    subtitle: "Contract Check",
    finding:
      "Could the provisional allowance be reconciled with the current cost schedule?",
    evidence:
      "The fictional contract includes an allowance that differs from the sample cost schedule.",
    source: "Sample contract · clause 4.2 / Sample pricing · item 12",
    action: "Run contract check",
  },
  {
    id: "sow",
    label: "SOW Assistant",
    subtitle: "Scope of Works Assistant",
    finding:
      "Could the installation scope clarify who supplies the external finishes?",
    evidence:
      "The fictional plan and scope describe the finish but leave responsibility unclear.",
    source: "Sample scope · section 03 / Sample plan · page 2",
    action: "Draft scope section",
  },
  {
    id: "planning",
    label: "DA Compliance",
    subtitle: "Planning & conditions review",
    finding:
      "Could the proposed height be checked against the applicable planning controls?",
    evidence:
      "The sample material indicates a height that requires a human review of the relevant controls.",
    source: "Sample planning notes · page 3",
    action: "Run planning review",
  },
  {
    id: "costing",
    label: "Costing Export",
    subtitle: "Costing Export",
    finding: "Could the fictional allowance total be checked before exporting?",
    evidence: "The sample total is intentionally incomplete for demonstration.",
    source: "Sample pricing · worksheet 1",
    action: "Prepare sample export",
  },
  {
    id: "invoice",
    label: "Invoice Check",
    subtitle: "Invoice Check",
    finding:
      "Could the sample invoice line be checked against the project cost code?",
    evidence: "The fictional line item does not include a confirmed cost code.",
    source: "Sample invoice · line 2",
    action: "Review sample invoice",
  },
  {
    id: "timesheet",
    label: "Timesheet Check",
    subtitle: "Timesheet Check",
    finding: "Could the sample hours be checked against the daily log?",
    evidence: "The sample daily log records a different total for one entry.",
    source: "Sample timesheet · row 3",
    action: "Compare sample entries",
  },
];
const interior: ModuleInfo[] = [
  {
    id: "documents",
    label: "Documents",
    subtitle: "Shared documents",
    finding: "",
    evidence: "",
    source: "",
    action: "",
  },
  {
    id: "discovery",
    label: "Client Discovery",
    subtitle: "Client Discovery",
    finding:
      "Could the preferred material palette be confirmed with the client?",
    evidence: "The fictional brief describes two different directions.",
    source: "Sample brief · page 1",
    action: "Review sample brief",
  },
  {
    id: "validation",
    label: "Design Validation",
    subtitle: "Design Validation",
    finding:
      "Could the proposed joinery finish be checked against the design brief?",
    evidence:
      "The sample presentation does not clearly identify a finish for one room.",
    source: "Sample presentation · page 4",
    action: "Run design validation",
  },
  {
    id: "ffe",
    label: "Preliminary FF&E",
    subtitle: "Preliminary FF&E",
    finding:
      "Could the sample furniture selection be checked against the allowance?",
    evidence:
      "The fictional selection does not include an allowance reference.",
    source: "Sample schedule · row 5",
    action: "Review sample selection",
  },
  {
    id: "client-review",
    label: "Client Review",
    subtitle: "Client Review",
    finding: "Could the revised allowance be confirmed before client review?",
    evidence: "A sample revision includes a changed allowance.",
    source: "Sample pricing · revision B",
    action: "Compare sample revisions",
  },
  {
    id: "documentation",
    label: "Documentation QA",
    subtitle: "Documentation QA",
    finding:
      "Could the joinery elevation be coordinated with the finishes schedule?",
    evidence:
      "The sample elevation and schedule use different material descriptions.",
    source: "Sample drawing · page 2 / Sample schedule · row 7",
    action: "Run documentation QA",
  },
];
const docs = [
  {
    name: "Project brief",
    meta: "Synthetic brief · Revision A",
    text: "Sample project brief\n\nWillow Court is a fictional residential project created for this demonstration.\n\nThis document contains no client or construction information.",
  },
  {
    name: "Architectural plans",
    meta: "Synthetic plans · Revision B",
    text: "Sample architectural plans\n\nAn illustrative plan set for a fictional residential project.\n\nDrawing geometry is not represented in this demo.",
  },
  {
    name: "Pricing schedule",
    meta: "Synthetic schedule · Revision B",
    text: "Sample pricing schedule\n\nThis fictional schedule provides example allowances only. It must not be used for costing.",
  },
  {
    name: "Scope of works",
    meta: "Synthetic scope · Revision A",
    text: "Sample scope of works\n\nFinishes, joinery and site coordination are sample items for review.",
  },
];
export function ProjectDemo() {
  const [role, setRole] = useState<"pre" | "interior">("pre"),
    [section, setSection] = useState<ModuleKey>("documents"),
    [approved, setApproved] = useState<string[]>([]),
    [running, setRunning] = useState(false),
    [done, setDone] = useState<string[]>([]),
    [disposition, setDisposition] = useState<Record<string, string>>({}),
    [document, setDocument] = useState<number | null>(null),
    [scope, setScope] = useState(
      "Provide and install the finishes shown in the fictional project documentation. Confirm the supply responsibilities and final selections before approval.",
    ),
    [notice, setNotice] = useState("");
  const timer = useRef<number | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );
  const sections = role === "pre" ? pre : interior,
    active = sections.find((x) => x.id === section) ?? sections[0],
    statusKey = `${role}:${section}`;
  useEffect(() => {
    if (document === null) return;
    const previous = globalThis.document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDocument(null);
      if (e.key === "Tab" && dialogRef.current) {
        const controls = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            "button:not([disabled]), [href]",
          ),
        );
        if (
          controls.length &&
          e.shiftKey &&
          globalThis.document.activeElement === controls[0]
        ) {
          e.preventDefault();
          controls[controls.length - 1].focus();
        } else if (
          controls.length &&
          !e.shiftKey &&
          globalThis.document.activeElement === controls[controls.length - 1]
        ) {
          e.preventDefault();
          controls[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [document]);
  const cancelRun = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setRunning(false);
  };
  const run = () => {
    setRunning(true);
    setNotice("");
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setRunning(false);
      setDone((v) => (v.includes(statusKey) ? v : [...v, statusKey]));
      setNotice("Sample result ready for human review.");
    }, 700);
  };
  const reset = () => {
    cancelRun();
    setScope(
      "Provide and install the finishes shown in the fictional project documentation. Confirm the supply responsibilities and final selections before approval.",
    );
    setRole("pre");
    setSection("documents");
    setApproved([]);
    setDone([]);
    setDisposition({});
    setDocument(null);
    setNotice("Demo workspace reset.");
  };
  return (
    <div className="project-shell workspace-shell">
      <div className="demo-banner">
        <span>
          Fictional project · Simulated results · Nothing is sent or saved
        </span>
        <button onClick={reset}>
          <RotateCcw size={13} /> Reset demo
        </button>
      </div>
      <nav className="project-topnav" aria-label="Demo navigation">
        <Link className="mark" href="/projects" aria-label="Fieldnote home">
          F
        </Link>
        <div className="project-tabs">
          <Link className="selected" href="/projects">
            Role automation
          </Link>
          <Link href="/">Outreach Hub</Link>
        </div>
        <span className="demo-tag">DEMO MODE</span>
      </nav>
      <main>
        <div className="workspace-project-head">
          <Link href="/projects" className="back-link">
            <ArrowLeft size={14} /> Projects
          </Link>
          <p className="project-eyebrow">PROJECT WORKSPACE · SYNTHETIC</p>
          <h1>Willow Court</h1>
          <p className="project-muted">
            Northmere · A fictional residential project
          </p>
          <div className="role-tabs" aria-label="Role">
            <button
              className={role === "pre" ? "selected" : ""}
              onClick={() => {
                cancelRun();
                setRole("pre");
                setSection("documents");
                setNotice("");
              }}
            >
              Pre-Construction
            </button>
            <button
              className={role === "interior" ? "selected" : ""}
              onClick={() => {
                cancelRun();
                setRole("interior");
                setSection("documents");
                setNotice("");
              }}
            >
              Interior Designer
            </button>
          </div>
        </div>
        <div className="section-nav" aria-label="Workspace sections">
          {sections.map((item, i) => (
            <button
              key={item.id}
              aria-current={section === item.id ? "page" : undefined}
              className={section === item.id ? "selected" : ""}
              onClick={() => {
                cancelRun();
                setSection(item.id);
                setNotice("");
              }}
            >
              {i > 0 ? `${String(i).padStart(2, "0")} ` : ""}
              {item.label}
              {approved.includes(`${role}:${item.id}`) && <Check size={13} />}
            </button>
          ))}
        </div>
        <section className="workspace-content">
          <div className="workspace-section-head">
            <div>
              <p className="project-eyebrow">
                {section === "documents"
                  ? "DOCUMENTS"
                  : `MODULE ${String(sections.findIndex((x) => x.id === section)).padStart(2, "0")}`}
              </p>
              <h2>{active.subtitle}</h2>
              <p className="project-muted">
                {section === "documents"
                  ? "Every module reads from this shared fictional project set."
                  : "Review the sample evidence and make a human decision. This is a simulation."}
              </p>
            </div>
            <button
              className={`workspace-approve ${approved.includes(statusKey) ? "approved" : ""}`}
              onClick={() =>
                setApproved((a) =>
                  a.includes(statusKey)
                    ? a.filter((x) => x !== statusKey)
                    : [...a, statusKey],
                )
              }
            >
              <Check size={15} />
              {approved.includes(statusKey) ? "Approved" : "Approve section"}
            </button>
          </div>
          {notice && (
            <p className="workspace-notice" role="status">
              {notice}
            </p>
          )}
          {section === "documents" ? (
            <div className="document-grid">
              {docs.map((doc, i) => (
                <button
                  key={doc.name}
                  className="demo-document"
                  onClick={() => setDocument(i)}
                >
                  <FileText size={20} />
                  <div>
                    <strong>{doc.name}</strong>
                    <span>{doc.meta}</span>
                  </div>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="workspace-run">
                <div>
                  <p className="project-eyebrow">DEMO WORKFLOW</p>
                  <h3>{active.subtitle}</h3>
                  <p>
                    Runs against fixed sample results. No documents are uploaded
                    and no AI service is called.
                  </p>
                </div>
                <button
                  className="workspace-primary"
                  onClick={run}
                  disabled={running}
                >
                  {running ? (
                    <LoaderCircle size={15} className="spinner" />
                  ) : (
                    <Play size={15} />
                  )}{" "}
                  {running ? "Preparing sample…" : active.action}
                </button>
              </div>
              {section === "sow" && (
                <div className="scope-editor">
                  <div className="workspace-result-head">
                    <div>
                      <p className="project-eyebrow">TRADE SECTION</p>
                      <h3>Finishes · Draft</h3>
                    </div>
                    <span>Editable sample</span>
                  </div>
                  <label htmlFor="scope-draft" className="sr-only">
                    Sample scope draft
                  </label>
                  <textarea
                    id="scope-draft"
                    value={scope}
                    maxLength={3000}
                    onChange={(e) => setScope(e.target.value)}
                    rows={5}
                  />
                </div>
              )}
              {done.includes(statusKey) ? (
                <div className="demo-result">
                  <div className="workspace-result-head">
                    <div>
                      <p className="project-eyebrow">RESULTS · SIMULATED</p>
                      <h3>1 item to review</h3>
                    </div>
                    <span className="needs-review">
                      <CircleAlert size={14} /> Human review
                    </span>
                  </div>
                  <div className="finding">
                    <div className="finding-icon">
                      <CircleAlert size={17} />
                    </div>
                    <div className="finding-body">
                      <h4>{active.finding}</h4>
                      <p>{active.evidence}</p>
                      <div className="evidence">
                        <FileText size={14} />
                        {active.source}
                      </div>
                      <div className="finding-actions">
                        <button
                          className={
                            disposition[statusKey] === "review" ? "chosen" : ""
                          }
                          onClick={() =>
                            setDisposition((x) => ({
                              ...x,
                              [statusKey]: "review",
                            }))
                          }
                        >
                          Flag for review
                        </button>
                        <button
                          className={
                            disposition[statusKey] === "clear" ? "chosen" : ""
                          }
                          onClick={() =>
                            setDisposition((x) => ({
                              ...x,
                              [statusKey]: "clear",
                            }))
                          }
                        >
                          No issue
                        </button>
                        {disposition[statusKey] && (
                          <span>
                            <CheckCircle2 size={14} /> Review recorded in this
                            session
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="workspace-empty">
                  <FileText size={19} />
                  <p>
                    Run the sample workflow to inspect a fictional finding and
                    its evidence.
                  </p>
                </div>
              )}
            </>
          )}
        </section>
      </main>
      {document !== null && (
        <div
          className="document-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDocument(null);
          }}
        >
          <section
            className="document-dialog"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="doc-title"
          >
            <header>
              <div>
                <p className="project-eyebrow">SYNTHETIC DOCUMENT</p>
                <h2 id="doc-title">{docs[document].name}</h2>
              </div>
              <button
                onClick={() => setDocument(null)}
                ref={closeRef}
                aria-label="Close document"
              >
                ×
              </button>
            </header>
            <pre>{docs[document].text}</pre>
            <button
              className="workspace-primary"
              onClick={() => setDocument(null)}
            >
              Close preview
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
