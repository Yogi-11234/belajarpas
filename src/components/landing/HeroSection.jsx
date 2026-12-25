import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import StudentIllustration from '../StudentIllustration.jsx';

export default function HeroSection() {
  return (
    <section className="relative overflow-x-clip bg-white pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pt-20">
      {/* Aksen latar lembut */}
      <div
        className="pointer-events-none absolute -top-24 right-0 -z-10 h-72 w-72 rounded-full bg-amber-100/50 blur-3xl sm:h-96 sm:w-96"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-0 top-24 -z-10 h-64 w-64 rounded-full bg-navy-soft blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="text-center lg:col-span-6 lg:text-left">
          <div
            style={{ animationDelay: '0ms' }}
            className="animate-fadeUp inline-flex items-center gap-2 rounded-full border border-navy/10 bg-navy-soft px-3.5 py-1.5 text-xs font-semibold text-navy sm:text-sm"
          >
            <Clock className="h-4 w-4 text-navy" aria-hidden="true" />
            Gratis • Tanpa login • ±2 menit
          </div>

          <h1
            style={{ animationDelay: '100ms' }}
            className="animate-fadeUp mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl lg:leading-[1.12]"
          >
            Cari cara belajar yang pas buat kamu
          </h1>

          <p
            style={{ animationDelay: '200ms' }}
            className="animate-fadeUp mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0"
          >
            Jawab 8 pertanyaan, dapat hasil dan tips dalam sekitar 2 menit
          </p>

          <div
            style={{ animationDelay: '300ms' }}
            className="animate-fadeUp mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Link to="/kuis" className="btn-cta w-full px-7 py-4 sm:w-auto">
              Mulai Kuis Gratis
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>


        </div>

        <div
          style={{ animationDelay: '220ms' }}
          className="animate-fadeUp lg:col-span-6"
        >
          <StudentIllustration />
        </div>
      </div>
    </section>
  );
}