import { useEffect, useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

export default function UserFormCard({
  name,
  email,
  errors,
  shakeKey,
  direction,
  onNameChange,
  onEmailChange,
  onBack,
  onSubmit,
}) {
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    if (shakeKey === 0) {
      return undefined;
    }

    setIsShaking(true);
    const timer = window.setTimeout(() => {
      setIsShaking(false);
    }, 450);

    return () => window.clearTimeout(timer);
  }, [shakeKey]);

  const slideClass =
    direction === 'backward'
      ? 'animate-slideInFromLeft'
      : 'animate-slideInFromRight';

  return (
    <section
      className={`${slideClass} rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card sm:p-8`}
      aria-labelledby="form-heading"
    >
      <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-auditori-dark">
        Semua 8 soal selesai!
      </span>

      <h1
        id="form-heading"
        className="mt-3 text-xl font-extrabold leading-snug text-navy sm:text-2xl"
      >
        Satu langkah lagi sebelum lihat hasilmu
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
        Isi nama dan email dulu agar kami bisa menyapamu di halaman hasil.
      </p>

      <form noValidate onSubmit={onSubmit} className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="user-name"
            className="mb-1.5 block text-sm font-bold text-navy"
          >
            Nama
          </label>
          <input
            id="user-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Contoh: Raka Pratama"
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-slate-900 transition-all duration-200 placeholder:text-slate-400 focus:outline-none focus:ring-4 sm:text-base ${
              errors.name
                ? `${isShaking ? 'animate-shake ' : ''}border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-100`
                : 'border-slate-200 bg-white focus:border-navy focus:ring-navy/10'
            }`}
          />
          {errors.name && (
            <p
              id="name-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 sm:text-sm"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="user-email"
            className="mb-1.5 block text-sm font-bold text-navy"
          >
            Email
          </label>
          <input
            id="user-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Contoh: raka@kampus.ac.id"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`w-full rounded-xl border-2 px-4 py-3 text-sm text-slate-900 transition-all duration-200 placeholder:text-slate-400 focus:outline-none focus:ring-4 sm:text-base ${
              errors.email
                ? `${isShaking ? 'animate-shake ' : ''}border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-100`
                : 'border-slate-200 bg-white focus:border-navy focus:ring-navy/10'
            }`}
          />
          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 sm:text-sm"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-auditori"
            aria-hidden="true"
          />
          <p>
            Tenang, datamu tidak disimpan atau dikirim ke server mana pun. Semua
            isian hanya sementara dan hilang saat halaman dimuat ulang.
          </p>
        </div>

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="btn-secondary w-full sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali
          </button>

          <button type="submit" className="btn-cta w-full sm:w-auto">
            Lihat Hasil
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}