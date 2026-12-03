import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Ingredient, PenaltyChallenge } from '../data/cvAndDishes';
import { FunnyReactionIcon } from './DishIllustrations';
import { kitchenAudio } from '../utils/sound';

interface PenaltyOverlayProps {
  wrongIngredient: Ingredient;
  challenge: PenaltyChallenge;
  onCompletePenalty: () => void;
}

export const PenaltyOverlay: React.FC<PenaltyOverlayProps> = ({
  wrongIngredient,
  challenge,
  onCompletePenalty,
}) => {
  const [taps, setTaps] = useState(0);

  const handleTap = () => {
    const next = taps + 1;
    kitchenAudio.playTap();
    setTaps(next);
    if (next >= challenge.requiredTaps) {
      setTimeout(() => {
        onCompletePenalty();
      }, 180);
    }
  };

  const progressPct = Math.min(100, Math.round((taps / challenge.requiredTaps) * 100));

  const challengeEmoji: Record<PenaltyChallenge['iconKey'], string> = {
    fan: '💨',
    soap: '🫧',
    mic: '🎤',
    whisk: '🥄',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1A17]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="penalty-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -1.5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-white border-2 border-[#E03C31] rounded-3xl p-6 shadow-2xl"
      >
        <div className="flex items-start gap-4">
          <FunnyReactionIcon type={wrongIngredient.funnyIconKey} />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#E03C31]">
              Pick nhầm nguyên liệu · {wrongIngredient.name}
            </p>
            <h3
              id="penalty-title"
              className="mt-1 text-xl font-bold text-[#1F1A17]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {wrongIngredient.funnyReactionTitle || 'Ối, nhầm vị rồi!'}
            </h3>
            <p className="mt-1.5 text-sm text-[#4A433B] leading-relaxed">
              {wrongIngredient.funnyReactionText}
            </p>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-[#F1EBE0]">
          <div className="flex items-center gap-2.5 text-sm font-bold text-[#1F1A17]">
            <span className="text-lg" aria-hidden="true">
              {challengeEmoji[challenge.iconKey]}
            </span>
            <span>Hình phạt vui: {challenge.title}</span>
          </div>
          <p className="mt-1.5 text-sm text-[#4A433B] leading-relaxed">{challenge.instruction}</p>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4A433B] mb-1.5 tabular-nums">
              <span>Tiến độ khắc phục</span>
              <span>
                {taps}/{challenge.requiredTaps} {challenge.progressVerb}
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-[#F5EFE6] overflow-hidden">
              <div
                className="h-full bg-[#F5A623] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleTap}
            className="mt-4 w-full py-3 px-4 rounded-xl bg-[#E03C31] hover:bg-[#C82E24] active:scale-[0.98] text-white font-bold text-sm transition-all cursor-pointer whitespace-nowrap shadow-sm"
          >
            {taps >= challenge.requiredTaps
              ? 'Xong rồi! Quay lại bếp...'
              : `${challenge.buttonLabel} (${taps}/${challenge.requiredTaps})`}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
