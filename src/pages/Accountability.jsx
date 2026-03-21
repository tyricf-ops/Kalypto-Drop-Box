import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { mockOfficials, getPartyLabel, getPartyTagClass } from '../data/mockOfficials'
import { mockActions } from '../data/mockActions'
import './Accountability.css'

const verificationStatuses = [
  {
    officialId: "sen-001",
    promise: "Reduce prescription drug costs by 30% through Medicare negotiation",
    status: "in-progress",
    lastUpdated: "2026-03-08",
    evidence: "Issued public statement supporting expanded Medicare negotiation; no bill introduced yet.",
    sources: ["official website", "opensecrets.org"],
    sourceUrls: {
      "opensecrets.org": "https://www.opensecrets.org/search?q=Maria+Chen&type=P",
    },
  },
  {
    officialId: "sen-001",
    promise: "Pass comprehensive clean energy legislation within first term",
    status: "partial",
    lastUpdated: "2026-03-12",
    evidence: "Voted YES on Clean Energy Infrastructure Act (S. 1247), a partial but significant step toward this commitment.",
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/senate-bill/1247",
    },
  },
  {
    officialId: "rep-001",
    promise: "No new taxes on families earning under $200K",
    status: "kept",
    lastUpdated: "2026-03-10",
    evidence: "Voted YES on Tax Relief Extension Act which maintained current brackets. No votes cast raising taxes on this income group.",
    sources: ["congress.gov", "cbo.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/house-bill/4102",
      "cbo.gov": "https://www.cbo.gov/topics/taxes",
    },
  },
  {
    officialId: "rep-001",
    promise: "Secure the southern border within two years",
    status: "in-progress",
    lastUpdated: "2026-03-15",
    evidence: "Voted YES on $8.2B supplemental border security funding. Timeline commitment still within window.",
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/house-bill/3891",
    },
  },
  {
    officialId: "sen-002",
    promise: "Cancel $50,000 in student debt per borrower",
    status: "in-progress",
    lastUpdated: "2026-03-01",
    evidence: "Introduced Student Debt Relief Expansion Act (S. 1583) which expands IDR but does not include blanket cancellation.",
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/senate-bill/1583",
    },
  },
  {
    officialId: "sen-002",
    promise: "100% voting attendance record",
    status: "kept",
    lastUpdated: "2026-03-14",
    evidence: "Only 3 missed votes out of 198 total (98.5% attendance). Among highest in the Senate.",
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/members",
    },
  },
  {
    officialId: "rep-002",
    promise: "Protect Second Amendment rights from federal overreach",
    status: "kept",
    lastUpdated: "2026-02-20",
    evidence: "Voted YES on Second Amendment Preservation Act (H.R. 2744) prohibiting new federal firearms regulations without Congress.",
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/house-bill/2744",
    },
  },
  {
    officialId: "sen-003",
    promise: "Pass bipartisan data privacy legislation",
    status: "kept",
    lastUpdated: "2026-03-05",
    evidence: "Voted YES on Digital Privacy Protection Act (S. 892), which passed with strong bipartisan support 67-33.",
    sources: ["congress.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/senate-bill/892",
    },
  },
  {
    officialId: "sen-003",
    promise: "Expand VA mental health services",
    status: "kept",
    lastUpdated: "2026-03-14",
    evidence: "Voted YES on Veterans Mental Health Access Act (S. 1102) adding 2,000 mental health counselors. Passed 89-11.",
    sources: ["congress.gov", "va.gov"],
    sourceUrls: {
      "congress.gov": "https://www.congress.gov/bill/119th-congress/senate-bill/1102",
      "va.gov": "https://www.va.gov/health-care/mental-health/",
    },
  },
]

const statusConfig = {
  kept: { label: "Promise Kept", color: "var(--gold)", bg: "var(--gold-dim)" },
  partial: { label: "Partially Fulfilled", color: "var(--blue)", bg: "var(--blue-dim)" },
  "in-progress": { label: "In Progress", color: "var(--mid)", bg: "rgba(107,107,107,0.08)" },
  broken: { label: "Promise Broken", color: "var(--red)", bg: "var(--red-dim)" },
}

export default function Accountability() {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterOfficial, setFilterOfficial] = useState('all')

  const filtered = useMemo(() => {
    return verificationStatuses.filter((v) => {
      if (filterStatus !== 'all' && v.status !== filterStatus) return false
      if (filterOfficial !== 'all' && v.officialId !== filterOfficial) return false
      return true
    })
  }, [filterStatus, filterOfficial])

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  // Stats
  const stats = useMemo(() => {
    const total = verificationStatuses.length
    const kept = verificationStatuses.filter((v) => v.status === 'kept').length
    const partial = verificationStatuses.filter((v) => v.status === 'partial').length
    const inProgress = verificationStatuses.filter((v) => v.status === 'in-progress').length
    const broken = verificationStatuses.filter((v) => v.status === 'broken').length
    return { total, kept, partial, inProgress, broken }
  }, [])

  return (
    <div className="accountability">
      <div className="container">
        <hr className="divider-thick" />
        <div style={{ marginTop: 'var(--space-md)' }}>
          <span className="label" style={{ color: 'var(--gold)' }}>Verification & Status</span>
          <h2 style={{ marginTop: '0.5rem' }}>Accountability Tracker</h2>
          <p className="text-mid" style={{ fontSize: '0.95rem', maxWidth: '600px', marginTop: '0.5rem' }}>
            Tracking campaign promises against actual legislative action.
            Every claim is verified against public records and official sources.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="acc-stats">
          <div className="stat-item">
            <span className="stat-num">{stats.total}</span>
            <span className="label">Tracked</span>
          </div>
          <div className="stat-item">
            <span className="stat-num" style={{ color: 'var(--gold)' }}>{stats.kept}</span>
            <span className="label">Kept</span>
          </div>
          <div className="stat-item">
            <span className="stat-num" style={{ color: 'var(--blue)' }}>{stats.partial}</span>
            <span className="label">Partial</span>
          </div>
          <div className="stat-item">
            <span className="stat-num" style={{ color: 'var(--mid)' }}>{stats.inProgress}</span>
            <span className="label">In Progress</span>
          </div>
          <div className="stat-item">
            <span className="stat-num" style={{ color: 'var(--red)' }}>{stats.broken}</span>
            <span className="label">Broken</span>
          </div>
        </div>

        {/* Filters */}
        <div className="acc-filters">
          <div className="filter-group">
            <span className="label">Status</span>
            <div className="filter-pills">
              {['all', 'kept', 'partial', 'in-progress', 'broken'].map((s) => (
                <button
                  key={s}
                  className={`filter-pill ${filterStatus === s ? 'active' : ''}`}
                  onClick={() => setFilterStatus(s)}
                >
                  {s === 'all' ? 'All' : statusConfig[s]?.label || s}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <span className="label">Official</span>
            <div className="filter-pills">
              <button
                className={`filter-pill ${filterOfficial === 'all' ? 'active' : ''}`}
                onClick={() => setFilterOfficial('all')}
              >
                All
              </button>
              {mockOfficials.map((o) => (
                <button
                  key={o.id}
                  className={`filter-pill ${filterOfficial === o.id ? 'active' : ''}`}
                  onClick={() => setFilterOfficial(o.id)}
                >
                  {o.name.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Promise List */}
        <div className="promise-list">
          {filtered.map((item, i) => {
            const official = mockOfficials.find((o) => o.id === item.officialId)
            const sc = statusConfig[item.status]
            return (
              <div key={i} className="promise-card card">
                <div className="promise-top">
                  <div className="promise-official">
                    {official && (
                      <Link
                        to={`/official/${official.id}`}
                        style={{ textDecoration: 'none', color: 'var(--ink)' }}
                      >
                        <span className={`tag ${getPartyTagClass(official.party)}`} style={{ fontSize: '0.6rem' }}>
                          {official.party}
                        </span>{' '}
                        <strong style={{ fontSize: '0.85rem' }}>{official.name}</strong>
                      </Link>
                    )}
                  </div>
                  <span
                    className="status-badge"
                    style={{ background: sc.bg, color: sc.color }}
                  >
                    {sc.label}
                  </span>
                </div>

                <h4 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.05rem' }}>
                  "{item.promise}"
                </h4>

                <p style={{ fontSize: '0.88rem', color: 'var(--mid)', lineHeight: 1.6 }}>
                  {item.evidence}
                </p>

                <div className="promise-footer">
                  <span className="label">Updated {formatDate(item.lastUpdated)}</span>
                  <div className="promise-sources">
                    {item.sources.map((s, j) => {
                      const url = item.sourceUrls?.[s]
                      return url ? (
                        <a
                          key={j}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="label text-gold source-link"
                        >
                          {s} &#8599;
                        </a>
                      ) : (
                        <span key={j} className="label text-gold">{s}</span>
                      )
                    })}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center" style={{ padding: '3rem 0' }}>
            <p className="text-mid">No promises match the current filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}
