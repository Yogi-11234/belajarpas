import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Hand,
  Headphones,
  Info,
  RotateCcw,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { RESULT_DISCLAIMER, RESULTS } from '../../data/results.js';
import { STYLE_ORDER } from '../../utils/scoring.js';
import ConfettiBurst from '../ConfettiBurst.jsx';

const STYLE_ICONS = {
  V: Eye,
  A: Headphones,
  K: Hand,
};

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function ResultCard({ user, result, onRestart }) {
  const [barsReady, setBarsReady] = useState(() => prefersReducedMotion());
  const winnerMeta = RESULTS[result.winner];
  const WinnerIcon = STYLE_ICONS[result.winner];

  useEffect(() => {
    if (barsReady) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      setBarsReady(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [barsReady]);

  const tiedNames = result.tiedStyles
    .map((code) => RESULTS[code].label)
    .join(' & ');

  return (
    <section
      className="animate-scaleIn relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card sm:p-8"
      aria-labelledby="result-heading"
    >
      <ConfettiBurst />

      {/* Header hasil */}
      <div className="relative text-center">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl shadow-sm ${winnerMeta.theme.iconWrap}`}
        >
          <WinnerIcon className="h-8 w-8" aria-hidden="true" />
        </div>

        <p className="mt-4 text-sm font-semibold text-slate-600 sm:text-base">
          Hai, <span className="font-bold text-navy">{user.name}</span>!
        </p>

        <h1
          id="result-heading"
          className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-navy sm:text-3xl"
        >
          {winnerMeta.headline}
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {winnerMeta.description}
        </p>
      </div>

      {/* Catatan opsional bila skor seri */}
      {result.isTie && (
        <div className="relative mt-5 flex items-start gap-2.5 rounded-2xl border border-navy/10 bg-navy-soft px-4 py-3 text-xs leading-relaxed text-navy sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            Skor tertinggimu sempat seri antara <strong>{tiedNames}</strong>.
            Sesuai aturan kuis, hasil dipilih dari pertanyaan bernomor paling
            besar di antara gaya yang seri (pertanyaan ke-
            {result.tieBreakQuestion}).
          </p>
        </div>
      )}

      {/* Rincian skor */}
      <div className="relative mt-7 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-navy/80">
          Rincian Skor (Total {result.total})
        </h2>

        <div className="mt-4 space-y-4">
          {STYLE_ORDER.map((code) => {
            const meta = RESULTS[code];
            const score = result.scores[code];
            const percentage = Math.round((score / result.total) * 100);
            const isWinner = code === result.winner;

            return (
              <div key={code}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span
                    className={`inline-flex items-center gap-2 font-bold ${
                      isWinner ? meta.theme.textDark : 'text-slate-700'
                    }`}
                  >
                    {meta.label}
                    {isWinner && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold text-white ${meta.theme.badgeBg}`}
                      >
                        Dominan
                      </span>
                    )}
                  </span>
                  <span className="font-semibold text-slate-700">
                    {score} / {result.total} ({percentage}%)
                  </span>
                </div>
                <div
                  className={`h-3 w-full overflow-hidden rounded-full ${meta.theme.barTrack}`}
                >
                  <div
                    style={{ width: barsReady ? `${percentage}%` : '0%' }}
                    className={`h-full rounded-full transition-[width] duration-700 ease-out ${meta.theme.barFill}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3 tips praktis */}
      <div
        className={`relative mt-6 rounded-2xl border-2 p-4 sm:p-5 ${winnerMeta.theme.cardBg} ${winnerMeta.theme.cardBorder}`}
      >
        <h2
          className={`text-sm font-extrabold uppercase tracking-wider sm:text-base ${winnerMeta.theme.textDark}`}
        >
          3 Tips Belajar untuk Kamu
        </h2>
        <ul className="mt-3.5 space-y-2.5">
          {winnerMeta.tips.map((tip) => (
            <li
              key={tip}
              className="flex items-start gap-2.5 text-sm font-medium text-slate-800 sm:text-base"
            >
              <CheckCircle2
                className={`mt-0.5 h-5 w-5 shrink-0 ${winnerMeta.theme.textDark}`}
                aria-hidden="true"
              />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer wajib sesuai PRD */}
      <p className="relative mt-6 rounded-xl bg-slate-100 px-4 py-3 text-center text-xs leading-relaxed text-slate-600 sm:text-sm">
        {RESULT_DISCLAIMER}
      </p>

      {/* Aksi */}
      <div className="relative mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
        <button
          type="button"
          onClick={onRestart}
          className="btn-cta w-full sm:w-auto"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Ulangi Kuis
        </button>

        <Link to="/" className="btn-secondary w-full sm:w-auto">
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}