import { useEffect, useRef } from 'react';
import { useAnimate, useInView, useReducedMotion } from 'framer-motion';

// Fades a block up the first time it scrolls into view. The HTML ships visible; only
// blocks still below the screen when scripts start are hidden, then shown on arrival.
export default function Reveal({ children, as: Tag = 'div', className, delay = 0 }) {
  const [scope, animate] = useAnimate();
  const inView = useInView(scope, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const armed = useRef(false);
  useEffect(() => {
    if (reduce || !scope.current) return;
    if (scope.current.getBoundingClientRect().top > window.innerHeight) {
      armed.current = true;
      animate(scope.current, { opacity: 0, y: 24 }, { duration: 0 });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (inView && armed.current) {
      armed.current = false;
      animate(scope.current, { opacity: 1, y: 0 }, { duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] });
    }
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  return <Tag ref={scope} className={className}>{children}</Tag>;
}
