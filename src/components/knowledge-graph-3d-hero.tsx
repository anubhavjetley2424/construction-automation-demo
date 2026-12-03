"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type DocumentNode = { id: string; label: string };
type SectionKind = "major" | "workflow" | "group";
type SectionNode = {
  id: string;
  label: string;
  color: number;
  position: readonly [number, number, number];
  documents: readonly DocumentNode[];
  kind: SectionKind;
  showLabel?: boolean;
};

const GRAPH_COLORS = {
  blue: 0x4f7cff,
  periwinkle: 0x8296ff,
  purple: 0x9b6bff,
  pink: 0xe982b4,
  mint: 0x80cdba,
  white: 0xf2f4ff,
  lightBlue: 0xb8d2ff,
  lightPurple: 0xc7b8ff,
  lightPink: 0xf1aacb,
  lightMint: 0xa9e3d2,
} as const;

const NODE_ACCENT_PALETTE = [
  GRAPH_COLORS.blue,
  GRAPH_COLORS.periwinkle,
  GRAPH_COLORS.purple,
  GRAPH_COLORS.pink,
  GRAPH_COLORS.white,
  GRAPH_COLORS.lightBlue,
  GRAPH_COLORS.lightPurple,
  GRAPH_COLORS.lightMint,
] as const;

const generatedDocuments = (
  prefix: string,
  count: number,
): readonly DocumentNode[] =>
  Array.from({ length: count }, (_, index) => ({
    id: `${prefix}-document-${index + 1}`,
    label: "CONNECTED DOCUMENT",
  }));

const SECTIONS: readonly SectionNode[] = [
  {
    id: "preconstruction",
    label: "PRE-CONSTRUCTION",
    color: GRAPH_COLORS.blue,
    kind: "major",
    position: [-4.7, 2.45, 0.55],
    documents: [
      { id: "plans", label: "ARCHITECTURAL PLANS" },
      { id: "approvals", label: "DA APPROVAL" },
      { id: "sow", label: "SCOPE OF WORKS" },
      { id: "budget", label: "COST PLAN" },
      { id: "programme", label: "PROGRAMME" },
      { id: "feasibility", label: "FEASIBILITY" },
      { id: "brief", label: "PROJECT BRIEF" },
      { id: "consultants", label: "CONSULTANT REGISTER" },
      { id: "planning", label: "PLANNING REVIEW" },
      { id: "risk", label: "RISK REGISTER" },
    ],
  },
  {
    id: "interiors",
    label: "INTERIOR DESIGN",
    color: GRAPH_COLORS.purple,
    kind: "major",
    position: [-0.7, 4.15, -0.35],
    documents: [
      { id: "ffe", label: "FF&E SCHEDULE" },
      { id: "finishes", label: "FINISHES SCHEDULE" },
      { id: "joinery", label: "JOINERY DETAILS" },
      { id: "samples", label: "MATERIAL SAMPLES" },
      { id: "styling", label: "STYLING PLAN" },
      { id: "lighting", label: "LIGHTING SCHEDULE" },
      { id: "art", label: "ARTWORK PLAN" },
      { id: "fixtures", label: "FIXTURES" },
      { id: "layouts", label: "ROOM LAYOUTS" },
      { id: "room-data", label: "ROOM DATA SHEETS" },
    ],
  },
  {
    id: "construction",
    label: "CONSTRUCTION",
    color: GRAPH_COLORS.periwinkle,
    kind: "major",
    position: [4.45, 1.95, 0.7],
    documents: [
      { id: "structural", label: "STRUCTURAL ENGINEERING" },
      { id: "services", label: "SERVICES COORDINATION" },
      { id: "site", label: "SITE INSTRUCTIONS" },
      { id: "rfi", label: "RFIS" },
      { id: "quality", label: "QUALITY CHECKS" },
      { id: "safety", label: "SAFETY PLAN" },
      { id: "build-programme", label: "BUILD PROGRAMME" },
      { id: "site-photos", label: "SITE PHOTOS" },
      { id: "subcontractors", label: "SUBCONTRACTORS" },
      { id: "defects", label: "DEFECTS" },
      { id: "site-log", label: "SITE LOG" },
    ],
  },
  {
    id: "marketing",
    label: "MARKETING",
    color: GRAPH_COLORS.pink,
    kind: "major",
    position: [4.95, 4.55, -0.95],
    documents: [
      { id: "campaign-brief", label: "CAMPAIGN BRIEF" },
      { id: "project-story", label: "PROJECT STORY" },
      { id: "portfolio-content", label: "PORTFOLIO CONTENT" },
      { id: "client-updates", label: "CLIENT UPDATES" },
      { id: "case-study", label: "CASE STUDY" },
      { id: "outreach", label: "OUTREACH" },
    ],
  },
  {
    id: "procurement",
    label: "PROCUREMENT",
    color: GRAPH_COLORS.blue,
    kind: "workflow",
    position: [3.15, -3.2, -0.45],
    documents: [
      { id: "proposal", label: "ACCEPTED PROPOSAL" },
      { id: "contract", label: "CONTRACT" },
      { id: "supplier", label: "SUPPLIER REGISTER" },
      { id: "lead-times", label: "LEAD TIMES" },
      { id: "variations", label: "VARIATIONS" },
      { id: "purchase-orders", label: "PURCHASE ORDERS" },
      { id: "tenders", label: "TENDER RETURNS" },
      { id: "product-samples", label: "PRODUCT SAMPLES" },
      { id: "deliveries", label: "DELIVERY SCHEDULE" },
    ],
  },
  {
    id: "project-controls",
    label: "PROJECT CONTROLS",
    color: GRAPH_COLORS.periwinkle,
    kind: "workflow",
    position: [-3.9, -3.05, 0.4],
    documents: [
      { id: "timesheets", label: "TIMESHEET LOG" },
      { id: "invoice", label: "INVOICE CHECK" },
      { id: "costcodes", label: "COST CODES" },
      { id: "reporting", label: "REPORTING" },
      { id: "handover", label: "HANDOVER" },
      { id: "forecast", label: "FORECAST" },
      { id: "cashflow", label: "CASH FLOW" },
      { id: "register", label: "CHANGE REGISTER" },
      { id: "meetings", label: "MEETING MINUTES" },
    ],
  },
  {
    id: "consultants",
    label: "CONSULTANTS",
    color: GRAPH_COLORS.lightMint,
    kind: "workflow",
    position: [-5.65, -0.25, -0.75],
    documents: [
      { id: "architecture", label: "ARCHITECTURE" },
      { id: "hydraulic", label: "HYDRAULIC" },
      { id: "civil", label: "CIVIL" },
      { id: "acoustic", label: "ACOUSTIC" },
      { id: "certifier", label: "CERTIFIER" },
      { id: "survey", label: "SURVEY" },
      { id: "landscape", label: "LANDSCAPE" },
    ],
    showLabel: false,
  },
  {
    id: "design-systems",
    label: "DESIGN SYSTEMS",
    color: GRAPH_COLORS.purple,
    kind: "group",
    position: [0.9, 3.25, 0.95],
    documents: [
      { id: "model", label: "COORDINATION MODEL" },
      { id: "drawings", label: "DRAWING SET" },
      { id: "revision", label: "REVISION LOG" },
      { id: "specification", label: "SPECIFICATION" },
      { id: "schedule", label: "SCHEDULE" },
      { id: "signoff", label: "DESIGN SIGNOFF" },
      { id: "standards", label: "STANDARDS" },
    ],
    showLabel: false,
  },
  {
    id: "site-operations",
    label: "SITE OPERATIONS",
    color: GRAPH_COLORS.mint,
    kind: "workflow",
    position: [5.55, -1.5, -0.5],
    documents: [
      { id: "daily-log", label: "DAILY LOG" },
      { id: "plant", label: "PLANT" },
      { id: "labour", label: "LABOUR" },
      { id: "inspection", label: "INSPECTION" },
      { id: "permits", label: "PERMITS" },
      { id: "weather", label: "WEATHER" },
      { id: "actions", label: "ACTIONS" },
    ],
    showLabel: false,
  },
  {
    id: "client-care",
    label: "CLIENT CARE",
    color: GRAPH_COLORS.pink,
    kind: "workflow",
    position: [-1.15, -4.45, 0.7],
    documents: [
      { id: "selections", label: "SELECTIONS" },
      { id: "decisions", label: "DECISION LOG" },
      { id: "communications", label: "COMMUNICATIONS" },
      { id: "milestones", label: "MILESTONES" },
      { id: "walkthrough", label: "WALKTHROUGH" },
      { id: "care", label: "CARE PLAN" },
      { id: "feedback", label: "FEEDBACK" },
    ],
    showLabel: false,
  },
  {
    id: "approvals",
    label: "APPROVALS",
    color: GRAPH_COLORS.white,
    kind: "group",
    position: [-5.7, 0.4, 2.2],
    documents: generatedDocuments("approvals", 9),
    showLabel: false,
  },
  {
    id: "digital-model",
    label: "DIGITAL MODEL",
    color: GRAPH_COLORS.lightPurple,
    kind: "group",
    position: [1.9, 4.85, 2.5],
    documents: generatedDocuments("digital-model", 9),
    showLabel: false,
  },
  {
    id: "commercial",
    label: "COMMERCIAL",
    color: GRAPH_COLORS.lightBlue,
    kind: "group",
    position: [5.75, -3.65, 2.1],
    documents: generatedDocuments("commercial", 10),
    showLabel: false,
  },
  {
    id: "compliance",
    label: "COMPLIANCE",
    color: GRAPH_COLORS.white,
    kind: "group",
    position: [-3.2, 3.95, -2.7],
    documents: generatedDocuments("compliance", 9),
    showLabel: false,
  },
  {
    id: "site-intelligence",
    label: "SITE INTELLIGENCE",
    color: GRAPH_COLORS.lightMint,
    kind: "group",
    position: [6.3, 0.35, -2.55],
    documents: generatedDocuments("site-intelligence", 10),
    showLabel: false,
  },
  {
    id: "handover",
    label: "HANDOVER",
    color: GRAPH_COLORS.pink,
    kind: "group",
    position: [-0.15, -5.55, -2.45],
    documents: generatedDocuments("handover", 9),
    showLabel: false,
  },
  {
    id: "project-data",
    label: "PROJECT DATA",
    color: GRAPH_COLORS.periwinkle,
    kind: "group",
    position: [-5.5, -3.15, 2.75],
    documents: generatedDocuments("project-data", 9),
    showLabel: false,
  },
];

const RELATED_SECTIONS: ReadonlyArray<readonly [string, string]> = [
  ["preconstruction", "interiors"],
  ["preconstruction", "construction"],
  ["interiors", "procurement"],
  ["marketing", "preconstruction"],
  ["construction", "procurement"],
  ["procurement", "project-controls"],
  ["project-controls", "preconstruction"],
  ["preconstruction", "consultants"],
  ["consultants", "project-controls"],
  ["interiors", "design-systems"],
  ["design-systems", "construction"],
  ["construction", "site-operations"],
  ["site-operations", "procurement"],
  ["project-controls", "client-care"],
  ["client-care", "procurement"],
  ["client-care", "interiors"],
  ["consultants", "approvals"],
  ["approvals", "compliance"],
  ["compliance", "digital-model"],
  ["digital-model", "design-systems"],
  ["digital-model", "site-intelligence"],
  ["site-intelligence", "site-operations"],
  ["site-operations", "commercial"],
  ["commercial", "handover"],
  ["handover", "project-data"],
  ["project-data", "project-controls"],
  ["project-data", "consultants"],
  ["commercial", "procurement"],
];

export function KnowledgeGraph3DHero({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current!;
    const canvas = canvasRef.current!;
    const labelLayer = labelsRef.current!;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 23);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const graph = new THREE.Group();
    graph.position.x = 3.45;
    scene.add(graph);
    scene.add(new THREE.AmbientLight(0x8c7bff, 1.35));
    const keyLight = new THREE.PointLight(0xe2cfff, 11, 24);
    keyLight.position.set(2, 4, 8);
    scene.add(keyLight);

    const nodes = new Map<string, THREE.Mesh>();
    const sectionMeshes: THREE.Mesh[] = [];
    const relayMeshes: THREE.Mesh[] = [];
    const documentMeshes: THREE.Mesh[] = [];
    const labels = new Map<string, HTMLDivElement>();
    const nodeMaterials: THREE.MeshBasicMaterial[] = [];
    const diamondFillMaterials: THREE.MeshBasicMaterial[] = [];
    const diamondLineMaterials: THREE.LineBasicMaterial[] = [];
    let dragPitch = 0;
    let dragYaw = 0;
    let targetDragPitch = 0;
    let targetDragYaw = 0;
    let dragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    const edgeMaterial = new THREE.LineBasicMaterial({
      transparent: true,
      depthWrite: false,
    });
    const discoveryMaterial = new THREE.LineBasicMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const starMaterial = new THREE.PointsMaterial({
      size: 0.042,
      transparent: true,
      depthWrite: false,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
    });
    let coreMaterial: THREE.MeshStandardMaterial | null = null;
    let coreWireMaterial: THREE.LineBasicMaterial | null = null;
    const applyTheme = () => {
      const isDark = true;
      edgeMaterial.color.setHex(
        isDark ? GRAPH_COLORS.periwinkle : GRAPH_COLORS.purple,
      );
      edgeMaterial.opacity = isDark ? 0.18 : 0.12;
      discoveryMaterial.color.setHex(GRAPH_COLORS.mint);
      discoveryMaterial.opacity = isDark ? 0.98 : 0.88;
      starMaterial.color.setHex(0xffffff);
      starMaterial.opacity = isDark ? 0.54 : 0.22;
      coreMaterial?.color.setHex(isDark ? 0x0b513a : 0x165e45);
      coreMaterial?.emissive.setHex(isDark ? 0x05271d : 0x0a3e2d);
      if (coreMaterial) coreMaterial.emissiveIntensity = isDark ? 0.85 : 0.6;
      coreWireMaterial?.color.setHex(isDark ? 0xd7ffe9 : 0x17694d);
      for (const material of nodeMaterials)
        material.opacity = isDark ? 0.9 : 0.76;
      for (const material of diamondFillMaterials)
        material.opacity = isDark ? 0.045 : 0.03;
      for (const material of diamondLineMaterials)
        material.opacity = isDark ? 0.86 : 0.62;
    };

    const createNode = (
      id: string,
      color: number,
      position: THREE.Vector3,
      size: number,
      phase: number,
      shape: "circle" | "mesh-circle" | "diamond" = "circle",
    ) => {
      const isDiamond = shape === "diamond";
      const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: isDiamond ? 0.045 : 0.95,
        depthWrite: !isDiamond,
      });
      const geometry =
        shape === "diamond"
          ? new THREE.OctahedronGeometry(size, 0)
          : new THREE.SphereGeometry(size, 10, 8);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.copy(position);
      mesh.userData = { home: position.clone(), phase, shape };
      graph.add(mesh);
      nodes.set(id, mesh);
      if (isDiamond) {
        const lineMaterial = new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: 0.86,
          depthTest: false,
          depthWrite: false,
        });
        const lineMesh = new THREE.LineSegments(
          new THREE.EdgesGeometry(geometry),
          lineMaterial,
        );
        lineMesh.renderOrder = 4;
        mesh.add(lineMesh);
        diamondFillMaterials.push(material);
        diamondLineMaterials.push(lineMaterial);
      } else {
        nodeMaterials.push(material);
      }
      return mesh;
    };

    const hub = new THREE.Group();
    graph.add(hub);
    coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x0b513a,
      emissive: 0x05271d,
      emissiveIntensity: 0.85,
      flatShading: true,
      roughness: 0.42,
      metalness: 0.18,
    });
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.92, 1),
      coreMaterial,
    );
    hub.add(core);
    coreWireMaterial = new THREE.LineBasicMaterial({
      color: 0xd7ffe9,
      transparent: true,
      opacity: 0.92,
      depthTest: false,
      depthWrite: false,
    });
    const coreWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(core.geometry),
      coreWireMaterial,
    );
    coreWire.scale.setScalar(1.04);
    coreWire.renderOrder = 4;
    hub.add(coreWire);

    const edgePairs: Array<readonly [THREE.Object3D, THREE.Object3D]> = [];
    const sectionById = new Map<string, THREE.Mesh>();
    const relaysBySection = new Map<
      string,
      readonly [THREE.Mesh, THREE.Mesh]
    >();
    const documentsBySection = new Map<string, readonly THREE.Mesh[]>();
    const hubRelays: THREE.Mesh[] = [];
    for (let index = 0; index < 12; index += 1) {
      const angle = index * 2.39996;
      const radius = 1.45 + (index % 3) * 0.38;
      const hubRelay = createNode(
        `hub-relay-${index}`,
        NODE_ACCENT_PALETTE[index % NODE_ACCENT_PALETTE.length],
        new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.74,
          Math.sin(angle * 1.7) * 1.85,
        ),
        0.055 + (index % 3) * 0.013,
        index * 1.31,
      );
      hubRelays.push(hubRelay);
      edgePairs.push([hub, hubRelay]);
    }
    for (const [sectionIndex, section] of SECTIONS.entries()) {
      const sectionColor = section.color;
      const sectionPosition = new THREE.Vector3(...section.position);
      const sectionSize =
        section.kind === "major"
          ? 0.34
          : section.kind === "workflow"
            ? 0.27
            : 0.18;
      const sectionMesh = createNode(
        section.id,
        sectionColor,
        sectionPosition,
        sectionSize,
        sectionIndex * 1.63,
        section.kind === "major" ? "diamond" : "mesh-circle",
      );
      sectionMeshes.push(sectionMesh);
      sectionById.set(section.id, sectionMesh);
      const relayOffset = new THREE.Vector3(
        Math.cos(sectionIndex * 1.8) * 0.22,
        Math.sin(sectionIndex * 1.8) * 0.18,
        0.16,
      );
      const firstRelay = createNode(
        `${section.id}-relay-a`,
        NODE_ACCENT_PALETTE[(sectionIndex + 1) % NODE_ACCENT_PALETTE.length],
        sectionPosition.clone().multiplyScalar(0.34).add(relayOffset),
        0.11,
        sectionIndex * 2.7,
        "mesh-circle",
      );
      const secondRelay = createNode(
        `${section.id}-relay-b`,
        NODE_ACCENT_PALETTE[(sectionIndex + 3) % NODE_ACCENT_PALETTE.length],
        sectionPosition.clone().multiplyScalar(0.67).sub(relayOffset),
        0.085,
        sectionIndex * 2.7 + 0.7,
        "mesh-circle",
      );
      const outerRelay = createNode(
        `${section.id}-relay-c`,
        NODE_ACCENT_PALETTE[(sectionIndex + 5) % NODE_ACCENT_PALETTE.length],
        sectionPosition
          .clone()
          .multiplyScalar(0.82)
          .add(
            new THREE.Vector3(
              Math.sin(sectionIndex * 2.2) * 0.22,
              Math.cos(sectionIndex * 1.7) * 0.18,
              Math.cos(sectionIndex * 1.4) * 0.86,
            ),
          ),
        0.062,
        sectionIndex * 2.7 + 1.4,
      );
      relayMeshes.push(firstRelay, secondRelay, outerRelay);
      relaysBySection.set(section.id, [firstRelay, secondRelay]);
      edgePairs.push(
        [hubRelays[sectionIndex % hubRelays.length], firstRelay],
        [firstRelay, secondRelay],
        [secondRelay, outerRelay],
        [outerRelay, sectionMesh],
      );
      const documentNodes: THREE.Mesh[] = [];
      for (const [documentIndex, document] of section.documents.entries()) {
        const angle = documentIndex * 2.39996 + sectionIndex * 0.72;
        const radius = 0.72 + (documentIndex % 3) * 0.18;
        const documentPosition = sectionPosition
          .clone()
          .add(
            new THREE.Vector3(
              Math.cos(angle) * radius,
              Math.sin(angle) * radius * 0.72,
              Math.sin(angle * 1.7) * 0.54,
            ),
          );
        const documentColor =
          NODE_ACCENT_PALETTE[
            (sectionIndex * 2 + documentIndex) % NODE_ACCENT_PALETTE.length
          ];
        const documentMesh = createNode(
          document.id,
          documentColor,
          documentPosition,
          0.055 + (documentIndex % 3) * 0.014,
          sectionIndex * 2.1 + documentIndex * 0.88,
        );
        documentMeshes.push(documentMesh);
        documentNodes.push(documentMesh);
        edgePairs.push([sectionMesh, documentMesh]);
      }
      for (let index = 0; index < documentNodes.length; index += 1) {
        edgePairs.push([
          documentNodes[index],
          documentNodes[(index + 1) % documentNodes.length],
        ]);
        if (index % 2 === 0)
          edgePairs.push([
            documentNodes[index],
            documentNodes[(index + 3) % documentNodes.length],
          ]);
        if (index % 3 === 0)
          edgePairs.push([secondRelay, documentNodes[index]]);
      }
      documentsBySection.set(section.id, documentNodes);
    }
    for (const [from, to] of RELATED_SECTIONS)
      edgePairs.push([sectionById.get(from)!, sectionById.get(to)!]);
    for (const [sectionIndex, section] of SECTIONS.entries()) {
      const documents = documentsBySection.get(section.id)!;
      for (const offset of [3, 9]) {
        const peer = documentsBySection.get(
          SECTIONS[(sectionIndex + offset) % SECTIONS.length].id,
        )!;
        edgePairs.push([
          documents[sectionIndex % documents.length],
          peer[(sectionIndex * 2) % peer.length],
        ]);
      }
    }

    const edgePositions = new Float32Array(edgePairs.length * 6);
    const edgeGeometry = new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.BufferAttribute(edgePositions, 3),
    );
    const edgeAttribute = edgeGeometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    graph.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));

    const discoveryRoutes = [
      [
        hub,
        ...relaysBySection.get("preconstruction")!,
        sectionById.get("preconstruction")!,
        nodes.get("plans")!,
        nodes.get("approvals")!,
      ],
      [
        hub,
        ...relaysBySection.get("interiors")!,
        sectionById.get("interiors")!,
        nodes.get("ffe")!,
        nodes.get("finishes")!,
      ],
      [
        hub,
        ...relaysBySection.get("construction")!,
        sectionById.get("construction")!,
        nodes.get("structural")!,
        nodes.get("services")!,
      ],
      [
        hub,
        ...relaysBySection.get("procurement")!,
        sectionById.get("procurement")!,
        nodes.get("proposal")!,
        nodes.get("contract")!,
      ],
      [
        hub,
        ...relaysBySection.get("project-controls")!,
        sectionById.get("project-controls")!,
        nodes.get("invoice")!,
        nodes.get("costcodes")!,
      ],
    ];
    const activeGeometry = new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(24), 3),
    );
    const activeAttribute = activeGeometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    const activeConnection = new THREE.Line(activeGeometry, discoveryMaterial);
    activeConnection.renderOrder = 9;
    graph.add(activeConnection);
    const discoveryPulse = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 10, 8),
      new THREE.MeshBasicMaterial({
        color: GRAPH_COLORS.mint,
        transparent: true,
        opacity: 0.96,
        depthTest: false,
      }),
    );
    discoveryPulse.renderOrder = 10;
    graph.add(discoveryPulse);

    const starCount = 1200;
    const starHomes = new Float32Array(starCount * 3);
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starPhases = new Float32Array(starCount);
    const hubStarCount = 360;
    for (let index = 0; index < starCount; index += 1) {
      const offset = index * 3;
      if (index < hubStarCount) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 1.4 + Math.pow(Math.random(), 0.72) * 5.4;
        starHomes[offset] = 3.45 + Math.cos(angle) * radius;
        starHomes[offset + 1] = Math.sin(angle) * radius * 0.72;
        starHomes[offset + 2] = -3.2 - Math.random() * 3.8;
      } else {
        starHomes[offset] = (Math.random() - 0.5) * 30;
        starHomes[offset + 1] = (Math.random() - 0.5) * 18;
        starHomes[offset + 2] = -7 - Math.random() * 4;
      }
      starPositions[offset] = starHomes[offset];
      starPositions[offset + 1] = starHomes[offset + 1];
      starPositions[offset + 2] = starHomes[offset + 2];
      const starColor = new THREE.Color(
        NODE_ACCENT_PALETTE[(index * 5 + 2) % NODE_ACCENT_PALETTE.length],
      );
      starColors[offset] = starColor.r;
      starColors[offset + 1] = starColor.g;
      starColors[offset + 2] = starColor.b;
      starPhases[index] = Math.random() * Math.PI * 2;
    }
    const starGeometry = new THREE.BufferGeometry()
      .setAttribute("position", new THREE.BufferAttribute(starPositions, 3))
      .setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starAttribute = starGeometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    scene.add(new THREE.Points(starGeometry, starMaterial));
    applyTheme();

    const hubLabel = document.createElement("div");
    hubLabel.className = "knowledge-graph-core-label";
    hubLabel.textContent = "FIELDNOTE";
    labelLayer.appendChild(hubLabel);
    for (const section of SECTIONS) {
      if (section.showLabel === false) continue;
      const label = document.createElement("div");
      label.className = "knowledge-graph-pill";
      label.innerHTML = `<span class="pill-dot"></span><span class="pill-text">${section.label}</span>`;
      label.style.setProperty(
        "--pill-color",
        `#${section.color.toString(16).padStart(6, "0")}`,
      );
      labelLayer.appendChild(label);
      labels.set(section.id, label);
    }

    let width = 0;
    let height = 0;
    function resize() {
      width = container.clientWidth;
      height = container.clientHeight;
      const compact = width < 600;
      graph.scale.setScalar(compact ? 0.75 : 1.26);
      graph.position.x = compact ? 0 : 3.45;
      camera.position.z = compact ? 24 : 25.5;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    }

    const projectLabel = (object: THREE.Object3D, label: HTMLDivElement) => {
      const projected = object
        .getWorldPosition(new THREE.Vector3())
        .project(camera);
      label.style.left = `${(projected.x * 0.5 + 0.5) * width}px`;
      label.style.top = `${(-projected.y * 0.5 + 0.5) * height}px`;
      label.style.opacity = projected.z < 1 ? "1" : "0.45";
      label.classList.add("is-visible");
    };

    function animate(time: number) {
      const seconds = time * 0.001;
      const motion = reducedMotion ? 0 : 1;
      const timelineSeconds = reducedMotion ? 3.5 : seconds;
      dragPitch = THREE.MathUtils.lerp(dragPitch, targetDragPitch, 0.11);
      dragYaw = THREE.MathUtils.lerp(dragYaw, targetDragYaw, 0.11);
      graph.rotation.y = Math.sin(seconds * 0.075) * 0.2 * motion + dragYaw;
      graph.rotation.x =
        Math.sin(seconds * 0.055 + 1.1) * 0.11 * motion + dragPitch;
      graph.rotation.z = Math.cos(seconds * 0.048) * 0.025 * motion;
      core.scale.setScalar(1 + Math.sin(seconds * 1.3) * 0.035 * motion);
      core.rotation.y = seconds * 0.14 * motion;
      core.rotation.x = Math.sin(seconds * 0.2) * 0.08 * motion;
      coreWire.rotation.copy(core.rotation);
      for (const mesh of sectionMeshes) {
        const home = mesh.userData.home as THREE.Vector3;
        const phase = mesh.userData.phase as number;
        const shape = mesh.userData.shape as
          "circle" | "mesh-circle" | "diamond";
        const isDiamond = shape === "diamond";
        const isMeshNode = shape !== "circle";
        const xAmplitude = isDiamond ? 0.54 : isMeshNode ? 0.42 : 0.36;
        const yAmplitude = isDiamond ? 0.4 : isMeshNode ? 0.32 : 0.29;
        const zAmplitude = isDiamond ? 0.62 : isMeshNode ? 0.5 : 0.46;
        mesh.position.set(
          home.x +
            Math.sin(
              seconds * (isDiamond ? 0.25 : isMeshNode ? 0.23 : 0.22) + phase,
            ) *
              xAmplitude *
              motion,
          home.y +
            Math.cos(
              seconds * (isDiamond ? 0.2 : isMeshNode ? 0.19 : 0.18) +
                phase * 1.3,
            ) *
              yAmplitude *
              motion,
          home.z +
            Math.sin(
              seconds * (isDiamond ? 0.19 : isMeshNode ? 0.17 : 0.16) +
                phase * 0.7,
            ) *
              zAmplitude *
              motion,
        );
        if (isMeshNode) {
          mesh.rotation.y =
            Math.sin(seconds * (isDiamond ? 0.24 : 0.2) + phase) *
            (isDiamond ? 0.34 : 0.22) *
            motion;
          mesh.rotation.x =
            Math.cos(seconds * (isDiamond ? 0.18 : 0.16) + phase * 1.2) *
            (isDiamond ? 0.2 : 0.13) *
            motion;
          mesh.rotation.z =
            Math.sin(seconds * (isDiamond ? 0.15 : 0.13) + phase * 0.8) *
            (isDiamond ? 0.12 : 0.08) *
            motion;
        }
      }
      for (const mesh of relayMeshes) {
        const home = mesh.userData.home as THREE.Vector3;
        const phase = mesh.userData.phase as number;
        mesh.position.set(
          home.x + Math.sin(seconds * 0.4 + phase) * 0.32 * motion,
          home.y + Math.cos(seconds * 0.32 + phase * 1.25) * 0.28 * motion,
          home.z + Math.sin(seconds * 0.27 + phase * 0.65) * 0.44 * motion,
        );
      }
      for (const mesh of documentMeshes) {
        const home = mesh.userData.home as THREE.Vector3;
        const phase = mesh.userData.phase as number;
        mesh.position.set(
          home.x + Math.cos(seconds * 0.58 + phase) * 0.27 * motion,
          home.y + Math.sin(seconds * 0.47 + phase * 1.4) * 0.25 * motion,
          home.z + Math.cos(seconds * 0.4 + phase * 0.8) * 0.36 * motion,
        );
      }
      for (let index = 0; index < edgePairs.length; index += 1) {
        const [from, to] = edgePairs[index];
        edgeAttribute.setXYZ(
          index * 2,
          from.position.x,
          from.position.y,
          from.position.z,
        );
        edgeAttribute.setXYZ(
          index * 2 + 1,
          to.position.x,
          to.position.y,
          to.position.z,
        );
      }
      edgeAttribute.needsUpdate = true;

      const routeDuration = 6.4;
      const cycle = (timelineSeconds % routeDuration) / routeDuration;
      const route =
        discoveryRoutes[
          Math.floor(timelineSeconds / routeDuration) % discoveryRoutes.length
        ];
      const completedSegments = Math.min(
        route.length - 1,
        (cycle / 0.72) * (route.length - 1),
      );
      const completed = Math.floor(completedSegments);
      let pointCount = 0;
      for (let index = 0; index <= completed; index += 1) {
        const point = route[index].position;
        activeAttribute.setXYZ(pointCount, point.x, point.y, point.z);
        pointCount += 1;
      }
      if (completed < route.length - 1) {
        const from = route[completed].position;
        const to = route[completed + 1].position;
        const progress = completedSegments - completed;
        activeAttribute.setXYZ(
          pointCount,
          THREE.MathUtils.lerp(from.x, to.x, progress),
          THREE.MathUtils.lerp(from.y, to.y, progress),
          THREE.MathUtils.lerp(from.z, to.z, progress),
        );
        pointCount += 1;
      }
      activeGeometry.setDrawRange(0, Math.max(pointCount, 2));
      activeAttribute.needsUpdate = true;
      const pulseFrom = route[Math.min(completed, route.length - 2)].position;
      const pulseTo = route[Math.min(completed + 1, route.length - 1)].position;
      discoveryPulse.position.lerpVectors(
        pulseFrom,
        pulseTo,
        completedSegments - completed,
      );
      discoveryPulse.scale.setScalar(
        0.8 + Math.sin(seconds * 3.2) * 0.15 * motion,
      );

      for (let index = 0; index < starCount; index += 1) {
        const offset = index * 3;
        const phase = starPhases[index];
        starAttribute.setXYZ(
          index,
          starHomes[offset] + Math.sin(seconds * 0.025 + phase) * 0.06 * motion,
          starHomes[offset + 1] +
            Math.cos(seconds * 0.018 + phase) * 0.045 * motion,
          starHomes[offset + 2],
        );
      }
      starAttribute.needsUpdate = true;
      projectLabel(hub, hubLabel);
      for (const section of SECTIONS) {
        if (section.showLabel === false) continue;
        projectLabel(sectionById.get(section.id)!, labels.get(section.id)!);
      }
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    }

    function handlePointerDown(event: PointerEvent) {
      dragging = true;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      container.setPointerCapture(event.pointerId);
      container.classList.add("is-dragging");
    }
    function handlePointerMove(event: PointerEvent) {
      if (!dragging) return;
      targetDragYaw += (event.clientX - lastPointerX) * 0.006;
      targetDragPitch += (event.clientY - lastPointerY) * 0.004;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
    }
    function handlePointerUp(event: PointerEvent) {
      dragging = false;
      if (container.hasPointerCapture(event.pointerId))
        container.releasePointerCapture(event.pointerId);
      container.classList.remove("is-dragging");
    }

    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    let frame = 0;
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerup", handlePointerUp);
    container.addEventListener("pointercancel", handlePointerUp);
    resize();
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeObserver.disconnect();
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerup", handlePointerUp);
      container.removeEventListener("pointercancel", handlePointerUp);
      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.LineSegments ||
          object instanceof THREE.Points
        ) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      edgeGeometry.dispose();
      activeGeometry.dispose();
      starGeometry.dispose();
      edgeMaterial.dispose();
      discoveryMaterial.dispose();
      starMaterial.dispose();
      labels.forEach((label) => label.remove());
      hubLabel.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`knowledge-graph-container ${className ?? ""}`}
    >
      <canvas
        ref={canvasRef}
        className="knowledge-graph-canvas"
        aria-hidden="true"
      />
      <div
        ref={labelsRef}
        className="knowledge-graph-overlay"
        aria-hidden="true"
      />
    </div>
  );
}
