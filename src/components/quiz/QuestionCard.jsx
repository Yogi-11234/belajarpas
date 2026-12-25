import { useRef } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Check } from 'lucide-react';

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedValue,
  direction,
  warning,
  onSelect,
  onBack,
  onNext,
}) {
  const optionRefs = useRef([]);
  const isLastQuestion = questionNumber === totalQuestions;
  const slideClass =
    direction === 'backward'
      ? 'animate-slideInFromLeft'
      : 'animate-slideInFromRight';

  const handleOptionKeyDown = (event, index) => {
    const count = question.options.length;
    let nextIndex = null;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetOption = question.options[nextIndex];
      onSelect(targetOption.value);
      optionRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      key={question.id}
      className={`${slideClass} rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card sm:p-8`}
      aria-labelledby="question-heading"
    >
      <p className="text-xs font-bold uppercase tracking-wider text-navy/60 sm:text-sm">
        Soal {questionNumber}
      </p>

      <h1
        id="question-heading"
        className="mt-2 text-xl font-extrabold leading-snug text-navy sm:text-2xl"
      >
        {question.question}
      </h1>

      <div
        role="radiogroup"
        aria-labelledby="question-heading"
        className="mt-6 grid gap-3 sm:mt-7 sm:gap-3.5"
      >
        {question.options.map((option, idx) => {
          const isSelected = selectedValue === option.value;
          const isTabbable = selectedValue ? isSelected : idx === 0;

          return (
            <button
              key={option.value}
              ref={(el) => {
                optionRefs.current[idx] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isTabbable ? 0 : -1}
              onClick={() => onSelect(option.value)}
              onKeyDown={(event) => handleOptionKeyDown(event, idx)}
              className={`group flex w-full items-center justify-between gap-4 rounded-2xl border-2 px-4 py-4 text-left transition-all duration-200 active:scale-[0.985] sm:px-5 sm:py-4 ${
                isSelected
                  ? 'scale-[1.015] border-navy bg-navy-soft text-navy shadow-soft'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span className="text-sm font-semibold leading-snug sm:text-base">
                {option.label}
              </span>

              <span
                aria-hidden="true"
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200 ${
                  isSelected
                    ? 'border-navy bg-accent text-navy'
                    : 'border-slate-300 bg-white group-hover:border-slate-400'
                }`}
              >
                {isSelected && (
                  <Check className="h-3.5 w-3.5 animate-popIn stroke-[3]" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {warning && (
        <div
          role="alert"
          className="mt-5 flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900 sm:text-sm"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
          <span>{warning}</span>
        </div>
      )}

      <div className="mt-7 flex flex-col-reverse gap-3 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="btn-secondary w-full sm:w-auto"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali
        </button>

        <button
          type="button"
          onClick={onNext}
          className="btn-cta w-full sm:w-auto"
        >
          {isLastQuestion ? 'Lanjut ke Form' : 'Lanjut'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}