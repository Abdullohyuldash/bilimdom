import { useEffect, useState } from 'react';
import { Check, Play, X } from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { I18N } from '../data/i18n';
import { Grade, Language, Question } from '../types/game';
import { PuzzleVisual } from './PuzzleVisual';

interface QuestionBankModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
  onSelectQuestion: (question: Question) => void;
}

const GRADES: Grade[] = [1, 2, 3, 4];
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuestionBankModal({
  open,
  language,
  onClose,
  onSelectQuestion,
}: QuestionBankModalProps) {
  const [gradeFilter, setGradeFilter] = useState<Grade | 'all'>('all');
  const t = I18N[language];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const filteredQuestions =
    gradeFilter === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.grade === gradeFilter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="question-bank-title"
      data-testid="question-bank-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2
              id="question-bank-title"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900"
            >
              {t.questionBank.modalTitle}
            </h2>
            <span className="text-sm font-bold text-teal-700">
              {t.questionBank.totalBadge(QUESTIONS.length)}
            </span>
          </div>

          <button
            type="button"
            data-testid="close-question-bank-btn"
            onClick={onClose}
            aria-label={t.questionBank.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Grade Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3 sm:px-7">
          <button
            type="button"
            data-testid="bank-filter-all"
            onClick={() => setGradeFilter('all')}
            className={`rounded-xl px-3.5 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 ${
              gradeFilter === 'all'
                ? 'bg-teal-600 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {QUESTIONS.length}
          </button>

          {GRADES.map((g) => {
            const count = QUESTIONS.filter((q) => q.grade === g).length;
            const active = gradeFilter === g;
            return (
              <button
                key={g}
                type="button"
                data-testid={`bank-filter-grade-${g}`}
                onClick={() => setGradeFilter(g)}
                className={`rounded-xl px-3.5 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 ${
                  active
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {t.gradeScreen.gradeLabel(g)} ({count})
              </button>
            );
          })}
        </div>

        {/* Scrollable Question List */}
        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-7 sm:py-5 space-y-4">
          {filteredQuestions.map((q, index) => (
            <article
              key={q.id}
              data-testid={`bank-item-${q.id}`}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-teal-700">
                    {index + 1}. {t.gradeScreen.gradeLabel(q.grade)}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {q.prompt[language]}
                  </h3>
                </div>

                <button
                  type="button"
                  data-testid={`bank-play-${q.id}`}
                  onClick={() => onSelectQuestion(q)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-teal-600 whitespace-nowrap"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.questionBank.tryThisQuestion}</span>
                </button>
              </div>

              {q.visual && <PuzzleVisual visual={q.visual} language={language} />}

              <div className="grid gap-2 sm:grid-cols-3">
                {q.options[language].map((opt, optIdx) => {
                  const isCorrect = optIdx === q.correctIndex;
                  return (
                    <div
                      key={optIdx}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-300'
                          : 'bg-white text-slate-700 border border-slate-200'
                      }`}
                    >
                      <span className="text-xs font-bold opacity-70">
                        {OPTION_LETTERS[optIdx]}.
                      </span>
                      <span className="flex-1 leading-snug">{opt}</span>
                      {isCorrect && (
                        <Check
                          className="h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
