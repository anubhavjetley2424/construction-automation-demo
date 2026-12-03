import { KnowledgeGraph3DHero } from "../../components/knowledge-graph-3d-hero";
import Link from "next/link";
export default function ProjectsPage() {
  return (
    <div className="project-shell dark">
      <nav className="project-topnav" aria-label="Demo navigation">
        <Link
          className="mark"
          href="/projects"
          aria-label="Construction Automation Hub home"
        >
          C
        </Link>
        <div className="project-tabs">
          <Link className="selected" href="/projects">
            Role automation
          </Link>
          <Link href="/">Outreach Hub</Link>
        </div>
      </nav>
      <main className="project-main">
        <section className="knowledge-hero-root">
          <div className="knowledge-hero-graph">
            <KnowledgeGraph3DHero />
          </div>
          <div className="knowledge-hero-content">
            <div className="knowledge-hero-text">
              <h1 className="knowledge-hero-title">
                Construction
                <br />
                Automation Hub
              </h1>
              <p className="knowledge-hero-subtitle">
                Connecting documents with AI to support pre-construction,
                interior design, and beyond.
              </p>
              <div className="hero-actions">
                <a className="knowledge-hero-projects" href="#projects">
                  View projects <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="reviewer-link"
                  href="https://github.com/anubhavjetley2424/construction-automation-demo"
                >
                  View code &amp; design decisions{" "}
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="projects" className="projects-section">
          <p className="project-eyebrow">WORKSPACES</p>
          <h2>Projects</h2>
          <p className="project-muted">
            Track each fictional project across the pre-construction and
            interior design workflows, then open the workspace to review the
            next section.
          </p>
          <Link className="project-card" href="/projects/willow-court">
            <div className="project-card-name">
              <p className="project-eyebrow">PROJECT</p>
              <h3>Willow Court</h3>
              <p>Alexandria NSW 2015 · Fictional example</p>
            </div>
            <div className="project-rails">
              <StageRail
                title="PRE-CONSTRUCTION"
                stages={[
                  "Documents",
                  "SOW",
                  "Contract",
                  "Costing",
                  "Invoice",
                  "Timesheet",
                ]}
              />
              <StageRail
                title="INTERIOR DESIGN"
                stages={["Brief", "Design", "FF&E", "Review", "QA", "Delivery"]}
              />
            </div>
            <span className="project-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </section>
      </main>
    </div>
  );
}
function StageRail({ title, stages }: { title: string; stages: string[] }) {
  return (
    <div className="stage-rail">
      <div className="stage-header">
        <span>{title}</span>
        <span>0 / {stages.length} approved</span>
      </div>
      <div className="stages">
        {stages.map((stage, i) => (
          <div className="stage" key={stage}>
            <span>{i + 1}</span>
            <small>{stage}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
