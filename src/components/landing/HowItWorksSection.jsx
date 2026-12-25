import { ClipboardList, Sparkles, UserCheck } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../../data/landingContent.js';
import ScrollReveal from '../ScrollReveal.jsx';

const STEP_ICONS = {
  clipboard: ClipboardList,
  user: UserCheck,
  sparkles: Sparkles,
};

export default function HowItWorksSection() {
  return (
    <section
      id="cara-kerja"
      className="bg-slate-50/80 py-16 sm:py-24"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-navy/70">
            Cara Kerja
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
          >
            Tiga langkah simpel buat kenal cara belajarmu
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[item.icon] || ClipboardList;
            return (
              <ScrollReveal key={item.step} delayMs={idx * 90}>
                <article className="group h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-soft text-navy transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="text-2xl font-extrabold text-slate-200">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {item.description}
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
