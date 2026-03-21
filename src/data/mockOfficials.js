export const mockOfficials = [
  {
    id: "sen-001",
    name: "Maria Chen",
    title: "U.S. Senator",
    state: "California",
    party: "D",
    chamber: "Senate",
    district: null,
    photo: null,
    termStart: "2021-01-03",
    termEnd: "2027-01-03",
    committees: ["Finance", "Environment & Public Works", "Judiciary"],
    topIssues: ["climate", "healthcare", "immigration"],
    alignmentScore: 78,
    accountabilityScore: 82,
    totalVotes: 342,
    missedVotes: 11,
    topDonors: [
      { name: "Tech Workers PAC", amount: 285000, industry: "Technology", opensecreetsUrl: "https://www.opensecrets.org/search?q=Tech+Workers+PAC&type=O" },
      { name: "California Teachers Assn", amount: 195000, industry: "Education", opensecreetsUrl: "https://www.opensecrets.org/search?q=California+Teachers+Association&type=O" },
      { name: "Green Energy Fund", amount: 172000, industry: "Energy", opensecreetsUrl: "https://www.opensecrets.org/search?q=Green+Energy+Fund&type=O" },
    ],
    totalFunding: 12400000,
    recentActions: ["act-001", "act-002", "act-005"],
    congressSearchUrl: "https://www.congress.gov/search?q=%7B%22source%22%3A%22members%22%2C%22search%22%3A%22Maria+Chen%22%7D",
    opensecreetsSearchUrl: "https://www.opensecrets.org/search?q=Maria+Chen&type=P",
  },
  {
    id: "rep-001",
    name: "James Whitfield",
    title: "U.S. Representative",
    state: "Texas",
    party: "R",
    chamber: "House",
    district: "TX-12",
    photo: null,
    termStart: "2023-01-03",
    termEnd: "2025-01-03",
    committees: ["Armed Services", "Ways & Means"],
    topIssues: ["taxes", "military", "border"],
    alignmentScore: 45,
    accountabilityScore: 61,
    totalVotes: 289,
    missedVotes: 34,
    topDonors: [
      { name: "American Defense PAC", amount: 320000, industry: "Defense", opensecreetsUrl: "https://www.opensecrets.org/search?q=American+Defense+PAC&type=O" },
      { name: "Oil & Gas Workers Union", amount: 215000, industry: "Energy", opensecreetsUrl: "https://www.opensecrets.org/search?q=Oil+Gas+Workers&type=O" },
      { name: "TX Realtors Assn", amount: 145000, industry: "Real Estate", opensecreetsUrl: "https://www.opensecrets.org/search?q=Texas+Realtors&type=O" },
    ],
    totalFunding: 8700000,
    recentActions: ["act-003", "act-004", "act-006"],
    congressSearchUrl: "https://www.congress.gov/search?q=%7B%22source%22%3A%22members%22%2C%22search%22%3A%22James+Whitfield%22%7D",
    opensecreetsSearchUrl: "https://www.opensecrets.org/search?q=James+Whitfield&type=P",
  },
  {
    id: "sen-002",
    name: "David Okafor",
    title: "U.S. Senator",
    state: "Georgia",
    party: "D",
    chamber: "Senate",
    district: null,
    photo: null,
    termStart: "2023-01-03",
    termEnd: "2029-01-03",
    committees: ["Banking", "Health, Education, Labor & Pensions"],
    topIssues: ["student-debt", "wages", "healthcare"],
    alignmentScore: 88,
    accountabilityScore: 91,
    totalVotes: 198,
    missedVotes: 3,
    topDonors: [
      { name: "National Education Assn", amount: 240000, industry: "Education", opensecreetsUrl: "https://www.opensecrets.org/search?q=National+Education+Association&type=O" },
      { name: "Healthcare Workers United", amount: 198000, industry: "Healthcare", opensecreetsUrl: "https://www.opensecrets.org/search?q=Healthcare+Workers+United&type=O" },
      { name: "Small Business Alliance", amount: 125000, industry: "Business", opensecreetsUrl: "https://www.opensecrets.org/search?q=Small+Business+Alliance&type=O" },
    ],
    totalFunding: 6200000,
    recentActions: ["act-002", "act-007"],
    congressSearchUrl: "https://www.congress.gov/search?q=%7B%22source%22%3A%22members%22%2C%22search%22%3A%22David+Okafor%22%7D",
    opensecreetsSearchUrl: "https://www.opensecrets.org/search?q=David+Okafor&type=P",
  },
  {
    id: "rep-002",
    name: "Sarah Mitchell",
    title: "U.S. Representative",
    state: "Ohio",
    party: "R",
    chamber: "House",
    district: "OH-04",
    photo: null,
    termStart: "2021-01-03",
    termEnd: "2025-01-03",
    committees: ["Agriculture", "Small Business"],
    topIssues: ["economy", "firearms", "conservation"],
    alignmentScore: 52,
    accountabilityScore: 74,
    totalVotes: 312,
    missedVotes: 18,
    topDonors: [
      { name: "National Rifle Assn", amount: 195000, industry: "Advocacy", opensecreetsUrl: "https://www.opensecrets.org/orgs/national-rifle-assn/summary?id=d000000082" },
      { name: "OH Farm Bureau", amount: 165000, industry: "Agriculture", opensecreetsUrl: "https://www.opensecrets.org/search?q=Ohio+Farm+Bureau&type=O" },
      { name: "Manufacturing Alliance", amount: 142000, industry: "Manufacturing", opensecreetsUrl: "https://www.opensecrets.org/search?q=Manufacturing+Alliance&type=O" },
    ],
    totalFunding: 4800000,
    recentActions: ["act-004", "act-008"],
    congressSearchUrl: "https://www.congress.gov/search?q=%7B%22source%22%3A%22members%22%2C%22search%22%3A%22Sarah+Mitchell%22%7D",
    opensecreetsSearchUrl: "https://www.opensecrets.org/search?q=Sarah+Mitchell&type=P",
  },
  {
    id: "sen-003",
    name: "Robert Vasquez",
    title: "U.S. Senator",
    state: "Arizona",
    party: "I",
    chamber: "Senate",
    district: null,
    photo: null,
    termStart: "2019-01-03",
    termEnd: "2025-01-03",
    committees: ["Commerce", "Intelligence", "Veterans' Affairs"],
    topIssues: ["privacy", "trade", "veterans"],
    alignmentScore: 65,
    accountabilityScore: 88,
    totalVotes: 356,
    missedVotes: 7,
    topDonors: [
      { name: "Veterans Coalition PAC", amount: 210000, industry: "Advocacy", opensecreetsUrl: "https://www.opensecrets.org/search?q=Veterans+Coalition+PAC&type=O" },
      { name: "AZ Business Leaders", amount: 178000, industry: "Business", opensecreetsUrl: "https://www.opensecrets.org/search?q=Arizona+Business+Leaders&type=O" },
      { name: "Privacy Rights Fund", amount: 132000, industry: "Tech", opensecreetsUrl: "https://www.opensecrets.org/search?q=Privacy+Rights+Fund&type=O" },
    ],
    totalFunding: 7100000,
    recentActions: ["act-005", "act-009"],
    congressSearchUrl: "https://www.congress.gov/search?q=%7B%22source%22%3A%22members%22%2C%22search%22%3A%22Robert+Vasquez%22%7D",
    opensecreetsSearchUrl: "https://www.opensecrets.org/search?q=Robert+Vasquez&type=P",
  },
];

export const getPartyColor = (party) => {
  switch (party) {
    case "D": return "var(--blue)";
    case "R": return "var(--red)";
    case "I": return "var(--gold)";
    default: return "var(--mid)";
  }
};

export const getPartyLabel = (party) => {
  switch (party) {
    case "D": return "Democrat";
    case "R": return "Republican";
    case "I": return "Independent";
    default: return "Unknown";
  }
};

export const getPartyTagClass = (party) => {
  switch (party) {
    case "D": return "tag-blue";
    case "R": return "tag-red";
    case "I": return "tag-gold";
    default: return "";
  }
};
