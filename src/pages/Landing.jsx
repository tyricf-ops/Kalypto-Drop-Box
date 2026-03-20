import { Link } from 'react-router-dom'
import './Landing.css'

export default function Landing() {
  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content slide-up">
            <span className="label" style={{ color: 'var(--gold)' }}>
              Political Transparency Platform
            </span>
            <h1>
              Know what your
              <br />
              officials <span className="text-gold">actually</span> do.
            </h1>
            <p className="hero-sub">
              Polaris connects your personal interests to the actions of your
              elected officials. No spin, no bias. Just verified facts presented
              in plain language.
            </p>
            <div className="hero-cta">
              <Link to="/survey" className="btn btn-gold btn-lg">
                Build Your Profile
              </Link>
              <a href="#how" className="btn btn-ghost btn-lg">
                How It Works
              </a>
            </div>
          </div>

          <div className="hero-marquee">
            <div className="marquee-track">
              <span>Individual A did/said this &bull; on this date &bull; in this context &bull;&nbsp;</span>
              <span>Individual A did/said this &bull; on this date &bull; in this context &bull;&nbsp;</span>
              <span>Individual A did/said this &bull; on this date &bull; in this context &bull;&nbsp;</span>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section" id="how">
        <div className="container">
          <hr className="divider-thick" />
          <div className="principles-header">
            <span className="label">Core Design Philosophy</span>
            <h2>Accurate representation. Plain language. Zero framing.</h2>
          </div>

          <div className="principles-grid">
            {[
              {
                num: "01",
                title: "Neutral Presentation",
                desc: "Every piece of information follows the same format: who did what, when, and in what context. No editorializing.",
              },
              {
                num: "02",
                title: "Plain Language",
                desc: "Political jargon translated into everyday language. Bills, votes, and policy positions explained so anyone can understand.",
              },
              {
                num: "03",
                title: "Verified Sources",
                desc: "Every data point sourced from official records, verified databases, and nonpartisan organizations. Full source transparency.",
              },
              {
                num: "04",
                title: "Follow the Money",
                desc: "See who funds your officials. Campaign donations, PAC money, and lobbying connections, all from public records.",
              },
              {
                num: "05",
                title: "Personal Alignment",
                desc: "Tell us what matters to you. We surface the officials and actions most relevant to your life and interests.",
              },
              {
                num: "06",
                title: "Accountability Tracking",
                desc: "Track promises vs actions. See voting records, missed votes, and whether officials follow through on campaign commitments.",
              },
            ].map((p) => (
              <div key={p.num} className="principle-card card">
                <span className="principle-num">{p.num}</span>
                <h4>{p.title}</h4>
                <p className="text-mid" style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container text-center">
          <hr className="divider-thick" />
          <span className="label" style={{ color: 'var(--gold)' }}>
            60-second alignment survey
          </span>
          <h2 style={{ margin: '1rem 0' }}>
            See politics through <em>your</em> lens.
          </h2>
          <p className="text-mid" style={{ maxWidth: '500px', margin: '0 auto 2rem' }}>
            Take a quick survey to build your political interest profile.
            We'll match you with the officials and issues that matter most to you.
          </p>
          <Link to="/survey" className="btn btn-gold btn-lg">
            Start the Survey
          </Link>
        </div>
      </section>
    </div>
  )
}
