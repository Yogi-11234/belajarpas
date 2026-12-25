export default function StudentIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-md select-none">
      {/* Latar dekoratif lembut */}
      <div
        className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-navy-soft via-purple-50 to-amber-50 blur-xl"
        aria-hidden="true"
      />

      <div className="animate-float relative rounded-[2rem] border border-slate-100 bg-white p-4 shadow-card sm:p-6">
        <svg
          viewBox="0 0 420 320"
          className="h-auto w-full"
          role="img"
          aria-label="Ilustrasi pelajar yang menemukan cara belajar Visual, Auditori, dan Kinestetik"
        >
          {/* Latar kanvas */}
          <rect x="0" y="0" width="420" height="320" rx="24" fill="#F8FAFC" />
          <circle cx="84" cy="74" r="46" fill="#F5F3FF" />
          <circle cx="348" cy="84" r="40" fill="#ECFDF5" />
          <circle cx="332" cy="248" r="48" fill="#FFF7ED" />

          {/* Kartu mengambang: Visual */}
          <g transform="translate(30, 38)">
            <rect width="102" height="58" rx="14" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2" />
            <circle cx="24" cy="29" r="11" fill="#F5F3FF" />
            <path d="M18 29C20 25 22.5 23 24 23C25.5 23 28 25 30 29C28 33 25.5 35 24 35C22.5 35 20 33 18 29Z" stroke="#7C3AED" strokeWidth="2" />
            <circle cx="24" cy="29" r="2.2" fill="#7C3AED" />
            <rect x="44" y="21" width="42" height="6" rx="3" fill="#7C3AED" />
            <rect x="44" y="32" width="30" height="5" rx="2.5" fill="#DDD6FE" />
          </g>

          {/* Kartu mengambang: Auditori */}
          <g transform="translate(284, 52)">
            <rect width="108" height="58" rx="14" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
            <circle cx="24" cy="29" r="11" fill="#ECFDF5" />
            <path d="M19 31V27C19 24.2 21.2 22 24 22C26.8 22 29 24.2 29 27V31" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
            <rect x="17" y="28" width="4" height="7" rx="2" fill="#059669" />
            <rect x="27" y="28" width="4" height="7" rx="2" fill="#059669" />
            <rect x="44" y="21" width="48" height="6" rx="3" fill="#059669" />
            <rect x="44" y="32" width="32" height="5" rx="2.5" fill="#A7F3D0" />
          </g>

          {/* Kartu mengambang: Kinestetik */}
          <g transform="translate(274, 212)">
            <rect width="114" height="58" rx="14" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="2" />
            <circle cx="24" cy="29" r="11" fill="#FFF7ED" />
            <path d="M24 20L27 26L33 27L28.5 31L29.5 37L24 34L18.5 37L19.5 31L15 27L21 26L24 20Z" fill="#EA580C" />
            <rect x="44" y="21" width="52" height="6" rx="3" fill="#EA580C" />
            <rect x="44" y="32" width="34" height="5" rx="2.5" fill="#FED7AA" />
          </g>

          {/* Meja belajar */}
          <rect x="70" y="236" width="210" height="14" rx="7" fill="#102A43" />
          <rect x="92" y="250" width="12" height="44" rx="6" fill="#1E3A5F" />
          <rect x="246" y="250" width="12" height="44" rx="6" fill="#1E3A5F" />

          {/* Karakter pelajar */}
          {/* Badan / jaket */}
          <path d="M128 236C128 196 148 176 175 176C202 176 222 196 222 236H128Z" fill="#102A43" />
          <path d="M160 178L175 206L190 178" fill="#FACC15" />

          {/* Kepala & rambut */}
          <circle cx="175" cy="138" r="32" fill="#FCD5B5" />
          <path d="M142 136C142 114 157 98 177 98C197 98 210 112 208 134C198 122 184 118 168 122C157 125 148 130 142 136Z" fill="#1E293B" />
          <circle cx="164" cy="140" r="3" fill="#102A43" />
          <circle cx="186" cy="140" r="3" fill="#102A43" />
          <path d="M165 153C169 158 181 158 185 153" stroke="#102A43" strokeWidth="2.6" strokeLinecap="round" />

          {/* Pipi hangat */}
          <circle cx="155" cy="149" r="4" fill="#FCA5A5" fillOpacity="0.45" />
          <circle cx="195" cy="149" r="4" fill="#FCA5A5" fillOpacity="0.45" />

          {/* Laptop / buku terbuka */}
          <path d="M126 206C126 200 131 196 137 196H213C219 196 224 200 224 206V236H126V206Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="175" cy="216" r="6" fill="#FACC15" />

          {/* Tangan */}
          <ellipse cx="128" cy="232" rx="10" ry="7" fill="#FCD5B5" />
          <ellipse cx="222" cy="232" rx="10" ry="7" fill="#FCD5B5" />

          {/* Aksen bintang / ide */}
          <circle cx="232" cy="112" r="5" fill="#FACC15" />
          <circle cx="118" cy="154" r="4" fill="#7C3AED" fillOpacity="0.7" />
          <circle cx="64" cy="212" r="6" fill="#059669" fillOpacity="0.65" />
        </svg>
      </div>
    </div>
  );
}