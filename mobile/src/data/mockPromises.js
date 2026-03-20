export const mockPromises = [
  {
    id: "p-001",
    officialId: "sen-001",
    officialName: "Maria Chen",
    party: "D",
    promise: "I will push for Medicare to negotiate drug prices on at least 100 medications in my first term.",
    status: "partial",
    evidence: "Advocated for expanded drug negotiation in public statements, but current legislation only covers 50 drugs. Bill remains in committee.",
    updatedDate: "2026-03-08",
    sources: ["official website", "senate.gov"],
  },
  {
    id: "p-002",
    officialId: "sen-001",
    officialName: "Maria Chen",
    party: "D",
    promise: "Vote YES on any clean energy infrastructure package that allocates over $40B.",
    status: "kept",
    evidence: "Voted YES on S. 1247 — $47B Clean Energy Infrastructure Act. Promise fulfilled.",
    updatedDate: "2026-03-12",
    sources: ["congress.gov"],
  },
  {
    id: "p-003",
    officialId: "rep-001",
    officialName: "James Whitfield",
    party: "R",
    promise: "I will never vote to raise taxes on working families.",
    status: "kept",
    evidence: "Voted YES on H.R. 4102 Tax Relief Extension Act, extending 2017 tax cuts. Consistent with pledge.",
    updatedDate: "2026-03-10",
    sources: ["congress.gov", "taxpledge.org"],
  },
  {
    id: "p-004",
    officialId: "rep-001",
    officialName: "James Whitfield",
    party: "R",
    promise: "I'll secure the border — I'll vote for every funding bill that addresses it.",
    status: "kept",
    evidence: "Voted YES on H.R. 3891 Border Security Appropriations Bill ($8.2B). Promise fulfilled.",
    updatedDate: "2026-03-15",
    sources: ["congress.gov"],
  },
  {
    id: "p-005",
    officialId: "sen-002",
    officialName: "David Okafor",
    party: "D",
    promise: "I will sponsor a bill to cap student loan payments at 5% of discretionary income.",
    status: "in-progress",
    evidence: "Introduced S. 1583 Student Debt Relief Expansion Act. Currently in Senate HELP Committee awaiting markup.",
    updatedDate: "2026-03-01",
    sources: ["congress.gov"],
  },
  {
    id: "p-006",
    officialId: "sen-002",
    officialName: "David Okafor",
    party: "D",
    promise: "I will vote for every bill that expands access to mental health services.",
    status: "kept",
    evidence: "Voted YES on S. 1102 Veterans Mental Health Access Act. Consistent with mental health commitment.",
    updatedDate: "2026-03-14",
    sources: ["congress.gov"],
  },
  {
    id: "p-007",
    officialId: "rep-002",
    officialName: "Sarah Mitchell",
    party: "R",
    promise: "I'll fight to protect Second Amendment rights against any federal overreach.",
    status: "kept",
    evidence: "Voted YES on H.R. 2744 Second Amendment Preservation Act, blocking new federal firearm regulations.",
    updatedDate: "2026-02-20",
    sources: ["congress.gov", "nra.org"],
  },
  {
    id: "p-008",
    officialId: "rep-002",
    officialName: "Sarah Mitchell",
    party: "R",
    promise: "I will push for a federal balanced budget amendment in my first two terms.",
    status: "broken",
    evidence: "No co-sponsorship or public advocacy for balanced budget amendment found. Voted for bills adding $1.2T in deficit spending.",
    updatedDate: "2026-03-10",
    sources: ["congress.gov", "crfb.org"],
  },
  {
    id: "p-009",
    officialId: "sen-003",
    officialName: "Robert Vasquez",
    party: "I",
    promise: "I will vote for any bipartisan digital privacy bill that comes to the floor.",
    status: "kept",
    evidence: "Voted YES on S. 892 Digital Privacy Protection Act, which passed 67-33 with broad bipartisan support.",
    updatedDate: "2026-03-05",
    sources: ["congress.gov"],
  },
];

export const getStatusLabel = (status) => {
  switch (status) {
    case "kept": return "Kept";
    case "partial": return "Partial";
    case "in-progress": return "In Progress";
    case "broken": return "Broken";
    default: return status;
  }
};

export const getStatusColor = (status) => {
  switch (status) {
    case "kept": return "#2e7d32";
    case "partial": return "#c9a84c";
    case "in-progress": return "#2b4c8c";
    case "broken": return "#b83232";
    default: return "#6b6b6b";
  }
};
