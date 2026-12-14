import { Language, VisualBlock } from '../types/game';

interface PuzzleVisualProps {
  visual: VisualBlock;
  language: Language;
}

const COLOR_MAP = {
  teal: 'bg-teal-50 border-teal-200 text-teal-900',
  amber: 'bg-amber-50 border-amber-300 text-amber-900',
  rose: 'bg-rose-50 border-rose-200 text-rose-900',
  indigo: 'bg-indigo-50 border-indigo-200 text-indigo-900',
  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  slate: 'bg-slate-100 border-slate-300 text-slate-800',
};

export function PuzzleVisual({ visual, language }: PuzzleVisualProps) {
  if (visual.kind === 'sequence') {
    return (
      <div
        data-testid="puzzle-visual"
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 rounded-2xl bg-slate-50 p-4"
      >
        {visual.items.map((item, index) => {
          const tone = item.color ? COLOR_MAP[item.color] : COLOR_MAP.slate;
          return (
            <div
              key={index}
              className={`flex h-14 min-w-14 items-center justify-center rounded-xl border-2 px-3 text-2xl sm:text-3xl font-bold tabular-nums ${
                item.missing
                  ? 'border-dashed border-amber-500 bg-amber-50 text-amber-700'
                  : tone
              }`}
            >
              <span>{item.symbol}</span>
            </div>
          );
        })}
      </div>
    );
  }

  if (visual.kind === 'steps') {
    return (
      <div
        data-testid="puzzle-visual"
        className="grid gap-2.5 rounded-2xl bg-slate-50 p-4"
      >
        {visual.steps.map((step, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-2xs"
          >
            <span className="text-xl shrink-0" aria-hidden="true">
              {step.icon}
            </span>
            <span className="text-sm sm:text-base font-bold text-slate-800">
              {step.text[language]}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (visual.kind === 'condition') {
    return (
      <div
        data-testid="puzzle-visual"
        className="space-y-2.5 rounded-2xl bg-slate-50 p-4"
      >
        <div className="rounded-xl bg-sky-100/80 px-4 py-2.5 text-sm sm:text-base font-bold text-sky-950">
          {visual.inputState[language]}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-bold text-slate-800 shadow-2xs">
            <div className="text-xs font-semibold text-teal-700 mb-0.5">
              {visual.conditionLabel[language]}
            </div>
            <div>{visual.thenLabel[language]}</div>
          </div>
          {visual.elseLabel && (
            <div className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-bold text-slate-700 shadow-2xs">
              {visual.elseLabel[language]}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (visual.kind === 'cipher') {
    return (
      <div
        data-testid="puzzle-visual"
        className="space-y-3 rounded-2xl bg-slate-50 p-4"
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          {visual.pairs.map((pair, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-base font-bold text-slate-800 tabular-nums shadow-2xs"
            >
              <span className="text-teal-700">{pair.code}</span>
              <span aria-hidden="true" className="text-slate-400">
                =
              </span>
              <span className="text-slate-900">{pair.meaning}</span>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-amber-100/80 px-4 py-2.5 text-center font-display text-xl font-bold tracking-wider text-amber-950 tabular-nums">
          {visual.targetCode}
        </div>
      </div>
    );
  }

  return null;
}
