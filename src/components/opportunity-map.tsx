"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import type { Lead } from "../lib/demo";

type MapLead = Lead & {
  contacted: boolean;
  category: "Selling agents" | "Architects / DAs" | "Buyers agents";
};
const points: [number, number][] = [
  [151.16, -33.86],
  [151.24, -33.87],
  [151.2, -33.82],
  [151.11, -33.89],
  [151.28, -33.91],
  [151.14, -33.81],
];
function pointFor(id: string): [number, number] {
  let hash = 0;
  for (const letter of id)
    hash = ((hash << 5) - hash + letter.charCodeAt(0)) | 0;
  return points[(hash >>> 0) % points.length];
}
function scoreColor(item: MapLead) {
  if (item.contacted) return "#22c55e";
  return item.score >= 90
    ? "#3d185f"
    : item.score >= 70
      ? "#6d28d9"
      : "#a78bfa";
}

export function OpportunityMap({
  items,
  onSelect,
  theme,
}: {
  items: MapLead[];
  onSelect: (item: MapLead) => void;
  theme: "dark" | "light";
}) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const markers = useRef<maplibregl.Marker[]>([]);
  const pointerDown = useRef<{ x: number; y: number } | null>(null);
  const select = useRef(onSelect);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    select.current = onSelect;
  }, [onSelect]);
  useEffect(() => {
    if (!container.current) return;
    let instance: maplibregl.Map;
    try {
      instance = new maplibregl.Map({
        container: container.current,
        style: {
          version: 8,
          sources: {
            basemap: {
              type: "raster",
              tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
              tileSize: 256,
              attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
            },
          },
          layers: [{ id: "basemap", type: "raster", source: "basemap" }],
        },
        center: [151.19, -33.86],
        zoom: 10.35,
        attributionControl: { compact: false },
      });
    } catch {
      queueMicrotask(() => setFailed(true));
      return;
    }
    map.current = instance;
    const mapElement = container.current;
    const rememberPointer = (event: PointerEvent) => {
      pointerDown.current = { x: event.clientX, y: event.clientY };
    };
    mapElement.addEventListener("pointerdown", rememberPointer, true);
    instance.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right",
    );
    instance.once("load", () => setReady(true));
    const observer = new ResizeObserver(() => instance.resize());
    observer.observe(container.current);
    return () => {
      mapElement.removeEventListener("pointerdown", rememberPointer, true);
      observer.disconnect();
      markers.current.forEach((marker) => marker.remove());
      markers.current = [];
      instance.remove();
      map.current = null;
    };
  }, []);
  useEffect(() => {
    const instance = map.current;
    if (!instance) return;
    markers.current.forEach((marker) => marker.remove());
    markers.current = items.slice(0, 200).map((item) => {
      const button = document.createElement("button");
      button.className = "map-marker";
      button.type = "button";
      button.setAttribute("aria-label", `Open ${item.project} on map`);
      button.style.background = scoreColor(item);
      button.addEventListener("mousedown", (event) => event.stopPropagation());
      button.addEventListener(
        "touchstart",
        (event) => event.stopPropagation(),
        { passive: true },
      );
      button.addEventListener("pointerup", (event) => {
        const start = pointerDown.current;
        pointerDown.current = null;
        if (
          start &&
          Math.hypot(event.clientX - start.x, event.clientY - start.y) < 8
        )
          select.current(item);
      });
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        if (event.detail === 0) select.current(item);
      });
      button.title = `${item.project} · Score ${item.score} · Synthetic`;
      const marker = new maplibregl.Marker({ element: button })
        .setLngLat(pointFor(item.id))
        .addTo(instance);
      return marker;
    });
    return () => {
      markers.current.forEach((marker) => marker.remove());
      markers.current = [];
    };
  }, [items, ready]);
  return (
    <section className={`map geographic ${theme}`} aria-label="Opportunity map">
      <div className="map-label">
        <strong>Sydney opportunities</strong>
        <span>{items.length} plotted · fictional</span>
      </div>
      <div
        ref={container}
        className="map-canvas"
        aria-label="Interactive map with synthetic locations"
      />
      {failed && (
        <div className="map-error" role="status">
          Map tiles may be unavailable. The opportunity list remains usable.
        </div>
      )}
      <span className="map-disclaimer">
        Synthetic locations · illustrative only
      </span>
    </section>
  );
}
