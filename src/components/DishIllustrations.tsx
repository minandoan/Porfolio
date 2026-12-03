import React from 'react';
import { Dish } from '../data/cvAndDishes';

export const DishCardIllustration: React.FC<{ dishId: Dish['id']; className?: string }> = ({
  dishId,
  className = 'w-full h-36',
}) => {
  switch (dishId) {
    case 'pho-bo':
      return (
        <svg viewBox="0 0 220 140" className={className} fill="none" aria-hidden="true">
          <rect width="220" height="140" rx="14" fill="#FFF4E0" />
          <ellipse cx="110" cy="112" rx="68" ry="13" fill="#F3DFC1" />
          {/* Ceramic bowl */}
          <path d="M52 66 C52 104 78 112 110 112 C142 112 168 104 168 66 Z" fill="#FFFFFF" stroke="#1F1A17" strokeWidth="2.5" />
          <path d="M62 84 C82 90 138 90 158 84" stroke="#1E9E5A" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
          {/* Broth */}
          <ellipse cx="110" cy="66" rx="58" ry="15" fill="#FACC15" stroke="#1F1A17" strokeWidth="2.5" />
          <ellipse cx="110" cy="67" rx="48" ry="10" fill="#E59A24" />
          {/* Noodles & Red Beef */}
          <path d="M74 66 Q90 59 106 66 Q122 72 142 64" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M82 71 Q100 64 118 71 Q132 74 146 69" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="94" cy="63" rx="14" ry="7" fill="#E03C31" stroke="#7F1D1D" strokeWidth="1.5" />
          <ellipse cx="122" cy="62" rx="12" ry="6" fill="#C83228" stroke="#7F1D1D" strokeWidth="1.5" />
          {/* Green onion & lime */}
          <circle cx="105" cy="59" r="3.2" fill="#1E9E5A" />
          <circle cx="116" cy="68" r="3" fill="#1E9E5A" />
          <circle cx="88" cy="70" r="2.8" fill="#1E9E5A" />
          <path d="M138 56 A10 10 0 0 1 152 64 L138 64 Z" fill="#84CC16" stroke="#365314" strokeWidth="1.5" />
          {/* Chopsticks */}
          <line x1="128" y1="30" x2="188" y2="54" stroke="#9A3412" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="133" y1="24" x2="192" y2="48" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
          {/* Steam */}
          <path d="M88 44 Q82 34 89 24" stroke="#E03C31" strokeWidth="2.4" strokeLinecap="round" className="animate-steam" />
          <path d="M110 40 Q116 30 109 20" stroke="#F5A623" strokeWidth="2.4" strokeLinecap="round" className="animate-steam" />
        </svg>
      );
    case 'banh-mi-chao':
      return (
        <svg viewBox="0 0 220 140" className={className} fill="none" aria-hidden="true">
          <rect width="220" height="140" rx="14" fill="#FFEFEA" />
          {/* Cast iron skillet */}
          <path d="M158 76 L195 72 L196 80 L158 84 Z" fill="#292524" stroke="#1F1A17" strokeWidth="2" />
          <ellipse cx="105" cy="82" rx="60" ry="34" fill="#292524" stroke="#1F1A17" strokeWidth="2.5" />
          <ellipse cx="105" cy="79" rx="52" ry="27" fill="#E03C31" />
          {/* Egg */}
          <path d="M84 68 C98 63 114 70 112 83 C110 92 92 96 80 88 C72 82 75 71 84 68 Z" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
          <circle cx="94" cy="79" r="9.5" fill="#FACC15" />
          {/* Pate & sausage */}
          <rect x="116" y="64" width="24" height="16" rx="5" fill="#B47B56" stroke="#5D3A29" strokeWidth="1.5" />
          <rect x="114" y="84" width="26" height="10" rx="5" transform="rotate(-10 114 84)" fill="#F97316" stroke="#9A3412" strokeWidth="1.5" />
          {/* Baguette */}
          <path d="M40 38 C56 26 98 26 112 38 C118 44 114 54 102 56 C78 60 54 58 40 50 C34 46 34 42 40 38 Z" fill="#F5A623" stroke="#1F1A17" strokeWidth="2.2" />
          <path d="M56 36 L64 46 M74 35 L82 45 M92 36 L98 46" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          {/* Fresh green herbs */}
          <circle cx="72" cy="74" r="3.5" fill="#22C55E" />
          <circle cx="108" cy="96" r="3.2" fill="#22C55E" />
        </svg>
      );
    case 'croissant':
      return (
        <svg viewBox="0 0 220 140" className={className} fill="none" aria-hidden="true">
          <rect width="220" height="140" rx="14" fill="#FEF7DC" />
          <ellipse cx="110" cy="108" rx="64" ry="14" fill="#FFFFFF" stroke="#1F1A17" strokeWidth="2.2" />
          <ellipse cx="110" cy="108" rx="48" ry="9" fill="#F0FBF4" />
          {/* Croissant body */}
          <path
            d="M52 86 C56 58 84 44 110 44 C136 44 164 58 168 86 C160 94 146 92 138 86 C130 92 120 94 110 94 C100 94 90 92 82 86 C74 92 60 94 52 86 Z"
            fill="#F59E0B"
            stroke="#1F1A17"
            strokeWidth="2.5"
          />
          <path d="M84 48 C78 62 78 76 82 86" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M136 48 C142 62 142 76 138 86" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M100 45 C98 62 98 78 100 92" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          <path d="M120 45 C122 62 122 78 120 92" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          {/* Butter curl + strawberry */}
          <circle cx="152" cy="98" r="9" fill="#FDE047" stroke="#A16207" strokeWidth="1.8" />
          <circle cx="64" cy="98" r="8" fill="#E03C31" stroke="#7F1D1D" strokeWidth="1.5" />
          <path d="M61 90 L64 86 L67 90" stroke="#1E9E5A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'pizza':
      return (
        <svg viewBox="0 0 220 140" className={className} fill="none" aria-hidden="true">
          <rect width="220" height="140" rx="14" fill="#EEFBF3" />
          {/* Wooden peel */}
          <rect x="155" y="66" width="44" height="12" rx="6" fill="#D99B58" stroke="#1F1A17" strokeWidth="2" />
          <circle cx="108" cy="72" r="48" fill="#F5A623" stroke="#1F1A17" strokeWidth="2.5" />
          <circle cx="108" cy="72" r="40" fill="#E03C31" />
          {/* Melted mozzarella patches */}
          <circle cx="94" cy="58" r="10" fill="#FFFFFF" />
          <circle cx="123" cy="62" r="11" fill="#FEF9C3" />
          <circle cx="108" cy="86" r="12" fill="#FFFFFF" />
          <circle cx="88" cy="80" r="8" fill="#FEF9C3" />
          <circle cx="126" cy="82" r="9" fill="#FFFFFF" />
          {/* Fresh basil leaves */}
          <ellipse cx="108" cy="69" rx="7.5" ry="4.2" transform="rotate(-25 108 69)" fill="#1E9E5A" stroke="#14532D" strokeWidth="1.2" />
          <ellipse cx="92" cy="74" rx="6.5" ry="3.8" transform="rotate(35 92 74)" fill="#22C55E" stroke="#14532D" strokeWidth="1.2" />
          <ellipse cx="122" cy="74" rx="6.5" ry="3.8" transform="rotate(-40 122 74)" fill="#1E9E5A" stroke="#14532D" strokeWidth="1.2" />
        </svg>
      );
  }
};

export const CookingStageIllustration: React.FC<{
  dish: Dish;
  progressCount: number;
  totalCount: number;
  feedbackState: 'idle' | 'success' | 'error';
}> = ({ dish, progressCount, totalCount, feedbackState }) => {
  const fillRatio = progressCount / totalCount;
  const stageAnim =
    feedbackState === 'success'
      ? 'animate-pot-bounce'
      : feedbackState === 'error'
      ? 'animate-pot-shake'
      : '';

  return (
    <div className={`relative flex flex-col items-center justify-center ${stageAnim}`}>
      <svg viewBox="0 0 280 212" className="w-full max-w-[300px] h-auto" fill="none" aria-hidden="true">
        {/* Stove countertop & burner ring */}
        <rect x="34" y="176" width="212" height="16" rx="8" fill="#E8E1D3" stroke="#1F1A17" strokeWidth="2.5" />
        <ellipse cx="140" cy="176" rx="74" ry="8" fill="#44403C" />

        {/* Live animated gas stove flames (red/orange/yellow) */}
        <g className="animate-flame">
          <path d="M90 176 C86 164 95 156 97 166 C99 158 106 162 103 176 Z" fill="#E03C31" />
          <path d="M93 176 C91 168 96 163 98 176 Z" fill="#FACC15" />

          <path d="M116 176 C112 162 121 153 124 164 C127 154 134 160 130 176 Z" fill="#F97316" />
          <path d="M120 176 C118 167 124 161 126 176 Z" fill="#FDE047" />

          <path d="M148 176 C144 161 153 153 156 164 C159 154 166 161 162 176 Z" fill="#F97316" />
          <path d="M152 176 C150 167 156 161 158 176 Z" fill="#FDE047" />

          <path d="M174 176 C170 164 179 156 182 166 C185 158 191 163 188 176 Z" fill="#E03C31" />
          <path d="M178 176 C176 168 182 163 184 176 Z" fill="#FACC15" />
        </g>

        {/* Rising steam wisps */}
        <g className="animate-steam">
          <path d="M100 50 Q92 33 102 18" stroke="#E03C31" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
          <path d="M140 42 Q149 24 138 10" stroke="#F5A623" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />
          <path d="M178 50 Q186 33 176 18" stroke="#1E9E5A" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
        </g>

        {dish.id === 'pho-bo' && (
          <g>
            {/* Handles */}
            <path d="M54 96 C38 96 38 118 54 118" stroke="#1F1A17" strokeWidth="4" strokeLinecap="round" />
            <path d="M226 96 C242 96 242 118 226 118" stroke="#1F1A17" strokeWidth="4" strokeLinecap="round" />
            {/* Pot body */}
            <path d="M58 84 H222 V146 C222 162 204 168 140 168 C76 168 58 162 58 146 Z" fill="#FFFFFF" stroke="#1F1A17" strokeWidth="3" />
            <path d="M66 122 H214" stroke="#E03C31" strokeWidth="4" opacity="0.85" />
            {/* Broth inside */}
            <ellipse cx="140" cy="84" rx="82" ry="19" fill="#FACC15" stroke="#1F1A17" strokeWidth="3" />
            <ellipse cx="140" cy="85" rx="70" ry="13" fill="#E59A24" />
            {/* Simmering bubbles */}
            <circle cx="110" cy="83" r="3" fill="#FEF08A" className="animate-bubble" />
            <circle cx="168" cy="85" r="2.5" fill="#FEF08A" className="animate-bubble" style={{ animationDelay: '0.5s' }} />
            <circle cx="142" cy="90" r="3" fill="#FEF08A" className="animate-bubble" style={{ animationDelay: '0.9s' }} />

            {/* Toppings inside pot */}
            {progressCount >= 1 && <path d="M96 86 Q116 78 136 87 Q156 93 180 84" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />}
            {progressCount >= 2 && <ellipse cx="122" cy="81" rx="16" ry="7" fill="#E03C31" stroke="#7F1D1D" strokeWidth="1.5" />}
            {progressCount >= 3 && <ellipse cx="160" cy="84" rx="14" ry="6" fill="#C83228" stroke="#7F1D1D" strokeWidth="1.5" />}
            {progressCount >= 4 && <circle cx="140" cy="78" r="5" fill="#92400E" />}
            {progressCount >= 5 && <ellipse cx="102" cy="88" rx="8" ry="4" fill="#FDE047" />}
            {progressCount >= 6 && (
              <>
                <circle cx="132" cy="88" r="3.8" fill="#1E9E5A" />
                <circle cx="152" cy="77" r="3.8" fill="#22C55E" />
              </>
            )}
            {progressCount >= 7 && <path d="M174 75 A11 11 0 0 1 188 84 L174 84 Z" fill="#84CC16" />}
          </g>
        )}

        {dish.id === 'banh-mi-chao' && (
          <g>
            {/* Skillet handle */}
            <path d="M210 112 L262 104 L264 116 L210 124 Z" fill="#E03C31" stroke="#1F1A17" strokeWidth="2.5" />
            {/* Cast iron skillet */}
            <ellipse cx="135" cy="122" rx="86" ry="42" fill="#292524" stroke="#1F1A17" strokeWidth="3" />
            <ellipse cx="135" cy="118" rx="74" ry="33" fill={progressCount >= 5 ? '#E03C31' : '#57534E'} />
            {/* Sizzling bubbles */}
            <circle cx="118" cy="134" r="3" fill="#FACC15" className="animate-bubble" />
            <circle cx="176" cy="112" r="2.8" fill="#FACC15" className="animate-bubble" style={{ animationDelay: '0.6s' }} />

            {progressCount >= 1 && (
              <path d="M84 94 C104 86 126 88 134 98 C130 108 106 110 84 104 Z" fill="#F5A623" stroke="#1F1A17" strokeWidth="2" />
            )}
            {progressCount >= 2 && (
              <>
                <path d="M112 108 C130 100 152 108 150 124 C146 136 124 138 110 128 C104 120 104 112 112 108 Z" fill="#FFFFFF" />
                <circle cx="128" cy="120" r="10.5" fill="#FACC15" />
              </>
            )}
            {progressCount >= 3 && <rect x="156" y="102" width="28" height="18" rx="6" fill="#B47B56" stroke="#5D3A29" strokeWidth="1.5" />}
            {progressCount >= 4 && <rect x="150" y="128" width="32" height="12" rx="6" transform="rotate(-8 150 128)" fill="#F97316" />}
            {progressCount >= 6 && (
              <>
                <circle cx="94" cy="128" r="6" fill="#22C55E" stroke="#14532D" strokeWidth="1.5" />
                <circle cx="104" cy="134" r="5" fill="#1E9E5A" stroke="#14532D" strokeWidth="1.5" />
              </>
            )}
            {progressCount >= 7 && (
              <>
                <circle cx="138" cy="108" r="2.8" fill="#FDE047" />
                <circle cx="166" cy="122" r="2.8" fill="#FDE047" />
              </>
            )}
          </g>
        )}

        {(dish.id === 'croissant' || dish.id === 'pizza') && (
          <g>
            {/* Bright vibrant oven */}
            <rect x="48" y="62" width="184" height="104" rx="18" fill="#FFFFFF" stroke="#1F1A17" strokeWidth="3" />
            <rect x="54" y="68" width="172" height="12" rx="6" fill="#E03C31" />
            <rect x="64" y="84" width="152" height="72" rx="12" fill="#292524" stroke="#1F1A17" strokeWidth="2.5" />
            <rect x="70" y="90" width="140" height="60" rx="8" fill="#451A03" />
            <ellipse cx="140" cy="144" rx="60" ry="6" fill="#FACC15" opacity={0.35 + fillRatio * 0.5} />
            {dish.id === 'croissant' ? (
              <g transform="translate(86, 98) scale(0.95)">
                <path
                  d="M12 42 C16 18 38 8 56 8 C74 8 96 18 100 42 C92 48 80 46 74 42 C68 46 62 48 56 48 C50 48 44 46 38 42 C32 46 20 48 12 42 Z"
                  fill={progressCount >= 6 ? '#F59E0B' : '#FEF08A'}
                  opacity={0.4 + fillRatio * 0.6}
                  stroke="#FACC15"
                  strokeWidth="2"
                />
              </g>
            ) : (
              <g>
                <ellipse cx="140" cy="126" rx="46" ry="16" fill="#F5A623" opacity={0.4 + fillRatio * 0.6} />
                {progressCount >= 2 && <ellipse cx="140" cy="125" rx="38" ry="12" fill="#E03C31" />}
                {progressCount >= 3 && (
                  <>
                    <circle cx="124" cy="122" r="6" fill="#FFFFFF" />
                    <circle cx="145" cy="126" r="7" fill="#FEF9C3" />
                    <circle cx="158" cy="120" r="5" fill="#FFFFFF" />
                  </>
                )}
                {progressCount >= 4 && (
                  <>
                    <ellipse cx="136" cy="120" rx="5.5" ry="2.8" fill="#22C55E" />
                    <ellipse cx="152" cy="128" rx="5.5" ry="2.8" fill="#1E9E5A" />
                  </>
                )}
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};

export const IngredientIcon: React.FC<{ iconKey: string; className?: string }> = ({
  iconKey,
  className = 'w-11 h-11',
}) => {
  const emojiMap: Record<string, { emoji: string; bg: string; border: string }> = {
    noodles: { emoji: '🍜', bg: 'bg-amber-50', border: 'border-amber-200' },
    beef: { emoji: '🥩', bg: 'bg-red-50', border: 'border-red-200' },
    broth: { emoji: '🍲', bg: 'bg-yellow-50', border: 'border-yellow-200' },
    anise: { emoji: '⭐', bg: 'bg-amber-50', border: 'border-amber-200' },
    ginger: { emoji: '🫚', bg: 'bg-orange-50', border: 'border-orange-200' },
    herb: { emoji: '🌿', bg: 'bg-emerald-50', border: 'border-emerald-200' },
    lime: { emoji: '🍋', bg: 'bg-lime-50', border: 'border-lime-200' },
    durian: { emoji: '🍈', bg: 'bg-lime-50', border: 'border-lime-200' },
    toothpaste: { emoji: '🪥', bg: 'bg-sky-50', border: 'border-sky-200' },
    boba: { emoji: '🧋', bg: 'bg-amber-50', border: 'border-amber-200' },
    candy: { emoji: '🍬', bg: 'bg-pink-50', border: 'border-pink-200' },
    chili: { emoji: '🌶️', bg: 'bg-red-50', border: 'border-red-200' },
    cheese: { emoji: '🧀', bg: 'bg-yellow-50', border: 'border-yellow-200' },
    baguette: { emoji: '🥖', bg: 'bg-amber-50', border: 'border-amber-200' },
    egg: { emoji: '🍳', bg: 'bg-yellow-50', border: 'border-yellow-200' },
    pate: { emoji: '🥫', bg: 'bg-red-50', border: 'border-red-200' },
    sausage: { emoji: '🌭', bg: 'bg-orange-50', border: 'border-orange-200' },
    tomato: { emoji: '🍅', bg: 'bg-red-50', border: 'border-red-200' },
    cucumber: { emoji: '🥒', bg: 'bg-emerald-50', border: 'border-emerald-200' },
    garlic: { emoji: '🧄', bg: 'bg-stone-50', border: 'border-stone-200' },
    'shrimp-paste': { emoji: '🫙', bg: 'bg-purple-50', border: 'border-purple-200' },
    ice: { emoji: '🧊', bg: 'bg-sky-50', border: 'border-sky-200' },
    chocolate: { emoji: '🍫', bg: 'bg-amber-50', border: 'border-amber-200' },
    wasabi: { emoji: '🥬', bg: 'bg-emerald-50', border: 'border-emerald-200' },
    soap: { emoji: '🧼', bg: 'bg-sky-50', border: 'border-sky-200' },
    flour: { emoji: '🌾', bg: 'bg-yellow-50', border: 'border-yellow-200' },
    butter: { emoji: '🧈', bg: 'bg-yellow-50', border: 'border-yellow-200' },
    yeast: { emoji: '🍞', bg: 'bg-amber-50', border: 'border-amber-200' },
    milk: { emoji: '🥛', bg: 'bg-slate-50', border: 'border-slate-200' },
    sugar: { emoji: '🍚', bg: 'bg-stone-50', border: 'border-stone-200' },
    salt: { emoji: '🧂', bg: 'bg-slate-50', border: 'border-slate-200' },
    'fish-sauce': { emoji: '🍾', bg: 'bg-amber-50', border: 'border-amber-200' },
    'olive-oil': { emoji: '🫒', bg: 'bg-emerald-50', border: 'border-emerald-200' },
    watermelon: { emoji: '🍉', bg: 'bg-red-50', border: 'border-red-200' },
    tofu: { emoji: '🧈', bg: 'bg-yellow-50', border: 'border-yellow-200' },
  };

  const entry = emojiMap[iconKey] || {
    emoji: '🍽️',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl border text-2xl select-none ${entry.bg} ${entry.border} ${className}`}
      aria-hidden="true"
    >
      {entry.emoji}
    </span>
  );
};

export const FunnyReactionIcon: React.FC<{
  type?: 'burnt' | 'dizzy' | 'spicy' | 'frog' | 'soap' | 'cat';
}> = ({ type = 'dizzy' }) => {
  const map: Record<string, { emoji: string; bg: string }> = {
    burnt: { emoji: '💥', bg: 'bg-yellow-100 border-yellow-300' },
    dizzy: { emoji: '😵‍💫', bg: 'bg-orange-100 border-orange-300' },
    spicy: { emoji: '🥵', bg: 'bg-red-100 border-red-300' },
    frog: { emoji: '🐸', bg: 'bg-emerald-100 border-emerald-300' },
    soap: { emoji: '🫧', bg: 'bg-sky-100 border-sky-300' },
    cat: { emoji: '🙀', bg: 'bg-amber-100 border-amber-300' },
  };
  const item = map[type] || map.dizzy;
  return (
    <div
      className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center text-4xl shadow-sm shrink-0 ${item.bg}`}
      aria-hidden="true"
    >
      {item.emoji}
    </div>
  );
};
