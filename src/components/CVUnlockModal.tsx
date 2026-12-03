import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { CVSectionItem, Ingredient } from '../data/cvAndDishes';
import { IngredientIcon } from './DishIllustrations';

interface CVUnlockModalProps {
  ingredient: Ingredient;
  section: CVSectionItem;
  unlockedCount: number;
  totalCount: number;
  onContinue: () => void;
}

export const CVUnlockModal: React.FC<CVUnlockModalProps> = ({
  ingredient,
  section,
  unlockedCount,
  totalCount,
  onContinue,
}) => {
  const isFinal = unlockedCount >= totalCount;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1A17]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unlock-cv-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 10 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl bg-white border-2 border-[#1E9E5A] rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Top bar with back button in corner */}
        <div className="px-6 py-4 bg-[#F0FBF4] border-b border-[#CBEFD8] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBEFD8] hover:bg-[#E3F7EB] text-xs font-semibold text-[#166534] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại bếp</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-bold text-[#1E9E5A] tabular-nums">
            <CheckCircle2 className="w-4 h-4" />
            <span>Mảnh ghép CV {unlockedCount}/{totalCount}</span>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          {/* Ingredient feedback header */}
          <div className="flex items-center gap-4 pb-5 border-b border-[#F1EBE0]">
            <IngredientIcon iconKey={ingredient.iconKey} className="w-14 h-14 text-3xl shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#1E9E5A] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F5A623]" />
                <span>Chính xác! Đã thêm {ingredient.name} vào món ăn</span>
              </p>
              <h2
                id="unlock-cv-title"
                className="mt-1 text-2xl font-bold text-[#1F1A17]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                0{section.order}. {section.title}
              </h2>
              {section.highlightStat && (
                <p className="mt-0.5 text-xs font-semibold text-[#E03C31] tabular-nums">
                  {section.kicker} · {section.highlightStat}
                </p>
              )}
            </div>
          </div>

          {/* Unlocked CV Content */}
          <div className="mt-5 space-y-4">
            <p className="text-sm sm:text-base text-[#3D3630] leading-relaxed font-medium">
              {section.summary}
            </p>

            <div className="grid grid-cols-1 gap-3 max-h-[42vh] overflow-y-auto pr-1">
              {section.details.map((block, idx) => (
                <div
                  key={idx}
                  className="bg-[#FFFDF7] border border-[#EFE7D6] rounded-2xl p-4"
                >
                  {block.label && (
                    <p className="text-xs font-bold text-[#E03C31] mb-1.5">{block.label}</p>
                  )}
                  <ul className="space-y-1.5 text-sm text-[#1F1A17]">
                    {block.items.map((item, i) => (
                      <li key={i} className="leading-relaxed flex items-start gap-2">
                        <span className="text-[#1E9E5A] font-bold mt-0.5" aria-hidden="true">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end">
            <button
              type="button"
              onClick={onContinue}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#1E9E5A] hover:bg-[#15803D] text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shadow-sm"
            >
              {isFinal ? 'Hoàn thành món ăn ngay!' : 'Tiếp tục nấu món'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
