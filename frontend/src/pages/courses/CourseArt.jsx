import { COURSES } from '../../data/courses.js';
import { pad } from '../../lib/utils.js';

/* The small drawing on each course card, made only from CSS shapes */
const DRAWINGS = {
  math: (
    <>
      <span className="math-mark mark-a">∑</span>
      <span className="math-mark mark-b">x²</span>
      <span className="math-mark mark-c">π</span>
    </>
  ),
  biology: (
    <>
      <span className="leaf leaf-one" />
      <span className="leaf leaf-two" />
      <span className="leaf leaf-three" />
    </>
  ),
  tech: <><span className="code-mark">&lt;/&gt;</span><span className="tech-lines" /></>,
  astro: (
    <>
      <span className="star-map">✳ &nbsp;· &nbsp;✦<br />· &nbsp;✧ &nbsp;·</span>
      <span className="moon-shape" />
    </>
  ),
  crime: <><span className="crime-lines">CASE<br />NO. 2481</span><span className="evidence-dot" /></>,
  business: <><span className="coin coin-one">$</span><span className="coin coin-two">↗</span></>,
};

export default function CourseArt({ course }) {
  return (
    <div className={`course-art art-${course.art}`} aria-hidden="true">
      <span className="art-stamp">{pad(COURSES.indexOf(course) + 1)} <i>/ {pad(COURSES.length)}</i></span>
      {DRAWINGS[course.art]}
      <span className="art-title">{course.artTitle[0]}<br />{course.artTitle[1]}</span>
    </div>
  );
}
