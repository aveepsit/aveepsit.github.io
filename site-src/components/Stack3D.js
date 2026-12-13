import { useEffect, useRef, useState } from 'react';

// The 3D stack from the earlier version: a CSS sketch first, then WebGL once the page is idle.
// Never loads with reduced motion or data saver; drawing stops while it is off screen.
export default function Stack3D() {
  const box = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (reduce || saveData) return;
    let io, scene, move, cancelled = false;
    const mobile = !matchMedia('(min-width: 1000px) and (pointer: fine)').matches;
    const go = async () => {
      try {
        const mod = await import(/* webpackIgnore: true */ '/assets/scene.js');
        if (cancelled || !box.current) return;
        scene = mod.start(box.current.querySelector('canvas'), box.current.querySelector('.labels'), { mobile });
        if (!scene) return;
        setReady(true);
        io = new IntersectionObserver((es) => scene.pause(!es[0].isIntersecting));
        io.observe(box.current);
        if (!mobile) {
          move = (e) => scene.set({ px: e.clientX / innerWidth * 2 - 1, py: e.clientY / innerHeight * 2 - 1 });
          addEventListener('pointermove', move, { passive: true });
        }
        scene.set({ section: 'skills' });
      } catch (e) { /* the sketch stays */ }
    };
    const t = window.requestIdleCallback ? requestIdleCallback(go, { timeout: 2000 }) : setTimeout(go, 300);
    return () => { cancelled = true; move && removeEventListener('pointermove', move); io && io.disconnect(); scene && scene.pause(true); window.cancelIdleCallback && cancelIdleCallback(t); };
  }, []);
  return (
    <div ref={box} className={ready ? 'stack3d has-3d' : 'stack3d'} aria-hidden="true">
      <div className="lite"><div className="tower"><div className="slab"><i /><i /><i /><span className="pkt" /><span className="pkt" /></div><div className="slab"><i /><i /><i /></div><div className="slab"><i /><i /><i /></div></div></div>
      <canvas />
      <div className="labels" />
    </div>
  );
}
