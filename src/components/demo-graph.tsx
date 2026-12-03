"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type Point = { x: number; y: number; radius: number; color: string };
const palette = ["#7794ef", "#a591e8", "#c97da8", "#a8d1c2", "#dce1ef"];
export function DemoGraph() {
  const container = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let dispose = () => {};
    void import("three")
      .then((THREE) => {
        if (cancelled || !container.current) return;
        let renderer: import("three").WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "low-power",
          });
        } catch {
          return;
        }
        const target = container.current;
        target.appendChild(renderer.domElement);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        camera.position.z = 12;
        const group = new THREE.Group();
        scene.add(group);
        let seed = 193;
        const random = () => {
          seed = (seed * 16807) % 2147483647;
          return (seed - 1) / 2147483646;
        };
        const material = palette.map(
          (color) => new THREE.MeshBasicMaterial({ color }),
        );
        const nodeGeometry = new THREE.SphereGeometry(1, 10, 8);
        const coreGeometry = new THREE.IcosahedronGeometry(0.58, 1);
        const coreLines = new THREE.EdgesGeometry(coreGeometry);
        const coreMaterial = new THREE.LineBasicMaterial({
          color: "#a8d1c2",
          transparent: true,
          opacity: 0.8,
        });
        group.add(new THREE.LineSegments(coreLines, coreMaterial));
        const locations: import("three").Vector3[] = [];
        for (let cluster = 0; cluster < 8; cluster++) {
          const theta = (cluster * Math.PI * 2) / 8;
          const centre = new THREE.Vector3(
            Math.cos(theta) * 2.7,
            Math.sin(theta) * 1.9,
            (random() - 0.5) * 1.5,
          );
          for (let i = 0; i < 15; i++) {
            const point = centre
              .clone()
              .add(
                new THREE.Vector3(
                  (random() - 0.5) * 1.3,
                  (random() - 0.5) * 1.3,
                  (random() - 0.5) * 1.4,
                ),
              );
            locations.push(point);
            const node = new THREE.Mesh(
              nodeGeometry,
              material[Math.floor(random() * material.length)],
            );
            const size =
              i === 0 ? 0.12 + random() * 0.09 : 0.025 + random() * 0.035;
            node.scale.setScalar(size);
            node.position.copy(point);
            group.add(node);
          }
        }
        const segments: number[] = [];
        for (let i = 0; i < locations.length; i++) {
          let count = 0;
          for (let j = i + 1; j < locations.length && count < 4; j++) {
            if (locations[i].distanceTo(locations[j]) < 0.9) {
              segments.push(
                ...locations[i].toArray(),
                ...locations[j].toArray(),
              );
              count++;
            }
          }
        }
        // A few long links make the clusters read as one connected network.
        for (let cluster = 0; cluster < 8; cluster++) {
          const anchor = locations[cluster * 15];
          const next = locations[((cluster + 1) % 8) * 15];
          segments.push(...anchor.toArray(), ...next.toArray());
          segments.push(...anchor.toArray(), 0, 0, 0);
        }
        const edgeGeometry = new THREE.BufferGeometry();
        edgeGeometry.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(segments, 3),
        );
        const edgeMaterial = new THREE.LineBasicMaterial({
          color: "#7485c4",
          transparent: true,
          opacity: 0.25,
        });
        group.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0;
        const resize = () => {
          const w = target.clientWidth,
            h = target.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.render(scene, camera);
        };
        const animate = () => {
          if (!reduced.matches && !document.hidden) {
            group.rotation.y += 0.0018;
            group.rotation.x = Math.sin(performance.now() * 0.00025) * 0.12;
            renderer.render(scene, camera);
          }
          frame = requestAnimationFrame(animate);
        };
        const observer = new ResizeObserver(resize);
        observer.observe(target);
        resize();
        animate();
        setWebglReady(true);
        dispose = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          nodeGeometry.dispose();
          coreGeometry.dispose();
          coreLines.dispose();
          coreMaterial.dispose();
          edgeGeometry.dispose();
          edgeMaterial.dispose();
          material.forEach((m) => m.dispose());
          renderer.dispose();
          renderer.domElement.remove();
        };
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      dispose();
    };
  }, []);
  const { points, lines } = useMemo(() => {
    let value = 193;
    const rand = () => {
      value = (value * 16807) % 2147483647;
      return (value - 1) / 2147483646;
    };
    const hubs = [
      [165, 150],
      [310, 90],
      [450, 155],
      [535, 300],
      [420, 420],
      [250, 445],
      [105, 365],
      [320, 270],
    ];
    const points: Point[] = [];
    for (let h = 0; h < hubs.length; h++)
      for (let i = 0; i < 15; i++) {
        const angle = rand() * Math.PI * 2;
        const distance = 10 + rand() * 76;
        points.push({
          x: hubs[h][0] + Math.cos(angle) * distance,
          y: hubs[h][1] + Math.sin(angle) * distance,
          radius: i === 0 ? 10 + rand() * 8 : 2 + rand() * 3,
          color: palette[Math.floor(rand() * palette.length)],
        });
      }
    const lines: [number, number][] = [];
    for (let i = 0; i < points.length; i++) {
      const near = points
        .map((p, j) => ({
          j,
          d: Math.hypot(points[i].x - p.x, points[i].y - p.y),
        }))
        .filter((p) => p.j > i && p.d < 95)
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      for (const n of near) lines.push([i, n.j]);
    }
    return { points, lines };
  }, []);
  return (
    <div className="demo-graph" aria-hidden="true">
      <div className="graph-glow" />
      <div ref={container} className="graph-webgl" />
      <svg
        viewBox="0 0 650 550"
        className={`graph-svg ${webglReady ? "graph-fallback-hidden" : ""}`}
      >
        <g className="graph-orbit">
          {lines.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={points[a].x}
              y1={points[a].y}
              x2={points[b].x}
              y2={points[b].y}
              stroke="#758dd0"
              strokeOpacity=".22"
              strokeWidth=".8"
            />
          ))}
          {points.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={p.radius}
              fill={p.color}
              opacity=".9"
            />
          ))}
        </g>
        <g transform="translate(320 270)">
          <circle r="45" fill="#192720" stroke="#b1ddc9" strokeWidth="1" />
          <path
            d="M0 -43 L39 -20 L39 20 L0 43 L-39 20 L-39 -20 Z M-39 -20 L39 20 M39 -20 L-39 20 M0 -43 L0 43 M-39 -20 L0 43 L39 -20 M-39 20 L0 -43 L39 20"
            fill="none"
            stroke="#b1ddc9"
            strokeWidth="1"
            opacity=".8"
          />
          <text
            textAnchor="middle"
            y="3"
            fill="#e2f2eb"
            fontSize="8"
            fontWeight="700"
          >
            FIELDNOTE
          </text>
        </g>
        <g fill="#c9cbd4" fontSize="10" fontWeight="600" letterSpacing="1">
          <text x="65" y="165">
            PROJECTS
          </text>
          <text x="350" y="105">
            DOCUMENTS
          </text>
          <text x="460" y="205">
            DESIGN
          </text>
          <text x="425" y="395">
            REVIEW
          </text>
          <text x="200" y="460">
            DELIVERY
          </text>
        </g>
      </svg>
      {webglReady && (
        <div className="graph-labels">
          <span>PROJECTS</span>
          <span>DOCUMENTS</span>
          <span>DESIGN</span>
          <span>REVIEW</span>
          <span>DELIVERY</span>
        </div>
      )}
    </div>
  );
}
