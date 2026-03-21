export const mockActions = [
  {
    id: "act-001",
    date: "2026-03-12",
    type: "vote",
    chamber: "Senate",
    title: "Clean Energy Infrastructure Act",
    description: "Voted YES on $47B clean energy infrastructure package including solar panel manufacturing subsidies and EV charging network expansion.",
    billNumber: "S. 1247",
    category: "Environment",
    tags: ["energy", "climate", "infrastructure"],
    result: "Passed 54-46",
    officialVote: "Yes",
    verified: true,
    sources: ["congress.gov", "opensecrets.org"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/senate-bill/1247",
      "opensecrets.org": "https://www.opensecrets.org/industries/indus?ind=E",
    },
  },
  {
    id: "act-002",
    date: "2026-03-08",
    type: "statement",
    chamber: "Senate",
    title: "Statement on Prescription Drug Pricing",
    description: "Issued public statement calling for Medicare to negotiate prices on 50 additional drugs, citing rising out-of-pocket costs for seniors.",
    billNumber: null,
    category: "Healthcare",
    tags: ["pharma", "drug-pricing", "seniors"],
    result: null,
    officialVote: null,
    verified: true,
    sources: ["official website"],
    sourceUrls: {},
  },
  {
    id: "act-003",
    date: "2026-03-15",
    type: "vote",
    chamber: "House",
    title: "Border Security Appropriations Bill",
    description: "Voted YES on $8.2B supplemental border security funding including wall construction, surveillance technology, and additional Border Patrol agents.",
    billNumber: "H.R. 3891",
    category: "Immigration",
    tags: ["border", "immigration", "defense"],
    result: "Passed 221-210",
    officialVote: "Yes",
    verified: true,
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/house-bill/3891",
    },
  },
  {
    id: "act-004",
    date: "2026-03-10",
    type: "vote",
    chamber: "House",
    title: "Tax Relief Extension Act",
    description: "Voted YES to extend 2017 individual tax cuts for an additional 5 years, estimated to reduce federal revenue by $1.2T over the period.",
    billNumber: "H.R. 4102",
    category: "Economy",
    tags: ["taxes", "fiscal-policy", "economy"],
    result: "Passed 225-206",
    officialVote: "Yes",
    verified: true,
    sources: ["congress.gov", "cbo.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/house-bill/4102",
      "cbo.gov": "https://www.cbo.gov/topics/taxes",
    },
  },
  {
    id: "act-005",
    date: "2026-03-05",
    type: "vote",
    chamber: "Senate",
    title: "Digital Privacy Protection Act",
    description: "Voted YES on federal data privacy standards requiring tech companies to obtain explicit consent before collecting or selling user data.",
    billNumber: "S. 892",
    category: "Rights",
    tags: ["privacy", "tech", "surveillance"],
    result: "Passed 67-33",
    officialVote: "Yes",
    verified: true,
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/senate-bill/892",
    },
  },
  {
    id: "act-006",
    date: "2026-02-28",
    type: "committee",
    chamber: "House",
    title: "Armed Services Committee Hearing on Pacific Defense",
    description: "Questioned Pentagon officials on readiness posture in the Western Pacific. Advocated for increased naval presence and Taiwan defense cooperation.",
    billNumber: null,
    category: "Foreign Policy",
    tags: ["military", "defense", "diplomacy"],
    result: null,
    officialVote: null,
    verified: true,
    sources: ["c-span.org"],
    sourceUrls: {
      "c-span.org": "https://www.c-span.org/congress/committees/",
    },
  },
  {
    id: "act-007",
    date: "2026-03-01",
    type: "sponsorship",
    chamber: "Senate",
    title: "Student Debt Relief Expansion Act",
    description: "Introduced bill to expand income-driven repayment eligibility and cap monthly payments at 5% of discretionary income for all federal loan holders.",
    billNumber: "S. 1583",
    category: "Education",
    tags: ["student-debt", "higher-ed", "education"],
    result: "In Committee",
    officialVote: null,
    verified: true,
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/senate-bill/1583",
    },
  },
  {
    id: "act-008",
    date: "2026-02-20",
    type: "vote",
    chamber: "House",
    title: "Second Amendment Preservation Act",
    description: "Voted YES to prohibit federal agencies from implementing new firearm regulations without explicit congressional authorization.",
    billNumber: "H.R. 2744",
    category: "Rights",
    tags: ["firearms", "2a", "rights"],
    result: "Passed 218-213",
    officialVote: "Yes",
    verified: true,
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/house-bill/2744",
    },
  },
  {
    id: "act-009",
    date: "2026-03-14",
    type: "vote",
    chamber: "Senate",
    title: "Veterans Mental Health Access Act",
    description: "Voted YES on expanding VA telehealth services and adding 2,000 mental health counselors at VA facilities nationwide.",
    billNumber: "S. 1102",
    category: "Healthcare",
    tags: ["veterans", "mental-health", "healthcare"],
    result: "Passed 89-11",
    officialVote: "Yes",
    verified: true,
    sources: ["congress.gov", "va.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/senate-bill/1102",
      "va.gov": "https://www.va.gov/health-care/mental-health/",
    },
  },
];

export const getBillUrl = (billNumber) => {
  if (!billNumber) return null
  const senate = billNumber.match(/^S\.\s*(\d+)/)
  const house = billNumber.match(/^H\.R\.\s*(\d+)/)
  if (senate) return `https://www.congress.gov/bill/119th-congress/senate-bill/${senate[1]}`
  if (house) return `https://www.congress.gov/bill/119th-congress/house-bill/${house[1]}`
  return null
}

export const getActionsByIds = (ids) => {
  return mockActions.filter((a) => ids.includes(a.id)).sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const getActionTypeLabel = (type) => {
  switch (type) {
    case "vote": return "Floor Vote";
    case "statement": return "Public Statement";
    case "committee": return "Committee";
    case "sponsorship": return "Bill Sponsored";
    default: return type;
  }
};
