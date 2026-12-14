import type { CSSProperties } from 'react';

interface ConfettiBurstProps {
  active: boolean;
}

const CONFETTI_PIECES = [
  { left: '8%', delay: '0ms', color: '#0D9488', txMid: '-16px', txEnd: '-28px', shape: 'rect' },
  { left: '16%', delay: '90ms', color: '#F59E0B', txMid: '18px', txEnd: '36px', shape: 'circle' },
  { left: '25%', delay: '40ms', color: '#10B981', txMid: '-12px', txEnd: '-22px', shape: 'rect' },
  { left: '34%', delay: '140ms', color: '#0EA5E9', txMid: '14px', txEnd: '28px', shape: 'circle' },
  { left: '43%', delay: '20ms', color: '#F97316', txMid: '-10px', txEnd: '-18px', shape: 'rect' },
  { left: '52%', delay: '110ms', color: '#FBBF24', txMid: '16px', txEnd: '30px', shape: 'circle' },
  { left: '61%', delay: '60ms', color: '#14B8A6', txMid: '-14px', txEnd: '-26px', shape: 'rect' },
  { left: '70%', delay: '150ms', color: '#EC4899', txMid: '12px', txEnd: '24px', shape: 'circle' },
  { left: '79%', delay: '30ms', color: '#6366F1', txMid: '-18px', txEnd: '-32px', shape: 'rect' },
  { left: '88%', delay: '120ms', color: '#10B981', txMid: '10px', txEnd: '20px', shape: 'circle' },
  { left: '22%', delay: '220ms', color: '#F59E0B', txMid: '8px', txEnd: '18px', shape: 'rect' },
  { left: '48%', delay: '240ms', color: '#0EA5E9', txMid: '-12px', txEnd: '-24px', shape: 'circle' },
  { left: '74%', delay: '200ms', color: '#F97316', txMid: '14px', txEnd: '26px', shape: 'rect' },
  { left: '92%', delay: '80ms', color: '#0D9488', txMid: '-16px', txEnd: '-28px', shape: 'circle' },
];

export function ConfettiBurst({ active }: ConfettiBurstProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="confetti-burst"
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-80 overflow-hidden"
    >
      {CONFETTI_PIECES.map((piece, idx) => {
        const style = {
          left: piece.left,
          animationDelay: piece.delay,
          backgroundColor: piece.color,
          '--tx-mid': piece.txMid,
          '--tx-end': piece.txEnd,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className={`animate-confetti absolute top-2 block ${
              piece.shape === 'circle' ? 'h-3 w-3 rounded-full' : 'h-3.5 w-2.5 rounded-sm'
            }`}
          />
        );
      })}
    </div>
  );
}
