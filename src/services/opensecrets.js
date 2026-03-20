/**
 * OpenSecrets.org API Service
 * Docs: https://www.opensecrets.org/api
 *
 * API key required — get one free at https://www.opensecrets.org/api/admin/index.php
 * Set VITE_OPENSECRETS_API_KEY in .env
 *
 * Rate limit: 200 calls/day on free tier
 *
 * This module exports functions that return real data when an API key is set,
 * and falls back to mock data when it isn't. Components don't need to know
 * which source is active.
 */

const API_BASE = 'https://www.opensecrets.org/api/'
const API_KEY = import.meta.env.VITE_OPENSECRETS_API_KEY || ''

const USE_LIVE = Boolean(API_KEY)

// ---- Internal fetch helper ----

async function osGet(method, params = {}) {
  if (!USE_LIVE) return null

  const url = new URL(API_BASE)
  url.searchParams.set('method', method)
  url.searchParams.set('apikey', API_KEY)
  url.searchParams.set('output', 'json')
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))

  try {
    const res = await fetch(url.toString())
    if (!res.ok) throw new Error(`OpenSecrets ${method}: ${res.status}`)
    return await res.json()
  } catch (err) {
    console.error(`[OpenSecrets] ${method} failed:`, err)
    return null
  }
}

// ---- Public API ----

/**
 * Get list of legislators for a state
 * @param {string} stateId — two-letter state code (e.g. "CA", "TX")
 * @returns {Array} legislators with CID, name, party, chamber
 */
export async function getLegislators(stateId) {
  const data = await osGet('getLegislators', { id: stateId })
  if (!data?.response?.legislator) return null

  return data.response.legislator.map((leg) => ({
    cid: leg['@attributes'].cid,
    name: `${leg['@attributes'].firstlast}`,
    party: leg['@attributes'].party,
    chamber: leg['@attributes'].congress_office?.includes('Senate') ? 'Senate' : 'House',
    state: stateId,
  }))
}

/**
 * Get candidate summary (fundraising totals)
 * @param {string} cid — OpenSecrets candidate ID
 * @param {string} cycle — election cycle year (e.g. "2024")
 * @returns {Object} total raised, spent, cash on hand, debt
 */
export async function getCandidateSummary(cid, cycle = '2024') {
  const data = await osGet('candSummary', { cid, cycle })
  if (!data?.response?.summary) return null

  const s = data.response.summary['@attributes']
  return {
    cid: s.cid,
    name: s.cand_name,
    cycle: s.cycle,
    party: s.party,
    state: s.state,
    totalRaised: parseFloat(s.total),
    spent: parseFloat(s.spent),
    cashOnHand: parseFloat(s.cash_on_hand),
    debt: parseFloat(s.debt),
    origin: s.origin,
    source: s.source,
    lastUpdated: s.last_updated,
  }
}

/**
 * Get top contributors (donors/PACs) for a candidate
 * @param {string} cid — OpenSecrets candidate ID
 * @param {string} cycle — election cycle year
 * @returns {Array} top donors with org name, total, PAC vs individual
 */
export async function getTopContributors(cid, cycle = '2024') {
  const data = await osGet('candContrib', { cid, cycle })
  if (!data?.response?.contributors?.contributor) return null

  return data.response.contributors.contributor.map((c) => {
    const a = c['@attributes']
    return {
      orgName: a.org_name,
      total: parseFloat(a.total),
      pacs: parseFloat(a.pacs),
      individuals: parseFloat(a.indivs),
    }
  })
}

/**
 * Get top industries funding a candidate
 * @param {string} cid — OpenSecrets candidate ID
 * @param {string} cycle — election cycle year
 * @returns {Array} industries with name, total, PAC vs individual
 */
export async function getTopIndustries(cid, cycle = '2024') {
  const data = await osGet('candIndustry', { cid, cycle })
  if (!data?.response?.industries?.industry) return null

  return data.response.industries.industry.map((ind) => {
    const a = ind['@attributes']
    return {
      industryCode: a.industry_code,
      industryName: a.industry_name,
      total: parseFloat(a.total),
      pacs: parseFloat(a.pacs),
      individuals: parseFloat(a.indivs),
    }
  })
}

/**
 * Get top sectors for a candidate (broader groupings than industries)
 * @param {string} cid — OpenSecrets candidate ID
 * @param {string} cycle — election cycle year
 * @returns {Array} sectors with name and total
 */
export async function getTopSectors(cid, cycle = '2024') {
  const data = await osGet('candSector', { cid, cycle })
  if (!data?.response?.sectors?.sector) return null

  return data.response.sectors.sector.map((sec) => {
    const a = sec['@attributes']
    return {
      sectorName: a.sector_name,
      sectorCode: a.sectorid,
      total: parseFloat(a.total),
      pacs: parseFloat(a.pacs),
      individuals: parseFloat(a.indivs),
    }
  })
}

/**
 * Search for organization by name
 * @param {string} name — org name to search
 * @returns {Array} matching organizations with ID and name
 */
export async function searchOrganization(name) {
  const data = await osGet('getOrgs', { org: name })
  if (!data?.response?.organization) return null

  const orgs = Array.isArray(data.response.organization)
    ? data.response.organization
    : [data.response.organization]

  return orgs.map((o) => ({
    orgId: o['@attributes'].orgid,
    orgName: o['@attributes'].orgname,
  }))
}

/**
 * Get top recipients from an organization
 * @param {string} orgId — OpenSecrets organization ID
 * @param {string} cycle — election cycle year
 * @returns {Array} recipients with name, party, total amount
 */
export async function getOrgRecipients(orgId, cycle = '2024') {
  const data = await osGet('orgSummary', { id: orgId, cycle })
  // This endpoint returns a different structure
  if (!data?.response) return null
  return data.response
}


// ---- Status check ----

export function isLiveDataEnabled() {
  return USE_LIVE
}

export function getDataSourceLabel() {
  return USE_LIVE ? 'OpenSecrets.org (Live)' : 'Mock Data'
}
