import heroImage from '../../assets/home-hero.webp';

const WORDS = ['Register', 'Read', 'Quiz', 'Rank', 'Repeat'];
const TICKER = [...WORDS, ...WORDS]; // twice, so the loop has no visible seam

export default function Stage() {
  return (
    <section className="split-right" aria-labelledby="welcome-title">
      <div className="stage-grid" aria-hidden="true" />

      <div className="welcome">
        <p className="eyebrow"><span className="prompt">&gt;</span> hello, learner<span className="cursor" /></p>
        <h2 id="welcome-title">
          Welcome to the{' '}
          <span className="hl">
            Chupuni
            <svg className="squiggle" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 15 C 40 4, 70 22, 108 12 S 175 3, 212 14 S 270 20, 297 8" />
            </svg>
          </span>{' '}
          Course Learning Platform
        </h2>
        <p className="welcome-text">
          Pick a course from eight departments, register, read its study materials &mdash; then prove it in the quiz and climb the course ranking.
        </p>
      </div>

      <figure className="hero">
        <div className="hero-disc" aria-hidden="true" />
        <div className="hero-ring" aria-hidden="true" />
        <img className="hero-img" src={heroImage} alt="Two smiling trainers giving a thumbs up" width="559" height="900" />
        <span className="sticker s-1" aria-hidden="true">CHU-CSE-2026</span>
        <span className="sticker s-2" aria-hidden="true">rank #1</span>
        <span className="sticker s-3" aria-hidden="true">{'{ }'}</span>
        <span className="sticker s-4" aria-hidden="true">1h a day, every day</span>
        <span className="note" aria-hidden="true">
          quiz passed.<br />first try.
          <svg viewBox="0 0 60 40"><path d="M4 6 C 22 6, 40 14, 52 32 M44 30 l8 3 l0 -9" /></svg>
        </span>
      </figure>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {TICKER.flatMap((word, n) => [<span key={`w${n}`}>{word}</span>, <i key={`s${n}`}>✱</i>])}
        </div>
      </div>
    </section>
  );
}
