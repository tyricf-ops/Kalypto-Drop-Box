/**
 * Congress.gov API Service
 * Docs: https://api.congress.gov/
 *
 * API key required — get one free at https://api.congress.gov/sign-up/
 * Set VITE_CONGRESS_API_KEY in .env
 *
 * Rate limit: 5,000 calls/hour
 */

const API_BASE = 'https://api.congress.gov/v3'
const API_KEY = import.meta.env.VITE_CONGRESS_API_KEY || ''

const USE_LIVE = Boolean(API_KEY)

// ---- Internal fetch helper ----

async function congressGet(path, params = {}) {
  if (!USE_LIVE) return null

  const url = new URL(`${API_BASE}${path}`)
  url.searchParams.set('api_key', API_KEY)
  url.searchParams.set('format', 'json')
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))

  try {
    const res = await fetch(url.toString())
    if (!res.ok) throw new Error(`Congress.gov ${path}: ${res.status}`)
    return await res.json()
  } catch (err) {
    console.error(`[Congress.gov] ${path} failed:`, err)
    return null
  }
}

// ---- Public API ----

/**
 * List members of Congress
 * @param {number} congress — congress number (e.g. 119 for 2025-2027)
 * @param {string} chamber — "senate" or "house"
 * @param {number} limit — max results
 * @returns {Array} members with bioguide ID, name, party, state
 */
export async function getMembers(congress = 119, chamber = 'senate', limit = 50) {
  const data = await congressGet(`/member/congress/${congress}/${chamber}`, { limit })
  if (!data?.members) return null

  return data.members.map((m) => ({
    bioguideId: m.bioguideId,
    name: m.name,
    party: m.partyName,
    state: m.state,
    district: m.district || null,
    depiction: m.depiction?.imageUrl || null,
    url: m.url,
  }))
}

/**
 * Get member details by bioguide ID
 * @param {string} bioguideId — e.g. "W000817"
 * @returns {Object} member details
 */
export async function getMemberDetail(bioguideId) {
  const data = await congressGet(`/member/${bioguideId}`)
  if (!data?.member) return null

  const m = data.member
  return {
    bioguideId: m.bioguideId,
    name: m.directOrderName,
    party: m.partyHistory?.[0]?.partyName || 'Unknown',
    state: m.state,
    birthYear: m.birthYear,
    depiction: m.depiction?.imageUrl || null,
    terms: m.terms?.map((t) => ({
      chamber: t.chamber,
      startYear: t.startYear,
      endYear: t.endYear || 'present',
    })) || [],
    officialUrl: m.officialWebsiteUrl,
  }
}

/**
 * Get recent bills
 * @param {number} congress — congress number
 * @param {string} type — bill type (e.g. "s" for senate, "hr" for house)
 * @param {number} limit — max results
 * @returns {Array} bills with number, title, action date
 */
export async function getRecentBills(congress = 119, type = 's', limit = 20) {
  const data = await congressGet(`/bill/${congress}/${type}`, {
    limit,
    sort: 'updateDate+desc',
  })
  if (!data?.bills) return null

  return data.bills.map((b) => ({
    congress: b.congress,
    type: b.type,
    number: b.number,
    title: b.title,
    latestActionDate: b.latestAction?.actionDate || null,
    latestActionText: b.latestAction?.text || null,
    originChamber: b.originChamber,
    url: b.url,
  }))
}

/**
 * Get bill details
 * @param {number} congress — congress number
 * @param {string} type — bill type
 * @param {number} number — bill number
 * @returns {Object} bill details
 */
export async function getBillDetail(congress, type, number) {
  const data = await congressGet(`/bill/${congress}/${type}/${number}`)
  if (!data?.bill) return null

  const b = data.bill
  return {
    congress: b.congress,
    type: b.type,
    number: b.number,
    title: b.title,
    introducedDate: b.introducedDate,
    latestAction: b.latestAction,
    sponsors: b.sponsors?.map((s) => ({
      bioguideId: s.bioguideId,
      name: s.fullName,
      party: s.party,
      state: s.state,
    })) || [],
    cosponsorsCount: b.cosponsors?.count || 0,
    subjects: b.subjects?.legislativeSubjects?.map((s) => s.name) || [],
    policyArea: b.policyArea?.name || null,
    committees: b.committees?.map((c) => c.name) || [],
  }
}

/**
 * Get roll call votes for a specific congress
 * @param {number} congress — congress number
 * @param {string} chamber — "senate" or "house"
 * @param {number} limit — max results
 * @returns {Array} votes
 */
export async function getVotes(congress = 119, chamber = 'senate', limit = 20) {
  const data = await congressGet(`/vote/${congress}/${chamber}`, { limit })
  if (!data?.votes) return null

  return data.votes.map((v) => ({
    congress: v.congress,
    chamber: v.chamber,
    rollNumber: v.number,
    date: v.date,
    question: v.question,
    result: v.result,
    url: v.url,
  }))
}


// ---- Status check ----

export function isLiveDataEnabled() {
  return USE_LIVE
}

export function getDataSourceLabel() {
  return USE_LIVE ? 'Congress.gov (Live)' : 'Mock Data'
}
