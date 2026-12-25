import { useInView } from '../hooks/useInView.js';

export default function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-all duration-700 ease-out ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}