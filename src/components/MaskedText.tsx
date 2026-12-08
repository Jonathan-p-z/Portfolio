'use client';

import { useEffect, useState } from 'react';

// Same glyph set as the mockup. The real value is never part of the code:
// this component only ever renders noise of a fixed length.
const GLYPHS = '█▓▒░#@%&$0123456789ABCDEF<>/\\|';

function noise(length: number): string {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }
  return out;
}

type Props = { length: number; label: string };

export default function MaskedText({ length, label }: Props) {
  // Static on the server and on first client render, so hydration matches
  const [text, setText] = useState(() => '#'.repeat(length));

  useEffect(() => {
    setText(noise(length));
    // Reduced motion: one random draw, then frozen
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setText(noise(length)), 90);
    return () => window.clearInterval(id);
  }, [length]);

  return (
    <span
      role="img"
      aria-label={label}
      className="justify-self-start whitespace-pre-wrap break-all border-b border-dashed border-accent text-accent"
    >
      {text}
    </span>
  );
}
