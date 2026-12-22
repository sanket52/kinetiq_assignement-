import { useRef } from 'react';

export default function useMouseTilt(maxAngle = 5) {
  const ref = useRef(null);
  const onPointerMove = (event) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    ref.current.style.transform = `rotateX(${-y * maxAngle}deg) rotateY(${x * maxAngle}deg) translateY(-4px)`;
  };
  const onPointerLeave = () => { if (ref.current) ref.current.style.transform = ''; };
  return { ref, onPointerMove, onPointerLeave };
}
