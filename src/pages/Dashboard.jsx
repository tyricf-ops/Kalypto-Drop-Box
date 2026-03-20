import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { mockOfficials, getPartyLabel, getPartyTagClass } from '../data/mockOfficials'
import { mockActions, getActionsByIds, getActionTypeLabel } from '../data/mockActions'
import './Dashboard.css'

export default function Dashboard({ userProfile }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [partyFilter, setPartyFilter] = useState('all')
  const [sortBy, setSortBy] = useState('alignment')

  // If no profile, redirect to survey
  if (!userProfile) {
    return (
      <div className="dashboard-empty container text-center" style={{ padding: '6rem 2rem' }}>
        <h2>No Profile Yet</h2>
        <p className="text-mid" style={{ margin: '1rem 0 2rem' }}>
          Take the alignment survey to build your political interest profile.
        </p>
        <Link to="/survey" className="btn btn-gold">Take the Survey</Link>
      </div>
    )
  }

  // Filter and sort officials
  const filteredOfficials = useMemo(() => {
    let results = [...mockOfficials]

    // Search by name, state, or district
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      results = results.filter((o) =>
        o.name.toLowerCase().includes(q) ||
        o.state.toLowerCase().includes(q) ||
        (o.district && o.district.toLowerCase().includes(q)) ||
        o.committees.some((c) => c.toLowerCase().includes(q))
      )
    }

    // Party filter
    if (partyFilter !== 'all') {
      results = results.filter((o) => o.party === partyFilter)
    }

    // Sort
    if (sortBy === 'alignment') {
      results.sort((a, b) => b.alignmentScore - a.alignmentScore)
    } else if (sortBy === 'accountability') {
      results.sort((a, b) => b.accountabilityScore - a.accountabilityScore)
    } else if (sortBy === 'funding') {
      results.sort((a, b) => b.totalFunding - a.totalFunding)
    } else if (sortBy === 'name') {
      results.sort((a, b) => a.name.localeCompare(b.name))
    }

    return results
  }, [searchQuery, partyFilter, sortBy])

  // Get recent actions relevant to user tags
  const relevantActions = useMemo(() => {
    return mockActions
      .filter((a) => a.tags.some((t) => userProfile.tags.includes(t)))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 6)
  }, [userProfile])

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatMoney = (num) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`
    return `$${num}`
  }

  return (
    <div className="dashboard">
      <div className="container">
        {/* Profile Summary */}
        <section className="dash-header">
          <hr className="divider-thick" />
          <div className="dash-header-content">
            <div>
              <span className="label">Your Political Profile</span>
              <h2 style={{ marginTop: '0.5rem' }}>Issues That Matter to You</h2>
            </div>
            <Link to="/survey" className="btn btn-ghost btn-sm">
              Retake Survey
            </Link>
          </div>

          <div className="profile-tags">
            {userProfile.tags.map((tag) => (
              <span key={tag} className="tag tag-gold">{tag}</span>
            ))}
          </div>
        </section>

        {/* Two Column Layout */}
        <div className="dash-grid">
          {/* Officials Column */}
          <div className="dash-col">
            <div className="col-header">
              <span className="label">Matched Officials</span>
              <span className="label">{filteredOfficials.length} results</span>
            </div>
            <hr className="divider-thick" style={{ marginTop: '0.5rem', marginBottom: '1rem' }} />

            {/* Search & Filters */}
            <div className="search-controls">
              <div className="search-bar">
                <span className="search-icon">&#9906;</span>
                <input
                  type="text"
                  placeholder="Search by name, state, or committee..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                {searchQuery && (
                  <button className="search-clear" onClick={() => setSearchQuery('')}>
                    &times;
                  </button>
                )}
              </div>
              <div className="filter-row">
                <div className="filter-pills">
                  {[
                    { value: 'all', label: 'All' },
                    { value: 'D', label: 'Dem' },
                    { value: 'R', label: 'Rep' },
                    { value: 'I', label: 'Ind' },
                  ].map((f) => (
                    <button
                      key={f.value}
                      className={`filter-pill ${partyFilter === f.value ? 'active' : ''}`}
                      onClick={() => setPartyFilter(f.value)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="alignment">Sort: Alignment</option>
                  <option value="accountability">Sort: Accountability</option>
                  <option value="funding">Sort: Funding</option>
                  <option value="name">Sort: Name</option>
                </select>
              </div>
            </div>

            <div className="officials-list">
              {filteredOfficials.length === 0 && (
                <div className="text-center text-mid" style={{ padding: '2rem 0', fontSize: '0.9rem' }}>
                  No officials match your search.
                </div>
              )}
              {filteredOfficials.map((official) => (
                <div
                  key={official.id}
                  className="official-card card"
                  onClick={() => navigate(`/official/${official.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="official-top">
                    <div className="official-avatar">
                      {official.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="official-info">
                      <h4>{official.name}</h4>
                      <div className="official-meta">
                        <span className={`tag ${getPartyTagClass(official.party)}`}>
                          {getPartyLabel(official.party)}
                        </span>
                        <span className="text-mid" style={{ fontSize: '0.82rem' }}>
                          {official.title} &mdash; {official.state}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="official-scores">
                    <div className="score-item">
                      <span className="label">Alignment</span>
                      <div className="score-bar">
                        <div
                          className="score-fill"
                          style={{
                            width: `${official.alignmentScore}%`,
                            background: official.alignmentScore >= 70 ? 'var(--gold)' : official.alignmentScore >= 50 ? 'var(--mid)' : 'var(--red)',
                          }}
                        />
                      </div>
                      <span className="score-num">{official.alignmentScore}%</span>
                    </div>
                    <div className="score-item">
                      <span className="label">Accountability</span>
                      <div className="score-bar">
                        <div
                          className="score-fill"
                          style={{
                            width: `${official.accountabilityScore}%`,
                            background: official.accountabilityScore >= 70 ? 'var(--gold)' : 'var(--mid)',
                          }}
                        />
                      </div>
                      <span className="score-num">{official.accountabilityScore}%</span>
                    </div>
                  </div>

                  <div className="official-funding">
                    <span className="label">Top Donor</span>
                    <span style={{ fontSize: '0.85rem' }}>
                      {official.topDonors[0].name}{' '}
                      <span className="text-mid">({formatMoney(official.topDonors[0].amount)})</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed Column */}
          <div className="dash-col">
            <div className="col-header">
              <span className="label">Recent Activity Matching Your Interests</span>
            </div>
            <hr className="divider-thick" style={{ marginTop: '0.5rem', marginBottom: '1rem' }} />

            <div className="activity-feed">
              {relevantActions.map((action) => {
                const official = mockOfficials.find((o) =>
                  o.recentActions.includes(action.id)
                )
                return (
                  <div key={action.id} className="activity-item">
                    <div className="activity-date">
                      <span className="label">{formatDate(action.date)}</span>
                      <span className={`tag ${action.type === 'vote' ? 'tag-blue' : ''}`}>
                        {getActionTypeLabel(action.type)}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '1rem', margin: '0.5rem 0 0.25rem' }}>
                      {action.title}
                    </h4>
                    <p className="text-mid" style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
                      {action.description}
                    </p>
                    {official && (
                      <div className="activity-official" style={{ marginTop: '0.5rem' }}>
                        <span className={`tag ${getPartyTagClass(official.party)}`} style={{ fontSize: '0.6rem' }}>
                          {official.party}
                        </span>
                        <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>{official.name}</span>
                        {action.officialVote && (
                          <span className="label" style={{ marginLeft: 'auto' }}>
                            Voted: {action.officialVote}
                          </span>
                        )}
                      </div>
                    )}
                    {action.verified && (
                      <div style={{ marginTop: '0.5rem' }}>
                        <span className="tag tag-gold" style={{ fontSize: '0.58rem' }}>
                          &#10003; Verified
                        </span>
                        <span className="text-mid" style={{ fontSize: '0.72rem', marginLeft: '0.5rem' }}>
                          {action.sources.join(', ')}
                        </span>
                      </div>
                    )}
                    <hr className="divider" />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
