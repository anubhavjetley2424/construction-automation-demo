export type Stage = "New" | "Researching" | "Draft ready" | "Approved";
export type Lead = {
  id: string;
  project: string;
  area: string;
  type: string;
  firm: string;
  contact: string;
  photo: string;
  score: number;
  stage: Stage;
  value: string;
  signal: string;
  note: string;
  updated: string;
};
// All entities and locations below are invented for demonstration.
export const seed: Lead[] = [
  {
    id: "FN-104",
    project: "Willow Court",
    area: "Alexandria NSW 2015",
    type: "Residential",
    firm: "Atelier Vale",
    contact: "Mira Lane",
    photo: "/demo-properties/7245310.jpg",
    score: 92,
    stage: "Draft ready",
    value: "$2.4m",
    signal: "Planning application lodged",
    note: "A compact residential renewal with a strong design-led brief. Could this be a good time to introduce the team?",
    updated: "Today",
  },
  {
    id: "FN-103",
    project: "Quarry House",
    area: "Westhaven",
    type: "Renovation",
    firm: "Common Ground Studio",
    contact: "Noah Reed",
    photo: "/demo-properties/5965615.jpg",
    score: 86,
    stage: "Researching",
    value: "$1.8m",
    signal: "Early design stage",
    note: "The fictional brief suggests an extensive alteration and an emphasis on material reuse. Confirm the project scope before proceeding.",
    updated: "Yesterday",
  },
  {
    id: "FN-102",
    project: "Fernwood Terrace",
    area: "Eastford",
    type: "Residential",
    firm: "Linework Architects",
    contact: "Ari Chen",
    photo: "/demo-properties/4394214.jpg",
    score: 81,
    stage: "New",
    value: "$3.1m",
    signal: "Design team appointed",
    note: "A multi-residence concept with a newly appointed design team. Timing and delivery requirements remain unconfirmed.",
    updated: "2 days ago",
  },
  {
    id: "FN-101",
    project: "The Orchard",
    area: "Southbank Vale",
    type: "Mixed use",
    firm: "North & Form",
    contact: "Sam Ellis",
    photo: "/demo-properties/15743368.jpg",
    score: 76,
    stage: "Approved",
    value: "$4.6m",
    signal: "Concept in review",
    note: "A small mixed-use scheme with a staged delivery concept. Review the brief before contact.",
    updated: "3 days ago",
  },
  {
    id: "FN-100",
    project: "Larkspur Cottage",
    area: "Northmere",
    type: "Renovation",
    firm: "Studio Morrow",
    contact: "Jules Park",
    photo: "/demo-properties/5667308.jpg",
    score: 68,
    stage: "New",
    value: "$950k",
    signal: "Preliminary enquiry",
    note: "A heritage-inspired refurbishment. Available information is limited and needs verification.",
    updated: "5 days ago",
  },
  {
    id: "FN-099",
    project: "Cedar Place",
    area: "Westhaven",
    type: "Residential",
    firm: "Atelier Vale",
    contact: "Mira Lane",
    photo: "/demo-properties/12069534.jpg",
    score: 63,
    stage: "Researching",
    value: "$1.2m",
    signal: "Scope being defined",
    note: "An early-stage residential concept; the delivery programme is not yet known.",
    updated: "1 week ago",
  },
];
export const draftFor = (lead: Lead) => ({
  subject: `A conversation about ${lead.project}`,
  body: `Hello ${lead.contact.split(" ")[0]},\n\nI came across the concept for ${lead.project} and was interested in the direction your team is exploring.\n\nWould you be open to a short conversation about the project and its delivery plans?\n\nKind regards,\nThe project team`,
});
