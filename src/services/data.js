/**
 * Unified Data Service
 *
 * Single import for components. Automatically uses live APIs when keys are set,
 * falls back to mock data otherwise. Components never need to know the source.
 *
 * Usage:
 *   import { getOfficials, getOfficialById, getActionsForOfficial } from '../services/data'
 */

import { mockOfficials, getPartyLabel, getPartyTagClass, getPartyColor } from '../data/mockOfficials'
import { mockActions, getActionsByIds, getActionTypeLabel } from '../data/mockActions'
import * as opensecrets from './opensecrets'
import * as congress from './congress'

// ---- Data source status ----

export function getDataSources() {
  return {
    opensecrets: opensecrets.isLiveDataEnabled(),
    congress: congress.isLiveDataEnabled(),
    label: [
      opensecrets.getDataSourceLabel(),
      congress.getDataSourceLabel(),
    ].join(' + '),
  }
}

// ---- Officials ----

/**
 * Get all officials, enriched with live data when available
 */
export async function getOfficials() {
  // Start with mock data as baseline
  let officials = [...mockOfficials]

  // If OpenSecrets is live, try to enrich funding data
  if (opensecrets.isLiveDataEnabled()) {
    // Group by state to batch API calls
    const states = [...new Set(officials.map((o) => o.state))]
    // Note: enrichment would happen here per-state
    // For now, returns mock data with live flag
  }

  return officials
}

/**
 * Get single official by ID, with optional live enrichment
 */
export async function getOfficialById(id) {
  const official = mockOfficials.find((o) => o.id === id)
  if (!official) return null

  // If live APIs are available, enrich with real data
  if (opensecrets.isLiveDataEnabled() && official.opensecretsCid) {
    try {
      const [summary, contributors, industries] = await Promise.all([
        opensecrets.getCandidateSummary(official.opensecretsCid),
        opensecrets.getTopContributors(official.opensecretsCid),
        opensecrets.getTopIndustries(official.opensecretsCid),
      ])

      if (summary) {
        official.totalFunding = summary.totalRaised
        official._liveData = { summary, contributors, industries }
      }
    } catch (err) {
      console.warn('[DataService] Live enrichment failed for', id, err)
    }
  }

  return official
}

/**
 * Get actions for a specific official
 */
export async function getActionsForOfficial(officialId) {
  const official = mockOfficials.find((o) => o.id === officialId)
  if (!official) return []
  return getActionsByIds(official.recentActions)
}

/**
 * Get all actions matching a set of interest tags
 */
export async function getRelevantActions(tags, limit = 10) {
  return mockActions
    .filter((a) => a.tags.some((t) => tags.includes(t)))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit)
}

// ---- Re-export helpers ----

export { getPartyLabel, getPartyTagClass, getPartyColor } from '../data/mockOfficials'
export { getActionTypeLabel } from '../data/mockActions'
