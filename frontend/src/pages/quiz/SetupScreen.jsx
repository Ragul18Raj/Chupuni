import ChoiceGroup from '../../components/ChoiceGroup.jsx';
import { BANK, TOPICS } from '../../data/topics.js';
import { useKeydown } from '../../hooks/useKeydown.js';
import { useStore } from '../../hooks/useStore.js';
import { bestScore } from '../../lib/report.js';
import { SECONDS } from '../../lib/quizRound.js';
import { KEYS } from '../../lib/storage.js';

const LENGTHS = [{ value: 5, label: '5' }, { value: 10, label: '10' }, { value: 'all', label: 'All' }];

export default function SetupScreen({ active, config, onChange, onStart }) {
  const [history] = useStore(KEYS.history);

  useKeydown(event => {
    if (event.key === 'Enter' && !event.target.closest('button, input')) onStart();
  }, active);

  return (
    <section className="screen screen-setup is-active" aria-labelledby="setup-title">
      <div className="setup-intro">
        <p className="eyebrow">&gt; ready when you are</p>
        <h2 id="setup-title">Pick your <span className="hl">arena.</span></h2>
        <p className="lead">Short rounds, instant feedback, and a few traps. Choose a topic and how long you want to go.</p>
      </div>

      <div className="topics">
        <p className="label">01 &middot; Topic</p>
        <div className="topic-grid" role="radiogroup" aria-label="Topic">
          {Object.entries(TOPICS).map(([id, topic]) => {
            const best = bestScore(history.filter(run => run.topic === id));
            return (
              <button
                key={id} type="button" role="radio" className="topic-card"
                aria-checked={id === config.topic} onClick={() => onChange({ topic: id })}
              >
                <span className="topic-check" aria-hidden="true">✓</span>
                <span className="topic-glyph" aria-hidden="true">{topic.glyph}</span>
                <span className="topic-name">{topic.name}</span>
                <span className="topic-meta">{BANK[id].length} questions{best !== null && ` · best ${best}%`}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="setup-row">
        <div className="length">
          <p className="label">02 &middot; Questions</p>
          <ChoiceGroup
            className="segmented" aria-label="Number of questions"
            options={LENGTHS} value={config.length} onChange={length => onChange({ length })}
          />
        </div>
        <div className="mode">
          <p className="label">03 &middot; Pressure</p>
          <label className="switch">
            <input type="checkbox" checked={config.timer} onChange={event => onChange({ timer: event.target.checked })} />
            <span className="switch-track" aria-hidden="true"><span className="switch-thumb" /></span>
            <span className="switch-text">
              <b>{config.timer ? 'Timer on' : 'Timer off'}</b> &mdash; {SECONDS}s per question, speed earns bonus points
            </span>
          </label>
        </div>
      </div>

      <div className="setup-foot">
        <button className="btn btn-primary btn-big" type="button" onClick={onStart}>
          Start quiz <span aria-hidden="true">&rarr;</span>
        </button>
        <p className="kbd-hint"><kbd>Enter</kbd> to start</p>
      </div>

      <aside className="how" aria-label="How it works">
        <p className="label">House rules</p>
        <ul>
          <li><b>Pick it</b> &mdash; plain multiple choice.</li>
          <li><b>Predict it</b> &mdash; read the code, guess the output.</li>
          <li><b>Spot the bug</b> &mdash; click the exact piece of code that&apos;s broken.</li>
          <li><b>Lifelines</b> &mdash; one <em>50 / 50</em> and one <em>Swap</em> per round. Use them wisely.</li>
        </ul>
        <p className="keys">
          <kbd>1</kbd>&ndash;<kbd>4</kbd> answer &middot; <kbd>Enter</kbd> next &middot; <kbd>F</kbd> 50/50 &middot; <kbd>S</kbd> swap
        </p>
      </aside>
    </section>
  );
}
