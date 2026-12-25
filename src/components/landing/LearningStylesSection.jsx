import { Eye, Hand, Headphones } from 'lucide-react';
import { RESULTS } from '../../data/results.js';
import ScrollReveal from '../ScrollReveal.jsx';

const STYLE_CARDS = [
  { key: 'V', icon: Eye },
  { key: 'A', icon: Headphones },
  { key: 'K', icon: Hand },
];

export default function LearningStylesSection() {
  return (
    <section
      id="gaya-belajar"
      className="bg-white py-16 sm:py-24"
      aria-labelledby="learning-styles-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-navy/70">
            Tiga Gaya Belajar
          </span>
          <h2
            id="learning-styles-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
          >
            Mana yang paling dekat sama kebiasaanmu?
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STYLE_CARDS.map(({ key, icon: Icon }, idx) => {
            const style = RESULTS[key];
            return (
              <ScrollReveal key={key} delayMs={idx * 90}>
                <article
                  className={`group flex h-full flex-col rounded-3xl border-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-7 ${style.theme.cardBg} ${style.theme.cardBorder}`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${style.theme.iconWrap}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className={`mt-5 text-xl font-extrabold ${style.theme.textDark}`}>
                    {style.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {style.shortDescription}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}