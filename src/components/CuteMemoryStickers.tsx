import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Maximize2,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import type { QuizQuestion } from '../data/historicalData';
import { EPIC_EASE } from './SlideMotion';
import { epicAudio } from '../utils/epicAudio';

export type MascotType = 'general' | 'boat' | 'elephant' | 'blossom';

export function CuteMascotSVG({
  type,
  size = 76,
  mood = 'happy',
}: {
  type: MascotType;
  size?: number;
  mood?: 'happy' | 'cheer' | 'encourage';
}) {
  if (type === 'boat') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 88 88"
        fill="none"
        animate={{ y: [0, -4, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="44" cy="44" r="40" fill="#2A1F18" stroke="#D4A34B" strokeWidth="2.5" />
        {/* Sail */}
        <path
          d="M44 16 L66 44 L44 44 Z"
          fill="#C9483B"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="44" y1="14" x2="44" y2="50" stroke="#F3D8A4" strokeWidth="3" strokeLinecap="round" />
        {/* Little Flag */}
        <path d="M44 14 L56 18 L44 22 Z" fill="#F3D8A4" />
        {/* Boat Hull */}
        <path
          d="M18 48 Q44 54 70 48 L63 63 Q44 68 25 63 Z"
          fill="#D4A34B"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Cute Eyes & Rosy Cheeks */}
        <circle cx="36" cy="56" r="2.6" fill="#1C1714" />
        <circle cx="52" cy="56" r="2.6" fill="#1C1714" />
        <circle cx="31.5" cy="58.5" r="3" fill="#E88578" opacity="0.85" />
        <circle cx="56.5" cy="58.5" r="3" fill="#E88578" opacity="0.85" />
        <path d="M40 57 Q44 61 48 57" stroke="#1C1714" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Cute Waves */}
        <path
          d="M16 69 Q25 65 34 69 T52 69 T72 69"
          stroke="#7CC4E0"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </motion.svg>
    );
  }

  if (type === 'elephant') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 88 88"
        fill="none"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="44" cy="44" r="40" fill="#2A1F18" stroke="#D4A34B" strokeWidth="2.5" />
        {/* Little Flag */}
        <line x1="56" y1="16" x2="56" y2="34" stroke="#F3D8A4" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M56 16 L70 21 L56 26 Z" fill="#C9483B" />
        {/* Saddle */}
        <rect x="38" y="30" width="22" height="14" rx="4" fill="#9E2A1C" stroke="#F3D8A4" strokeWidth="1.8" />
        {/* Body */}
        <rect x="28" y="38" width="36" height="24" rx="11" fill="#B8B0A4" stroke="#FAF6EE" strokeWidth="2" />
        {/* Legs */}
        <rect x="33" y="56" width="8" height="12" rx="3" fill="#A59D91" stroke="#FAF6EE" strokeWidth="1.5" />
        <rect x="51" y="56" width="8" height="12" rx="3" fill="#A59D91" stroke="#FAF6EE" strokeWidth="1.5" />
        {/* Head */}
        <circle cx="31" cy="42" r="14" fill="#C9C2B6" stroke="#FAF6EE" strokeWidth="2" />
        {/* Ear */}
        <ellipse cx="40" cy="42" rx="6" ry="9" fill="#B2AAA0" stroke="#FAF6EE" strokeWidth="1.6" />
        {/* Trunk */}
        <path
          d="M19 46 Q12 46 13 38 Q14 34 18 35"
          stroke="#FAF6EE"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Cute Eyes & Blush */}
        <circle cx="27" cy="40" r="2.4" fill="#1C1714" />
        <circle cx="23" cy="44" r="2.8" fill="#E88578" opacity="0.85" />
        <path d="M25 45 Q29 48 32 45" stroke="#1C1714" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </motion.svg>
    );
  }

  if (type === 'blossom') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 88 88"
        fill="none"
        animate={{ rotate: [-3, 3, -3], scale: [1, 1.04, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="44" cy="44" r="40" fill="#2A1F18" stroke="#D4A34B" strokeWidth="2.5" />
        {/* 5 Petals */}
        <circle cx="44" cy="24" r="12" fill="#F29B92" stroke="#FAF6EE" strokeWidth="2" />
        <circle cx="63" cy="38" r="12" fill="#F29B92" stroke="#FAF6EE" strokeWidth="2" />
        <circle cx="56" cy="60" r="12" fill="#F29B92" stroke="#FAF6EE" strokeWidth="2" />
        <circle cx="32" cy="60" r="12" fill="#F29B92" stroke="#FAF6EE" strokeWidth="2" />
        <circle cx="25" cy="38" r="12" fill="#F29B92" stroke="#FAF6EE" strokeWidth="2" />
        {/* Smiling Face Center */}
        <circle cx="44" cy="45" r="14" fill="#F7D786" stroke="#FAF6EE" strokeWidth="2" />
        <circle cx="39" cy="43" r="2.3" fill="#1C1714" />
        <circle cx="49" cy="43" r="2.3" fill="#1C1714" />
        <circle cx="35" cy="47" r="2.5" fill="#E8776D" opacity="0.8" />
        <circle cx="53" cy="47" r="2.5" fill="#E8776D" opacity="0.8" />
        <path d="M40 48 Q44 52 48 48" stroke="#1C1714" strokeWidth="2" strokeLinecap="round" fill="none" />
      </motion.svg>
    );
  }

  // Default: Cute Chibi General (Nguyễn Huệ / Quang Trung)
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      animate={
        mood === 'cheer'
          ? { y: [0, -7, 0], rotate: [-4, 4, -4] }
          : { y: [0, -4, 0] }
      }
      transition={{ duration: mood === 'cheer' ? 1.4 : 3, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="44" cy="44" r="40" fill="#2A1F18" stroke="#D4A34B" strokeWidth="2.5" />
      {/* Red Cape / Armor */}
      <path
        d="M24 72 C24 56 64 56 64 72 Z"
        fill="#9E2A1C"
        stroke="#F3D8A4"
        strokeWidth="2"
      />
      {/* Gold Collar */}
      <path d="M34 57 Q44 63 54 57" stroke="#F3D8A4" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* Chibi Head */}
      <circle cx="44" cy="41" r="16" fill="#FBE0C4" stroke="#FAF6EE" strokeWidth="2" />
      {/* Red Hero Headband / Helmet */}
      <path
        d="M27 36 C27 22 61 22 61 36 Z"
        fill="#B83223"
        stroke="#F3D8A4"
        strokeWidth="2"
      />
      {/* Gold Emblem on Hat */}
      <circle cx="44" cy="27" r="4.2" fill="#F3D8A4" />
      {/* Eyes */}
      {mood === 'cheer' ? (
        <>
          <path d="M35 40 Q38 36 41 40" stroke="#1C1714" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M47 40 Q50 36 53 40" stroke="#1C1714" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="38" cy="40" r="2.6" fill="#1C1714" />
          <circle cx="50" cy="40" r="2.6" fill="#1C1714" />
          <circle cx="37.2" cy="39.2" r="0.9" fill="#FFFFFF" />
          <circle cx="49.2" cy="39.2" r="0.9" fill="#FFFFFF" />
        </>
      )}
      {/* Rosy Cheeks */}
      <circle cx="33" cy="44" r="3" fill="#E88578" opacity="0.85" />
      <circle cx="55" cy="44" r="3" fill="#E88578" opacity="0.85" />
      {/* Smile */}
      {mood === 'encourage' ? (
        <path d="M40 47 Q44 45 48 47" stroke="#1C1714" strokeWidth="2" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M39 46 Q44 51 49 46" stroke="#1C1714" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      )}
      {/* Cute Flag Ribbon */}
      <path d="M60 32 L72 24 L69 34 Z" fill="#D4A34B" />
    </motion.svg>
  );
}

interface CampaignQuizPanelProps {
  title: string;
  subtitle: string;
  mascot: MascotType;
  questions: QuizQuestion[];
  theme?: 'dark' | 'light';
  onScoreChange?: (score: number) => void;
  onFinishAction?: () => void;
  finishActionLabel?: string;
}

export function CampaignQuizPanel({
  title,
  subtitle,
  mascot,
  questions,
  theme = 'dark',
  onScoreChange,
  onFinishAction,
  finishActionLabel,
}: CampaignQuizPanelProps) {
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const isDark = theme === 'dark';
  const currentQ = questions[quizIdx];
  const showResult = selectedAnswer !== null;
  const pickedCorrect = showResult && selectedAnswer === currentQ.correctIndex;

  const mascotMood: 'happy' | 'cheer' | 'encourage' = !showResult
    ? 'happy'
    : pickedCorrect
      ? 'cheer'
      : 'encourage';

  const handleChoice = (optIndex: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optIndex);
    epicAudio.enableIfNotMuted();
    if (optIndex === currentQ.correctIndex) {
      if (!answeredCorrectly[currentQ.id]) {
        const nextScore = score + 1;
        setScore(nextScore);
        setAnsweredCorrectly((prev) => ({ ...prev, [currentQ.id]: true }));
        onScoreChange?.(nextScore);
      }
      epicAudio.playVictoryFanfare();
    } else {
      epicAudio.playWarDrum(0.4, 54);
    }
  };

  const handleNext = () => {
    epicAudio.playTap();
    setSelectedAnswer(null);
    setQuizIdx((prev) => (prev + 1) % questions.length);
  };

  const handleReset = () => {
    epicAudio.playFlipCard();
    setQuizIdx(0);
    setSelectedAnswer(null);
    setAnsweredCorrectly({});
    setScore(0);
    onScoreChange?.(0);
  };

  return (
    <div className="w-full">
      <div
        className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b ${
          isDark ? 'border-[#2C241D]' : 'border-[#D6CBB8]'
        }`}
      >
        <div>
          <p
            className={`text-lg sm:text-xl font-mono font-bold ${
              isDark ? 'text-[#D4A34B]' : 'text-[#9E2A1C]'
            }`}
          >
            {subtitle}
          </p>
          <h2
            className={`mt-1 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-tight ${
              isDark ? 'text-[#FAF6EE]' : 'text-[#1C1714]'
            }`}
          >
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div
            className={`px-5 py-3 border-2 flex items-center gap-2.5 ${
              isDark
                ? 'bg-[#1B1613] border-[#D4A34B]/60 text-[#FAF6EE]'
                : 'bg-[#FFF9ED] border-[#C99B42] text-[#1C1714]'
            }`}
          >
            <Award className={`w-6 h-6 ${isDark ? 'text-[#D4A34B]' : 'text-[#9E2A1C]'}`} />
            <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold">
              Điểm: {score}/{questions.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              epicAudio.enableIfNotMuted();
              epicAudio.playFlipCard();
              setIsZoomed(true);
            }}
            className={`inline-flex items-center gap-2 px-5 py-3 text-lg sm:text-xl font-bold border-2 transition-colors whitespace-nowrap ${
              isDark
                ? 'bg-[#D4A34B] hover:bg-[#E4B864] text-[#120F0D] border-[#D4A34B]'
                : 'bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] border-[#9E2A1C]'
            }`}
          >
            <Maximize2 className="w-5 h-5" />
            <span>Phóng to câu hỏi</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className={`inline-flex items-center gap-2 px-5 py-3 text-lg sm:text-xl font-bold border-2 transition-colors whitespace-nowrap ${
              isDark
                ? 'bg-[#1B1613] hover:bg-[#9E2A1C] text-[#FAF6EE] border-[#3B3026]'
                : 'bg-[#EFE8DA] hover:bg-[#E4D9C3] text-[#1C1714] border-[#CBBCA5]'
            }`}
          >
            <RotateCcw className="w-5 h-5" />
            <span>Làm lại</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Main Question Card */}
        <div
          className={`lg:col-span-8 p-6 sm:p-8 border flex flex-col justify-between ${
            isDark
              ? 'bg-[#191411] border-[#3B3026]'
              : 'bg-[#EFE8DA] border-[#CBBCA5]'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className={`font-mono text-lg sm:text-xl font-bold inline-flex items-center gap-2 ${
                  isDark ? 'text-[#D4A34B]' : 'text-[#9E2A1C]'
                }`}
              >
                <HelpCircle className="w-6 h-6" />
                <span>
                  Câu {quizIdx + 1}/{questions.length} · {currentQ.eraTag}
                </span>
              </span>

              <div className="flex items-center gap-2">
                {questions.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      epicAudio.playTap();
                      setQuizIdx(idx);
                      setSelectedAnswer(null);
                    }}
                    className={`w-10 h-10 font-mono text-lg font-bold border-2 transition-colors ${
                      idx === quizIdx
                        ? isDark
                          ? 'bg-[#D4A34B] text-[#120F0D] border-[#D4A34B]'
                          : 'bg-[#9E2A1C] text-[#FAF6EE] border-[#9E2A1C]'
                        : answeredCorrectly[q.id]
                          ? 'bg-[#214E34] text-[#FAF6EE] border-[#429665]'
                          : isDark
                            ? 'bg-[#120F0D] text-[#CBBCA5] border-[#3B3026]'
                            : 'bg-[#F6F1E7] text-[#5E5243] border-[#CBBCA5]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-5"
              >
                <button
                  type="button"
                  onClick={() => {
                    epicAudio.enableIfNotMuted();
                    epicAudio.playFlipCard();
                    setIsZoomed(true);
                  }}
                  className="text-left w-full group cursor-zoom-in"
                  title="Bấm để phóng to câu hỏi lên toàn màn hình"
                >
                  <h3
                    className={`font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-snug transition-colors ${
                      isDark
                        ? 'text-white group-hover:text-[#F3D8A4]'
                        : 'text-[#1C1714] group-hover:text-[#9E2A1C]'
                    }`}
                  >
                    {currentQ.question}
                  </h3>
                </button>

                <div className="mt-6 grid grid-cols-1 gap-4">
                  {currentQ.options.map((option, optIdx) => {
                    const isPicked = selectedAnswer === optIdx;
                    const isCorrect = optIdx === currentQ.correctIndex;

                    let styleClass = isDark
                      ? 'bg-[#120F0D] border-[#3B3026] text-[#FAF6EE] hover:border-[#D4A34B] hover:bg-[#221A15]'
                      : 'bg-[#F6F1E7] border-[#CBBCA5] text-[#1C1714] hover:border-[#9E2A1C] hover:bg-[#FFF9ED]';

                    if (showResult) {
                      if (isCorrect) {
                        styleClass = isDark
                          ? 'bg-[#1B3B28] border-[#52B77C] text-white'
                          : 'bg-[#DFF2E5] border-[#2E8555] text-[#123120]';
                      } else if (isPicked) {
                        styleClass = isDark
                          ? 'bg-[#521A15] border-[#DC4C3E] text-[#FAF6EE]'
                          : 'bg-[#FBE2DF] border-[#C9483B] text-[#5B1610]';
                      } else {
                        styleClass = isDark
                          ? 'bg-[#120F0D] border-[#2C241D] text-[#8C7E6A] opacity-65'
                          : 'bg-[#EFE8DA] border-[#D6CBB8] text-[#786B59] opacity-65';
                      }
                    }

                    const letter = String.fromCharCode(65 + optIdx);

                    return (
                      <motion.button
                        key={option}
                        type="button"
                        whileTap={showResult ? undefined : { scale: 0.99 }}
                        onClick={() => handleChoice(optIdx)}
                        disabled={showResult}
                        className={`w-full text-left px-6 py-4 sm:py-5 border-2 transition-colors flex items-center justify-between gap-4 ${styleClass}`}
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`font-mono text-2xl sm:text-3xl font-bold mt-0.5 shrink-0 ${
                              isDark ? 'text-[#D4A34B]' : 'text-[#9E2A1C]'
                            }`}
                          >
                            {letter}.
                          </span>
                          <span className="text-2xl sm:text-[1.85rem] font-semibold leading-snug">
                            {option}
                          </span>
                        </div>
                        {showResult && isCorrect && (
                          <CheckCircle2
                            className={`w-7 h-7 shrink-0 ${
                              isDark ? 'text-[#67D595]' : 'text-[#1E7A46]'
                            }`}
                          />
                        )}
                        {showResult && isPicked && !isCorrect && (
                          <XCircle
                            className={`w-7 h-7 shrink-0 ${
                              isDark ? 'text-[#E86D61]' : 'text-[#B43323]'
                            }`}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className={`mt-6 pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isDark ? 'border-[#2C241D]' : 'border-[#CBBCA5]'
            }`}
          >
            <p
              className={`text-xl sm:text-2xl lg:text-[1.6rem] leading-relaxed ${
                showResult
                  ? isDark
                    ? 'text-[#F3D8A4]'
                    : 'text-[#1C1714] font-semibold'
                  : isDark
                    ? 'text-[#CBBCA5]'
                    : 'text-[#5E5243]'
              }`}
            >
              {showResult
                ? currentQ.explanation
                : 'Mời cả lớp cùng giơ tay chọn đáp án A, B, C hoặc D!'}
            </p>

            <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xl sm:text-2xl font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors whitespace-nowrap"
              >
                <span>
                  {quizIdx === questions.length - 1 ? 'Xem lại câu 1' : 'Câu tiếp theo'}
                </span>
                <ChevronRight className="w-6 h-6" />
              </button>

              {onFinishAction && finishActionLabel && (
                <button
                  type="button"
                  onClick={onFinishAction}
                  className={`inline-flex items-center gap-2 px-6 py-3.5 text-xl sm:text-2xl font-bold border-2 transition-colors whitespace-nowrap ${
                    isDark
                      ? 'bg-[#D4A34B] hover:bg-[#E2B765] text-[#120F0D] border-[#D4A34B]'
                      : 'bg-[#1C1714] hover:bg-[#9E2A1C] text-[#FAF6EE] border-[#1C1714]'
                  }`}
                >
                  <span>{finishActionLabel}</span>
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Cute Companion Reaction & Memory Flashcard */}
        <div
          className={`lg:col-span-4 p-6 sm:p-7 border-2 flex flex-col justify-between gap-5 ${
            isDark
              ? 'bg-[#1F1814] border-[#D4A34B]/45 text-[#FAF6EE]'
              : 'bg-[#FFF9ED] border-[#C99B42] text-[#1C1714]'
          }`}
        >
          <div className="flex flex-col items-center text-center pt-2">
            <CuteMascotSVG type={mascot} size={112} mood={mascotMood} />

            <p
              className={`mt-4 font-display text-3xl sm:text-4xl font-bold leading-tight ${
                isDark ? 'text-[#F3D8A4]' : 'text-[#9E2A1C]'
              }`}
            >
              {!showResult
                ? 'Sẵn sàng trả lời chưa nào?'
                : pickedCorrect
                  ? 'Chuẩn không cần chỉnh!'
                  : 'Suýt trúng rồi, cố lên nhé!'}
            </p>
            <p
              className={`mt-3 text-xl sm:text-2xl leading-snug ${
                isDark ? 'text-[#EFE8DA]' : 'text-[#2C241D]'
              }`}
            >
              {!showResult
                ? 'Chọn đúng để nghe tiếng kèn thắng trận và mở khóa chi tiết lịch sử thú vị!'
                : currentQ.funFact}
            </p>
          </div>

          <div
            className={`p-5 border text-left ${
              isDark
                ? 'bg-[#15110E] border-[#3B3026]'
                : 'bg-[#F6F1E7] border-[#D6CBB8]'
            }`}
          >
            <p
              className={`font-mono text-base sm:text-lg font-bold ${
                isDark ? 'text-[#D4A34B]' : 'text-[#9E2A1C]'
              }`}
            >
              Tiến độ ôn bài
            </p>
            <div className="mt-2.5 h-4 w-full bg-[#3B3026]/30 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX: Math.max(0.08, score / questions.length),
                }}
                transition={{ duration: 0.5, ease: EPIC_EASE }}
                className="h-full w-full bg-[#D4A34B] origin-left"
              />
            </div>
            <p
              className={`mt-2.5 text-lg sm:text-xl font-bold ${
                isDark ? 'text-[#FAF6EE]' : 'text-[#1C1714]'
              }`}
            >
              Đã ghi nhớ {score}/{questions.length} kiến thức trọng tâm
            </p>
          </div>
        </div>
      </div>

      {/* Giant Classroom Quiz Spotlight Modal */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomed(false)}
            className="fixed inset-0 z-[75] flex items-center justify-center p-[18px] sm:p-[28px] bg-[#090706]/90 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Phóng to câu hỏi ôn tập"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: EPIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[1380px] max-h-[92vh] overflow-y-auto border-2 p-[26px] sm:p-[42px] flex flex-col justify-between gap-[24px] ${
                isDark
                  ? 'bg-[#17120F] border-[#D4A34B] text-[#FAF6EE]'
                  : 'bg-[#FAF5EB] border-[#9E2A1C] text-[#1C1714]'
              }`}
            >
              <div className="flex items-center justify-between gap-[16px] pb-[16px] border-b border-[#3B3026]/40">
                <span
                  className={`font-mono font-bold text-[clamp(1.1rem,1.9vw,1.6rem)] ${
                    isDark ? 'text-[#D4A34B]' : 'text-[#9E2A1C]'
                  }`}
                >
                  Câu {quizIdx + 1}/{questions.length} · {currentQ.eraTag} · Điểm: {score}/{questions.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsZoomed(false)}
                  className={`inline-flex items-center gap-[8px] px-[18px] py-[10px] text-[16px] font-bold border transition-colors shrink-0 ${
                    isDark
                      ? 'bg-[#261E18] hover:bg-[#9E2A1C] text-[#FAF6EE] border-[#4A3D31]'
                      : 'bg-[#EFE8DA] hover:bg-[#9E2A1C] text-[#1C1714] hover:text-[#FAF6EE] border-[#CBBCA5]'
                  }`}
                >
                  <X className="w-[18px] h-[18px]" />
                  <span>Thu nhỏ</span>
                </button>
              </div>

              <h3 className="font-display font-bold leading-[1.18] text-[clamp(1.9rem,4vw,3.6rem)]">
                {currentQ.question}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                {currentQ.options.map((option, optIdx) => {
                  const isPicked = selectedAnswer === optIdx;
                  const isCorrect = optIdx === currentQ.correctIndex;
                  const letter = String.fromCharCode(65 + optIdx);

                  let modalOptClass = isDark
                    ? 'bg-[#221A15] border-[#4A3D31] text-white hover:border-[#D4A34B]'
                    : 'bg-[#EFE8DA] border-[#CBBCA5] text-[#1C1714] hover:border-[#9E2A1C]';
                  if (showResult) {
                    if (isCorrect) {
                      modalOptClass = isDark
                        ? 'bg-[#1B3B28] border-[#52B77C] text-white'
                        : 'bg-[#DFF2E5] border-[#2E8555] text-[#123120]';
                    } else if (isPicked) {
                      modalOptClass = isDark
                        ? 'bg-[#521A15] border-[#DC4C3E] text-[#FAF6EE]'
                        : 'bg-[#FBE2DF] border-[#C9483B] text-[#5B1610]';
                    } else {
                      modalOptClass = 'opacity-50 border-[#3B3026]/40';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={showResult}
                      onClick={() => handleChoice(optIdx)}
                      className={`text-left p-[20px] sm:p-[26px] border-2 transition-colors flex items-start gap-[14px] ${modalOptClass}`}
                    >
                      <span
                        className={`font-mono font-bold text-[clamp(1.4rem,2.6vw,2.2rem)] shrink-0 ${
                          isDark ? 'text-[#D4A34B]' : 'text-[#9E2A1C]'
                        }`}
                      >
                        {letter}.
                      </span>
                      <span className="font-semibold leading-[1.28] text-[clamp(1.35rem,2.4vw,2.15rem)]">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-[16px] pt-[16px] border-t border-[#3B3026]/40">
                <p
                  className={`font-medium leading-[1.32] text-[clamp(1.2rem,2vw,1.8rem)] max-w-[900px] ${
                    showResult
                      ? isDark
                        ? 'text-[#F3D8A4]'
                        : 'text-[#7C2217]'
                      : isDark
                        ? 'text-[#CBBCA5]'
                        : 'text-[#5E5243]'
                  }`}
                >
                  {showResult
                    ? `${currentQ.explanation} — ${currentQ.funFact}`
                    : 'Chạm trực tiếp vào đáp án A, B, C hoặc D!'}
                </p>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-[8px] px-[26px] py-[14px] text-[19px] font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {quizIdx === questions.length - 1 ? 'Quay lại câu 1' : 'Câu tiếp theo'}
                  </span>
                  <ChevronRight className="w-[22px] h-[22px]" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
