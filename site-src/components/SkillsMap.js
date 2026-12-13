import { m } from 'framer-motion';
import { skillMap } from '@/data/resume';

// Skills placed on two rings around a centre, flying out from the middle as in the template.
function place(names, radius) {
  return names.map((n, i) => {
    const a = (i / names.length) * Math.PI * 2 - Math.PI / 2 + (radius < 30 ? Math.PI / 4 : 0);
    return [n, Math.cos(a) * radius, Math.sin(a) * radius * 0.9];
  });
}

export default function SkillsMap() {
  const pills = [...place(skillMap.inner, 22), ...place(skillMap.outer, 40)];
  return (
    <div className="skills-map" aria-hidden="true">
      <div className="centre">Full stack + AI</div>
      {pills.map(([name, x, y], i) => (
        <m.span
          key={name}
          className="pill"
          style={{ left: '50%', top: '50%' }}
          initial={{ x: '-50%', y: '-50%', left: '50%', top: '50%', opacity: 0 }}
          whileInView={{ left: `${50 + x}%`, top: `${50 + y}%`, opacity: 1 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 0.9, delay: 0.04 * i, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {name}
        </m.span>
      ))}
    </div>
  );
}
