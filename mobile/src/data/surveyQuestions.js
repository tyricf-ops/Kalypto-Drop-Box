export const surveyQuestions = [
  {
    id: 1,
    category: "Economy",
    icon: "📊",
    question: "Which economic issue affects your daily life the most?",
    options: [
      { id: "eco-1", label: "Cost of living & inflation", tags: ["economy", "inflation", "consumer-prices"] },
      { id: "eco-2", label: "Taxes & government spending", tags: ["economy", "taxes", "fiscal-policy"] },
      { id: "eco-3", label: "Jobs, wages & labor rights", tags: ["economy", "labor", "wages"] },
      { id: "eco-4", label: "Housing affordability", tags: ["economy", "housing", "real-estate"] },
    ],
  },
  {
    id: 2,
    category: "Healthcare",
    icon: "🏥",
    question: "What's your biggest concern about healthcare?",
    options: [
      { id: "hc-1", label: "Insurance costs & coverage gaps", tags: ["healthcare", "insurance", "aca"] },
      { id: "hc-2", label: "Prescription drug prices", tags: ["healthcare", "pharma", "drug-pricing"] },
      { id: "hc-3", label: "Mental health access", tags: ["healthcare", "mental-health"] },
      { id: "hc-4", label: "Medicare & Medicaid funding", tags: ["healthcare", "entitlements", "seniors"] },
    ],
  },
  {
    id: 3,
    category: "Rights & Liberties",
    icon: "⚖️",
    question: "Which rights issue is most important to you?",
    options: [
      { id: "rl-1", label: "Voting rights & election integrity", tags: ["rights", "voting", "elections"] },
      { id: "rl-2", label: "Privacy & government surveillance", tags: ["rights", "privacy", "surveillance"] },
      { id: "rl-3", label: "Free speech & platform censorship", tags: ["rights", "speech", "tech"] },
      { id: "rl-4", label: "Gun rights & regulations", tags: ["rights", "firearms", "2a"] },
    ],
  },
  {
    id: 4,
    category: "Environment",
    icon: "🌍",
    question: "Where should environmental policy focus?",
    options: [
      { id: "env-1", label: "Climate change & carbon emissions", tags: ["environment", "climate", "emissions"] },
      { id: "env-2", label: "Clean energy transition", tags: ["environment", "energy", "renewables"] },
      { id: "env-3", label: "Water & air quality", tags: ["environment", "pollution", "epa"] },
      { id: "env-4", label: "Conservation & public lands", tags: ["environment", "conservation", "parks"] },
    ],
  },
  {
    id: 5,
    category: "Education",
    icon: "📚",
    question: "What matters most in education policy?",
    options: [
      { id: "edu-1", label: "Student loan debt & college costs", tags: ["education", "student-debt", "higher-ed"] },
      { id: "edu-2", label: "K-12 funding & teacher pay", tags: ["education", "k12", "teachers"] },
      { id: "edu-3", label: "Curriculum standards & school choice", tags: ["education", "curriculum", "vouchers"] },
      { id: "edu-4", label: "Trade schools & workforce training", tags: ["education", "vocational", "workforce"] },
    ],
  },
  {
    id: 6,
    category: "Foreign Policy",
    icon: "🌐",
    question: "What should be the top foreign policy priority?",
    options: [
      { id: "fp-1", label: "Military spending & overseas operations", tags: ["foreign", "military", "defense"] },
      { id: "fp-2", label: "Trade deals & economic competition", tags: ["foreign", "trade", "tariffs"] },
      { id: "fp-3", label: "Immigration & border policy", tags: ["foreign", "immigration", "border"] },
      { id: "fp-4", label: "Diplomacy & international alliances", tags: ["foreign", "diplomacy", "nato"] },
    ],
  },
];
