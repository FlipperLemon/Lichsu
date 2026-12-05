import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Flame,
  LayoutGrid,
  Maximize,
  Maximize2,
  Minimize,
  Pause,
  Play,
  Shield,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import {
  ARTWORK_PLATES,
  CAMPAIGNS,
  COMMANDER_ANECDOTES,
  COMPARISON_ROWS,
  CUTE_MEMORY_TIPS,
  HERO_METRICS,
  MILITARY_SECRETS,
  NGOC_HOI_FORCES,
  RACH_GAM_FORCES,
  THANH_QUIZ_QUESTIONS,
  XIEM_QUIZ_QUESTIONS,
  type ArtworkPlate,
} from '../data/historicalData';
import { ResilientImage } from './ResilientImage';
import { EpicEmbers } from './EpicEmbers';
import { AnimatedCounter } from './AnimatedCounter';
import {
  CurtainReveal,
  EPIC_EASE,
  MaskedHeadline,
  StaggeredQuote,
  TiltCard,
} from './SlideMotion';
import { NgocHoiTacticalSVG, RachGamTacticalSVG } from './TacticalMaps';
import { AudioToggleButton } from './AudioToggleButton';
import {
  CampaignQuizPanel,
  CuteMascotSVG,
  CuteMemoryNote,
} from './CuteMemoryStickers';
import { epicAudio } from '../utils/epicAudio';

export type TransitionPreset = 'auto' | 'curtain' | 'flip3d' | 'zoom';

interface SlideMeta {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  theme: 'dark' | 'light';
  defaultTransition: 'curtain' | 'flip3d' | 'zoom' | 'slide';
  springPetals?: boolean;
  isQuiz?: boolean;
}

const SLIDES: SlideMeta[] = [
  {
    id: 'cover',
    index: '01',
    title: 'Cuộc Kháng Chiến Chống Quân Xiêm & Quân Thanh',
    subtitle: 'Trang bìa bài thuyết trình (1784 – 1789)',
    theme: 'dark',
    defaultTransition: 'zoom',
  },
  {
    id: 'xiem-causes',
    index: '02',
    title: 'Nguyên Nhân Kháng Chiến Chống Xiêm',
    subtitle: 'Phần I · Phương Nam (1784)',
    theme: 'light',
    defaultTransition: 'curtain',
  },
  {
    id: 'xiem-leader',
    index: '03',
    title: 'Thống Soái Nguyễn Huệ & Bộ Chỉ Huy',
    subtitle: 'Mưu lược trận địa sông Tiền',
    theme: 'dark',
    defaultTransition: 'flip3d',
  },
  {
    id: 'xiem-timeline',
    index: '04',
    title: 'Diễn Biến Kháng Chiến Chống Xiêm',
    subtitle: 'Từ Gia Định đến sông Tiền',
    theme: 'light',
    defaultTransition: 'slide',
  },
  {
    id: 'rach-gam-battle',
    index: '05',
    title: 'Trận Quyết Chiến Rạch Gầm – Xoài Mút',
    subtitle: 'Đêm 19 – Rạng sáng 20/1/1785',
    theme: 'dark',
    defaultTransition: 'zoom',
  },
  {
    id: 'xiem-outcomes',
    index: '06',
    title: 'Kết Quả & Ý Nghĩa Chiến Thắng 1785',
    subtitle: 'Giữ trọn bờ cõi Nam Bộ',
    theme: 'light',
    defaultTransition: 'curtain',
  },
  {
    id: 'xiem-quiz',
    index: '07',
    title: 'Ôn Nhanh: Chiến Thắng Quân Xiêm (1785)',
    subtitle: '3 câu hỏi vui giúp cả lớp nhớ bài',
    theme: 'dark',
    defaultTransition: 'flip3d',
    isQuiz: true,
  },
  {
    id: 'thanh-causes',
    index: '08',
    title: 'Kháng Chiến Chống Quân Thanh',
    subtitle: 'Phần II · Phương Bắc (1788 – 1789)',
    theme: 'light',
    defaultTransition: 'flip3d',
  },
  {
    id: 'quang-trung-leader',
    index: '09',
    title: 'Hoàng Đế Quang Trung & Hịch Xuất Quân',
    subtitle: 'Cuộc hành quân thần tốc 1.000 km',
    theme: 'dark',
    defaultTransition: 'curtain',
    springPetals: true,
  },
  {
    id: 'thanh-timeline',
    index: '10',
    title: 'Diễn Biến Hành Quân Thần Tốc',
    subtitle: 'Từ Tam Điệp đến cửa ngõ Thăng Long',
    theme: 'light',
    defaultTransition: 'slide',
    springPetals: true,
  },
  {
    id: 'ngoc-hoi-battle',
    index: '11',
    title: 'Trận Quyết Chiến Ngọc Hồi – Đống Đa',
    subtitle: 'Mùng 3 – Mùng 5 Tết Kỷ Dậu (1789)',
    theme: 'dark',
    defaultTransition: 'zoom',
    springPetals: true,
  },
  {
    id: 'thanh-quiz',
    index: '12',
    title: 'Ôn Nhanh: Đại Thắng Quân Thanh (1789)',
    subtitle: '4 câu hỏi vui khắc sâu chiến công mùa xuân',
    theme: 'light',
    defaultTransition: 'flip3d',
    springPetals: true,
    isQuiz: true,
  },
  {
    id: 'triumph-compare',
    index: '13',
    title: 'Khải Hoàn Thăng Long & Đối Chiếu Lịch Sử',
    subtitle: 'Song kiếm trấn quốc 1785 & 1789',
    theme: 'light',
    defaultTransition: 'curtain',
    springPetals: true,
  },
  {
    id: 'quiz-legacy',
    index: '14',
    title: 'Tổng Kết Điểm Lớp & 3 Mật Mã Thần Tốc',
    subtitle: 'Góc bí mật quân sự · Ghi nhớ siêu tốc',
    theme: 'dark',
    defaultTransition: 'zoom',
    springPetals: true,
  },
];

const TRANSITION_OPTIONS: { id: TransitionPreset; label: string }[] = [
  { id: 'auto', label: 'Đa dạng' },
  { id: 'curtain', label: 'Màn trập' },
  { id: 'flip3d', label: 'Lật 3D' },
  { id: 'zoom', label: 'Thu phóng' },
];

function SpringPetals({ isLight = false }: { isLight?: boolean }) {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 7.1) % 88)}%`,
        delay: (i * 0.7) % 5,
        duration: 7 + (i % 4) * 1.6,
        drift: i % 2 === 0 ? 38 : -38,
        size: 8 + (i % 3) * 3,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[1]"
    >
      {petals.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -30, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '95vh'],
            x: [0, p.drift, -p.drift * 0.4],
            opacity: [0, isLight ? 0.5 : 0.72, 0],
            rotate: [0, 180, 320],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 0.72,
          }}
          className={`absolute top-0 rounded-tl-full rounded-br-full ${
            isLight
              ? 'bg-[#C9483B]/45 border border-[#9E2A1C]/20'
              : 'bg-[#E88578]/55 shadow-[0_0_8px_rgba(232,133,120,0.45)]'
          }`}
        />
      ))}
    </div>
  );
}

function ImperialCorners({ isDark }: { isDark: boolean }) {
  const borderColor = isDark ? 'border-[#D4A34B]/35' : 'border-[#9E2A1C]/30';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-3 md:inset-5 z-[2]"
    >
      <span
        className={`absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 ${borderColor}`}
      />
      <span
        className={`absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 ${borderColor}`}
      />
      <span
        className={`absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 ${borderColor}`}
      />
      <span
        className={`absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 ${borderColor}`}
      />
    </div>
  );
}

interface PresentationDeckProps {
  isOpen: boolean;
  initialSlideIndex?: number;
  onClose: () => void;
  onInspectArtwork: (plate: ArtworkPlate) => void;
}

function getSlideVariants(
  mode: 'curtain' | 'flip3d' | 'zoom' | 'slide',
  direction: number
) {
  switch (mode) {
    case 'curtain':
      return {
        enter: {
          clipPath:
            direction >= 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)',
          opacity: 0.6,
          scale: 1.03,
        },
        center: {
          clipPath: 'inset(0 0% 0 0%)',
          opacity: 1,
          scale: 1,
        },
        exit: {
          clipPath:
            direction >= 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
          opacity: 0.4,
          scale: 0.97,
        },
      };
    case 'flip3d':
      return {
        enter: {
          rotateY: direction >= 0 ? 42 : -42,
          scale: 0.88,
          opacity: 0,
          x: direction >= 0 ? '14%' : '-14%',
        },
        center: {
          rotateY: 0,
          scale: 1,
          opacity: 1,
          x: '0%',
        },
        exit: {
          rotateY: direction >= 0 ? -42 : 42,
          scale: 0.88,
          opacity: 0,
          x: direction >= 0 ? '-14%' : '14%',
        },
      };
    case 'zoom':
      return {
        enter: {
          scale: direction >= 0 ? 1.1 : 0.88,
          opacity: 0,
          filter: 'blur(8px)',
        },
        center: {
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
        },
        exit: {
          scale: direction >= 0 ? 0.9 : 1.08,
          opacity: 0,
          filter: 'blur(8px)',
        },
      };
    case 'slide':
    default:
      return {
        enter: {
          x: direction >= 0 ? '12%' : '-12%',
          opacity: 0,
          scale: 0.98,
        },
        center: {
          x: '0%',
          opacity: 1,
          scale: 1,
        },
        exit: {
          x: direction >= 0 ? '-12%' : '12%',
          opacity: 0,
          scale: 0.98,
        },
      };
  }
}

export function PresentationDeck({
  isOpen,
  initialSlideIndex = 0,
  onClose,
  onInspectArtwork,
}: PresentationDeckProps) {
  const [slideIndex, setSlideIndex] = useState(initialSlideIndex);
  const [direction, setDirection] = useState(1);
  const [transitionPreset, setTransitionPreset] =
    useState<TransitionPreset>('auto');
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [laserActive, setLaserActive] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pointerPos, setPointerPos] = useState({ x: -200, y: -200 });
  const [clickRipples, setClickRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);

  // Interactive states inside slides
  const [showXiemBalance, setShowXiemBalance] = useState(false);
  const [selectedXiemCmd, setSelectedXiemCmd] = useState<string | null>(null);
  const [xiemEventIdx, setXiemEventIdx] = useState(0);
  const [rachGamPhase, setRachGamPhase] = useState(1);
  const [rachGamView, setRachGamView] = useState<'map' | 'forces'>('map');

  const [showThanhBalance, setShowThanhBalance] = useState(false);
  const [thanhStepIdx, setThanhStepIdx] = useState(0);
  const [selectedThanhCmd, setSelectedThanhCmd] = useState<string | null>(null);
  const [ngocHoiPhase, setNgocHoiPhase] = useState(1);
  const [ngocHoiView, setNgocHoiView] = useState<'map' | 'weapons'>('map');
  const [battleAutoPlay, setBattleAutoPlay] = useState(false);
  const [compareFocusRow, setCompareFocusRow] = useState<number | null>(null);

  // Combined Quiz Scores & Secret Flip Cards
  const [xiemQuizScore, setXiemQuizScore] = useState(0);
  const [thanhQuizScore, setThanhQuizScore] = useState(0);
  const [flippedSecrets, setFlippedSecrets] = useState<Record<string, boolean>>({});

  const deckRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSlideIndex(initialSlideIndex);
      setShowOverview(false);
    }
  }, [isOpen, initialSlideIndex]);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIdx));
      if (clamped === slideIndex) return;
      setDirection(clamped > slideIndex ? 1 : -1);
      setSlideIndex(clamped);
      setBattleAutoPlay(false);
      epicAudio.playSlideTransition();
    },
    [slideIndex]
  );

  const nextSlide = useCallback(() => {
    if (slideIndex < SLIDES.length - 1) {
      setDirection(1);
      setSlideIndex((prev) => prev + 1);
      setBattleAutoPlay(false);
      epicAudio.playSlideTransition();
    } else if (isAutoPlay) {
      setDirection(1);
      setSlideIndex(0);
      epicAudio.playSlideTransition();
    }
  }, [slideIndex, isAutoPlay]);

  const prevSlide = useCallback(() => {
    if (slideIndex > 0) {
      setDirection(-1);
      setSlideIndex((prev) => prev - 1);
      setBattleAutoPlay(false);
      epicAudio.playSlideTransition();
    }
  }, [slideIndex]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await deckRef.current?.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Fullscreen may be restricted in sandboxed iframes; silently ignore
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Autoplay slides
  useEffect(() => {
    if (!isOpen || !isAutoPlay || showOverview) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, 8000);
    return () => window.clearInterval(timer);
  }, [isOpen, isAutoPlay, showOverview, nextSlide]);

  // Autoplay phases on tactical battle slides
  useEffect(() => {
    if (!battleAutoPlay) return;
    const currentId = SLIDES[slideIndex]?.id;
    const timer = window.setInterval(() => {
      if (currentId === 'rach-gam-battle') {
        setRachGamPhase((p) => {
          if (p >= 3) {
            setBattleAutoPlay(false);
            return 3;
          }
          const next = p + 1;
          epicAudio.playBattlePhase(next);
          return next;
        });
      } else if (currentId === 'ngoc-hoi-battle') {
        setNgocHoiPhase((p) => {
          if (p >= 3) {
            setBattleAutoPlay(false);
            return 3;
          }
          const next = p + 1;
          epicAudio.playBattlePhase(next);
          return next;
        });
      }
    }, 2200);
    return () => window.clearInterval(timer);
  }, [battleAutoPlay, slideIndex]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showOverview) {
          setShowOverview(false);
        } else {
          onClose();
        }
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        if (
          document.activeElement?.tagName === 'BUTTON' &&
          e.key === ' '
        ) {
          return;
        }
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key.toLowerCase() === 'g') {
        setShowOverview((v) => !v);
      } else if (e.key.toLowerCase() === 'p') {
        setIsAutoPlay((v) => !v);
      } else if (e.key.toLowerCase() === 'l') {
        setLaserActive((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [
    isOpen,
    showOverview,
    nextSlide,
    prevSlide,
    onClose,
    toggleFullscreen,
  ]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!laserActive) return;
    setPointerPos({ x: e.clientX, y: e.clientY });
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!laserActive) return;
    const id = Date.now();
    setClickRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
    window.setTimeout(() => {
      setClickRipples((prev) => prev.filter((r) => r.id !== id));
    }, 700);
  };

  const toggleSecretCard = (secretId: string) => {
    epicAudio.enableIfNotMuted();
    epicAudio.playFlipCard();
    setFlippedSecrets((prev) => ({
      ...prev,
      [secretId]: !prev[secretId],
    }));
  };

  if (!isOpen) return null;

  const currentSlide = SLIDES[slideIndex];
  const activeTransitionMode =
    transitionPreset === 'auto'
      ? currentSlide.defaultTransition
      : transitionPreset;
  const variants = getSlideVariants(activeTransitionMode, direction);

  const xiem = CAMPAIGNS[0];
  const thanh = CAMPAIGNS[1];

  const isDarkSlide = currentSlide.theme === 'dark';
  const totalQuestions = XIEM_QUIZ_QUESTIONS.length + THANH_QUIZ_QUESTIONS.length;
  const totalScore = xiemQuizScore + thanhQuizScore;

  return (
    <div
      ref={deckRef}
      onMouseMove={handleStageMouseMove}
      onClick={handleStageClick}
      className={`fixed inset-0 z-50 flex flex-col overflow-hidden select-none ${
        laserActive ? 'cursor-none' : ''
      } bg-[#120F0D] text-[#F6F1E7]`}
      role="dialog"
      aria-modal="true"
      aria-label="Chế độ trình chiếu sử thi Tây Sơn"
    >
      {/* Top Presenter Header */}
      <div className="relative z-30 h-16 px-4 md:px-8 flex items-center justify-between gap-4 bg-[#120F0D]/95 border-b border-[#2C241D]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono tabular-nums text-base md:text-lg font-bold text-[#D4A34B] whitespace-nowrap shrink-0">
            Slide {currentSlide.index}/{String(SLIDES.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-[#4A3D31]">
            ·
          </span>
          <span className="font-display text-lg md:text-xl font-bold text-[#FAF6EE] truncate">
            {currentSlide.title}
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <AudioToggleButton variant="deck" />

          <button
            type="button"
            onClick={() => setLaserActive((v) => !v)}
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-sm md:text-base font-bold border transition-colors whitespace-nowrap shrink-0 ${
              laserActive
                ? 'bg-[#9E2A1C] text-[#FAF6EE] border-[#D4A34B]'
                : 'bg-[#1B1613] text-[#CBBCA5] border-[#3B3026] hover:text-[#FAF6EE]'
            }`}
            title="Phím tắt: L"
          >
            <Sparkles className="w-4 h-4" />
            <span>Con trỏ</span>
          </button>

          <button
            type="button"
            onClick={() => setShowOverview((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm md:text-base font-bold border transition-colors whitespace-nowrap shrink-0 ${
              showOverview
                ? 'bg-[#D4A34B] text-[#120F0D] border-[#D4A34B]'
                : 'bg-[#1B1613] text-[#CBBCA5] border-[#3B3026] hover:text-[#FAF6EE]'
            }`}
            title="Phím tắt: G"
          >
            <LayoutGrid className="w-4 h-4" />
            <span className="hidden sm:inline">Mục lục</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden md:inline-flex items-center justify-center w-10 h-10 bg-[#1B1613] text-[#CBBCA5] hover:text-[#FAF6EE] border border-[#3B3026] transition-colors shrink-0"
            aria-label="Toàn màn hình"
            title="Phím tắt: F"
          >
            {isFullscreen ? (
              <Minimize className="w-5 h-5" />
            ) : (
              <Maximize className="w-5 h-5" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm md:text-base font-bold bg-[#261E18] hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#3B3026] transition-colors whitespace-nowrap shrink-0"
            title="Phím tắt: Esc"
          >
            <X className="w-4 h-4" />
            <span>Thoát</span>
          </button>
        </div>
      </div>

      {/* Main Slide Canvas */}
      <div
        className="relative flex-1 overflow-y-auto overflow-x-hidden"
        style={{ perspective: 1400 }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide.id}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.65, ease: EPIC_EASE }}
            className={`min-h-full w-full flex flex-col justify-center relative overflow-hidden ${
              isDarkSlide
                ? 'bg-[#120F0D] text-[#F6F1E7]'
                : 'bg-[#F6F1E7] text-[#1C1714]'
            }`}
          >
            {isDarkSlide && <EpicEmbers density={26} />}
            {currentSlide.springPetals && <SpringPetals isLight={!isDarkSlide} />}
            {currentSlide.id !== 'cover' && (
              <ImperialCorners isDark={isDarkSlide} />
            )}

            {/* SLIDE 01: COVER */}
            {currentSlide.id === 'cover' && (
              <div className="relative flex-1 flex flex-col justify-between min-h-full">
                <motion.div
                  initial={{ scale: 1.12, opacity: 0.4 }}
                  animate={{ scale: 1.02, opacity: 1 }}
                  transition={{ duration: 8, ease: 'easeOut' }}
                  className="absolute inset-0 pointer-events-none"
                >
                  <ResilientImage
                    src={ARTWORK_PLATES.hero.src}
                    alt={ARTWORK_PLATES.hero.alt}
                    title={ARTWORK_PLATES.hero.title}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120F0D] via-[#120F0D]/60 to-[#120F0D]/35" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#120F0D]/90 via-[#120F0D]/50 to-transparent" />
                </motion.div>

                <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 pt-8 pb-6 flex-1 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.15, ease: EPIC_EASE }}
                    className="flex flex-wrap items-center gap-3 text-xl md:text-2xl lg:text-3xl text-[#D4A34B] mb-4 font-bold"
                  >
                    <span>Bài Thuyết Trình Lịch Sử</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">1784 – 1789</span>
                    <span aria-hidden="true">·</span>
                    <span>Áo vải cờ đào</span>
                  </motion.div>

                  <MaskedHeadline
                    as="h1"
                    inView={false}
                    delay={0.22}
                    className="font-display text-5xl sm:text-6xl lg:text-[5.5rem] font-bold leading-[1.06] text-white max-w-6xl"
                  >
                    Cuộc Kháng Chiến Chống Quân Xiêm &amp; Quân Thanh
                  </MaskedHeadline>

                  <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4, ease: EPIC_EASE }}
                    className="mt-5 text-2xl sm:text-3xl lg:text-[2rem] text-[#FAF6EE] max-w-4xl leading-snug font-medium"
                  >
                    Hai cuộc kháng chiến vĩ đại dưới sự lãnh đạo thiên tài của Hoàng đế Quang Trung – Nguyễn Huệ.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.52, ease: EPIC_EASE }}
                    className="mt-8 flex flex-wrap items-center gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        epicAudio.enableIfNotMuted();
                        nextSlide();
                      }}
                      className="inline-flex items-center gap-2.5 px-8 py-4 text-xl sm:text-2xl font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors shadow-lg whitespace-nowrap shrink-0"
                    >
                      <span>Bắt đầu bài trình chiếu</span>
                      <ChevronRight className="w-7 h-7" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectArtwork(ARTWORK_PLATES.hero)}
                      className="inline-flex items-center gap-2 px-6 py-4 text-xl font-bold bg-[#1B1613]/85 hover:bg-[#2B221B] text-[#E8DBC4] border-2 border-[#42362B] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Maximize2 className="w-5 h-5 text-[#D4A34B]" />
                      <span>Phóng to tranh</span>
                    </button>
                  </motion.div>
                </div>

                <div className="relative z-10 bg-[#171310]/92 backdrop-blur-sm border-t border-[#2C241D]">
                  <div className="max-w-[1460px] mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#2C241D]">
                    {HERO_METRICS.map((m, idx) => (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.55 + idx * 0.08 }}
                        className="py-5 px-5 first:pl-0"
                      >
                        <p className="font-mono tabular-nums text-4xl md:text-5xl font-bold text-[#D4A34B]">
                          <AnimatedCounter
                            target={m.target}
                            suffix={m.suffix}
                            formatLocale={m.formatLocale}
                          />
                        </p>
                        <p className="mt-1.5 font-display text-2xl md:text-[1.65rem] font-bold text-[#FAF6EE]">
                          {m.label}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 02: XIEM CAUSES */}
            {currentSlide.id === 'xiem-causes' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex flex-wrap items-center gap-3 text-xl sm:text-2xl text-[#9E2A1C] font-bold mb-2"
                >
                  <span>{xiem.partLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{xiem.era}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#4A4036]">{xiem.enemySummary}</span>
                </motion.div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <MaskedHeadline
                    as="h2"
                    inView={false}
                    delay={0.18}
                    className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#1C1714] leading-tight"
                  >
                    {xiem.title}: {xiem.causes.heading}
                  </MaskedHeadline>

                  <button
                    type="button"
                    onClick={() => {
                      epicAudio.playTap();
                      setShowXiemBalance((v) => !v);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 text-lg sm:text-xl font-bold bg-[#1C1714] hover:bg-[#9E2A1C] text-[#FAF6EE] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Swords className="w-6 h-6 text-[#D4A34B]" />
                    <span>
                      {showXiemBalance
                        ? 'Ẩn tương quan binh lực'
                        : 'Xem tương quan binh lực'}
                    </span>
                  </button>
                </div>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.25, ease: EPIC_EASE }}
                  className="mt-4 h-[2px] bg-gradient-to-r from-[#9E2A1C] via-[#D4A34B] to-transparent origin-left"
                />

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {xiem.causes.points.map((pt, idx) => (
                    <TiltCard
                      key={pt.index}
                      inView={false}
                      delay={0.28 + idx * 0.14}
                      className="bg-[#EFE8DA] border-2 border-[#CBBCA5] p-6 sm:p-8"
                    >
                      <span className="font-mono tabular-nums text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#9E2A1C]">
                        {pt.index}
                      </span>
                      <h3 className="mt-2 font-display text-3xl sm:text-[2.1rem] font-bold text-[#1C1714] leading-tight">
                        {pt.title}
                      </h3>
                      <p className="mt-3 text-2xl sm:text-[1.75rem] text-[#1C1714] leading-snug font-medium">
                        {pt.description}
                      </p>
                    </TiltCard>
                  ))}
                </div>

                <AnimatePresence>
                  {showXiemBalance && (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.4, ease: EPIC_EASE }}
                      className="mt-5 p-6 bg-[#E6DDD0] border-2 border-[#CBBCA5]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1714]">
                          Tương Quan Lực Lượng (1784 – 1785)
                        </h3>
                        <span className="font-mono text-xl font-bold text-[#9E2A1C]">
                          Lấy ít địch nhiều · Tỷ lệ 1 chọi 2,5
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <div className="flex justify-between text-xl sm:text-2xl font-bold text-[#1C1714] mb-2">
                            <span>{RACH_GAM_FORCES.xiemLabel}</span>
                            <span className="font-mono text-[#7C2217]">
                              {RACH_GAM_FORCES.xiemCount}
                            </span>
                          </div>
                          <div className="h-4 w-full bg-[#D6CBB8] overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: RACH_GAM_FORCES.xiemPercent / 100 }}
                              transition={{ duration: 1, delay: 0.2, ease: EPIC_EASE }}
                              className="h-full w-full bg-[#6B5F51] origin-left"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xl sm:text-2xl font-bold text-[#1C1714] mb-2">
                            <span>{RACH_GAM_FORCES.taySonLabel}</span>
                            <span className="font-mono text-[#9E2A1C]">
                              {RACH_GAM_FORCES.taySonCount}
                            </span>
                          </div>
                          <div className="h-4 w-full bg-[#D6CBB8] overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: RACH_GAM_FORCES.taySonPercent / 100 }}
                              transition={{ duration: 1, delay: 0.35, ease: EPIC_EASE }}
                              className="h-full w-full bg-[#9E2A1C] origin-left"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <CuteMemoryNote tip={CUTE_MEMORY_TIPS.xiemCauses} theme="light" />
              </div>
            )}

            {/* SLIDE 03: XIEM LEADERSHIP */}
            {currentSlide.id === 'xiem-leader' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-4">
                    <CurtainReveal direction="left" inView={false} delay={0.15}>
                      <div className="relative bg-[#1B1613] border border-[#3B3026] overflow-hidden group">
                        <ResilientImage
                          src={xiem.leadership.chiefPortrait.src}
                          alt={xiem.leadership.chiefPortrait.alt}
                          title={xiem.leadership.chiefName}
                          className="w-full aspect-[4/4.5]"
                          imgClassName="w-full h-full object-cover object-top"
                          priority
                        />
                        <button
                          type="button"
                          onClick={() =>
                            onInspectArtwork(xiem.leadership.chiefPortrait)
                          }
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-4 py-2 text-base font-bold bg-[#120F0D]/85 hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#42362B]"
                        >
                          <Maximize2 className="w-4 h-4" />
                          <span>Phóng to</span>
                        </button>
                      </div>
                    </CurtainReveal>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    <div>
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl sm:text-2xl font-bold text-[#D4A34B]"
                      >
                        {xiem.leadership.chiefTitle} · Chiến dịch 1785
                      </motion.p>
                      <MaskedHeadline
                        as="h2"
                        inView={false}
                        delay={0.25}
                        className="mt-1 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#FAF6EE]"
                      >
                        {xiem.leadership.chiefName}
                      </MaskedHeadline>
                    </div>

                    <motion.p
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                      className="text-2xl sm:text-[1.65rem] text-[#FAF6EE] leading-snug"
                    >
                      {xiem.leadership.chiefBio}
                    </motion.p>

                    <div className="py-4 border-y border-[#3B3026]">
                      <p className="font-display text-2xl sm:text-3xl lg:text-4xl italic text-[#F3D8A4] leading-snug">
                        “<StaggeredQuote text={xiem.leadership.keyQuote} inView={false} delay={0.42} />”
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {xiem.leadership.commanders.map((cmd, idx) => {
                        const isSelected = selectedXiemCmd === cmd.name;
                        const anecdote = COMMANDER_ANECDOTES[cmd.name];
                        return (
                          <motion.button
                            key={cmd.name}
                            type="button"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.45 + idx * 0.1, ease: EPIC_EASE }}
                            onClick={() => {
                              epicAudio.enableIfNotMuted();
                              epicAudio.playFlipCard();
                              setSelectedXiemCmd(isSelected ? null : cmd.name);
                            }}
                            className={`text-left p-5 sm:p-6 border-2 transition-colors ${
                              isSelected
                                ? 'bg-[#261B16] border-[#D4A34B]'
                                : 'bg-[#191411] border-[#3B3026] hover:border-[#786B59]'
                            }`}
                          >
                            <p className="font-display text-2xl sm:text-3xl font-bold text-[#FAF6EE]">
                              {cmd.name}
                            </p>
                            <p className="text-lg sm:text-xl font-bold text-[#D4A34B] mt-1">
                              {isSelected && anecdote ? anecdote.badge : cmd.title}
                            </p>
                            <p className="mt-2 text-xl sm:text-[1.4rem] text-[#EFE8DA] leading-snug">
                              {isSelected && anecdote ? anecdote.detail : cmd.role}
                            </p>
                          </motion.button>
                        );
                      })}
                    </div>

                    <CuteMemoryNote tip={CUTE_MEMORY_TIPS.xiemLeader} theme="dark" />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 04: XIEM TIMELINE */}
            {currentSlide.id === 'xiem-timeline' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xl sm:text-2xl font-bold text-[#9E2A1C] mb-1.5"
                >
                  Diễn biến chiến dịch phương Nam · 1784 – 1785
                </motion.p>
                <MaskedHeadline
                  as="h2"
                  inView={false}
                  delay={0.12}
                  className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#1C1714]"
                >
                  Bốn Mốc Chuyển Biến Cục Diện
                </MaskedHeadline>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                  <div className="lg:col-span-7 divide-y divide-[#D6CBB8] border-y-2 border-[#D6CBB8]">
                    {xiem.developments.map((ev, idx) => {
                      const active = idx === xiemEventIdx;
                      return (
                        <motion.button
                          key={ev.id}
                          type="button"
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + idx * 0.09, ease: EPIC_EASE }}
                          onClick={() => {
                            epicAudio.playTap();
                            setXiemEventIdx(idx);
                          }}
                          className="relative w-full text-left py-4 px-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5"
                        >
                          {active && (
                            <motion.span
                              layoutId="deckXiemTimeline"
                              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                              className="absolute inset-0 bg-[#E8DFCE]"
                            />
                          )}
                          <div className="relative z-10 sm:w-44 shrink-0">
                            <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#9E2A1C] block">
                              {ev.date}
                            </span>
                            <span className="text-lg font-bold text-[#5E5243]">
                              {ev.phase}
                            </span>
                          </div>
                          <div className="relative z-10">
                            <h3 className="font-display text-2xl sm:text-[1.85rem] font-bold text-[#1C1714] leading-tight">
                              {ev.title}
                            </h3>
                            <p className="mt-1.5 text-xl sm:text-2xl text-[#241E19] leading-snug">
                              {ev.summary}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-5 space-y-5">
                    <div className="bg-[#EFE8DA] border-2 border-[#CBBCA5] p-7 sm:p-8">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={xiem.developments[xiemEventIdx].id}
                          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                          transition={{ duration: 0.3, ease: EPIC_EASE }}
                        >
                          <p className="font-mono text-xl font-bold text-[#9E2A1C]">
                            {xiem.developments[xiemEventIdx].phase} ·{' '}
                            {xiem.developments[xiemEventIdx].date}
                          </p>
                          <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1C1714] leading-tight">
                            {xiem.developments[xiemEventIdx].title}
                          </h3>
                          <p className="mt-3 text-2xl sm:text-[1.65rem] text-[#1C1714] leading-snug font-medium">
                            {xiem.developments[xiemEventIdx].detail}
                          </p>
                          <div className="mt-6 pt-4 border-t border-[#CBBCA5] flex items-center justify-between gap-3">
                            <span className="font-mono text-lg font-bold text-[#5E5243]">
                              Bước {xiemEventIdx + 1}/4
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                epicAudio.playTap();
                                setXiemEventIdx((p) => (p + 1) % 4);
                              }}
                              className="inline-flex items-center gap-2 px-5 py-3 text-xl font-bold bg-[#9E2A1C] hover:bg-[#7C2217] text-[#FAF6EE] transition-colors whitespace-nowrap"
                            >
                              <span>Mốc kế tiếp</span>
                              <ChevronRight className="w-6 h-6" />
                            </button>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <CuteMemoryNote tip={CUTE_MEMORY_TIPS.xiemTimeline} theme="light" />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 05: RACH GAM BATTLE */}
            {currentSlide.id === 'rach-gam-battle' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#2C241D]">
                  <div>
                    <p className="text-xl sm:text-2xl font-mono font-bold text-[#D4A34B]">
                      {xiem.decisiveBattle.sectionIndex} · {xiem.decisiveBattle.date}
                    </p>
                    <MaskedHeadline
                      as="h2"
                      inView={false}
                      delay={0.1}
                      className="mt-1 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#FAF6EE]"
                    >
                      {xiem.decisiveBattle.name}
                    </MaskedHeadline>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        epicAudio.enableIfNotMuted();
                        epicAudio.playBattlePhase(1);
                        setRachGamView('map');
                        setRachGamPhase(1);
                        setBattleAutoPlay(true);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 text-lg sm:text-xl font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors whitespace-nowrap"
                    >
                      <Play className="w-5 h-5" />
                      <span>Phát diễn biến</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectArtwork(xiem.decisiveBattle.artwork)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-lg sm:text-xl font-bold bg-[#1B1613] hover:bg-[#2B221B] text-[#E8DBC4] border-2 border-[#3B3026] transition-colors whitespace-nowrap"
                    >
                      <Maximize2 className="w-5 h-5 text-[#D4A34B]" />
                      <span>Xem tranh thủy chiến</span>
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  <div className="lg:col-span-7 bg-[#15110E] border border-[#3B3026] p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#2C241D]">
                      <div className="inline-flex bg-[#120F0D] border border-[#2C241D] p-1">
                        <button
                          type="button"
                          onClick={() => {
                            epicAudio.playTap();
                            setRachGamView('map');
                          }}
                          className={`px-4 py-2 text-lg font-bold transition-colors whitespace-nowrap ${
                            rachGamView === 'map'
                              ? 'bg-[#9E2A1C] text-[#FAF6EE]'
                              : 'text-[#CBBCA5] hover:text-[#FAF6EE]'
                          }`}
                        >
                          Sơ đồ sông Tiền
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            epicAudio.playTap();
                            setRachGamView('forces');
                          }}
                          className={`px-4 py-2 text-lg font-bold transition-colors whitespace-nowrap ${
                            rachGamView === 'forces'
                              ? 'bg-[#9E2A1C] text-[#FAF6EE]'
                              : 'text-[#CBBCA5] hover:text-[#FAF6EE]'
                          }`}
                        >
                          Binh lực &amp; Hỏa công
                        </button>
                      </div>
                      <span className="hidden sm:inline font-mono text-lg font-semibold text-[#D4A34B]">
                        {xiem.decisiveBattle.location}
                      </span>
                    </div>

                    {rachGamView === 'map' ? (
                      <div className="flex-1 flex items-center justify-center">
                        <RachGamTacticalSVG activePhase={rachGamPhase} />
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col justify-center space-y-5 p-2">
                        <div className="p-5 bg-[#191411] border border-[#3B3026] space-y-4">
                          <div>
                            <div className="flex justify-between text-xl sm:text-2xl font-bold text-[#FAF6EE] mb-1.5">
                              <span>{RACH_GAM_FORCES.xiemLabel}</span>
                              <span className="font-mono text-[#D4A34B]">
                                {RACH_GAM_FORCES.xiemCount}
                              </span>
                            </div>
                            <div className="h-4 bg-[#261E18] overflow-hidden">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: RACH_GAM_FORCES.xiemPercent / 100 }}
                                transition={{ duration: 0.8, ease: EPIC_EASE }}
                                className="h-full w-full bg-[#8C7E6A] origin-left"
                              />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-xl sm:text-2xl font-bold text-[#FAF6EE] mb-1.5">
                              <span>{RACH_GAM_FORCES.taySonLabel}</span>
                              <span className="font-mono text-[#E88578]">
                                {RACH_GAM_FORCES.taySonCount}
                              </span>
                            </div>
                            <div className="h-4 bg-[#261E18] overflow-hidden">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: RACH_GAM_FORCES.taySonPercent / 100 }}
                                transition={{ duration: 0.8, delay: 0.15, ease: EPIC_EASE }}
                                className="h-full w-full bg-[#9E2A1C] origin-left"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {RACH_GAM_FORCES.weapons.map((w) => (
                            <div
                              key={w.name}
                              className="p-5 bg-[#1B1613] border border-[#3B3026]"
                            >
                              <p className="font-display text-2xl sm:text-3xl font-bold text-[#F3D8A4]">
                                {w.name}
                              </p>
                              <p className="mt-2 text-xl sm:text-2xl text-[#EFE8DA] leading-snug">
                                {w.role}
                              </p>
                              <p className="mt-2.5 font-mono text-lg font-bold text-[#D4A34B]">
                                Kết quả: {w.impact}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                    <div className="bg-[#191411] border border-[#3B3026] p-6 md:p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="grid grid-cols-3 gap-1 p-1 bg-[#120F0D] border border-[#2C241D]">
                          {xiem.decisiveBattle.phases.map((p) => {
                            const active = p.id === rachGamPhase;
                            return (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  setBattleAutoPlay(false);
                                  setRachGamPhase(p.id);
                                  epicAudio.enableIfNotMuted();
                                  epicAudio.playBattlePhase(p.id);
                                }}
                                className={`relative py-3 text-xl font-bold transition-colors ${
                                  active ? 'text-[#FAF6EE]' : 'text-[#CBBCA5]'
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="deckRachGamPhase"
                                    className="absolute inset-0 bg-[#9E2A1C]"
                                  />
                                )}
                                <span className="relative z-10">Đợt {p.id}</span>
                              </button>
                            );
                          })}
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={rachGamPhase}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="mt-5"
                          >
                            <p className="font-mono text-xl font-bold text-[#D4A34B]">
                              Đợt {rachGamPhase} ·{' '}
                              {xiem.decisiveBattle.phases[rachGamPhase - 1].timeframe}
                            </p>
                            <h3 className="mt-2 font-display text-3xl sm:text-[2.1rem] font-bold text-white leading-tight">
                              {xiem.decisiveBattle.phases[rachGamPhase - 1].headline}
                            </h3>
                            <p className="mt-3 text-2xl sm:text-[1.6rem] text-[#FAF6EE] leading-snug">
                              {xiem.decisiveBattle.phases[rachGamPhase - 1].description}
                            </p>
                            <div className="mt-4 pt-3 border-t border-[#2C241D]">
                              <p className="text-xl font-bold text-[#D4A34B]">Điểm chốt</p>
                              <p className="mt-1 text-xl sm:text-2xl text-[#E6D8C2] leading-snug">
                                {xiem.decisiveBattle.phases[rachGamPhase - 1].tacticalNote}
                              </p>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    <CuteMemoryNote tip={CUTE_MEMORY_TIPS.rachGam} theme="dark" />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 06: XIEM OUTCOMES */}
            {currentSlide.id === 'xiem-outcomes' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-5">
                    <CurtainReveal direction="center" inView={false} delay={0.15}>
                      <div className="relative border border-[#D6CBB8] bg-[#16120F] overflow-hidden">
                        <ResilientImage
                          src={ARTWORK_PLATES.rachGam.src}
                          alt={ARTWORK_PLATES.rachGam.alt}
                          title={ARTWORK_PLATES.rachGam.title}
                          className="w-full aspect-video"
                          priority
                        />
                        <button
                          type="button"
                          onClick={() => onInspectArtwork(ARTWORK_PLATES.rachGam)}
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-4 py-2 text-base font-bold bg-[#120F0D]/85 hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#42362B]"
                        >
                          <Maximize2 className="w-4 h-4" />
                          <span>Phóng to</span>
                        </button>
                      </div>
                    </CurtainReveal>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-4 bg-[#EFE8DA] border-2 border-[#CBBCA5]">
                        <p className="font-mono text-3xl sm:text-4xl font-bold text-[#9E2A1C]">
                          <AnimatedCounter target={40000} suffix="+" formatLocale />
                        </p>
                        <p className="mt-1 text-lg sm:text-xl font-bold text-[#1C1714] leading-tight">
                          Quân Xiêm bị diệt
                        </p>
                      </div>
                      <div className="p-4 bg-[#EFE8DA] border-2 border-[#CBBCA5]">
                        <p className="font-mono text-3xl sm:text-4xl font-bold text-[#9E2A1C]">
                          <AnimatedCounter target={300} suffix="" formatLocale={false} />
                        </p>
                        <p className="mt-1 text-lg sm:text-xl font-bold text-[#1C1714] leading-tight">
                          Thuyền chìm
                        </p>
                      </div>
                      <div className="p-4 bg-[#EFE8DA] border-2 border-[#CBBCA5]">
                        <p className="font-mono text-3xl sm:text-4xl font-bold text-[#9E2A1C]">
                          01 đêm
                        </p>
                        <p className="mt-1 text-lg sm:text-xl font-bold text-[#1C1714] leading-tight">
                          Quét sạch giặc
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <MaskedHeadline
                        as="h2"
                        inView={false}
                        delay={0.18}
                        className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#1C1714]"
                      >
                        Kết Quả &amp; Ý Nghĩa Lịch Sử (1785)
                      </MaskedHeadline>

                      <button
                        type="button"
                        onClick={nextSlide}
                        className="inline-flex items-center gap-2 px-5 py-3 text-xl font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors whitespace-nowrap"
                      >
                        <span>Ôn nhanh trận Xiêm</span>
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </div>

                    <div className="divide-y divide-[#D6CBB8] border-y-2 border-[#D6CBB8]">
                      {[...xiem.outcomes.results, ...xiem.outcomes.significance].map(
                        (line, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: 18 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.28 + idx * 0.1,
                              ease: EPIC_EASE,
                            }}
                            className="flex items-start gap-4 py-3.5"
                          >
                            <span className="font-mono text-2xl font-bold text-[#9E2A1C] mt-0.5 shrink-0">
                              0{idx + 1}
                            </span>
                            <p className="text-2xl sm:text-[1.6rem] text-[#1C1714] leading-snug font-medium">
                              {line}
                            </p>
                          </motion.div>
                        )
                      )}
                    </div>

                    <CuteMemoryNote tip={CUTE_MEMORY_TIPS.xiemOutcomes} theme="light" />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 07 (NEW): XIEM QUIZ */}
            {currentSlide.id === 'xiem-quiz' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <CampaignQuizPanel
                  title="Ôn Nhanh: Chiến Thắng Quân Xiêm (1785)"
                  subtitle="Slide 07 · Thử tài khán giả sau Phần I · Rạch Gầm – Xoài Mút"
                  mascot="boat"
                  questions={XIEM_QUIZ_QUESTIONS}
                  theme="dark"
                  onScoreChange={setXiemQuizScore}
                  onFinishAction={nextSlide}
                  finishActionLabel="Sang Phần II: Chống Thanh"
                />
              </div>
            )}

            {/* SLIDE 08: THANH CAUSES */}
            {currentSlide.id === 'thanh-causes' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <motion.div
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex flex-wrap items-center gap-3 text-xl sm:text-2xl text-[#9E2A1C] font-bold mb-2"
                >
                  <span>{thanh.partLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{thanh.era}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#4A4036]">{thanh.enemySummary}</span>
                </motion.div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <MaskedHeadline
                    as="h2"
                    inView={false}
                    delay={0.14}
                    className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#1C1714] leading-tight"
                  >
                    {thanh.title}: {thanh.causes.heading}
                  </MaskedHeadline>

                  <button
                    type="button"
                    onClick={() => {
                      epicAudio.playTap();
                      setShowThanhBalance((v) => !v);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 text-lg sm:text-xl font-bold bg-[#1C1714] hover:bg-[#9E2A1C] text-[#FAF6EE] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Swords className="w-6 h-6 text-[#D4A34B]" />
                    <span>
                      {showThanhBalance
                        ? 'Ẩn tương quan binh lực'
                        : 'Xem tương quan binh lực'}
                    </span>
                  </button>
                </div>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.25, ease: EPIC_EASE }}
                  className="mt-4 h-[2px] bg-gradient-to-r from-[#9E2A1C] via-[#D4A34B] to-transparent origin-left"
                />

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {thanh.causes.points.map((pt, idx) => (
                    <TiltCard
                      key={pt.index}
                      inView={false}
                      delay={0.24 + idx * 0.12}
                      className="bg-[#EFE8DA] border-2 border-[#CBBCA5] p-6 sm:p-8"
                    >
                      <span className="font-mono tabular-nums text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#9E2A1C]">
                        {pt.index}
                      </span>
                      <h3 className="mt-2 font-display text-3xl sm:text-[2.1rem] font-bold text-[#1C1714] leading-tight">
                        {pt.title}
                      </h3>
                      <p className="mt-3 text-2xl sm:text-[1.75rem] text-[#1C1714] leading-snug font-medium">
                        {pt.description}
                      </p>
                    </TiltCard>
                  ))}
                </div>

                <AnimatePresence>
                  {showThanhBalance && (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.4, ease: EPIC_EASE }}
                      className="mt-5 p-6 bg-[#E6DDD0] border-2 border-[#CBBCA5]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1714]">
                          Tương Quan Binh Lực (1788 – 1789)
                        </h3>
                        <span className="font-mono text-xl font-bold text-[#9E2A1C]">
                          10 vạn tinh binh đối đầu 29 vạn quân Thanh
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <div className="flex justify-between text-xl sm:text-2xl font-bold text-[#1C1714] mb-2">
                            <span>{NGOC_HOI_FORCES.qingLabel}</span>
                            <span className="font-mono text-[#7C2217]">
                              {NGOC_HOI_FORCES.qingCount}
                            </span>
                          </div>
                          <div className="h-4 w-full bg-[#D6CBB8] overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: NGOC_HOI_FORCES.qingPercent / 100 }}
                              transition={{ duration: 1, delay: 0.2, ease: EPIC_EASE }}
                              className="h-full w-full bg-[#6B5F51] origin-left"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xl sm:text-2xl font-bold text-[#1C1714] mb-2">
                            <span>{NGOC_HOI_FORCES.taySonLabel}</span>
                            <span className="font-mono text-[#9E2A1C]">
                              {NGOC_HOI_FORCES.taySonCount}
                            </span>
                          </div>
                          <div className="h-4 w-full bg-[#D6CBB8] overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: NGOC_HOI_FORCES.taySonPercent / 100 }}
                              transition={{ duration: 1, delay: 0.35, ease: EPIC_EASE }}
                              className="h-full w-full bg-[#9E2A1C] origin-left"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <CuteMemoryNote tip={CUTE_MEMORY_TIPS.thanhCauses} theme="light" />
              </div>
            )}

            {/* SLIDE 09: QUANG TRUNG PROCLAMATION */}
            {currentSlide.id === 'quang-trung-leader' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-4">
                    <CurtainReveal direction="up" inView={false} delay={0.15}>
                      <div className="relative bg-[#1B1613] border border-[#3B3026] overflow-hidden">
                        <ResilientImage
                          src={thanh.leadership.chiefPortrait.src}
                          alt={thanh.leadership.chiefPortrait.alt}
                          title={thanh.leadership.chiefName}
                          className="w-full aspect-[4/4.5]"
                          imgClassName="w-full h-full object-cover object-top"
                          priority
                        />
                        <button
                          type="button"
                          onClick={() =>
                            onInspectArtwork(thanh.leadership.chiefPortrait)
                          }
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-4 py-2 text-base font-bold bg-[#120F0D]/85 hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#42362B]"
                        >
                          <Maximize2 className="w-4 h-4" />
                          <span>Phóng to</span>
                        </button>
                      </div>
                    </CurtainReveal>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <p className="text-xl sm:text-2xl font-bold text-[#D4A34B]">
                          {thanh.leadership.chiefTitle}
                        </p>
                        <MaskedHeadline
                          as="h2"
                          inView={false}
                          delay={0.2}
                          className="mt-1 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#FAF6EE]"
                        >
                          {thanh.leadership.chiefName}
                        </MaskedHeadline>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          epicAudio.enableIfNotMuted();
                          epicAudio.playWarHorn(0.32);
                          window.setTimeout(() => epicAudio.playWarDrum(0.6, 62), 180);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-3 text-lg sm:text-xl font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] border-2 border-[#D4A34B]/60 transition-colors whitespace-nowrap"
                      >
                        <Flame className="w-6 h-6 text-[#F3D8A4]" />
                        <span>Gõ trống xuất quân</span>
                      </button>
                    </div>

                    <div className="py-3.5 border-y border-[#3B3026]">
                      <p className="font-display text-2xl sm:text-3xl lg:text-4xl italic text-[#F3D8A4] leading-snug">
                        “<StaggeredQuote text={thanh.leadership.keyQuote} inView={false} delay={0.32} />”
                      </p>
                    </div>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-2xl sm:text-[1.6rem] text-[#FAF6EE] leading-snug"
                    >
                      {thanh.leadership.chiefBio}
                    </motion.p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {thanh.leadership.commanders.map((cmd, idx) => {
                        const isSelected = selectedThanhCmd === cmd.name;
                        const anecdote = COMMANDER_ANECDOTES[cmd.name];
                        return (
                          <motion.button
                            key={cmd.name}
                            type="button"
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.46 + idx * 0.08, ease: EPIC_EASE }}
                            onClick={() => {
                              epicAudio.enableIfNotMuted();
                              epicAudio.playFlipCard();
                              setSelectedThanhCmd(isSelected ? null : cmd.name);
                            }}
                            className={`text-left p-5 border-2 transition-colors ${
                              isSelected
                                ? 'bg-[#261B16] border-[#D4A34B]'
                                : 'bg-[#191411] border-[#3B3026] hover:border-[#786B59]'
                            }`}
                          >
                            <p className="font-display text-2xl sm:text-3xl font-bold text-[#FAF6EE]">
                              {cmd.name}
                            </p>
                            <p className="text-lg sm:text-xl font-bold text-[#D4A34B] mt-1">
                              {isSelected && anecdote ? anecdote.badge : cmd.title}
                            </p>
                            <p className="mt-2 text-xl sm:text-[1.4rem] text-[#EFE8DA] leading-snug">
                              {isSelected && anecdote ? anecdote.detail : cmd.role}
                            </p>
                          </motion.button>
                        );
                      })}
                    </div>

                    <CuteMemoryNote tip={CUTE_MEMORY_TIPS.quangTrung} theme="dark" />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 10: THANH TIMELINE */}
            {currentSlide.id === 'thanh-timeline' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xl sm:text-2xl font-bold text-[#9E2A1C] mb-1.5"
                >
                  Diễn biến chiến dịch phương Bắc · 11/1788 – Mùng 5 Tết 1789
                </motion.p>
                <MaskedHeadline
                  as="h2"
                  inView={false}
                  delay={0.12}
                  className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#1C1714]"
                >
                  Bốn Bước Hành Quân Thần Tốc Ra Bắc
                </MaskedHeadline>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                  <div className="lg:col-span-7 divide-y divide-[#D6CBB8] border-y-2 border-[#D6CBB8]">
                    {thanh.developments.map((ev, idx) => {
                      const active = idx === thanhStepIdx;
                      return (
                        <motion.button
                          key={ev.id}
                          type="button"
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + idx * 0.09, ease: EPIC_EASE }}
                          onClick={() => {
                            epicAudio.playTap();
                            setThanhStepIdx(idx);
                          }}
                          className="relative w-full text-left py-4 px-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5"
                        >
                          {active && (
                            <motion.span
                              layoutId="deckThanhTimeline"
                              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                              className="absolute inset-0 bg-[#E8DFCE]"
                            />
                          )}
                          <div className="relative z-10 sm:w-48 shrink-0">
                            <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#9E2A1C] block">
                              {ev.date}
                            </span>
                            <span className="text-lg font-bold text-[#5E5243]">
                              {ev.phase}
                            </span>
                          </div>
                          <div className="relative z-10">
                            <h3 className="font-display text-2xl sm:text-[1.85rem] font-bold text-[#1C1714] leading-tight">
                              {ev.title}
                            </h3>
                            <p className="mt-1.5 text-xl sm:text-2xl text-[#241E19] leading-snug">
                              {ev.summary}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-5 space-y-5">
                    <div className="bg-[#EFE8DA] border-2 border-[#CBBCA5] p-7 sm:p-8">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={thanh.developments[thanhStepIdx].id}
                          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                          transition={{ duration: 0.3, ease: EPIC_EASE }}
                        >
                          <p className="font-mono text-xl font-bold text-[#9E2A1C]">
                            {thanh.developments[thanhStepIdx].phase} ·{' '}
                            {thanh.developments[thanhStepIdx].date}
                          </p>
                          <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1C1714] leading-tight">
                            {thanh.developments[thanhStepIdx].title}
                          </h3>
                          <p className="mt-3 text-2xl sm:text-[1.65rem] text-[#1C1714] leading-snug font-medium">
                            {thanh.developments[thanhStepIdx].detail}
                          </p>
                          <div className="mt-6 pt-4 border-t border-[#CBBCA5] flex items-center justify-between gap-3">
                            <span className="font-mono text-lg font-bold text-[#5E5243]">
                              Bước {thanhStepIdx + 1}/4
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                epicAudio.playTap();
                                setThanhStepIdx((p) => (p + 1) % 4);
                              }}
                              className="inline-flex items-center gap-2 px-5 py-3 text-xl font-bold bg-[#9E2A1C] hover:bg-[#7C2217] text-[#FAF6EE] transition-colors whitespace-nowrap"
                            >
                              <span>Mốc kế tiếp</span>
                              <ChevronRight className="w-6 h-6" />
                            </button>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <CuteMemoryNote tip={CUTE_MEMORY_TIPS.thanhTimeline} theme="light" />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 11: NGOC HOI - DONG DA BATTLE */}
            {currentSlide.id === 'ngoc-hoi-battle' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#2C241D]">
                  <div>
                    <p className="text-xl sm:text-2xl font-mono font-bold text-[#D4A34B]">
                      {thanh.decisiveBattle.sectionIndex} ·{' '}
                      {thanh.decisiveBattle.date}
                    </p>
                    <MaskedHeadline
                      as="h2"
                      inView={false}
                      delay={0.1}
                      className="mt-1 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#FAF6EE]"
                    >
                      {thanh.decisiveBattle.name}
                    </MaskedHeadline>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        epicAudio.enableIfNotMuted();
                        epicAudio.playBattlePhase(1);
                        setNgocHoiView('map');
                        setNgocHoiPhase(1);
                        setBattleAutoPlay(true);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 text-lg sm:text-xl font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors whitespace-nowrap"
                    >
                      <Play className="w-5 h-5" />
                      <span>Phát diễn biến</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onInspectArtwork(thanh.decisiveBattle.artwork)
                      }
                      className="inline-flex items-center gap-2 px-5 py-3 text-lg sm:text-xl font-bold bg-[#1B1613] hover:bg-[#2B221B] text-[#E8DBC4] border-2 border-[#3B3026] transition-colors whitespace-nowrap"
                    >
                      <Maximize2 className="w-5 h-5 text-[#D4A34B]" />
                      <span>Xem tranh trận đánh</span>
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  <div className="lg:col-span-7 bg-[#15110E] border border-[#3B3026] p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#2C241D]">
                      <div className="inline-flex bg-[#120F0D] border border-[#2C241D] p-1">
                        <button
                          type="button"
                          onClick={() => {
                            epicAudio.playTap();
                            setNgocHoiView('map');
                          }}
                          className={`px-4 py-2 text-lg font-bold transition-colors whitespace-nowrap ${
                            ngocHoiView === 'map'
                              ? 'bg-[#9E2A1C] text-[#FAF6EE]'
                              : 'text-[#CBBCA5] hover:text-[#FAF6EE]'
                          }`}
                        >
                          Sơ đồ 5 mũi tiến công
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            epicAudio.playTap();
                            setNgocHoiView('weapons');
                          }}
                          className={`px-4 py-2 text-lg font-bold transition-colors whitespace-nowrap ${
                            ngocHoiView === 'weapons'
                              ? 'bg-[#9E2A1C] text-[#FAF6EE]'
                              : 'text-[#CBBCA5] hover:text-[#FAF6EE]'
                          }`}
                        >
                          Vũ khí &amp; Đột kích
                        </button>
                      </div>
                      <span className="hidden sm:inline font-mono text-lg font-semibold text-[#D4A34B]">
                        {thanh.decisiveBattle.location}
                      </span>
                    </div>

                    {ngocHoiView === 'map' ? (
                      <div className="flex-1 flex items-center justify-center">
                        <NgocHoiTacticalSVG activePhase={ngocHoiPhase} />
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col justify-center space-y-3.5 p-2">
                        {NGOC_HOI_FORCES.weapons.map((w, idx) => (
                          <motion.div
                            key={w.name}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-5 bg-[#191411] border border-[#3B3026]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-display text-2xl sm:text-3xl font-bold text-[#F3D8A4]">
                                0{idx + 1}. {w.name}
                              </p>
                              <Shield className="w-6 h-6 text-[#D4A34B]" />
                            </div>
                            <p className="mt-2 text-xl sm:text-2xl text-[#FAF6EE] leading-snug">
                              {w.role}
                            </p>
                            <p className="mt-2 font-mono text-lg font-bold text-[#D4A34B]">
                              Tác dụng: {w.impact}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                    <div className="bg-[#191411] border border-[#3B3026] p-6 md:p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="grid grid-cols-3 gap-1 p-1 bg-[#120F0D] border border-[#2C241D]">
                          {thanh.decisiveBattle.phases.map((p) => {
                            const active = p.id === ngocHoiPhase;
                            return (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  setBattleAutoPlay(false);
                                  setNgocHoiPhase(p.id);
                                  epicAudio.enableIfNotMuted();
                                  epicAudio.playBattlePhase(p.id);
                                }}
                                className={`relative py-3 text-xl font-bold transition-colors ${
                                  active ? 'text-[#FAF6EE]' : 'text-[#CBBCA5]'
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="deckNgocHoiPhase"
                                    className="absolute inset-0 bg-[#9E2A1C]"
                                  />
                                )}
                                <span className="relative z-10">Đợt {p.id}</span>
                              </button>
                            );
                          })}
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={ngocHoiPhase}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="mt-5"
                          >
                            <p className="font-mono text-xl font-bold text-[#D4A34B]">
                              Đợt {ngocHoiPhase} ·{' '}
                              {thanh.decisiveBattle.phases[ngocHoiPhase - 1].timeframe}
                            </p>
                            <h3 className="mt-2 font-display text-3xl sm:text-[2.1rem] font-bold text-white leading-tight">
                              {thanh.decisiveBattle.phases[ngocHoiPhase - 1].headline}
                            </h3>
                            <p className="mt-3 text-2xl sm:text-[1.6rem] text-[#FAF6EE] leading-snug">
                              {thanh.decisiveBattle.phases[ngocHoiPhase - 1].description}
                            </p>
                            <div className="mt-4 pt-3 border-t border-[#2C241D]">
                              <p className="text-xl font-bold text-[#D4A34B]">Điểm chốt</p>
                              <p className="mt-1 text-xl sm:text-2xl text-[#E6D8C2] leading-snug">
                                {thanh.decisiveBattle.phases[ngocHoiPhase - 1].tacticalNote}
                              </p>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    <CuteMemoryNote tip={CUTE_MEMORY_TIPS.ngocHoi} theme="dark" />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 12 (NEW): THANH QUIZ */}
            {currentSlide.id === 'thanh-quiz' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <CampaignQuizPanel
                  title="Ôn Nhanh: Đại Thắng Quân Thanh (1789)"
                  subtitle="Slide 12 · Thử tài khán giả sau Phần II · Ngọc Hồi – Đống Đa"
                  mascot="elephant"
                  questions={THANH_QUIZ_QUESTIONS}
                  theme="light"
                  onScoreChange={setThanhQuizScore}
                  onFinishAction={nextSlide}
                  finishActionLabel="Xem bảng đối chiếu"
                />
              </div>
            )}

            {/* SLIDE 13: TRIUMPH & COMPARISON */}
            {currentSlide.id === 'triumph-compare' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                  <div className="lg:col-span-5">
                    <CurtainReveal direction="left" inView={false} delay={0.12}>
                      <div className="relative border border-[#D6CBB8] bg-[#16120F] overflow-hidden">
                        <ResilientImage
                          src={ARTWORK_PLATES.triumph.src}
                          alt={ARTWORK_PLATES.triumph.alt}
                          title={ARTWORK_PLATES.triumph.title}
                          className="w-full aspect-[4/3]"
                          priority
                        />
                        <button
                          type="button"
                          onClick={() => onInspectArtwork(ARTWORK_PLATES.triumph)}
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-4 py-2 text-base font-bold bg-[#120F0D]/85 hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#42362B]"
                        >
                          <Maximize2 className="w-4 h-4" />
                          <span>Phóng to</span>
                        </button>
                      </div>
                    </CurtainReveal>
                    <p className="mt-4 font-display text-2xl sm:text-3xl italic text-[#1C1714] leading-snug">
                      “<StaggeredQuote text={thanh.outcomes.epicQuote.text} inView={false} delay={0.4} />”
                    </p>
                    <p className="mt-1.5 text-lg font-bold text-[#5E5243]">
                      — {thanh.outcomes.epicQuote.attribution}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <MaskedHeadline
                        as="h2"
                        inView={false}
                        delay={0.14}
                        className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#1C1714]"
                      >
                        Song Kiếm Trấn Quốc: 1785 &amp; 1789
                      </MaskedHeadline>

                      <button
                        type="button"
                        onClick={nextSlide}
                        className="inline-flex items-center gap-2 px-5 py-3 text-xl font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors whitespace-nowrap"
                      >
                        <span>Sang Slide 14: Tổng kết</span>
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </div>

                    <div className="border-2 border-[#CBBCA5] bg-[#EFE8DA] overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xl sm:text-[1.35rem]">
                        <thead>
                          <tr className="border-b-2 border-[#CBBCA5] bg-[#E6DDD0]">
                            <th className="py-3.5 px-4 font-display text-xl sm:text-2xl font-bold text-[#1C1714]">
                              Tiêu chí
                            </th>
                            <th className="py-3.5 px-4 font-display text-xl sm:text-2xl font-bold text-[#9E2A1C]">
                              Chống Xiêm (1785)
                            </th>
                            <th className="py-3.5 px-4 font-display text-xl sm:text-2xl font-bold text-[#9E2A1C]">
                              Chống Thanh (1789)
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#CBBCA5]">
                          {COMPARISON_ROWS.map((row, idx) => {
                            const focused = compareFocusRow === idx;
                            return (
                              <motion.tr
                                key={row.criterion}
                                initial={{ opacity: 0, x: 14 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.25 + idx * 0.08 }}
                                onClick={() => {
                                  epicAudio.playTap();
                                  setCompareFocusRow(focused ? null : idx);
                                }}
                                className={`cursor-pointer transition-colors ${
                                  focused ? 'bg-[#E2D6C2]' : 'hover:bg-[#E7DEC9]'
                                }`}
                              >
                                <td className="py-3.5 px-4 font-bold text-[#1C1714]">
                                  {row.criterion}
                                </td>
                                <td className="py-3.5 px-4 text-[#1C1714] tabular-nums leading-snug font-medium">
                                  {row.xiem}
                                </td>
                                <td className="py-3.5 px-4 text-[#1C1714] tabular-nums leading-snug font-medium">
                                  {row.thanh}
                                </td>
                              </motion.tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    <CuteMemoryNote tip={CUTE_MEMORY_TIPS.compare} theme="light" />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 14: SUMMARY SCOREBOARD & 3 MILITARY SECRETS */}
            {currentSlide.id === 'quiz-legacy' && (
              <div className="relative z-10 max-w-[1460px] mx-auto w-full px-6 md:px-12 py-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#2C241D]">
                  <div>
                    <p className="text-xl sm:text-2xl font-mono font-bold text-[#D4A34B]">
                      Slide 14 · Tổng kết điểm lớp học &amp; Góc bí mật quân sự
                    </p>
                    <MaskedHeadline
                      as="h2"
                      inView={false}
                      delay={0.1}
                      className="mt-1 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#FAF6EE]"
                    >
                      Bí Mật Thần Tốc &amp; Thành Tích Cả Lớp
                    </MaskedHeadline>
                  </div>

                  <div className="px-6 py-3 bg-[#1B1613] border-2 border-[#D4A34B]/70 flex items-center gap-3 shrink-0">
                    <Award className="w-7 h-7 text-[#D4A34B]" />
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#FAF6EE]">
                      Tổng điểm: {totalScore}/{totalQuestions}
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  {/* Left: Cute Summary Trophy & Score Breakdown */}
                  <div className="lg:col-span-5 bg-[#191411] border-2 border-[#D4A34B]/50 p-7 flex flex-col justify-between gap-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="flex items-center gap-3">
                        <CuteMascotSVG type="general" size={96} mood="cheer" />
                        <CuteMascotSVG type="blossom" size={86} mood="happy" />
                      </div>

                      <h3 className="mt-5 font-display text-3xl sm:text-4xl font-bold text-[#F3D8A4]">
                        Hoàn Thành Xuất Sắc!
                      </h3>
                      <p className="mt-2 text-2xl sm:text-[1.6rem] text-[#FAF6EE] leading-snug">
                        Cảm ơn cô/thầy và các bạn đã cùng hành quân qua 2 chiến công lẫy lừng năm 1785 &amp; 1789!
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => goToSlide(6)}
                        className="p-5 bg-[#120F0D] border-2 border-[#3B3026] hover:border-[#D4A34B] text-left transition-colors"
                      >
                        <p className="font-mono text-base font-bold text-[#D4A34B]">
                          Phần I · Xiêm
                        </p>
                        <p className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-white">
                          {xiemQuizScore}/{XIEM_QUIZ_QUESTIONS.length}
                        </p>
                        <p className="mt-1 text-lg text-[#CBBCA5]">
                          Mở lại câu hỏi Xiêm
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => goToSlide(11)}
                        className="p-5 bg-[#120F0D] border-2 border-[#3B3026] hover:border-[#D4A34B] text-left transition-colors"
                      >
                        <p className="font-mono text-base font-bold text-[#D4A34B]">
                          Phần II · Thanh
                        </p>
                        <p className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-white">
                          {thanhQuizScore}/{THANH_QUIZ_QUESTIONS.length}
                        </p>
                        <p className="mt-1 text-lg text-[#CBBCA5]">
                          Mở lại câu hỏi Thanh
                        </p>
                      </button>
                    </div>
                  </div>

                  {/* Right: 3 Interactive Flip Military Secret Cards */}
                  <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                    <p className="font-mono text-lg sm:text-xl font-bold text-[#D4A34B]">
                      3 BÍ MẬT LÀM NÊN KỲ TÍCH (BẤM ĐỂ LẬT MỞ)
                    </p>

                    <div className="flex-1 flex flex-col gap-4">
                      {MILITARY_SECRETS.map((item) => {
                        const isRevealed = Boolean(flippedSecrets[item.id]);
                        return (
                          <motion.button
                            key={item.id}
                            type="button"
                            onClick={() => toggleSecretCard(item.id)}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.99 }}
                            className={`text-left p-5 sm:p-6 border-2 transition-colors flex-1 flex flex-col justify-between ${
                              isRevealed
                                ? 'bg-[#221914] border-[#D4A34B]'
                                : 'bg-[#191411] border-[#3B3026] hover:border-[#D4A34B]/70'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-base sm:text-lg font-bold text-[#D4A34B]">
                                {item.code}
                              </span>
                              <span className="font-mono text-base sm:text-lg font-bold text-[#CBBCA5]">
                                {isRevealed ? 'Thu gọn ▲' : 'Bấm lật mật mã ▼'}
                              </span>
                            </div>

                            <h4 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#FAF6EE] leading-tight">
                              {item.title}
                            </h4>

                            <AnimatePresence mode="wait">
                              {isRevealed ? (
                                <motion.div
                                  key="open"
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -4 }}
                                  transition={{ duration: 0.22 }}
                                  className="mt-2 space-y-1.5"
                                >
                                  <p className="text-xl sm:text-2xl text-[#FAF6EE] leading-snug">
                                    {item.secret}
                                  </p>
                                  <p className="font-mono text-lg sm:text-xl font-bold text-[#F3D8A4] pt-1">
                                    ★ {item.fact}
                                  </p>
                                </motion.div>
                              ) : (
                                <motion.p
                                  key="closed"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  className="mt-2 text-xl sm:text-2xl italic text-[#CBBCA5] leading-snug"
                                >
                                  {item.hook}
                                </motion.p>
                              )}
                            </AnimatePresence>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Slide Overview Grid Drawer */}
        <AnimatePresence>
          {showOverview && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 z-40 bg-[#0D0B09]/95 backdrop-blur-md p-6 md:p-10 overflow-y-auto"
            >
              <div className="max-w-[1480px] mx-auto">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#2C241D]">
                  <div>
                    <h3 className="font-display text-3xl md:text-4xl font-bold text-[#FAF6EE]">
                      Mục Lục {SLIDES.length} Slide Trình Chiếu
                    </h3>
                    <p className="text-lg sm:text-xl text-[#B3A58F] mt-1">
                      Chọn một slide để chuyển tới ngay lập tức
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowOverview(false)}
                    className="px-5 py-3 text-lg font-bold bg-[#261E18] hover:bg-[#9E2A1C] text-[#FAF6EE] border border-[#3B3026]"
                  >
                    Đóng mục lục
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {SLIDES.map((s, idx) => {
                    const isCurrent = idx === slideIndex;
                    const isHighlight = s.isQuiz || s.id === 'quiz-legacy';
                    return (
                      <motion.button
                        key={s.id}
                        type="button"
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          goToSlide(idx);
                          setShowOverview(false);
                        }}
                        className={`text-left p-5 border-2 transition-colors flex flex-col justify-between min-h-[148px] ${
                          isCurrent
                            ? 'bg-[#9E2A1C]/25 border-[#D4A34B]'
                            : isHighlight
                              ? 'bg-[#261B15] border-[#D4A34B]/55 hover:border-[#D4A34B]'
                              : s.theme === 'dark'
                                ? 'bg-[#191411] border-[#3B3026] hover:border-[#D4A34B]'
                                : 'bg-[#241D18] border-[#3B3026] hover:border-[#D4A34B]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-base font-bold text-[#D4A34B]">
                            Slide {s.index}
                          </span>
                          {s.isQuiz && (
                            <span className="font-mono text-sm font-bold text-[#F3D8A4]">
                              ★ Câu hỏi ôn bài
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-display text-xl font-bold text-[#FAF6EE] leading-snug">
                            {s.title}
                          </p>
                          <p className="mt-1.5 text-base text-[#CBBCA5] truncate">
                            {s.subtitle}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Presenter Control Bar */}
      <div className="relative z-30 bg-[#120F0D]/95 border-t border-[#2C241D]">
        {isAutoPlay && !showOverview && (
          <motion.div
            key={`progress-${slideIndex}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 8, ease: 'linear' }}
            className="h-[2px] w-full bg-[#D4A34B] origin-left"
          />
        )}

        <div className="px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="hidden lg:inline text-base font-medium text-[#B3A58F] whitespace-nowrap">
              Hiệu ứng chuyển:
            </span>
            <div
              role="tablist"
              aria-label="Chọn hiệu ứng chuyển slide"
              className="inline-flex items-center p-1 bg-[#1B1613] border border-[#3B3026]"
            >
              {TRANSITION_OPTIONS.map((opt) => {
                const active = transitionPreset === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTransitionPreset(opt.id)}
                    className={`relative px-3.5 py-1.5 text-sm md:text-base font-bold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#120F0D]'
                        : 'text-[#B3A58F] hover:text-[#FAF6EE]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="deckTransitionTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 bg-[#D4A34B]"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {SLIDES.map((s, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Chuyển đến slide ${s.index}`}
                  className={`h-2.5 transition-all duration-300 ${
                    active
                      ? 'w-8 bg-[#D4A34B]'
                      : s.isQuiz
                        ? 'w-3.5 bg-[#9E2A1C] hover:bg-[#D4A34B]'
                        : 'w-3 bg-[#3B3026] hover:bg-[#786B59]'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsAutoPlay((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm md:text-base font-bold border transition-colors whitespace-nowrap shrink-0 ${
                isAutoPlay
                  ? 'bg-[#D4A34B] text-[#120F0D] border-[#D4A34B]'
                  : 'bg-[#1B1613] text-[#CBBCA5] border-[#3B3026] hover:text-[#FAF6EE]'
              }`}
              title="Phím tắt: P"
            >
              {isAutoPlay ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span className="hidden sm:inline">Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span className="hidden sm:inline">Tự chạy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={prevSlide}
              disabled={slideIndex === 0}
              className="inline-flex items-center justify-center w-11 h-10 bg-[#1B1613] hover:bg-[#2B221B] disabled:opacity-35 text-[#FAF6EE] border border-[#3B3026] transition-colors"
              aria-label="Slide trước"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              disabled={slideIndex === SLIDES.length - 1 && !isAutoPlay}
              className="inline-flex items-center gap-1.5 px-5 h-10 bg-[#9E2A1C] hover:bg-[#B43323] disabled:opacity-35 text-base font-bold text-[#FAF6EE] transition-colors whitespace-nowrap"
              aria-label="Slide tiếp theo"
            >
              <span>Tiếp</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Laser Pointer & Click Ripples */}
      {laserActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          <div
            style={{
              transform: `translate3d(${pointerPos.x - 10}px, ${pointerPos.y - 10}px, 0)`,
            }}
            className="w-5 h-5 rounded-full bg-[#DC4C3E]/90 shadow-[0_0_22px_8px_rgba(220,76,62,0.75)] ring-2 ring-[#F5D08A] transition-transform duration-75 ease-out"
          />
          {clickRipples.map((ripple) => (
            <motion.span
              key={ripple.id}
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 2.8, opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              style={{
                left: ripple.x - 18,
                top: ripple.y - 18,
              }}
              className="absolute w-9 h-9 rounded-full border-2 border-[#D4A34B]"
            />
          ))}
        </div>
      )}
    </div>
  );
}
