"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowDownUp,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  CircleHelp,
  FileText,
  LayoutGrid,
  Lightbulb,
  Mail,
  Menu,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { draftFor, seed, type Lead, type Stage } from "../lib/demo";

type View = "Overview" | "Opportunities" | "Drafts" | "Activity";
const nav: { name: View; icon: typeof LayoutGrid }[] = [
  { name: "Overview", icon: LayoutGrid },
  { name: "Opportunities", icon: Building2 },
  { name: "Drafts", icon: Mail },
  { name: "Activity", icon: Activity },
];
const statusClass = (s: Stage) => s.toLowerCase().replace(" ", "-");
export function Workspace() {
  const [view, setView] = useState<View>("Overview"),
    [leads, setLeads] = useState(seed),
    [query, setQuery] = useState(""),
    [filter, setFilter] = useState("All stages"),
    [sort, setSort] = useState(true),
    [selected, setSelected] = useState<string | null>(null),
    [editing, setEditing] = useState(false),
    [subject, setSubject] = useState(""),
    [body, setBody] = useState(""),
    [notice, setNotice] = useState(""),
    [busy, setBusy] = useState(false),
    [activity, setActivity] = useState<string[]>([
      "Draft prepared for Willow Court",
      "Quarry House added to research",
      "The Orchard draft approved",
    ]),
    [menu, setMenu] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!selected) return;
    const previous = document.activeElement as HTMLElement | null;
    const drawer = drawerRef.current;
    const close = drawer?.querySelector<HTMLButtonElement>("button");
    close?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        return;
      }
      if (e.key !== "Tab" || !drawer) return;
      const nodes = Array.from(
        drawer.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input, textarea, select, [href]",
        ),
      );
      if (!nodes.length) return;
      const first = nodes[0],
        last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [selected]);
  const active = leads.find((l) => l.id === selected);
  const filtered = useMemo(
    () =>
      leads
        .filter(
          (l) =>
            (filter === "All stages" || l.stage === filter) &&
            `${l.project} ${l.firm} ${l.area}`
              .toLowerCase()
              .includes(query.toLowerCase()),
        )
        .sort((a, b) => (sort ? b.score - a.score : a.score - b.score)),
    [leads, filter, query, sort],
  );
  const update = (id: string, stage: Stage) =>
    setLeads((items) => items.map((l) => (l.id === id ? { ...l, stage } : l)));
  const open = (lead: Lead) => {
    setSelected(lead.id);
    setEditing(false);
  };
  const startDraft = () => {
    if (!active) return;
    const draft = draftFor(active);
    setSubject(draft.subject);
    setBody(draft.body);
    setEditing(true);
  };
  const approve = () => {
    if (!active || !subject.trim() || !body.trim()) {
      setNotice("Add a subject and message before approving.");
      return;
    }
    update(active.id, "Approved");
    setActivity((a) => [`Draft approved for ${active.project}`, ...a]);
    setEditing(false);
    setNotice("Draft approved in this demo. Nothing was sent.");
  };
  const enrich = () => {
    if (!active) return;
    const id = active.id,
      name = active.project;
    setBusy(true);
    setNotice("");
    window.setTimeout(() => {
      setBusy(false);
      update(id, "Researching");
      setActivity((a) => [`Research simulated for ${name}`, ...a]);
      setNotice("Synthetic research refreshed. Review the notes below.");
    }, 500);
  };
  const reset = () => {
    setLeads(seed);
    setActivity([
      "Draft prepared for Willow Court",
      "Quarry House added to research",
      "The Orchard draft approved",
    ]);
    setSelected(null);
    setEditing(false);
    setQuery("");
    setFilter("All stages");
    setView("Overview");
    setMenu(false);
    setNotice("Demo reset to its starting state.");
  };
  const go = (v: View) => {
    setView(v);
    setMenu(false);
    setQuery("");
    setFilter("All stages");
  };
  return (
    <div className="app">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <aside className={`sidebar ${menu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">
            <span />
          </span>
          <span>
            fieldnote<small>OUTREACH INTELLIGENCE</small>
          </span>
        </div>
        <div className="workspace-label">
          WORKSPACE <ChevronDown size={13} />
        </div>
        <div className="workspace-name">
          <span className="workspace-icon">F</span>
          <span>
            Demo workspace<small>Personal workspace</small>
          </span>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav aria-label="Main navigation">
          {nav.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${view === name ? "active" : ""}`}
              onClick={() => go(name)}
              aria-current={view === name ? "page" : undefined}
            >
              <Icon size={17} />
              {name}
              {name === "Drafts" && (
                <span className="nav-count">
                  {leads.filter((l) => l.stage === "Draft ready").length}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="side-bottom">
          <div className="side-note">
            <Sparkles size={16} />
            <div>
              <strong>A safe place to explore</strong>
              <p>Everything here is fictional. No messages are sent.</p>
            </div>
          </div>
          <button className="reset" onClick={reset}>
            <RotateCcw size={15} /> Reset demo
          </button>
        </div>
      </aside>
      <div className="content">
        <header className="topbar">
          <button
            className="mobile-menu icon-button"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle navigation"
          >
            <Menu size={19} />
          </button>
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>{view}</strong>
          </div>
          <div className="top-right">
            <span className="demo-pill">
              <span /> SYNTHETIC DEMO
            </span>
            <button
              className="icon-button help"
              aria-label="About this demo"
              onClick={() =>
                setNotice(
                  "All records are fictional. Research and approvals are simulated in your browser; nothing is sent.",
                )
              }
            >
              <CircleHelp size={18} />
            </button>
            <div className="avatar" aria-label="Demo user">
              D
            </div>
          </div>
        </header>
        <main id="main" className="main">
          {notice && (
            <div className="notice" role="status">
              {notice}
              <button
                onClick={() => setNotice("")}
                aria-label="Dismiss notification"
              >
                <X size={16} />
              </button>
            </div>
          )}
          {view === "Overview" && (
            <>
              <div className="page-heading">
                <div>
                  <div className="eyebrow">
                    YOUR WORKSPACE <span> / </span> OVERVIEW
                  </div>
                  <h1>
                    Good opportunities start
                    <br className="desktop-break" /> with better context
                    <span className="heading-dot">.</span>
                  </h1>
                  <p>
                    Find the right projects, understand the details, and make
                    every introduction more thoughtful.
                  </p>
                </div>
                <button
                  className="button primary"
                  onClick={() => go("Opportunities")}
                >
                  Explore opportunities <ArrowRight size={16} />
                </button>
              </div>
              <div className="section-header snapshot-title">
                <div>
                  <h2>Pipeline snapshot</h2>
                  <p>A quick look at your workspace</p>
                </div>
                <span className="period">
                  Demo data <ChevronDown size={14} />
                </span>
              </div>
              <div className="metrics">
                <Metric
                  label="OPPORTUNITIES"
                  value={String(leads.length).padStart(2, "0")}
                  sub="Across your workspace"
                  icon={<Building2 size={18} />}
                />
                <Metric
                  label="IN RESEARCH"
                  value={String(
                    leads.filter((l) => l.stage === "Researching").length,
                  ).padStart(2, "0")}
                  sub="Ready for a closer look"
                  icon={<Search size={18} />}
                />
                <Metric
                  label="DRAFTS TO REVIEW"
                  value={String(
                    leads.filter((l) => l.stage === "Draft ready").length,
                  ).padStart(2, "0")}
                  sub="Waiting for your review"
                  icon={<FileText size={18} />}
                />
                <Metric
                  label="APPROVED"
                  value={String(
                    leads.filter((l) => l.stage === "Approved").length,
                  ).padStart(2, "0")}
                  sub="Reviewed in this session"
                  icon={<Check size={18} />}
                />
              </div>
              <div className="overview-grid">
                <section className="table-panel">
                  <div className="section-header panel-head">
                    <div>
                      <div className="eyebrow">THE SHORTLIST</div>
                      <h2>Opportunities to explore</h2>
                      <p>Ranked by indicative opportunity score</p>
                    </div>
                    <button
                      className="text-button"
                      onClick={() => go("Opportunities")}
                    >
                      View all <ArrowRight size={15} />
                    </button>
                  </div>
                  <LeadTable
                    leads={leads
                      .slice()
                      .sort((a, b) => b.score - a.score)
                      .slice(0, 4)}
                    open={open}
                  />
                </section>
                <aside className="insight-panel">
                  <div className="insight-top">
                    <span className="insight-icon">
                      <Lightbulb size={18} />
                    </span>
                    <span>WORKSPACE NOTE</span>
                  </div>
                  <h3>
                    Make the first move
                    <br />a considered one.
                  </h3>
                  <p>
                    Use project signals and research notes to decide where a
                    conversation could be useful.
                  </p>
                  <div className="insight-rule" />
                  <div className="insight-bottom">
                    <span>01 / 03</span>
                    <button onClick={() => go("Opportunities")}>
                      Explore the pipeline <ArrowRight size={15} />
                    </button>
                  </div>
                </aside>
              </div>
              <div className="bottom-line">
                <span>
                  <span className="live-dot" /> Your demo workspace is ready
                </span>
                <span>All information is synthetic</span>
              </div>
            </>
          )}
          {view === "Opportunities" && (
            <>
              <div className="interior-heading">
                <div className="eyebrow">YOUR WORKSPACE / PIPELINE</div>
                <h1>
                  Opportunities<span className="heading-dot">.</span>
                </h1>
                <p>
                  Explore fictional projects and decide where to focus next.
                </p>
              </div>
              <div className="toolbar">
                <label className="search">
                  <Search size={17} />
                  <span className="sr-only">Search opportunities</span>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search projects, firms or areas"
                  />
                </label>
                <label className="select-wrap">
                  <span className="sr-only">Filter by stage</span>
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    <option>All stages</option>
                    <option>New</option>
                    <option>Researching</option>
                    <option>Draft ready</option>
                    <option>Approved</option>
                  </select>
                </label>
                <button
                  className="button secondary"
                  onClick={() => setSort(!sort)}
                >
                  <ArrowDownUp size={15} /> Score{" "}
                  {sort ? "high to low" : "low to high"}
                </button>
              </div>
              <div className="results-label">
                {filtered.length}{" "}
                {filtered.length === 1 ? "OPPORTUNITY" : "OPPORTUNITIES"}
              </div>
              <section className="table-panel">
                <LeadTable leads={filtered} open={open} />
                {filtered.length === 0 && (
                  <div className="empty">
                    <Search size={22} />
                    <h3>No opportunities found</h3>
                    <p>Try another search or clear the stage filter.</p>
                    <button
                      className="text-button"
                      onClick={() => {
                        setQuery("");
                        setFilter("All stages");
                      }}
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </section>
            </>
          )}
          {view === "Drafts" && (
            <>
              <div className="interior-heading">
                <div className="eyebrow">YOUR WORKSPACE / OUTREACH</div>
                <h1>
                  Drafts<span className="heading-dot">.</span>
                </h1>
                <p>Review the context and approve a simulated introduction.</p>
              </div>
              <section className="table-panel">
                <LeadTable
                  leads={leads.filter(
                    (l) => l.stage === "Draft ready" || l.stage === "Approved",
                  )}
                  open={open}
                />
              </section>
              <p className="quiet-note">
                Approvals are local to this session. Fieldnote never sends
                email.
              </p>
            </>
          )}
          {view === "Activity" && (
            <>
              <div className="interior-heading">
                <div className="eyebrow">YOUR WORKSPACE / HISTORY</div>
                <h1>
                  Activity<span className="heading-dot">.</span>
                </h1>
                <p>A record of simulated actions in this workspace.</p>
              </div>
              <div className="activity-list">
                {activity.map((item, i) => (
                  <div className="activity-row" key={`${item}-${i}`}>
                    <span className="activity-dot" />
                    <div>
                      <strong>{item}</strong>
                      <p>
                        {i < activity.length - 3
                          ? "This session"
                          : "Sample history"}
                      </p>
                    </div>
                    <span>
                      {i < activity.length - 3
                        ? "Just now"
                        : ["Today", "Yesterday", "3 days ago"][
                            i - (activity.length - 3)
                          ]}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
      {active && (
        <div
          className="overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div
            ref={drawerRef}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
          >
            <div className="drawer-head">
              <div className="eyebrow">OPPORTUNITY / {active.id}</div>
              <button
                className="icon-button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>
            <div className="drawer-body">
              {notice && (
                <p className="drawer-notice" role="status">
                  {notice}
                </p>
              )}
              <div className="detail-title">
                <div>
                  <h2 id="detail-title">{active.project}</h2>
                  <p>
                    {active.area} · {active.type}
                  </p>
                </div>
                <span className={`status ${statusClass(active.stage)}`}>
                  {active.stage}
                </span>
              </div>
              <div className="detail-grid">
                <div>
                  <span>OPPORTUNITY SCORE</span>
                  <strong>
                    {active.score}
                    <small> / 100</small>
                  </strong>
                </div>
                <div>
                  <span>INDICATIVE VALUE</span>
                  <strong>{active.value}</strong>
                </div>
              </div>
              <div className="detail-section">
                <div className="eyebrow">PROJECT SIGNAL</div>
                <h3>{active.signal}</h3>
                <p>Fictional signal for demonstration purposes.</p>
              </div>
              <div className="detail-section">
                <div className="eyebrow">DESIGN CONTACT</div>
                <h3>{active.firm}</h3>
                <p>{active.contact} · Fictional contact</p>
              </div>
              <div className="detail-section">
                <div className="section-header">
                  <div className="eyebrow">
                    RESEARCH NOTES <span className="mock-label">SIMULATED</span>
                  </div>
                  <button
                    className="text-button"
                    onClick={enrich}
                    disabled={busy}
                  >
                    <Sparkles size={15} />{" "}
                    {busy ? "Researching…" : "Refresh research"}
                  </button>
                </div>
                <p>{active.note}</p>
                <p className="fine-print">
                  Generated from fixed sample content, not a live AI model.
                  Verify any real-world information independently.
                </p>
              </div>
              {editing ? (
                <div className="detail-section draft-form">
                  <div className="eyebrow">REVIEW DRAFT</div>
                  <label>
                    Subject
                    <input
                      value={subject}
                      maxLength={120}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </label>
                  <label>
                    Message
                    <textarea
                      value={body}
                      maxLength={3000}
                      rows={9}
                      onChange={(e) => setBody(e.target.value)}
                    />
                  </label>
                  <p className="fine-print">
                    Approving records a demo status only. No email is sent or
                    saved.
                  </p>
                  <div className="form-actions">
                    <button
                      className="button secondary"
                      onClick={() => setEditing(false)}
                    >
                      Cancel
                    </button>
                    <button className="button primary" onClick={approve}>
                      <Check size={16} /> Approve draft
                    </button>
                  </div>
                </div>
              ) : (
                <div className="detail-actions">
                  <button className="button primary" onClick={startDraft}>
                    <Mail size={16} />{" "}
                    {active.stage === "Approved"
                      ? "Review sample draft"
                      : "Review draft"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
function Metric({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="metric">
      <div className="metric-top">
        <span>{label}</span>
        {icon}
      </div>
      <strong>{value}</strong>
      <p>{sub}</p>
    </div>
  );
}
function LeadTable({
  leads,
  open,
}: {
  leads: Lead[];
  open: (lead: Lead) => void;
}) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>PROJECT</th>
            <th>DESIGN FIRM</th>
            <th>SCORE</th>
            <th>STAGE</th>
            <th>
              <span className="sr-only">Open</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {leads.map((l) => (
            <tr key={l.id}>
              <td>
                <button className="project-link" onClick={() => open(l)}>
                  {l.project}
                  <span>
                    {l.area} · {l.type}
                  </span>
                </button>
              </td>
              <td>{l.firm}</td>
              <td>
                <span className="score">
                  <span className="score-dot" />
                  {l.score}
                </span>
              </td>
              <td>
                <span className={`status ${statusClass(l.stage)}`}>
                  {l.stage}
                </span>
              </td>
              <td>
                <button
                  className="row-arrow"
                  onClick={() => open(l)}
                  aria-label={`Open ${l.project}`}
                >
                  <ArrowRight size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
