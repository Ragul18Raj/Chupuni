import { useState } from 'react';

const makeBits = () => Array.from({ length: 18 }, (_, n) => {
  const angle = (Math.PI * 2 * n) / 18 + Math.random() * 0.4;
  const distance = 60 + Math.random() * 90;
  return {
    '--x': `${Math.cos(angle) * distance}px`,
    '--y': `${Math.sin(angle) * distance}px`,
    '--r': `${Math.random() * 360}deg`,
  };
});

/* Little lime confetti for a correct answer */
export default function Burst({ x, y }) {
  const [bits] = useState(makeBits);
  return bits.map((style, n) => <i key={n} style={{ ...style, left: x, top: y }} />);
}
