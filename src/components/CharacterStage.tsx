import { useEffect, useRef, useState } from 'react';
import { CharacterMood } from '../types/game';
import { CharacterSceneHandle, mountUzbekCharacterScene } from '../three/uzbekCharacter';

interface CharacterStageProps {
  mood: CharacterMood;
  characterName: string;
  speechText: string;
}

export function CharacterStage({ mood, characterName, speechText }: CharacterStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<CharacterSceneHandle | null>(null);
  const moodRef = useRef<CharacterMood>(mood);
  const [webglError, setWebglError] = useState(false);

  moodRef.current = mood;

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    try {
      const handle = mountUzbekCharacterScene(el, moodRef.current);
      handleRef.current = handle;
      return () => {
        handle.dispose();
        handleRef.current = null;
      };
    } catch {
      setWebglError(true);
    }
  }, []);

  useEffect(() => {
    handleRef.current?.setMood(mood);
  }, [mood]);

  const captionColor =
    mood === 'happy'
      ? 'text-emerald-800 bg-emerald-50/90'
      : mood === 'encouraging'
        ? 'text-amber-900 bg-amber-50/90'
        : 'text-slate-700 bg-white/90';

  return (
    <aside
      aria-label={characterName}
      data-testid="character-stage"
      data-mood={mood}
      className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F2F7FD] h-[220px] sm:h-[260px] lg:h-[340px]"
    >
      {/* Dedicated isolated WebGL canvas container */}
      <div className="relative flex-1 min-h-0 overflow-hidden">
        {webglError ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
            <div className="text-5xl" aria-hidden="true">
              🧢
            </div>
          </div>
        ) : (
          <div
            ref={mountRef}
            data-testid="character-canvas-mount"
            className="h-full w-full cursor-pointer"
          />
        )}
      </div>

      {/* Minimal 1-line reaction caption */}
      <div className="relative z-10 px-3 pb-3">
        <p
          data-testid="character-speech"
          className={`rounded-xl px-3 py-2 text-center text-xs sm:text-sm font-bold leading-snug transition-colors duration-200 ${captionColor}`}
        >
          {speechText}
        </p>
      </div>
    </aside>
  );
}
