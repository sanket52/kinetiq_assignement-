import { useRef } from 'react';

export default function TiltCard({ children, className = '' }) {
  const ref = useRef(null);
  const handleMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    ref.current.style.setProperty('--tilt-x', `${-y * 5}deg`);
    ref.current.style.setProperty('--tilt-y', `${x * 6}deg`);
  };
  const reset = () => {
    ref.current?.style.setProperty('--tilt-x', '0deg');
    ref.current?.style.setProperty('--tilt-y', '0deg');
  };
  return <div ref={ref} className={`tilt-card ${className}`} onPointerMove={handleMove} onPointerLeave={reset}>{children}</div>;
}
