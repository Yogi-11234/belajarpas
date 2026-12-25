import { HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/landingContent.js';
import ScrollReveal from '../ScrollReveal.jsx';

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="bg-slate-50/80 py-16 sm:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-navy/70">
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
          >
            Pertanyaan yang sering ditanyakan
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 sm:gap-5">
          {FAQ_ITEMS.map((item, idx) => (
            <ScrollReveal key={item.question} delayMs={idx * 80}>
              <article className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft sm:p-6">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy-soft text-navy">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-navy sm:text-lg">
                      {item.question}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}