import './App.css';

import bannerImg from './assets/banner (8x15).webp';
import invitationImg from './assets/invitation.webp';
import wrist1 from './assets/wrists bands1.webp';
import wrist2 from './assets/wrists bands2.webp';
import wrist3 from './assets/wrists bands3.webp';
import winner from './assets/winner show.webp';

const timelineEvents = [
  {
    title: 'Registrations Open',
    date: 'TBA',
    desc: 'Gather your banners. Team registration opens soon.',
  },
  {
    title: 'Idea Submission',
    date: 'TBA',
    desc: 'Submit your proposals to the council for review.',
  },
  {
    title: 'Day 1: Hackathon Kickoff',
    date: '05 March 2027',
    desc: 'The 24-hour war for the throne of code begins.',
  },
  {
    title: 'Midnight Evaluation',
    date: '05–06 March 2027',
    desc: 'Midnight round of judging by the maesters.',
  },
  {
    title: 'Day 2: Final Pitch & Winners',
    date: '06 March 2027',
    desc: 'Present to the lords. Winners announced and rewarded.',
  },
];

const tracks = [
  {
    title: 'AI & Machine Learning',
    description: 'Forge intelligent systems that see beyond the wall.',
    image: wrist1,
  },
  {
    title: 'Web3 & Cybersecurity',
    description: 'Guard the gates of the digital realm.',
    image: wrist2,
  },
  {
    title: 'Open Innovation',
    description: 'No rules but the code. Build something the world has never seen.',
    image: wrist3,
  },
];

function App() {
  return (
    <div className="app-container">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <nav className="navbar" aria-label="Main navigation">
        <a className="nav-logo" href="#top" aria-label="Recursion 8.0 home">
          RECURSION <span>8.0</span>
        </a>
        <ul className="nav-links">
          <li><a href="#about">Invitation</a></li>
          <li><a href="#tracks">Tracks</a></li>
          <li><a href="#timeline">Schedule</a></li>
          <li><a href="#winners">Winners</a></li>
        </ul>
        <a className="nav-cta" href="#about">Register <span aria-hidden="true">↗</span></a>
      </nav>

      <main id="main-content">
        <header className="hero" id="top">
          <div className="hero-visual" aria-hidden="true">
            <img
              src={bannerImg}
              alt=""
              className="hero-art"
              fetchPriority="high"
            />
            <span className="hero-visual-rule" />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-mark" /> Recursion 8.0 <span className="eyebrow-divider">/</span> Game of Codes</p>
            <h1>Spring is<br /><em>coming.</em></h1>
            <p className="hero-subtitle">A 24-hour hackathon for those ready to build beyond the known world.</p>
            <div className="hero-facts" aria-label="Event highlights">
              <div><span className="fact-label">When</span><strong>05–06 March 2027</strong></div>
              <div><span className="fact-label">Duration</span><strong>24 hours</strong></div>
              <div><span className="fact-label">At stake</span><strong>₹3,00,000</strong></div>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#about">Enter the arena <span aria-hidden="true">↗</span></a>
              <a className="button button-text" href="#about">Read the invitation <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to the invitation">
            <span className="scroll-line" aria-hidden="true" /> Scroll to discover
          </a>
          <span className="hero-index" aria-hidden="true">I — VII</span>
        </header>

        <section id="about" className="section invitation-section" aria-labelledby="invitation-title">
          <div className="section-kicker"><span>01</span> The call to build</div>
          <div className="invitation-layout">
            <div className="invitation-copy">
              <h2 id="invitation-title">A new age<br />is <em>being forged.</em></h2>
              <p className="section-intro">
                Beyond the wall, possibility has no borders. Join Recursion 8.0 for a 24-hour journey of innovation and creativity, hosted by CESS &amp; CodeCell Team.
              </p>
              <div className="invitation-details">
                <div className="detail-row">
                  <span className="detail-label">The gathering</span>
                  <span>05–06 March 2027</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">The challenge</span>
                  <span>24 hours to make your mark</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">The reward</span>
                  <span>₹3,00,000 prize pool</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">The call</span>
                  <span>Builders, strategists &amp; dreamers</span>
                </div>
              </div>
              <a className="inline-link" href="#tracks">Explore the tracks <span aria-hidden="true">→</span></a>
            </div>
            <figure className="invitation-poster">
              <img src={invitationImg} alt="Official Recursion 8.0 invitation poster" loading="lazy" />
              <figcaption><span>THE ROYAL INVITATION</span><span>RECURSION · 8.0</span></figcaption>
            </figure>
          </div>
        </section>

        <section id="tracks" className="section tracks-section" aria-labelledby="tracks-title">
          <div className="section-heading">
            <div>
              <div className="section-kicker"><span>02</span> Choose your path</div>
              <h2 id="tracks-title">Three realms.<br /><em>One code.</em></h2>
            </div>
            <p className="section-intro">Wear your allegiance. Find a challenge worth crossing kingdoms for.</p>
          </div>
          <div className="tracks-grid">
            {tracks.map((track, index) => (
              <article className="track" key={track.title}>
                <div className="track-image">
                  <img src={track.image} alt={`${track.title} event wristband`} loading="lazy" />
                  <span className="track-number">0{index + 1}</span>
                </div>
                <div className="track-copy">
                  <h3>{track.title}</h3>
                  <p>{track.description}</p>
                </div>
                <span className="track-rule" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section id="timeline" className="section timeline-section" aria-labelledby="timeline-title">
          <div className="section-kicker"><span>03</span> The road ahead</div>
          <div className="timeline-heading">
            <h2 id="timeline-title">The <em>chronicles.</em></h2>
            <p>24 hours. Two days. Your story begins here.</p>
          </div>
          <ol className="timeline">
            {timelineEvents.map((event, index) => (
              <li className="timeline-item" key={event.title}>
                <span className="timeline-number" aria-hidden="true">0{index + 1}</span>
                <div className="timeline-content">
                  <div className="timeline-meta">
                    <span className={`timeline-date${event.date === 'TBA' ? ' is-tba' : ''}`}>{event.date}</span>
                    {event.date === 'TBA' && <span className="tba-note">To be announced</span>}
                  </div>
                  <h3>{event.title}</h3>
                  <p>{event.desc}</p>
                </div>
                <span className="timeline-marker" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </section>

        <section id="winners" className="section winners-section" aria-labelledby="winners-title">
          <div className="winners-art" aria-hidden="true">
            <img src={winner} alt="" loading="lazy" />
          </div>
          <div className="winners-content">
            <div className="section-kicker"><span>04</span> Hall of fame</div>
            <span className="winners-status"><span aria-hidden="true" /> Names to come</span>
            <h2 id="winners-title">The throne<br />awaits its <em>heirs.</em></h2>
            <p>Winners will be revealed after the final announcement on 06 March 2027. The names that rise will be written here.</p>
            <div className="team-slots" aria-label="Winner placements, to be announced">
              {['1st Place', '2nd Place', '3rd Place'].map((place, index) => (
                <div className="team-slot" key={place}>
                  <span className="rank">0{index + 1} <span>{place}</span></span>
                  <span className="team-name">Team name · TBA</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#top">RECURSION <span>8.0</span></a>
        <p>© {new Date().getFullYear()} Recursion Hackathon <span aria-hidden="true">·</span> 05–06 March 2027 <span aria-hidden="true">·</span> 24 hours</p>
        <a className="back-to-top" href="#top">Return to the top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}

export default App;
