import { pad } from '../../lib/utils.js';

/* The small drawing on each course card, made only from CSS shapes and
   characters. Department courses share their department's drawing; the
   General courses each have their own. course.art comes from the server. */
const DRAWINGS = {
  ds: <><span className="ds-bar b1" /><span className="ds-bar b2" /><span className="ds-bar b3" /><span className="ds-bar b4" /><span className="ds-dot" /></>,
  cse: <><span className="cse-brace">{'{ }'}</span><span className="cse-bits">01101<br />10010</span></>,
  it: <><span className="it-cloud" /><span className="it-node n1" /><span className="it-node n2" /><span className="it-node n3" /></>,
  ece: <><span className="ece-wave">∿∿∿</span><span className="ece-chip" /></>,
  eee: <><span className="eee-bolt">ϟ</span><span className="eee-ring" /></>,
  civil: <><span className="civil-arch" /><span className="civil-deck" /></>,
  mech: <><span className="mech-gear g1">⚙</span><span className="mech-gear g2">⚙</span></>,
  csbs: <><span className="coin coin-one">₹</span><span className="coin coin-two">↗</span></>,
  math: (
    <>
      <span className="math-mark mark-a">∑</span>
      <span className="math-mark mark-b">x²</span>
      <span className="math-mark mark-c">π</span>
    </>
  ),
  biology: <><span className="leaf leaf-one" /><span className="leaf leaf-two" /><span className="leaf leaf-three" /></>,
  tech: <><span className="code-mark">&lt;/&gt;</span><span className="tech-lines" /></>,
  astro: <><span className="star-map">✳ &nbsp;· &nbsp;✦<br />· &nbsp;✧ &nbsp;·</span><span className="moon-shape" /></>,
  crime: <><span className="crime-lines">CASE<br />NO. 2481</span><span className="evidence-dot" /></>,
  business: <><span className="coin coin-one">$</span><span className="coin coin-two">↗</span></>,
};

/* "Data Structures and Algorithms" -> ["DATA STRUCTURES", "AND ALGORITHMS"] */
function twoLines(title) {
  const words = title.toUpperCase().split(/\s+/);
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(' '), words.slice(half).join(' ')];
}

export default function CourseArt({ course, number, total }) {
  const [first, second] = twoLines(course.title);
  return (
    <div className={`course-art art-${DRAWINGS[course.art] ? course.art : 'tech'}`} aria-hidden="true">
      <span className="art-stamp">{course.department} {pad(number)} <i>/ {pad(total)}</i></span>
      {DRAWINGS[course.art] ?? DRAWINGS.tech}
      <span className="art-title">{first}<br />{second}</span>
    </div>
  );
}
