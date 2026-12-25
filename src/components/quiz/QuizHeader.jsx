import { Link } from 'react-router-dom';
import BrandLogo from '../BrandLogo.jsx';

export default function QuizHeader({ stageLabel }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          aria-label="Kembali ke beranda BelajarPas"
          className="rounded-xl transition-transform duration-200 hover:scale-[1.02]"
        >
          <BrandLogo />
        </Link>
        <span className="rounded-full bg-navy-soft px-3 py-1 text-xs font-bold text-navy sm:text-sm">
          {stageLabel}
        </span>
      </div>
    </header>
  );
}