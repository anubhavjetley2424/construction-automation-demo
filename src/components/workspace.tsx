"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
  Moon,
  X,
} from "lucide-react";
import { draftFor, seed, type Lead } from "../lib/demo";
import { OpportunityMap } from "./opportunity-map";
import Link from "next/link";
import Image from "next/image";

type Tab = "Selling agents" | "Architects / DAs" | "Buyers agents" | "Sent log";
type Item = Lead & { category: Exclude<Tab, "Sent log">; contacted: boolean };
const initial: Item[] = [
  ...seed.map((lead, i) => ({
    ...lead,
    category: "Selling agents" as const,
    contacted: i === 3,
  })),
  ...seed.slice(0, 4).map((lead, i) => ({
    ...lead,
    id: `DA-${i}`,
    category: "Architects / DAs" as const,
    contacted: i === 2,
  })),
  ...seed.slice(2, 5).map((lead, i) => ({
    ...lead,
    id: `BA-${i}`,
    category: "Buyers agents" as const,
    contacted: false,
  })),
];
const tabs: Tab[] = [
  "Selling agents",
  "Architects / DAs",
  "Buyers agents",
  "Sent log",
];

export function Workspace() {
  const [items, setItems] = useState(initial),
    [tab, setTab] = useState<Tab>("Selling agents"),
    [search, setSearch] = useState(""),
    [sort, setSort] = useState("score"),
    [newOnly, setNewOnly] = useState(false),
    [selected, setSelected] = useState<Item | null>(null),
    [theme, setTheme] = useState<"dark" | "light">("dark"),
    [notice, setNotice] = useState(""),
    [busy, setBusy] = useState(false),
    [research, setResearch] = useState<string | null>(null),
    [draft, setDraft] = useState({ subject: "", body: "" }),
    [sent, setSent] = useState<string[]>(["FN-101"]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!selected) return;
    const prev = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "Tab" && detailRef.current) {
        const controls = Array.from(
          detailRef.current.querySelectorAll<HTMLElement>(
            "button:not([disabled]), input, textarea, select, a[href]",
          ),
        );
        if (
          controls.length &&
          e.shiftKey &&
          document.activeElement === controls[0]
        ) {
          e.preventDefault();
          controls[controls.length - 1].focus();
        } else if (
          controls.length &&
          !e.shiftKey &&
          document.activeElement === controls[controls.length - 1]
        ) {
          e.preventDefault();
          controls[0].focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      prev?.focus();
    };
  }, [selected]);
  const visible = useMemo(
    () =>
      items
        .filter(
          (x) =>
            x.category === tab &&
            (!newOnly || !x.contacted) &&
            `${x.project} ${x.firm} ${x.contact} ${x.area}`
              .toLowerCase()
              .includes(search.toLowerCase()),
        )
        .sort((a, b) =>
          sort === "score"
            ? b.score - a.score
            : a.project.localeCompare(b.project),
        ),
    [items, tab, newOnly, search, sort],
  );
  const allSales = items.filter((x) => x.category === "Selling agents");
  const open = (item: Item) => {
    setSelected(item);
    setDraft(draftFor(item));
    setResearch(null);
    setNotice("");
  };
  const reset = () => {
    setItems(initial);
    setSent(["FN-101"]);
    setTab("Selling agents");
    setSelected(null);
    setSearch("");
    setNewOnly(false);
    setNotice("Demo reset. No information was sent.");
  };
  const refreshResearch = () => {
    if (!selected) return;
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setResearch(selected.note);
    }, 450);
  };
  const approve = () => {
    if (!selected || !draft.subject.trim() || !draft.body.trim()) {
      setNotice("Add a subject and message before recording this draft.");
      return;
    }
    setSent((s) => (s.includes(selected.id) ? s : [selected.id, ...s]));
    setItems((xs) =>
      xs.map((x) => (x.id === selected.id ? { ...x, contacted: true } : x)),
    );
    setNotice("Simulated outreach recorded. No email was sent.");
    setSelected(null);
  };
  return (
    <div className={`hub ${theme}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <nav className="topnav" aria-label="Workspace navigation">
        <div className="mark" aria-label="Construction Automation Hub">
          C
        </div>
        <div className="project-tabs nav-hub">
          <Link href="/projects">Role automation</Link>
          <Link className="selected" href="/">
            Outreach Hub
          </Link>
        </div>
        <button
          className="icon-button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </nav>
      <main id="main" className="hub-main">
        <header className="hub-header">
          <div>
            <p className="eyebrow">OPPORTUNITY AUTOMATION</p>
            <h1>Outreach Hub · Demo</h1>
            <p className="header-copy">
              Council applications, recent sales and referral partners, ranked
              for human-reviewed outreach.
            </p>
          </div>
          <div className="hub-actions">
            <a
              className="reviewer-link"
              href="https://github.com/anubhavjetley2424/construction-automation-demo"
            >
              View code &amp; design decisions{" "}
              <span aria-hidden="true">&#8599;</span>
            </a>
            <button className="control" onClick={reset}>
              <RefreshCw size={14} /> Reset demo
            </button>
          </div>
        </header>
        {notice && (
          <div className="notice" role="status">
            {notice}
            <button aria-label="Dismiss" onClick={() => setNotice("")}>
              <X size={15} />
            </button>
          </div>
        )}
        <section className="stats" aria-label="Pipeline summary">
          {[
            ["Sales tracked", allSales.length],
            [
              "DAs tracked",
              items.filter((x) => x.category === "Architects / DAs").length,
            ],
            [
              "Buyers agents",
              items.filter((x) => x.category === "Buyers agents").length,
            ],
            ["Contacts ready", items.length],
            ["Approved drafts", sent.length],
            ["Follow-ups due", 1],
          ].map(([label, n]) => (
            <div className="stat" key={label}>
              <strong>{n}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>
        <div className="toolbar">
          <div className="tabs" role="tablist" aria-label="Opportunity type">
            {tabs.map((t) => (
              <button
                role="tab"
                aria-selected={tab === t}
                key={t}
                onClick={() => {
                  setTab(t);
                  setSearch("");
                  setNewOnly(false);
                }}
                className={tab === t ? "active" : ""}
              >
                {t}{" "}
                <span>
                  {t === "Sent log"
                    ? sent.length
                    : items.filter((x) => x.category === t).length}
                </span>
              </button>
            ))}
          </div>
          {tab === "Selling agents" && (
            <button
              className={`green-button ${newOnly ? "selected" : ""}`}
              aria-pressed={newOnly}
              onClick={() => setNewOnly(!newOnly)}
            >
              Agents Not Yet Contacted
            </button>
          )}
          {tab !== "Sent log" && (
            <div className="filters">
              <label className="search">
                <Search size={14} />
                <span className="sr-only">
                  Search contacts or opportunities
                </span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search contacts or opportunities"
                />
              </label>
              <label className="sort">
                <span>Sort</span>
                <select
                  aria-label="Sort opportunities"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="score">Score + freshness</option>
                  <option value="name">Project name</option>
                </select>
              </label>
            </div>
          )}
        </div>
        {tab !== "Sent log" ? (
          <div className={`board ${tab === "Buyers agents" ? "no-map" : ""}`}>
            <section className="lead-list">
              <div className="list-head">
                <span>
                  {tab === "Selling agents"
                    ? "AREA / SELLING AGENT"
                    : tab === "Architects / DAs"
                      ? "ARCHITECT FIRM / CONTACT"
                      : "REGION OF ACTIVITY"}
                </span>
                <span>COUNT / BEST SCORE</span>
              </div>
              <div className="list-content">
                {visible.length === 0 ? (
                  <div className="empty">No opportunities match this view.</div>
                ) : (
                  Object.entries(
                    Object.groupBy(visible, (x) =>
                      tab === "Architects / DAs" ? x.firm : x.area,
                    ),
                  ).map(([group, leads], index) => (
                    <details
                      key={group}
                      open={index === 0 || search.length > 0}
                    >
                      <summary>
                        <ChevronDown size={14} />
                        <strong>{group}</strong>
                        <span>
                          {leads?.length} · best{" "}
                          {Math.max(...(leads ?? []).map((x) => x.score))}
                        </span>
                      </summary>
                      {leads?.map((lead, leadIndex) => (
                        <details
                          className="contact-group"
                          key={lead.id}
                          open={leadIndex === 0 || search.length > 0}
                        >
                          <summary>
                            <ChevronDown size={14} />
                            <span className="contact-initials">
                              {lead.contact
                                .split(" ")
                                .map((part) => part[0])
                                .join("")}
                            </span>
                            <strong>{lead.contact}</strong>
                            <span>1 · best {lead.score}</span>
                          </summary>
                          <button className="lead" onClick={() => open(lead)}>
                            {tab === "Selling agents" && (
                              <div className="image-placeholder">
                                <Image
                                  src={lead.photo}
                                  alt=""
                                  fill
                                  sizes="104px"
                                  className="property-image"
                                  unoptimized
                                />
                                <span>{lead.score}</span>
                              </div>
                            )}
                            <div className="lead-copy">
                              <div className="lead-title">
                                {tab === "Architects / DAs"
                                  ? lead.firm
                                  : lead.project}
                                <span>{lead.score} · high</span>
                              </div>
                              {tab === "Architects / DAs" && (
                                <b>{lead.project}</b>
                              )}
                              <p>
                                {lead.contact} · {lead.firm}
                              </p>
                              <div className="lead-meta">
                                <strong>{lead.signal}</strong>
                                <span>{lead.value}</span>
                                <span>{lead.type}</span>
                                {tab === "Selling agents" && (
                                  <span>Illustrative stock photo</span>
                                )}
                              </div>
                            </div>
                            <span className="contact-status">
                              <Check size={14} />{" "}
                              {lead.contacted ? "Contacted" : "Contact ready"}
                            </span>
                          </button>
                        </details>
                      ))}
                    </details>
                  ))
                )}
              </div>
            </section>
            {tab !== "Buyers agents" && (
              <OpportunityMap items={visible} onSelect={open} theme={theme} />
            )}
          </div>
        ) : (
          <section className="sent-list">
            <div className="sent-info">
              The entries below are simulated. No messages leave this demo.
            </div>
            <table>
              <thead>
                <tr>
                  <th>TYPE</th>
                  <th>OPPORTUNITY</th>
                  <th>CONTACT</th>
                  <th>SUBJECT</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {sent.map((id) => {
                  const item = items.find((x) => x.id === id);
                  return item ? (
                    <tr key={id}>
                      <td>{item.category}</td>
                      <td>
                        <button className="link" onClick={() => open(item)}>
                          {item.project}
                        </button>
                      </td>
                      <td>{item.contact}</td>
                      <td>{draftFor(item).subject}</td>
                      <td>Simulated</td>
                    </tr>
                  ) : null;
                })}
              </tbody>
            </table>
          </section>
        )}
        <p className="footer-note">
          Synthetic data only · No scraping, live AI, email delivery or
          production connections.
        </p>
      </main>
      {selected && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <section
            className="detail"
            ref={detailRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
          >
            <header className="detail-header">
              <div>
                <p className="eyebrow">
                  {selected.category === "Selling agents"
                    ? "SALES OPPORTUNITY"
                    : selected.category === "Architects / DAs"
                      ? "DEVELOPMENT OPPORTUNITY"
                      : "REFERRAL PARTNER"}
                </p>
                <h2 id="detail-title">{selected.project}</h2>
                <p>
                  {selected.contact} · {selected.firm} · {selected.area}
                </p>
              </div>
              <button
                className="icon-button"
                ref={closeRef}
                onClick={() => setSelected(null)}
                aria-label="Close opportunity"
              >
                <X size={18} />
              </button>
            </header>
            {notice && (
              <div className="notice" role="alert">
                {notice}
              </div>
            )}
            <div className="detail-body">
              <div className="editor">
                <div className="section-title">
                  <div>
                    <p className="eyebrow">HUMAN REVIEW</p>
                    <h3>Outreach draft</h3>
                  </div>
                  <span>SIMULATION</span>
                </div>
                <p className="subtle">
                  Review and edit this sample before recording a simulated
                  approval.
                </p>
                <label>
                  To
                  <input
                    value={`${selected.contact} · fictional contact`}
                    readOnly
                  />
                </label>
                <label>
                  Subject
                  <input
                    value={draft.subject}
                    maxLength={120}
                    onChange={(e) =>
                      setDraft({ ...draft, subject: e.target.value })
                    }
                  />
                </label>
                <label>
                  Message
                  <textarea
                    value={draft.body}
                    maxLength={3000}
                    rows={10}
                    onChange={(e) =>
                      setDraft({ ...draft, body: e.target.value })
                    }
                  />
                </label>
                <button className="approve" onClick={approve}>
                  <Check size={15} /> Approve simulated outreach
                </button>
                <p className="subtle">
                  Nothing is emailed or saved beyond this browser session.
                </p>
              </div>
              <div className="detail-media">
                <div className="mock-visual">
                  <Image
                    src={selected.photo}
                    alt="Illustrative stock photograph, not the fictional property"
                    fill
                    sizes="(max-width: 760px) 100vw, 45vw"
                    className="property-image"
                    unoptimized
                  />
                  <span className="photo-disclaimer">
                    Illustrative stock photo � not this property
                  </span>
                </div>
                <div className="detail-metrics">
                  <div>
                    <strong>{selected.value}</strong>
                    <span>INDICATIVE VALUE</span>
                  </div>
                  <div>
                    <strong>{selected.score} / 100</strong>
                    <span>OPPORTUNITY SCORE</span>
                  </div>
                  <div>
                    <strong>{selected.type}</strong>
                    <span>PROJECT TYPE</span>
                  </div>
                </div>
                <div className="research-box">
                  <div className="section-title">
                    <div>
                      <p className="eyebrow">PROJECT CONTEXT</p>
                      <h3>Research notes</h3>
                    </div>
                    <button
                      className="outline-green"
                      onClick={refreshResearch}
                      disabled={busy}
                    >
                      <Sparkles size={14} />
                      {busy ? "Researching…" : "AI research"}
                    </button>
                  </div>
                  <p className="subtle">
                    Simulated output from fixed sample content; no AI service is
                    called.
                  </p>
                  {research ? (
                    <p className="research-result">{research}</p>
                  ) : (
                    <p className="research-result">
                      {selected.signal}. Select AI research to reveal the sample
                      analysis.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
