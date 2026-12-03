"use client";
import { ArrowUpRight, Check, House } from "lucide-react";
import type { Lead } from "../lib/demo";

type PhotoState = "Dated" | "Mixed" | "Updated" | "Not shown";
type Area = { name: string; state: PhotoState; note: string };
const observations: Area[][] = [
  [
    {
      name: "Exterior",
      state: "Dated",
      note: "Sample façade suggests an earlier finish.",
    },
    {
      name: "Kitchen",
      state: "Mixed",
      note: "A mix of earlier and newer finishes is illustrated.",
    },
    {
      name: "Bathroom",
      state: "Not shown",
      note: "Not enough sample evidence to assess.",
    },
    {
      name: "Living",
      state: "Mixed",
      note: "Example interior details require review.",
    },
  ],
  [
    {
      name: "Exterior",
      state: "Dated",
      note: "The example shows an established exterior.",
    },
    {
      name: "Kitchen",
      state: "Not shown",
      note: "Not enough sample evidence to assess.",
    },
    {
      name: "Bathroom",
      state: "Not shown",
      note: "Not enough sample evidence to assess.",
    },
    {
      name: "Living",
      state: "Not shown",
      note: "Not enough sample evidence to assess.",
    },
  ],
  [
    {
      name: "Exterior",
      state: "Updated",
      note: "Example façade suggests more recent finishes.",
    },
    {
      name: "Kitchen",
      state: "Mixed",
      note: "Sample finish information is incomplete.",
    },
    {
      name: "Bathroom",
      state: "Not shown",
      note: "Not enough sample evidence to assess.",
    },
    {
      name: "Living",
      state: "Updated",
      note: "Example presentation suggests recent finishes.",
    },
  ],
];
export function SuggestedProperties<T extends Lead>({
  items,
  onOpen,
}: {
  items: T[];
  onOpen: (item: T) => void;
}) {
  return (
    <section
      className="suggested-properties"
      aria-labelledby="suggested-heading"
    >
      <div className="suggested-head">
        <div>
          <p className="eyebrow" id="suggested-heading">
            SUGGESTED PROPERTIES · NOT REFERENCED
          </p>
          <p>Sample opportunities not referenced in simulated outreach</p>
        </div>
        <span>FICTIONAL EXAMPLES</span>
      </div>
      <div className="suggested-grid">
        {items.slice(0, 3).map((item, index) => (
          <article className="suggested-card" key={item.id}>
            <div className="suggested-property-head">
              <div className={`house-art house-${index}`} aria-hidden="true">
                <House size={29} />
              </div>
              <div>
                <h3>{item.project}</h3>
                <p>
                  {item.area} · {item.type}
                </p>
                <strong>{item.value}</strong>
                <span> · Sample opportunity</span>
              </div>
            </div>
            <div className="photo-assessment">
              <div className="photo-assessment-head">
                <strong>PHOTO ASSESSMENT</strong>
                <span>SIMULATED</span>
              </div>
              <p className="assessment-intro">
                Example observations only; no photos were analysed.
              </p>
              <div className="assessment-list">
                {observations[
                  Math.max(
                    0,
                    [
                      "FN-104",
                      "FN-103",
                      "FN-102",
                      "FN-101",
                      "FN-100",
                      "FN-099",
                    ].indexOf(item.id),
                  ) % observations.length
                ].map((area) => (
                  <div className="assessment-row" key={area.name}>
                    <div className="assessment-row-head">
                      <strong>{area.name}</strong>
                      <span
                        className={`assessment-status state-${area.state.toLowerCase().replace(" ", "-")}`}
                      >
                        {area.state}
                      </span>
                    </div>
                    <div
                      className="assessment-tiles"
                      aria-label={`${area.name}: ${area.state}`}
                      role="img"
                    >
                      {(["Dated", "Mixed", "Updated"] as const).map((label) => (
                        <span
                          key={label}
                          className={
                            label === area.state
                              ? `current state-${label.toLowerCase()}`
                              : ""
                          }
                        >
                          {label === area.state && (
                            <Check size={12} aria-hidden="true" />
                          )}
                          {label}
                        </span>
                      ))}
                    </div>
                    <p>{area.note}</p>
                  </div>
                ))}
              </div>
            </div>
            <button className="suggested-open" onClick={() => onOpen(item)}>
              Open follow-up draft <ArrowUpRight size={15} />
            </button>
          </article>
        ))}
      </div>
      <p className="suggested-disclaimer">
        The tiles show example observations, not a suitability score or an
        approval decision.
      </p>
    </section>
  );
}
