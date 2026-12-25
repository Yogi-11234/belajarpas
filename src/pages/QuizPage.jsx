import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/quiz/ProgressBar.jsx';
import QuestionCard from '../components/quiz/QuestionCard.jsx';
import QuizHeader from '../components/quiz/QuizHeader.jsx';
import ResultCard from '../components/quiz/ResultCard.jsx';
import UserFormCard from '../components/quiz/UserFormCard.jsx';
import { QUESTIONS, TOTAL_QUESTIONS } from '../data/questions.js';
import { calculateResult } from '../utils/scoring.js';
import { validateUserForm } from '../utils/validation.js';

function createEmptyAnswers() {
  return Array(TOTAL_QUESTIONS).fill(null);
}

export default function QuizPage() {
  const navigate = useNavigate();

  // State sementara murni di React state (tanpa backend / localStorage / sessionStorage)
  const [stage, setStage] = useState('quiz'); // 'quiz' | 'form' | 'result'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(createEmptyAnswers);
  const [direction, setDirection] = useState('forward');
  const [warning, setWarning] = useState('');

  const [formInput, setFormInput] = useState({ name: '', email: '' });
  const [formErrors, setFormErrors] = useState({});
  const [shakeKey, setShakeKey] = useState(0);
  const [user, setUser] = useState({ name: '', email: '' });

  const currentQuestion = QUESTIONS[currentIndex];
  const currentAnswer = answers[currentIndex];

  const quizResult = useMemo(() => {
    if (stage !== 'result') {
      return null;
    }
    return calculateResult(answers);
  }, [stage, answers]);

  const stageLabel =
    stage === 'quiz'
      ? `Kuis ${currentIndex + 1}/${TOTAL_QUESTIONS}`
      : stage === 'form'
        ? 'Isi Data'
        : 'Hasil Kuis';

  const scrollTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  const handleSelectOption = (value) => {
    setAnswers((prev) => {
      const updated = [...prev];
      // Menggantikan jawaban pada indeks pertanyaan ini (tidak menambah skor)
      updated[currentIndex] = value;
      return updated;
    });
    if (warning) {
      setWarning('');
    }
  };

  const handleNextQuestion = () => {
    if (!answers[currentIndex]) {
      setWarning('Pilih salah satu jawaban dulu sebelum lanjut, ya.');
      return;
    }

    setWarning('');
    setDirection('forward');

    if (currentIndex < TOTAL_QUESTIONS - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setStage('form');
    }
    scrollTop();
  };

  const handleBackQuestion = () => {
    setWarning('');

    if (currentIndex === 0) {
      navigate('/');
      return;
    }

    setDirection('backward');
    setCurrentIndex((prev) => prev - 1);
    scrollTop();
  };

  const handleNameChange = (value) => {
    setFormInput((prev) => ({ ...prev, name: value }));
    if (formErrors.name) {
      setFormErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handleEmailChange = (value) => {
    setFormInput((prev) => ({ ...prev, email: value }));
    if (formErrors.email) {
      setFormErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handleBackFromForm = () => {
    setDirection('backward');
    setCurrentIndex(TOTAL_QUESTIONS - 1);
    setStage('quiz');
    scrollTop();
  };

  const handleSubmitForm = (event) => {
    event.preventDefault();
    const validation = validateUserForm(formInput);

    if (!validation.isValid) {
      setFormErrors(validation.errors);
      setShakeKey((prev) => prev + 1);
      return;
    }

    setFormErrors({});
    setUser(validation.cleanedUser);
    setFormInput(validation.cleanedUser);
    setDirection('forward');
    setStage('result');
    scrollTop();
  };

  const handleRestart = () => {
    setAnswers(createEmptyAnswers());
    setUser({ name: '', email: '' });
    setFormInput({ name: '', email: '' });
    setFormErrors({});
    setShakeKey(0);
    setWarning('');
    setCurrentIndex(0);
    setDirection('backward');
    setStage('quiz');
    scrollTop();
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <QuizHeader stageLabel={stageLabel} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        {stage === 'quiz' && (
          <div className="space-y-6">
            <ProgressBar current={currentIndex + 1} total={TOTAL_QUESTIONS} />
            <QuestionCard
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              totalQuestions={TOTAL_QUESTIONS}
              selectedValue={currentAnswer}
              direction={direction}
              warning={warning}
              onSelect={handleSelectOption}
              onBack={handleBackQuestion}
              onNext={handleNextQuestion}
            />
          </div>
        )}

        {stage === 'form' && (
          <UserFormCard
            name={formInput.name}
            email={formInput.email}
            errors={formErrors}
            shakeKey={shakeKey}
            direction={direction}
            onNameChange={handleNameChange}
            onEmailChange={handleEmailChange}
            onBack={handleBackFromForm}
            onSubmit={handleSubmitForm}
          />
        )}

        {stage === 'result' && quizResult && (
          <ResultCard
            user={user}
            result={quizResult}
            onRestart={handleRestart}
          />
        )}
      </main>
    </div>
  );
}