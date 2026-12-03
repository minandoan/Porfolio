import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChefHat,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Sparkles,
  Utensils,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CV_SECTIONS,
  CVSectionItem,
  DISHES,
  Dish,
  Ingredient,
  PENALTY_CHALLENGES,
  PenaltyChallenge,
  PROFILE_INFO,
} from './data/cvAndDishes';
import {
  CookingStageIllustration,
  DishCardIllustration,
  IngredientIcon,
} from './components/DishIllustrations';
import { Header } from './components/Header';
import { PenaltyOverlay } from './components/PenaltyOverlay';
import { QuickCVModal } from './components/QuickCVModal';
import { CVUnlockModal } from './components/CVUnlockModal';
import { FloatingFoodDecor } from './components/FloatingFoodDecor';
import { kitchenAudio } from './utils/sound';

type ScreenState = 'HOME' | 'COOKING' | 'COMPLETED';
type CenterInfoModal = 'about' | 'rules' | 'contact' | null;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('HOME');
  const [selectedDish, setSelectedDish] = useState<Dish>(DISHES[0]);
  const [shuffledIngredients, setShuffledIngredients] = useState<Ingredient[]>(() =>
    shuffleArray(DISHES[0].ingredients)
  );
  const [pickedCorrectIds, setPickedCorrectIds] = useState<string[]>([]);
  const [unlockedSectionIds, setUnlockedSectionIds] = useState<string[]>([]);
  const [activeUnlockModal, setActiveUnlockModal] = useState<{
    ingredient: Ingredient;
    section: CVSectionItem;
  } | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<number>(0);
  const [activePenalty, setActivePenalty] = useState<{
    ingredient: Ingredient;
    challenge: PenaltyChallenge;
  } | null>(null);
  const [feedbackState, setFeedbackState] = useState<'idle' | 'success' | 'error'>('idle');
  const [flyingEmoji, setFlyingEmoji] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [quickCVOpen, setQuickCVOpen] = useState<boolean>(false);
  const [centerInfoModal, setCenterInfoModal] = useState<CenterInfoModal>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const goHome = () => {
    kitchenAudio.playTap();
    setActiveUnlockModal(null);
    setActivePenalty(null);
    setCenterInfoModal(null);
    setScreen('HOME');
  };

  const startCookingDish = (dish: Dish) => {
    kitchenAudio.playTap();
    setSelectedDish(dish);
    setShuffledIngredients(shuffleArray(dish.ingredients));
    setPickedCorrectIds([]);
    setUnlockedSectionIds([]);
    setActiveUnlockModal(null);
    setWrongAttempts(0);
    setActivePenalty(null);
    setFeedbackState('idle');
    setFlyingEmoji(null);
    setScreen('COOKING');
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    kitchenAudio.enabled = next;
    if (next) kitchenAudio.playTap();
  };

  const handlePickIngredient = (ingredient: Ingredient) => {
    if (screen !== 'COOKING' || activePenalty || activeUnlockModal) return;
    if (pickedCorrectIds.includes(ingredient.id)) return;

    if (ingredient.isCorrect && ingredient.unlockSectionId) {
      kitchenAudio.playSuccess();
      const nextPicked = [...pickedCorrectIds, ingredient.id];
      const nextUnlocked = [...unlockedSectionIds, ingredient.unlockSectionId];
      const unlockedObj =
        CV_SECTIONS.find((sec) => sec.id === ingredient.unlockSectionId) || null;

      setPickedCorrectIds(nextPicked);
      setUnlockedSectionIds(nextUnlocked);
      setFeedbackState('success');
      setFlyingEmoji(ingredient.name);

      setTimeout(() => {
        setFeedbackState('idle');
        setFlyingEmoji(null);
        if (unlockedObj) {
          setActiveUnlockModal({ ingredient, section: unlockedObj });
        }
      }, 360);
    } else {
      kitchenAudio.playError();
      setFeedbackState('error');
      setTimeout(() => setFeedbackState('idle'), 420);
      const nextWrong = wrongAttempts + 1;
      setWrongAttempts(nextWrong);
      const challenge =
        PENALTY_CHALLENGES[(nextWrong - 1) % PENALTY_CHALLENGES.length];
      setActivePenalty({ ingredient, challenge });
    }
  };

  const handleContinueAfterUnlock = () => {
    setActiveUnlockModal(null);
    if (unlockedSectionIds.length >= CV_SECTIONS.length) {
      kitchenAudio.playDishComplete();
      setScreen('COMPLETED');
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE_INFO.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const totalRequired = CV_SECTIONS.length;
  const unlockedCount = unlockedSectionIds.length;
  const progressPercentage = Math.round((unlockedCount / totalRequired) * 100);

  const dishAccentStyles = useMemo(
    () => ({
      'pho-bo': 'border-[#E03C31]/30 hover:border-[#E03C31]',
      'banh-mi-chao': 'border-[#F5A623]/40 hover:border-[#F5A623]',
      croissant: 'border-[#FACC15]/50 hover:border-[#D97706]',
      pizza: 'border-[#1E9E5A]/35 hover:border-[#1E9E5A]',
    }),
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-[#1F1A17] relative overflow-x-hidden">
      <FloatingFoodDecor />

      <Header
        onGoHome={goHome}
        onOpenAbout={() => setCenterInfoModal('about')}
        onOpenRules={() => setCenterInfoModal('rules')}
        onOpenContact={() => setCenterInfoModal('contact')}
        onOpenQuickCV={() => setQuickCVOpen(true)}
      />

      {/* Single Focused Main Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8">
        <div className="w-full max-w-[1140px]">
          <AnimatePresence mode="wait">
            {/* SCREEN 1: SINGLE HOME SCREEN (DISH SELECTOR) */}
            {screen === 'HOME' && (
              <motion.section
                key="home-screen"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/95 border-2 border-[#EFE7D6] rounded-3xl p-6 sm:p-8 shadow-sm"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#F3EDE0]">
                  <div className="max-w-2xl">
                    <p className="text-xs font-bold text-[#1E9E5A]">
                      Portfolio Game Nấu Ăn · {PROFILE_INFO.university}
                    </p>
                    <h1
                      className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-[#1F1A17] leading-[1.12] text-balance"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Gian Bếp Của Đoàn Minh Anh
                    </h1>
                    <p className="mt-3 text-sm sm:text-base text-[#4A433B] leading-relaxed">
                      Hãy chọn một món ăn bên dưới để vào bếp! Mỗi lần pick đúng 1 nguyên liệu sẽ
                      mở ra một thông tin trong CV giữa màn hình. Hoàn tất đủ 7 nguyên liệu để
                      chiêm ngưỡng món ăn thành phẩm.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={handleToggleSound}
                      className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFFDF7] border border-[#EFE7D6] hover:border-[#F5A623] text-xs font-bold text-[#1F1A17] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {soundEnabled ? (
                        <>
                          <Volume2 className="w-4 h-4 text-[#1E9E5A]" />
                          <span>Âm thanh bếp: Bật</span>
                        </>
                      ) : (
                        <>
                          <VolumeX className="w-4 h-4 text-[#787166]" />
                          <span>Âm thanh bếp: Tắt</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCenterInfoModal('about')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] text-xs font-bold text-[#92400E] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ChefHat className="w-4 h-4" />
                      <span>Hồ sơ đầu bếp</span>
                    </button>
                  </div>
                </div>

                {/* 4 Vibrant Dish Cards */}
                <div className="mt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#1F1A17]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Chọn món bạn muốn nấu hôm nay
                    </h2>
                    <span className="text-xs font-semibold text-[#E03C31]">
                      Click vào món ăn để vào bếp ngay
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {DISHES.map((dish) => (
                      <motion.button
                        key={dish.id}
                        type="button"
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => startCookingDish(dish)}
                        className={`text-left bg-[#FFFDF7] rounded-2xl border-2 p-4 flex flex-col justify-between transition-colors cursor-pointer shadow-xs ${dishAccentStyles[dish.id]}`}
                      >
                        <div>
                          <DishCardIllustration
                            dishId={dish.id}
                            className="w-full h-36 rounded-xl"
                          />
                          <div className="mt-3 text-xs font-semibold text-[#57524A] flex items-center gap-1.5">
                            <span className="text-[#1E9E5A]">{dish.cuisine}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{dish.prepTime}</span>
                          </div>
                          <h3 className="mt-1 text-lg font-bold text-[#1F1A17]">{dish.name}</h3>
                          <p className="mt-1.5 text-xs sm:text-sm text-[#4A433B] leading-relaxed">
                            {dish.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#EFE7D6] flex items-center justify-between text-xs font-bold text-[#E03C31]">
                          <span>Vào bếp nấu món này</span>
                          <span aria-hidden="true">→</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.section>
            )}

            {/* SCREEN 2: ACTIVE COOKING STATION (CENTERED) */}
            {screen === 'COOKING' && (
              <motion.section
                key="cooking-screen"
                initial={{ opacity: 0, scale: 0.98, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/95 border-2 border-[#EFE7D6] rounded-3xl p-5 sm:p-8 shadow-sm"
              >
                {/* Top Corner Controls: Back to Home + Dish Title + Sound/Reset */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#F3EDE0]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={goHome}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDF7] border border-[#E5DCCB] hover:bg-[#FEF3C7] hover:border-[#F5A623] text-xs sm:text-sm font-bold text-[#1F1A17] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ArrowLeft className="w-4 h-4 text-[#E03C31]" />
                      <span>Quay lại màn hình chính</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleToggleSound}
                      aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
                      className="p-2.5 rounded-xl bg-[#FFFDF7] border border-[#E5DCCB] hover:border-[#1E9E5A] text-[#1F1A17] transition-colors cursor-pointer"
                    >
                      {soundEnabled ? (
                        <Volume2 className="w-4 h-4 text-[#1E9E5A]" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-[#787166]" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => startCookingDish(selectedDish)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDF7] border border-[#E5DCCB] hover:bg-[#FFEFEA] hover:border-[#E03C31] text-xs sm:text-sm font-bold text-[#1F1A17] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-4 h-4 text-[#E03C31]" />
                      <span>Nấu lại</span>
                    </button>
                  </div>
                </div>

                {/* Dish Headline & Progress */}
                <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-[#E03C31]">
                      {selectedDish.cuisine} · {selectedDish.cookingMethod}
                    </p>
                    <h2
                      className="mt-1 text-2xl sm:text-3xl font-bold text-[#1F1A17]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Đang nấu: {selectedDish.name}
                    </h2>
                  </div>

                  <div className="flex items-center gap-5 text-sm font-bold tabular-nums">
                    <span className="text-[#1E9E5A]">
                      Đã mở: {unlockedCount}/{totalRequired} CV
                    </span>
                    <span className="text-[#E03C31]">Pick nhầm: {wrongAttempts}</span>
                  </div>
                </div>

                {/* 2-Column Kitchen Counter */}
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  {/* Left: Live Animated Stove & Pot */}
                  <div className="lg:col-span-5 bg-[#FFFDF7] border-2 border-[#EFE7D6] rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between text-xs font-bold text-[#4A433B]">
                      <span>{selectedDish.potLabel}</span>
                      <span className="text-[#E03C31]">Bếp đang bật lửa</span>
                    </div>

                    <div className="relative my-3">
                      <AnimatePresence>
                        {flyingEmoji && (
                          <motion.div
                            initial={{ opacity: 0, y: -32, scale: 0.7 }}
                            animate={{ opacity: 1, y: 12, scale: 1.05 }}
                            exit={{ opacity: 0, y: 28, scale: 0.6 }}
                            transition={{ duration: 0.34 }}
                            className="absolute inset-x-0 top-0 z-10 flex justify-center pointer-events-none"
                          >
                            <span className="px-3 py-1 rounded-xl bg-[#1E9E5A] text-white text-xs font-bold shadow-md">
                              + {flyingEmoji}
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <CookingStageIllustration
                        dish={selectedDish}
                        progressCount={unlockedCount}
                        totalCount={totalRequired}
                        feedbackState={feedbackState}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-[#1F1A17] mb-1.5 tabular-nums">
                        <span>Độ chín món ăn</span>
                        <span className="text-[#1E9E5A]">{progressPercentage}%</span>
                      </div>
                      <div className="h-3 w-full bg-[#EFE7D6] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#E03C31] via-[#F5A623] to-[#1E9E5A] transition-all duration-300"
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#EFE7D6]">
                        <p className="text-xs font-bold text-[#4A433B] mb-1.5">
                          Nguyên liệu đã bỏ vào ({pickedCorrectIds.length}/{totalRequired}):
                        </p>
                        {pickedCorrectIds.length === 0 ? (
                          <p className="text-xs text-[#787166]">
                            Chưa có nguyên liệu nào — hãy chọn từ khay tươi sống bên phải!
                          </p>
                        ) : (
                          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold text-[#1E9E5A]">
                            {selectedDish.ingredients
                              .filter((ing) => pickedCorrectIds.includes(ing.id))
                              .map((ing) => (
                                <span key={ing.id} className="inline-flex items-center gap-1">
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{ing.name}</span>
                                </span>
                              ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Fresh Ingredient Pantry Grid */}
                  <div className="lg:col-span-7 bg-[#FFFDF7] border-2 border-[#EFE7D6] rounded-2xl p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFE7D6]">
                        <h3 className="text-base sm:text-lg font-bold text-[#1F1A17]">
                          Khay nguyên liệu tươi ({shuffledIngredients.length} món)
                        </h3>
                        <span className="text-xs font-bold text-[#E03C31] tabular-nums">
                          Cần tìm thêm {totalRequired - unlockedCount} nguyên liệu đúng
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {shuffledIngredients.map((ing) => {
                          const alreadyPicked = pickedCorrectIds.includes(ing.id);
                          return (
                            <motion.button
                              key={ing.id}
                              type="button"
                              disabled={alreadyPicked}
                              whileHover={alreadyPicked ? undefined : { y: -3, scale: 1.02 }}
                              whileTap={alreadyPicked ? undefined : { scale: 0.96 }}
                              onClick={() => handlePickIngredient(ing)}
                              className={`text-left p-3 rounded-2xl border-2 transition-colors flex items-center gap-3 min-h-[68px] ${
                                alreadyPicked
                                  ? 'bg-[#F0FBF4] border-[#1E9E5A]/40 opacity-65 cursor-default'
                                  : 'bg-white border-[#EFE7D6] hover:border-[#F5A623] hover:shadow-sm cursor-pointer'
                              }`}
                            >
                              <IngredientIcon iconKey={ing.iconKey} className="w-11 h-11 shrink-0" />
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-bold text-[#1F1A17] leading-snug">
                                  {ing.name}
                                </p>
                                <p className="text-xs text-[#57524A] mt-0.5">
                                  {alreadyPicked ? 'Đã vào nồi' : ing.category}
                                </p>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <p className="mt-4 pt-3 border-t border-[#EFE7D6] text-xs text-[#57524A]">
                      Mẹo nhỏ: Chọn đúng sẽ mở thông tin CV ngay giữa màn hình; chọn nhầm nguyên
                      liệu lạ sẽ gặp thử thách vui!
                    </p>
                  </div>
                </div>
              </motion.section>
            )}

            {/* SCREEN 3: COMPLETED DISH & FULL CV UNVEIL */}
            {screen === 'COMPLETED' && (
              <motion.section
                key="completed-screen"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/95 border-2 border-[#1E9E5A] rounded-3xl p-6 sm:p-9 shadow-md"
              >
                {/* Top-left Back to Home button */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#EFE7D6]">
                  <button
                    type="button"
                    onClick={goHome}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDF7] border border-[#E5DCCB] hover:bg-[#FEF3C7] text-xs sm:text-sm font-bold text-[#1F1A17] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#E03C31]" />
                    <span>Quay lại màn hình chính</span>
                  </button>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E9E5A]">
                    <Sparkles className="w-4 h-4 text-[#F5A623]" />
                    <span>Hoàn thành 7/7 mảnh ghép CV</span>
                  </span>
                </div>

                {/* Dish Result Hero + "Cảm ơn vì da den" */}
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-[#EFE7D6]">
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="w-full max-w-[320px] rounded-3xl bg-[#FFFDF7] border-2 border-[#F5A623]/40 p-5 shadow-xs">
                      <DishCardIllustration dishId={selectedDish.id} className="w-full h-48" />
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-xs font-bold text-[#E03C31]">
                      Thành phẩm ra lò · {selectedDish.name}
                    </p>
                    <h2
                      className="mt-2 text-3xl sm:text-5xl font-bold text-[#1F1A17] text-balance"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Cảm ơn vì da den
                    </h2>
                    <p className="mt-3 text-base text-[#3D3630] leading-relaxed">
                      {selectedDish.finishedNote} Bạn đã hoàn thành xuất sắc món{' '}
                      <strong>{selectedDish.name}</strong> cùng{' '}
                      <strong className="text-[#1E9E5A]">{PROFILE_INFO.fullName}</strong> (với{' '}
                      <span className="tabular-nums font-bold text-[#E03C31]">
                        {wrongAttempts}
                      </span>{' '}
                      lần thử thách nhầm gia vị).
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={goHome}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E03C31] hover:bg-[#C82E24] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Utensils className="w-4 h-4" />
                        <span>Nấu món khác</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuickCVOpen(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E9E5A] hover:bg-[#15803D] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Xem &amp; tải CV gốc (PDF)</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Now that the dish is finished, reveal the full 7 CV pieces cleanly */}
                <div className="mt-8">
                  <h3
                    className="text-2xl font-bold text-[#1F1A17] mb-4"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Toàn bộ hồ sơ CV vừa được nấu xong
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {CV_SECTIONS.map((sec) => (
                      <article
                        key={sec.id}
                        className="bg-[#FFFDF7] border border-[#EFE7D6] rounded-2xl p-4"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-bold">
                          <span className="text-[#E03C31] tabular-nums">
                            0{sec.order} · {sec.kicker}
                          </span>
                          <span className="text-[#1E9E5A]">✓ Đã mở</span>
                        </div>
                        <h4 className="mt-1.5 text-base font-bold text-[#1F1A17]">{sec.title}</h4>
                        <p className="mt-1 text-xs text-[#4A433B] leading-relaxed">{sec.summary}</p>
                        <div className="mt-2.5 pt-2.5 border-t border-[#EFE7D6] space-y-2">
                          {sec.details.map((block, idx) => (
                            <div key={idx}>
                              {block.label && (
                                <p className="text-xs font-bold text-[#1F1A17]">{block.label}</p>
                              )}
                              <ul className="mt-0.5 space-y-0.5 text-xs text-[#4A433B]">
                                {block.items.map((item, i) => (
                                  <li key={i}>• {item}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Center-Screen Modals for Correct Ingredient Unlock, Wrong Penalty, and Header Info */}
      <AnimatePresence>
        {activeUnlockModal && (
          <CVUnlockModal
            ingredient={activeUnlockModal.ingredient}
            section={activeUnlockModal.section}
            unlockedCount={unlockedCount}
            totalCount={totalRequired}
            onContinue={handleContinueAfterUnlock}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activePenalty && (
          <PenaltyOverlay
            wrongIngredient={activePenalty.ingredient}
            challenge={activePenalty.challenge}
            onCompletePenalty={() => setActivePenalty(null)}
          />
        )}
      </AnimatePresence>

      {/* Focused Center Info Modals (About / Rules / Contact) with Corner Back Button */}
      <AnimatePresence>
        {centerInfoModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1A17]/60 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-lg bg-white border-2 border-[#F5A623] rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 bg-[#FFFBEB] border-b border-[#FDE68A] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCenterInfoModal(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#FDE68A] hover:bg-[#FEF3C7] text-xs font-bold text-[#92400E] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Quay lại màn hình chính</span>
                </button>
                <span className="text-xs font-bold text-[#D97706]">Bếp Minh Anh</span>
              </div>

              <div className="p-6">
                {centerInfoModal === 'about' && (
                  <div>
                    <h3
                      className="text-2xl font-bold text-[#1F1A17]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Đầu bếp: {PROFILE_INFO.fullName}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-[#1E9E5A]">
                      {PROFILE_INFO.role} · {PROFILE_INFO.university}
                    </p>
                    <p className="mt-3 text-sm text-[#4A433B] leading-relaxed">
                      {PROFILE_INFO.intro}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-[#FFFDF7] border border-[#EFE7D6]">
                        <p className="text-[#57524A]">Điểm HSA FTU</p>
                        <p className="mt-0.5 text-sm font-bold text-[#E03C31] tabular-nums">
                          110 / 150 điểm
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-[#FFFDF7] border border-[#EFE7D6]">
                        <p className="text-[#57524A]">Tốt nghiệp THPT</p>
                        <p className="mt-0.5 text-sm font-bold text-[#1E9E5A] tabular-nums">
                          Toán 9,0 · Văn 8,75
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {centerInfoModal === 'rules' && (
                  <div>
                    <h3
                      className="text-2xl font-bold text-[#1F1A17]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Luật chơi vào bếp
                    </h3>
                    <ol className="mt-4 space-y-3 text-sm text-[#3D3630]">
                      <li className="flex gap-3">
                        <span className="font-mono font-bold text-[#E03C31] tabular-nums">01</span>
                        <span>Chọn 1 trong 4 món ăn trên màn hình chính để mở bếp nấu.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-mono font-bold text-[#F5A623] tabular-nums">02</span>
                        <span>
                          Pick đúng nguyên liệu thật sẽ mở khóa ngay 1 mảnh ghép CV ở giữa màn hình.
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-mono font-bold text-[#1E9E5A] tabular-nums">03</span>
                        <span>
                          Pick nhầm nguyên liệu lạ sẽ nhận icon hài hước &amp; hình phạt nhỏ. Hoàn
                          tất 7/7 để ra lò món ăn hoàn chỉnh!
                        </span>
                      </li>
                    </ol>
                  </div>
                )}

                {centerInfoModal === 'contact' && (
                  <div>
                    <h3
                      className="text-2xl font-bold text-[#1F1A17]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Liên hệ {PROFILE_INFO.fullName}
                    </h3>
                    <div className="mt-4 space-y-3 text-sm text-[#3D3630]">
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#E03C31]" />
                        <span className="tabular-nums font-semibold">{PROFILE_INFO.phone}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#1E9E5A]" />
                        <span className="font-semibold">{PROFILE_INFO.email}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-[#F5A623]" />
                        <span>{PROFILE_INFO.address}</span>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="px-4 py-2 rounded-xl bg-[#1E9E5A] hover:bg-[#15803D] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        {copiedEmail ? 'Đã sao chép email!' : 'Sao chép Email'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <QuickCVModal isOpen={quickCVOpen} onClose={() => setQuickCVOpen(false)} />
    </div>
  );
}
