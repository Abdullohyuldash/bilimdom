import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  HeartHandshake,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CharacterStage } from './components/CharacterStage';
import { ConfettiBurst } from './components/ConfettiBurst';
import { PuzzleVisual } from './components/PuzzleVisual';
import { QuestionBankModal } from './components/QuestionBankModal';
import { I18N, LANGUAGE_OPTIONS } from './data/i18n';
import {
  GamePhase,
  Grade,
  Language,
  Question,
  QuestionResult,
  SeenQuestionMap,
} from './types/game';
import {
  createEmptySeenMap,
  deriveCharacterMood,
  evaluateAnswer,
  parseInitialStateFromUrl,
  pickMessageVariant,
  pickQuestionForGrade,
} from './utils/gameLogic';
import { playClickSound, playCorrectSound, playEncouragingSound } from './utils/sound';

const GRADES: Grade[] = [1, 2, 3, 4];
const AUTO_RETURN_SECONDS = 10;

const GRADE_ACCENTS: Record<Grade, string> = {
  1: 'border-teal-200 bg-teal-50/70 hover:bg-teal-50 hover:border-teal-500 text-teal-950',
  2: 'border-sky-200 bg-sky-50/70 hover:bg-sky-50 hover:border-sky-500 text-sky-950',
  3: 'border-amber-200 bg-amber-50/70 hover:bg-amber-50 hover:border-amber-500 text-amber-950',
  4: 'border-indigo-200 bg-indigo-50/70 hover:bg-indigo-50 hover:border-indigo-500 text-indigo-950',
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function App() {
  const initialUrlState = useMemo(
    () =>
      parseInitialStateFromUrl(
        typeof window !== 'undefined' ? window.location.search : '',
      ),
    [],
  );

  const [language, setLanguage] = useState<Language>(initialUrlState.language);
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(
    initialUrlState.autostart ? initialUrlState.grade : null,
  );
  const [phase, setPhase] = useState<GamePhase>(
    initialUrlState.autostart ? 'question' : 'language',
  );
  const [seenMap, setSeenMap] = useState<SeenQuestionMap>(() => createEmptySeenMap());
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(() => {
    if (initialUrlState.autostart) {
      return pickQuestionForGrade(initialUrlState.grade, createEmptySeenMap()).question;
    }
    return null;
  });
  const [result, setResult] = useState<QuestionResult | null>(null);
  const [roundCounter, setRoundCounter] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoReturnLeft, setAutoReturnLeft] = useState<number | null>(null);
  const [isBankOpen, setIsBankOpen] = useState(false);

  const t = I18N[language];
  const mood = deriveCharacterMood(phase, result);

  const speechText = useMemo(() => {
    const lines = t.characterSpeech[mood];
    return pickMessageVariant(lines, roundCounter);
  }, [t, mood, roundCounter]);

  const handleRestartToLanguage = useCallback(() => {
    setAutoReturnLeft(null);
    setResult(null);
    setCurrentQuestion(null);
    setSelectedGrade(null);
    setPhase('language');
    setRoundCounter((c) => c + 1);
  }, []);

  useEffect(() => {
    if (phase !== 'result') {
      setAutoReturnLeft(null);
      return;
    }
    setAutoReturnLeft(AUTO_RETURN_SECONDS);
  }, [phase]);

  useEffect(() => {
    if (autoReturnLeft === null) return;
    if (autoReturnLeft <= 0) {
      handleRestartToLanguage();
      return;
    }
    const timer = window.setTimeout(() => {
      setAutoReturnLeft((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [autoReturnLeft, handleRestartToLanguage]);

  const handleSelectLanguage = (nextLang: Language) => {
    playClickSound(soundEnabled);
    setLanguage(nextLang);
    setResult(null);
    setCurrentQuestion(null);
    setPhase('grade');
    setRoundCounter((c) => c + 1);
  };

  const handleSelectGrade = (grade: Grade) => {
    playClickSound(soundEnabled);
    const { question, nextSeenMap } = pickQuestionForGrade(grade, seenMap);
    setSelectedGrade(grade);
    setSeenMap(nextSeenMap);
    setCurrentQuestion(question);
    setResult(null);
    setPhase('question');
    setRoundCounter((c) => c + 1);
  };

  const handleSelectAnswer = (optionIndex: number) => {
    if (!currentQuestion || phase !== 'question') return;
    const evalResult = evaluateAnswer(currentQuestion, optionIndex);
    setResult(evalResult);
    setPhase('result');
    setRoundCounter((c) => c + 1);

    if (evalResult.isCorrect) {
      playCorrectSound(soundEnabled);
    } else {
      playEncouragingSound(soundEnabled);
    }
  };

  const handleSelectQuestionFromBank = (question: Question) => {
    playClickSound(soundEnabled);
    setSelectedGrade(question.grade);
    setCurrentQuestion(question);
    setResult(null);
    setPhase('question');
    setIsBankOpen(false);
    setRoundCounter((c) => c + 1);
  };

  const resultTitle = result
    ? pickMessageVariant(
        result.isCorrect ? t.resultScreen.correctTitles : t.resultScreen.incorrectTitles,
        roundCounter,
      )
    : '';

  return (
    <div
      data-testid="app-shell"
      data-phase={phase}
      data-lang={language}
      className="min-h-screen bg-[#F6F8FC] text-[#162032] flex flex-col"
    >
      {/* Minimal Header */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-8">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              handleRestartToLanguage();
            }}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-teal-700 whitespace-nowrap hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-600 rounded-lg"
          >
            {t.appName}
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              data-testid="open-question-bank-btn"
              onClick={() => {
                playClickSound(soundEnabled);
                setIsBankOpen(true);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              <BookOpen className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>{t.questionBank.openButton}</span>
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-label={soundEnabled ? t.soundOn : t.soundOff}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              {soundEnabled ? (
                <Volume2 className="h-5 w-5 text-teal-700" aria-hidden="true" />
              ) : (
                <VolumeX className="h-5 w-5 text-slate-400" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content: Primary Question/Selection Card + Fixed-Position 3D Companion */}
      <main className="mx-auto flex-1 w-full max-w-5xl px-4 py-6 sm:px-8 sm:py-8">
        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Compact Character Companion (Top-aligned & sticky so it never shifts up/down) */}
          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <CharacterStage
              mood={mood}
              characterName={t.characterName}
              speechText={speechText}
            />
          </div>

          {/* Primary Interactive Panel */}
          <section className="relative lg:col-span-8 flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-9 shadow-sm">
            <ConfettiBurst active={phase === 'result' && Boolean(result?.isCorrect)} />

            <div>
              {/* PHASE 1: LANGUAGE SELECTION */}
              {phase === 'language' && (
                <div data-testid="screen-language" className="space-y-6">
                  <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    {t.languageScreen.title}
                  </h1>

                  <div className="grid gap-3.5 sm:grid-cols-3">
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        data-testid={`lang-btn-${opt.code}`}
                        onClick={() => handleSelectLanguage(opt.code)}
                        className="flex items-center justify-center rounded-2xl border-2 border-slate-200 bg-slate-50/70 px-5 py-6 text-center font-display text-xl sm:text-2xl font-bold text-slate-900 transition-all duration-150 hover:-translate-y-0.5 hover:border-teal-500 hover:bg-teal-50/60 focus-visible:outline-2 focus-visible:outline-teal-600 min-h-[88px]"
                      >
                        {opt.nativeName}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* PHASE 2: GRADE SELECTION */}
              {phase === 'grade' && (
                <div data-testid="screen-grade" className="space-y-6">
                  <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    {t.gradeScreen.title}
                  </h1>

                  <div className="grid grid-cols-2 gap-3.5">
                    {GRADES.map((grade) => (
                      <button
                        key={grade}
                        type="button"
                        data-testid={`grade-btn-${grade}`}
                        onClick={() => handleSelectGrade(grade)}
                        className={`flex items-center justify-center rounded-2xl border-2 px-5 py-7 text-center font-display text-2xl sm:text-3xl font-bold transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-teal-600 min-h-[104px] ${GRADE_ACCENTS[grade]}`}
                      >
                        {t.gradeScreen.gradeLabel(grade)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* PHASE 3: SINGLE QUESTION */}
              {phase === 'question' && currentQuestion && selectedGrade && (
                <div data-testid="screen-question" className="space-y-5">
                  <div className="text-sm font-bold text-teal-700">
                    {t.questionScreen.gradeHeader(selectedGrade)}
                  </div>

                  <h1 className="font-display text-xl sm:text-2xl font-bold leading-snug text-slate-900 text-balance">
                    {currentQuestion.prompt[language]}
                  </h1>

                  {currentQuestion.visual && (
                    <PuzzleVisual visual={currentQuestion.visual} language={language} />
                  )}

                  <div className="grid gap-3 pt-1">
                    {currentQuestion.options[language].map((optionText, idx) => (
                      <button
                        key={idx}
                        type="button"
                        data-testid={`option-btn-${idx}`}
                        onClick={() => handleSelectAnswer(idx)}
                        className="flex items-center gap-4 rounded-2xl border-2 border-slate-200 bg-slate-50/70 px-5 py-4 text-left text-base sm:text-lg font-bold text-slate-900 transition-all duration-150 hover:-translate-y-0.5 hover:border-teal-500 hover:bg-teal-50/60 focus-visible:outline-2 focus-visible:outline-teal-600 min-h-[58px]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 font-display text-sm font-bold text-teal-700">
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="leading-snug">{optionText}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* PHASE 4: RESULT & FEEDBACK */}
              {phase === 'result' && currentQuestion && result && (
                <div
                  data-testid="screen-result"
                  data-correct={result.isCorrect ? 'true' : 'false'}
                  className="relative z-10 space-y-4"
                >
                  <div
                    className={`rounded-2xl border-2 p-5 sm:p-6 ${
                      result.isCorrect
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : 'border-amber-300 bg-amber-50 text-amber-950'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      {result.isCorrect ? (
                        <CheckCircle2
                          className="h-7 w-7 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <HeartHandshake
                          className="h-7 w-7 text-amber-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="font-display text-sm font-bold tracking-wider">
                        {result.isCorrect
                          ? t.resultScreen.correctBadge
                          : t.resultScreen.incorrectBadge}
                      </span>
                    </div>

                    <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-balance">
                      {resultTitle}
                    </h1>
                  </div>

                  <p className="rounded-2xl bg-slate-50 px-5 py-4 text-sm sm:text-base font-semibold text-slate-700 leading-relaxed">
                    {result.explanation[language]}
                  </p>
                </div>
              )}
            </div>

            {/* Clean Action Footer */}
            {(phase === 'grade' || phase === 'question' || phase === 'result') && (
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                {phase === 'grade' && (
                  <button
                    type="button"
                    data-testid="back-to-lang-btn"
                    onClick={() => {
                      playClickSound(soundEnabled);
                      handleRestartToLanguage();
                    }}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-600"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{t.gradeScreen.backToLanguage}</span>
                  </button>
                )}

                {phase === 'question' && (
                  <button
                    type="button"
                    data-testid="change-grade-btn"
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setCurrentQuestion(null);
                      setPhase('grade');
                    }}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-600"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{t.questionScreen.changeGrade}</span>
                  </button>
                )}

                {phase === 'result' && (
                  <div className="flex w-full items-center justify-between gap-3">
                    <button
                      type="button"
                      data-testid="restart-btn"
                      onClick={() => {
                        playClickSound(soundEnabled);
                        handleRestartToLanguage();
                      }}
                      className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-teal-600 px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-teal-600 whitespace-nowrap"
                    >
                      <RotateCcw className="h-5 w-5" aria-hidden="true" />
                      <span>{t.resultScreen.restartButton}</span>
                    </button>

                    {autoReturnLeft !== null && (
                      <span className="text-sm font-bold text-slate-400 tabular-nums">
                        {t.resultScreen.autoReturnHint(autoReturnLeft)}
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </main>

      <QuestionBankModal
        open={isBankOpen}
        language={language}
        onClose={() => setIsBankOpen(false)}
        onSelectQuestion={handleSelectQuestionFromBank}
      />
    </div>
  );
}
