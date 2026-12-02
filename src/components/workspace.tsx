"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  MapPin,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
  Moon,
  X,
} from "lucide-react";
import { draftFor, seed, type Lead } from "../lib/demo";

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
    [sent, setSent] = useState<string[]>(["FN-101"]),
    [carousel, setCarousel] = useState(0);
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
  const suggested = visible.length
    ? visible[carousel % visible.length]
    : undefined;
  return (
    <div className={`hub ${theme}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="demo-banner">
        <span>
          <Sparkles size={14} /> Synthetic demo · Fictional leads and simulated
          outreach
        </span>
        <button onClick={reset}>
          <RefreshCw size={13} /> Reset demo
        </button>
      </div>
      <nav className="topnav" aria-label="Workspace navigation">
        <div className="mark" aria-label="Fieldnote">
          F
        </div>
        <div className="topnav-center">
          <span>Outreach Hub</span>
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
            <p className="eyebrow">RELATIONSHIP OUTREACH</p>
            <h1>Outreach Hub</h1>
            <p className="header-copy">
              Find new agents, architects and referral partners, then review
              opportunities for human-approved outreach.
            </p>
          </div>
          <button className="control" onClick={reset}>
            <RefreshCw size={14} /> Refresh demo
          </button>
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
        {tab === "Selling agents" && (
          <section className="supply">
            <div className="supply-heading">
              <div>
                <p className="eyebrow">SALES OPPORTUNITY SUPPLY</p>
                <h2>Are listings keeping up with outreach?</h2>
                <p>
                  A simulated view of the tracked sale pool, contact readiness
                  and outreach activity.
                </p>
              </div>
              <div className="pills">
                <span>
                  Pool <b>{allSales.length}</b>
                </span>
                <span>
                  Contact ready <b>{allSales.length}</b>
                </span>
                <span>
                  Outreach recorded{" "}
                  <b>{allSales.filter((x) => x.contacted).length}</b>
                </span>
                <span>
                  Not contacted{" "}
                  <b>{allSales.filter((x) => !x.contacted).length}</b>
                </span>
              </div>
            </div>
            <div className="supply-grid">
              <div className="supply-box">
                <div className="box-title">
                  SAVED LISTING LINKS BY SOURCE <span>Sample pool</span>
                </div>
                {[
                  ["Sample listings", 4],
                  ["Sample network", 2],
                ].map(([name, count]) => (
                  <div className="bar-row" key={name}>
                    <span>{name}</span>
                    <div className="bar-track">
                      <i style={{ width: `${Number(count) * 25}%` }} />
                    </div>
                    <span>{count} · synthetic</span>
                  </div>
                ))}
                <div className="box-footer">
                  Sources and counts are fictional, for demonstration only.
                </div>
              </div>
              <div className="supply-aside">
                <div className="supply-box">
                  <div className="box-title">OUTREACH PACE</div>
                  <div className="pace">
                    <div>
                      <strong>1</strong>
                      <span>properties · 7 days</span>
                    </div>
                    <div>
                      <strong>2</strong>
                      <span>properties · 30 days</span>
                    </div>
                  </div>
                </div>
                <div className="supply-box">
                  <div className="box-title">
                    INTAKE HISTORY <span>6 / 6 tracked</span>
                  </div>
                  <p>
                    Sample first-seen dates make it possible to review intake
                    over time. Scores are prompts for review, not decisions.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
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
                  setCarousel(0);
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
        {(tab === "Selling agents" || tab === "Architects / DAs") && (
          <div className="recommendations">
            {[
              tab === "Selling agents"
                ? "Suggested next agent"
                : "Suggested next architecture contact",
              tab === "Selling agents"
                ? "Property to look out for"
                : "Application to review",
            ].map((title, i) => (
              <section className="recommendation" key={title}>
                <div className="rec-top">
                  <p className="eyebrow">{title}</p>
                  <div>
                    <button
                      aria-label={`Previous ${title}`}
                      onClick={() => setCarousel((n) => Math.max(0, n - 1))}
                    >
                      <ChevronLeft size={15} />
                    </button>
                    <span>
                      {visible.length ? (carousel % visible.length) + 1 : 0} /{" "}
                      {visible.length}
                    </span>
                    <button
                      aria-label={`Next ${title}`}
                      onClick={() => setCarousel((n) => n + 1)}
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
                {suggested ? (
                  <>
                    <h3>{i === 0 ? suggested.contact : suggested.project}</h3>
                    <p>
                      {i === 0
                        ? suggested.firm
                        : `${suggested.area} · ${suggested.type}`}
                    </p>
                    <p className="rec-score">
                      Score {suggested.score} · {suggested.signal}
                    </p>
                    <button
                      className="outline-green"
                      onClick={() => open(suggested)}
                    >
                      <Search size={14} /> Review opportunity
                    </button>
                    <small>Demonstration data requires human review.</small>
                  </>
                ) : (
                  <p>No matching opportunity available.</p>
                )}
              </section>
            ))}
          </div>
        )}
        {tab !== "Sent log" ? (
          <div className="board">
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
                      {leads?.map((lead) => (
                        <button
                          className="lead"
                          key={lead.id}
                          onClick={() => open(lead)}
                        >
                          {tab === "Selling agents" && (
                            <div className="image-placeholder">
                              <ImageIcon size={20} />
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
                            </div>
                          </div>
                          <span className="contact-status">
                            <Check size={14} />{" "}
                            {lead.contacted ? "Contacted" : "Contact ready"}
                          </span>
                        </button>
                      ))}
                    </details>
                  ))
                )}
              </div>
            </section>
            <MapPanel items={visible} open={open} />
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
                  <ImageIcon size={25} />
                  <span>Fictional property · no listing image</span>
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
function MapPanel({
  items,
  open,
}: {
  items: Item[];
  open: (item: Item) => void;
}) {
  return (
    <section className="map" aria-label="Illustrative opportunity map">
      <div className="map-label">
        <strong>Opportunity map</strong>
        <span>{items.length} plotted · fictional</span>
      </div>
      <svg
        viewBox="0 0 520 610"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="520" height="610" fill="#dfe2de" />
        <path
          d="M0 95 Q140 50 230 110 T520 100 M0 225 Q140 195 235 245 T520 210 M0 380 Q180 320 250 370 T520 355 M0 520 Q160 470 265 510 T520 490 M90 0 Q120 150 80 280 T105 610 M245 0 Q220 150 270 310 T245 610 M410 0 Q350 160 405 300 T400 610"
          fill="none"
          stroke="#fff"
          strokeWidth="10"
          opacity=".8"
        />
        <path
          d="M-40 580 Q165 430 215 320 T560 130"
          fill="none"
          stroke="#b8cbbf"
          strokeWidth="60"
          opacity=".7"
        />
        <path
          d="M-40 580 Q165 430 215 320 T560 130"
          fill="none"
          stroke="#f5f7f4"
          strokeWidth="5"
        />
      </svg>
      <div className="map-overlay">
        {items.slice(0, 6).map((item, i) => (
          <button
            key={item.id}
            title={`Open ${item.project}`}
            aria-label={`Open ${item.project} on map`}
            onClick={() => open(item)}
            style={{
              left: `${[24, 45, 66, 31, 75, 51][i]}%`,
              top: `${[25, 40, 28, 62, 64, 78][i]}%`,
            }}
          >
            <MapPin size={14} />
            {item.score}
          </button>
        ))}
      </div>
      <span className="map-disclaimer">
        Illustrative map · not real locations
      </span>
    </section>
  );
}
