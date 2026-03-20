import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3 className="font-display">
              P<span className="text-gold">olaris</span>
            </h3>
            <p className="text-mid" style={{ fontSize: '0.85rem', maxWidth: '320px', marginTop: '0.5rem' }}>
              Reducing money's influence in American politics by raising voter
              awareness and demanding accountability from elected officials.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <span className="label">Data Sources</span>
              <a href="https://opensecrets.org" target="_blank" rel="noopener">OpenSecrets</a>
              <a href="https://followthemoney.org" target="_blank" rel="noopener">FollowTheMoney</a>
              <a href="https://maplight.org" target="_blank" rel="noopener">MapLight</a>
              <a href="https://factcheck.org" target="_blank" rel="noopener">FactCheck.org</a>
              <a href="https://publicintegrity.org" target="_blank" rel="noopener">Public Integrity</a>
            </div>
            <div className="footer-col">
              <span className="label">Platform</span>
              <a href="#">How It Works</a>
              <a href="#">Methodology</a>
              <a href="#">Verification Process</a>
              <a href="#">API (Coming Soon)</a>
            </div>
          </div>
        </div>

        <hr className="divider" />

        <div className="footer-bottom">
          <span className="label">
            All factual information. No intentional personal opinions or framings.
          </span>
          <span className="label">
            &copy; {new Date().getFullYear()} Polaris Project
          </span>
        </div>
      </div>
    </footer>
  )
}
