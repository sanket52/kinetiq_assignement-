export default function FloatingElement({ children, className = '' }) {
  return <div className={`floating-element ${className}`}>{children}</div>;
}
