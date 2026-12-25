import BrandLogo from '../BrandLogo.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <BrandLogo />
        <p className="text-xs leading-relaxed text-slate-500 sm:text-sm">
          BelajarPas adalah produk yang dibuat untuk kebutuhan praktik.
        </p>
      </div>
    </footer>
  );
}