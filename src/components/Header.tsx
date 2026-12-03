import React from 'react';

interface HeaderProps {
  onGoHome: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onOpenRules: () => void;
  onOpenQuickCV: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onGoHome,
  onOpenAbout,
  onOpenContact,
  onOpenRules,
  onOpenQuickCV,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-sm border-b border-[#EFE7D6]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element brand wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="text-xl font-bold tracking-tight text-[#E03C31] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E03C31]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Bếp Minh Anh
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#4A433B]">
          <button
            type="button"
            onClick={onGoHome}
            className="hover:text-[#E03C31] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Màn hình chính
          </button>
          <button
            type="button"
            onClick={onOpenAbout}
            className="hover:text-[#1E9E5A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Giới thiệu
          </button>
          <button
            type="button"
            onClick={onOpenRules}
            className="hover:text-[#D97706] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Luật chơi
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="hover:text-[#E03C31] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Liên hệ
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenQuickCV}
            className="px-4 py-2 text-sm font-bold text-white bg-[#1E9E5A] rounded-xl hover:bg-[#15803D] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            Xem nhanh CV
          </button>
        </div>
      </div>
    </header>
  );
};
