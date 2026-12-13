import { useRef } from 'react';
import { m, useScroll } from 'framer-motion';
import Reveal from './Reveal';

// A vertical line that fills as you scroll, with a ring at each entry.
export default function Timeline({ items }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  return (
    <div ref={ref} className="timeline">
      <div className="rail" aria-hidden="true"><m.div className="rail-fill" style={{ scaleY: scrollYProgress }} /></div>
      <ol>
        {items.map((it) => (
          <li key={it.title + it.when}>
            <span className="ring-dot" aria-hidden="true" />
            <Reveal>
              <h3>{it.title}</h3>
              <p className="meta"><time>{it.when}</time>{it.where ? <span>{it.where}</span> : null}</p>
              {it.points ? <ul>{it.points.map((p) => <li key={p}>{p}</li>)}</ul> : null}
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
