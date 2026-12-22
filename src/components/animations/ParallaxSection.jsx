import { useRef } from 'react';

export default function ParallaxSection({ children, className = '' }) {
  const ref = useRef(null);
  const move = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    ref.current.style.setProperty('--parallax-x', `${(event.clientX - box.left - box.width / 2) * 0.012}px`);
    ref.current.style.setProperty('--parallax-y', `${(event.clientY - box.top - box.height / 2) * 0.012}px`);
  };
  return <section ref={ref} className={`parallax-section ${className}`} onPointerMove={move}>{children}</section>;
}
