import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from '../BrandLogo.jsx';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="Beranda BelajarPas"
          className="rounded-xl transition-transform duration-200 hover:scale-[1.02]"
        >
          <BrandLogo />
        </Link>

        <Link
          to="/kuis"
          className="btn-cta px-4 py-2.5 text-sm sm:px-5 sm:py-2.5"
        >
          Mulai Kuis
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}