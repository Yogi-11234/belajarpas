import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../ScrollReveal.jsx';

export default function ClosingCtaSection() {
  return (
    <section className="bg-white py-16 sm:py-24" aria-labelledby="closing-cta-heading">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-center shadow-card sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-blue-400/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2
                id="closing-cta-heading"
                className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                Siap kenalan sama cara belajarmu?
              </h2>
              <p className="mt-3 text-sm text-slate-200 sm:text-base">
                Cukup 8 pertanyaan singkat untuk dapat gambaran preferensi dan 3
                tips praktis yang langsung bisa dicoba.
              </p>
              <div className="mt-8 flex justify-center">
                <Link to="/kuis" className="btn-cta w-full px-8 py-4 sm:w-auto">
                  Mulai Kuis
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}