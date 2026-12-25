export default function ProgressBar({ current, total }) {
  const safeCurrent = Math.min(Math.max(current, 1), total);
  const percent = Math.round((safeCurrent / total) * 100);

  return (
    <div className="w-full" aria-label="Progres kuis">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-600 sm:text-sm">
        <span>
          Pertanyaan {safeCurrent} dari {total}
        </span>
        <span className="text-navy">{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={safeCurrent}
        aria-label={`Progres ${safeCurrent} dari ${total} pertanyaan`}
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80"
      >
        <div
          style={{ width: `${percent}%` }}
          className="h-full rounded-full bg-gradient-to-r from-navy to-navy-light transition-[width] duration-500 ease-out"
        />
      </div>
    </div>
  );
}