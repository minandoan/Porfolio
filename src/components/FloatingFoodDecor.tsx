import React from 'react';

interface FloatingItem {
  emoji: string;
  label: string;
  positionClass: string;
  animClass: string;
  delay: string;
  sizeClass: string;
}

const FLOATING_ITEMS: FloatingItem[] = [
  {
    emoji: '🍅',
    label: 'Cà chua',
    positionClass: 'top-20 left-[3%]',
    animClass: 'animate-float-a',
    delay: '0s',
    sizeClass: 'text-3xl sm:text-4xl',
  },
  {
    emoji: '🥬',
    label: 'Rau xanh',
    positionClass: 'top-36 right-[4%]',
    animClass: 'animate-float-b',
    delay: '0.6s',
    sizeClass: 'text-3xl sm:text-4xl',
  },
  {
    emoji: '🥩',
    label: 'Thịt tươi',
    positionClass: 'top-[42%] left-[2%] hidden lg:block',
    animClass: 'animate-float-b',
    delay: '1.1s',
    sizeClass: 'text-3xl',
  },
  {
    emoji: '🐟',
    label: 'Cá tươi',
    positionClass: 'top-[52%] right-[2.5%] hidden lg:block',
    animClass: 'animate-float-a',
    delay: '0.4s',
    sizeClass: 'text-3xl',
  },
  {
    emoji: '🍋',
    label: 'Chanh vàng',
    positionClass: 'bottom-28 left-[4%]',
    animClass: 'animate-float-a',
    delay: '1.5s',
    sizeClass: 'text-3xl sm:text-4xl',
  },
  {
    emoji: '🥕',
    label: 'Cà rốt',
    positionClass: 'bottom-20 right-[4%]',
    animClass: 'animate-float-b',
    delay: '0.9s',
    sizeClass: 'text-3xl sm:text-4xl',
  },
  {
    emoji: '🧀',
    label: 'Phô mai',
    positionClass: 'top-[22%] left-[8%] hidden xl:block',
    animClass: 'animate-float-b',
    delay: '1.8s',
    sizeClass: 'text-2xl',
  },
  {
    emoji: '🌶️',
    label: 'Ớt đỏ',
    positionClass: 'bottom-[34%] right-[7%] hidden xl:block',
    animClass: 'animate-float-a',
    delay: '0.3s',
    sizeClass: 'text-2xl',
  },
  {
    emoji: '🍳',
    label: 'Trứng ốp la',
    positionClass: 'bottom-[36%] left-[7%] hidden xl:block',
    animClass: 'animate-float-a',
    delay: '1.2s',
    sizeClass: 'text-2xl',
  },
  {
    emoji: '🥐',
    label: 'Bánh sừng bò',
    positionClass: 'top-[20%] right-[9%] hidden xl:block',
    animClass: 'animate-float-b',
    delay: '0.7s',
    sizeClass: 'text-2xl',
  },
];

export const FloatingFoodDecor: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {/* Subtle colorful culinary corner accents */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#FACC15]/15 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-[#E03C31]/10 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-[#1E9E5A]/12 blur-3xl" />

      {FLOATING_ITEMS.map((item, idx) => (
        <div
          key={idx}
          className={`absolute ${item.positionClass} ${item.animClass} opacity-65`}
          style={{ animationDelay: item.delay }}
        >
          <span
            className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/80 border border-[#ECE4D4] shadow-sm ${item.sizeClass}`}
          >
            {item.emoji}
          </span>
        </div>
      ))}
    </div>
  );
};
