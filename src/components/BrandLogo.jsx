export default function BrandLogo({ inverted = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm ${
          inverted ? 'bg-white' : 'bg-navy'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none">
          <path
            d="M7 11.5C7 9.567 8.567 8 10.5 8H17V27H10.5C8.567 27 7 25.433 7 23.5V11.5Z"
            fill={inverted ? '#102A43' : '#FFFFFF'}
            fillOpacity="0.95"
          />
          <path
            d="M29 11.5C29 9.567 27.433 8 25.5 8H19V27H25.5C27.433 27 29 25.433 29 23.5V11.5Z"
            fill="#FACC15"
          />
          <circle cx="18" cy="7.5" r="2.75" fill="#FACC15" />
        </svg>
      </span>
      <span
        className={`text-lg font-extrabold tracking-tight sm:text-xl ${
          inverted ? 'text-white' : 'text-navy'
        }`}
      >
        Belajar<span className={inverted ? 'text-accent' : 'text-amber-500'}>Pas</span>
      </span>
    </span>
  );
}