import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { mockOfficials, getPartyLabel, getPartyTagClass, getPartyColor } from '../data/mockOfficials'
import { getActionsByIds, getActionTypeLabel, getBillUrl } from '../data/mockActions'
import './OfficialDetail.css'

export default function OfficialDetail({ userProfile }) {
  const { id } = useParams()
  const official = mockOfficials.find((o) => o.id === id)

  const actions = useMemo(() => {
    if (!official) return []
    return getActionsByIds(official.recentActions)
  }, [official])

  if (!official) {
    return (
      <div className="container text-center" style={{ padding: '6rem 2rem' }}>
        <h2>Official Not Found</h2>
        <Link to="/dashboard" className="btn btn-ghost" style={{ marginTop: '1rem' }}>
          Back to Dashboard
        </Link>
      </div>
    )
  }

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatMoney = (num) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`
    return `$${num}`
  }

  const voteRate = ((official.totalVotes - official.missedVotes) / official.totalVotes * 100).toFixed(1)

  return (
    <div className="official-detail">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/dashboard" className="label">Dashboard</Link>
          <span className="label" style={{ margin: '0 0.5rem' }}>/</span>
          <span className="label" style={{ color: 'var(--ink)' }}>{official.name}</span>
        </div>

        {/* Header */}
        <hr className="divider-thick" />
        <div className="detail-header">
          <div className="detail-avatar" style={{ borderColor: getPartyColor(official.party) }}>
            {official.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div className="detail-info">
            <div className="detail-name-row">
              <h1 style={{ fontSize: '2.4rem' }}>{official.name}</h1>
              <span className={`tag ${getPartyTagClass(official.party)}`} style={{ fontSize: '0.72rem' }}>
                {getPartyLabel(official.party)}
              </span>
            </div>
            <p className="text-mid" style={{ fontSize: '1rem', marginTop: '0.25rem' }}>
              {official.title} &mdash; {official.state}
              {official.district && ` (${official.district})`}
            </p>
            <div className="detail-meta">
              <span className="label">
                Term: {formatDate(official.termStart)} &ndash; {formatDate(official.termEnd)}
              </span>
              <span className="label">
                Committees: {official.committees.join(', ')}
              </span>
              <div className="detail-profile-links">
                <a
                  href={official.congressSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label profile-link"
                >
                  Congress.gov &#8599;
                </a>
                <a
                  href={official.opensecreetsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label profile-link"
                >
                  OpenSecrets &#8599;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Score Cards */}
        <div className="detail-scores">
          <div className="score-card">
            <span className="label">Alignment to Your Interests</span>
            <div className="score-big" style={{
              color: official.alignmentScore >= 70 ? 'var(--gold)' : official.alignmentScore >= 50 ? 'var(--ink)' : 'var(--red)'
            }}>
              {official.alignmentScore}%
            </div>
            <div className="score-bar-lg">
              <div className="score-fill-lg" style={{
                width: `${official.alignmentScore}%`,
                background: official.alignmentScore >= 70 ? 'var(--gold)' : official.alignmentScore >= 50 ? 'var(--mid)' : 'var(--red)',
              }} />
            </div>
            {userProfile && (
              <div className="score-tags">
                {official.topIssues.map((issue) => (
                  <span
                    key={issue}
                    className={`tag ${userProfile.tags.includes(issue) ? 'tag-gold' : ''}`}
                  >
                    {issue}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="score-card">
            <span className="label">Accountability Score</span>
            <div className="score-big" style={{
              color: official.accountabilityScore >= 70 ? 'var(--gold)' : 'var(--mid)'
            }}>
              {official.accountabilityScore}%
            </div>
            <div className="score-bar-lg">
              <div className="score-fill-lg" style={{
                width: `${official.accountabilityScore}%`,
                background: official.accountabilityScore >= 70 ? 'var(--gold)' : 'var(--mid)',
              }} />
            </div>
            <div className="vote-stats">
              <span className="label">Voting Rate: {voteRate}%</span>
              <span className="label">
                {official.totalVotes - official.missedVotes} of {official.totalVotes} votes cast
              </span>
            </div>
          </div>

          <div className="score-card">
            <span className="label">Total Campaign Funding</span>
            <div className="score-big">{formatMoney(official.totalFunding)}</div>
            <div className="donor-list">
              {official.topDonors.map((donor, i) => (
                <div key={i} className="donor-row">
                  <div className="donor-info">
                    {donor.opensecreetsUrl ? (
                      <a
                        href={donor.opensecreetsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="donor-link"
                      >
                        {donor.name} &#8599;
                      </a>
                    ) : (
                      <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{donor.name}</span>
                    )}
                    <span className="label">{donor.industry}</span>
                  </div>
                  <span className="font-mono" style={{ fontSize: '0.82rem' }}>
                    {formatMoney(donor.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Actions */}
        <section className="detail-actions">
          <hr className="divider-thick" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-md)' }}>
            <div>
              <span className="label">Recent Actions</span>
              <h3 style={{ marginTop: '0.25rem' }}>What {official.name.split(' ')[0]} Has Done</h3>
            </div>
          </div>

          <div className="actions-timeline">
            {actions.map((action) => (
              <div key={action.id} className="timeline-item">
                <div className="timeline-marker">
                  <div className="timeline-dot" />
                  <div className="timeline-line" />
                </div>
                <div className="timeline-content card">
                  <div className="timeline-top">
                    <span className="label">{formatDate(action.date)}</span>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <span className={`tag ${action.type === 'vote' ? 'tag-blue' : ''}`}>
                        {getActionTypeLabel(action.type)}
                      </span>
                      {action.verified && (
                        <span className="tag tag-gold">&#10003; Verified</span>
                      )}
                    </div>
                  </div>
                  {action.billNumber && (
                    (() => {
                      const billUrl = getBillUrl(action.billNumber)
                      return billUrl ? (
                        <a
                          href={billUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono bill-link"
                          style={{ fontSize: '0.72rem' }}
                        >
                          {action.billNumber} &#8599;
                        </a>
                      ) : (
                        <span className="font-mono text-mid" style={{ fontSize: '0.72rem' }}>
                          {action.billNumber}
                        </span>
                      )
                    })()
                  )}
                  <h4 style={{ margin: '0.5rem 0 0.25rem' }}>{action.title}</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--mid)', lineHeight: 1.6 }}>
                    {action.description}
                  </p>
                  {(action.result || action.officialVote) && (
                    <div className="timeline-result">
                      {action.result && (
                        <span className="label">Result: {action.result}</span>
                      )}
                      {action.officialVote && (
                        <span className="label">
                          {official.name.split(' ')[1]} voted: <strong>{action.officialVote}</strong>
                        </span>
                      )}
                    </div>
                  )}
                  <div className="timeline-sources">
                    <span className="label">Sources:</span>
                    {action.sources.map((s, i) => {
                      const url = action.sourceUrls?.[s]
                      return url ? (
                        <a
                          key={i}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="label text-gold source-link"
                        >
                          {s} &#8599;
                        </a>
                      ) : (
                        <span key={i} className="label text-gold">{s}</span>
                      )
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
