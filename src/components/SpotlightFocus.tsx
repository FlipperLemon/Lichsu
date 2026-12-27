import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { EPIC_EASE } from './SlideMotion';
import { epicAudio } from '../utils/epicAudio';

export type FontScaleMode = 'large' | 'xlarge' | 'giant';

export const FONT_SCALE_OPTIONS: {
  id: FontScaleMode;
  short: string;
  label: string;
}[] = [
  { id: 'large', short: 'A', label: 'Cỡ lớn' },
  { id: 'xlarge', short: 'A+', label: 'Rất to' },
  { id: 'giant', short: 'A++', label: 'Siêu to' },
];

const FONT_SCALE_STORAGE_KEY = 'ts_font_scale_v1';

export function useFontScale(): [FontScaleMode, (mode: FontScaleMode) => void] {
  const [mode, setModeState] = useState<FontScaleMode>(() => {
    try {
      const saved = window.localStorage.getItem(FONT_SCALE_STORAGE_KEY);
      if (saved === 'large' || saved === 'xlarge' || saved === 'giant') {
        return saved;
      }
    } catch {
      // Ignore storage errors in restricted iframes
    }
    return 'xlarge';
  });

  useEffect(() => {
    document.documentElement.dataset.fontScale = mode;
    try {
      window.localStorage.setItem(FONT_SCALE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }, [mode]);

  return [mode, setModeState];
}

export interface SpotlightItem {
  id: string;
  eyebrow?: string;
  badge?: string;
  title: string;
  body?: string;
  subnote?: string;
  quote?: string;
  accent?: 'crimson' | 'gold';
  compareLeft?: { label: string; value: string };
  compareRight?: { label: string; value: string };
}

export interface SpotlightSession {
  items: SpotlightItem[];
  index: number;
  theme?: 'dark' | 'light';
}

export function FontScaleSwitcher({
  value,
  onChange,
  variant = 'topbar',
}: {
  value: FontScaleMode;
  onChange: (mode: FontScaleMode) => void;
  variant?: 'topbar' | 'deck';
}) {
  return (
    <div
      role="group"
      aria-label="Chọn cỡ chữ trình chiếu"
      className={`inline-flex items-center p-[3px] border shrink-0 ${
        variant === 'deck'
          ? 'bg-[#1B1613] border-[#3B3026]'
          : 'bg-[#1D1714] border-[#3E3228]'
      }`}
    >
      {FONT_SCALE_OPTIONS.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            title={opt.label}
            aria-label={`Cỡ chữ ${opt.label}`}
            aria-pressed={active}
            onClick={() => {
              epicAudio.enableIfNotMuted();
              epicAudio.playTap();
              onChange(opt.id);
            }}
            className={`relative px-[10px] h-[30px] text-[13px] font-mono font-bold transition-colors whitespace-nowrap shrink-0 flex items-center justify-center ${
              active
                ? 'text-[#120F0D]'
                : 'text-[#CBBCA5] hover:text-[#FAF6EE]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`fontScaleActive-${variant}`}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 bg-[#D4A34B]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{opt.short}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ZoomCornerIcon({
  isDark = false,
  className = '',
}: {
  isDark?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center w-[30px] h-[30px] border transition-all duration-200 opacity-50 group-hover:opacity-100 group-hover:scale-110 shrink-0 ${
        isDark
          ? 'bg-[#120F0D]/75 border-[#D4A34B]/40 text-[#D4A34B] group-hover:bg-[#D4A34B] group-hover:text-[#120F0D]'
          : 'bg-[#FAF6EE]/85 border-[#9E2A1C]/35 text-[#9E2A1C] group-hover:bg-[#9E2A1C] group-hover:text-[#FAF6EE]'
      } ${className}`}
    >
      <ZoomIn className="w-[15px] h-[15px]" />
    </span>
  );
}

interface SpotlightFocusModalProps {
  session: SpotlightSession | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function SpotlightFocusModal({
  session,
  onChangeIndex,
  onClose,
}: SpotlightFocusModalProps) {
  const hasSession = Boolean(session && session.items.length > 0);
  const currentIndex = session ? session.index : 0;
  const total = session ? session.items.length : 0;
  const item = session ? session.items[currentIndex] : null;
  const isDark = (session?.theme ?? 'dark') === 'dark';

  useEffect(() => {
    if (!hasSession) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (
        (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') &&
        total > 1
      ) {
        e.preventDefault();
        e.stopPropagation();
        epicAudio.playTap();
        onChangeIndex((currentIndex + 1) % total);
      } else if ((e.key === 'ArrowLeft' || e.key === 'PageUp') && total > 1) {
        e.preventDefault();
        e.stopPropagation();
        epicAudio.playTap();
        onChangeIndex((currentIndex - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [hasSession, currentIndex, total, onChangeIndex, onClose]);

  const cornerClass = isDark ? 'border-[#D4A34B]/70' : 'border-[#9E2A1C]/70';

  return (
    <AnimatePresence>
      {hasSession && item && (
        <motion.div
          key="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-center justify-center p-[18px] sm:p-[32px] bg-[#090706]/88 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Phóng to nội dung trình chiếu"
        >
          <motion.div
            initial={{ scale: 0.84, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 16 }}
            transition={{ duration: 0.34, ease: EPIC_EASE }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-[1320px] max-h-[90vh] overflow-y-auto border-2 shadow-2xl flex flex-col justify-between ${
              isDark
                ? 'bg-[#17120F] text-[#FAF6EE] border-[#D4A34B]'
                : 'bg-[#FAF5EB] text-[#1C1714] border-[#9E2A1C]'
            }`}
          >
            {/* Corner ornaments */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-[12px] left-[12px] w-[26px] h-[26px] border-t-2 border-l-2 ${cornerClass}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-[12px] right-[12px] w-[26px] h-[26px] border-t-2 border-r-2 ${cornerClass}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-[12px] left-[12px] w-[26px] h-[26px] border-b-2 border-l-2 ${cornerClass}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-[12px] right-[12px] w-[26px] h-[26px] border-b-2 border-r-2 ${cornerClass}`}
            />

            {/* Header */}
            <div
              className={`flex items-center justify-between gap-[16px] px-[28px] sm:px-[48px] pt-[26px] pb-[18px] border-b ${
                isDark ? 'border-[#3B3026]' : 'border-[#D6CBB8]'
              }`}
            >
              <div className="min-w-0 flex items-center gap-[12px]">
                {item.eyebrow && (
                  <p
                    className={`font-mono font-bold tracking-wide text-[clamp(1rem,1.8vw,1.5rem)] truncate ${
                      isDark ? 'text-[#D4A34B]' : 'text-[#9E2A1C]'
                    }`}
                  >
                    {item.eyebrow}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className={`inline-flex items-center gap-[8px] px-[18px] py-[10px] text-[16px] font-bold border transition-colors shrink-0 ${
                  isDark
                    ? 'bg-[#261E18] hover:bg-[#9E2A1C] text-[#FAF6EE] border-[#4A3D31]'
                    : 'bg-[#EFE8DA] hover:bg-[#9E2A1C] text-[#1C1714] hover:text-[#FAF6EE] border-[#CBBCA5]'
                }`}
              >
                <X className="w-[18px] h-[18px]" />
                <span>Đóng</span>
              </button>
            </div>

            {/* Body */}
            <div className="px-[28px] sm:px-[56px] py-[34px] sm:py-[46px] flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 24, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -24, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: EPIC_EASE }}
                  className="space-y-[22px]"
                >
                  {item.badge && (
                    <p
                      className={`font-mono tabular-nums font-bold leading-none text-[clamp(2.4rem,5.4vw,4.8rem)] ${
                        item.accent === 'gold'
                          ? 'text-[#D4A34B]'
                          : isDark
                            ? 'text-[#F3D8A4]'
                            : 'text-[#9E2A1C]'
                      }`}
                    >
                      {item.badge}
                    </p>
                  )}

                  <h3
                    className={`font-display font-bold leading-[1.14] text-[clamp(2.1rem,4.6vw,4.2rem)] ${
                      isDark ? 'text-white' : 'text-[#1C1714]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  {item.quote && (
                    <blockquote
                      className={`font-display italic leading-[1.28] text-[clamp(1.7rem,3.6vw,3.15rem)] py-[16px] border-y ${
                        isDark
                          ? 'text-[#F3D8A4] border-[#3B3026]'
                          : 'text-[#7C2217] border-[#CBBCA5]'
                      }`}
                    >
                      “{item.quote}”
                    </blockquote>
                  )}

                  {item.body && (
                    <p
                      className={`font-medium leading-[1.35] text-[clamp(1.5rem,3vw,2.6rem)] ${
                        isDark ? 'text-[#FAF6EE]' : 'text-[#1C1714]'
                      }`}
                    >
                      {item.body}
                    </p>
                  )}

                  {item.compareLeft && item.compareRight && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] pt-[8px]">
                      <div
                        className={`p-[24px] sm:p-[30px] border-2 ${
                          isDark
                            ? 'bg-[#221A15] border-[#4A3D31]'
                            : 'bg-[#EFE8DA] border-[#CBBCA5]'
                        }`}
                      >
                        <p
                          className={`font-display font-bold text-[clamp(1.25rem,2vw,1.8rem)] ${
                            isDark ? 'text-[#D4A34B]' : 'text-[#9E2A1C]'
                          }`}
                        >
                          {item.compareLeft.label}
                        </p>
                        <p
                          className={`mt-[12px] font-semibold leading-[1.3] text-[clamp(1.45rem,2.6vw,2.3rem)] ${
                            isDark ? 'text-white' : 'text-[#1C1714]'
                          }`}
                        >
                          {item.compareLeft.value}
                        </p>
                      </div>

                      <div
                        className={`p-[24px] sm:p-[30px] border-2 ${
                          isDark
                            ? 'bg-[#261B16] border-[#D4A34B]'
                            : 'bg-[#FFF9ED] border-[#9E2A1C]'
                        }`}
                      >
                        <p
                          className={`font-display font-bold text-[clamp(1.25rem,2vw,1.8rem)] ${
                            isDark ? 'text-[#F3D8A4]' : 'text-[#9E2A1C]'
                          }`}
                        >
                          {item.compareRight.label}
                        </p>
                        <p
                          className={`mt-[12px] font-semibold leading-[1.3] text-[clamp(1.45rem,2.6vw,2.3rem)] ${
                            isDark ? 'text-white' : 'text-[#1C1714]'
                          }`}
                        >
                          {item.compareRight.value}
                        </p>
                      </div>
                    </div>
                  )}

                  {item.subnote && (
                    <p
                      className={`pt-[16px] border-t font-medium leading-[1.35] text-[clamp(1.2rem,2.1vw,1.9rem)] ${
                        isDark
                          ? 'text-[#F3D8A4] border-[#3B3026]'
                          : 'text-[#6B2219] border-[#CBBCA5]'
                      }`}
                    >
                      {item.subnote}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Navigation */}
            <div
              className={`flex flex-wrap items-center justify-between gap-[14px] px-[28px] sm:px-[48px] py-[20px] border-t ${
                isDark
                  ? 'border-[#3B3026] bg-[#130F0C]'
                  : 'border-[#D6CBB8] bg-[#EFE8DA]'
              }`}
            >
              <span
                className={`font-mono font-bold text-[16px] sm:text-[18px] ${
                  isDark ? 'text-[#CBBCA5]' : 'text-[#5E5243]'
                }`}
              >
                {total > 1
                  ? `Mục ${currentIndex + 1} / ${total} · Dùng phím ← → hoặc chạm nút Tiếp`
                  : 'Chạm ra ngoài hoặc bấm Esc để quay lại slide'}
              </span>

              {total > 1 && (
                <div className="flex items-center gap-[12px]">
                  <button
                    type="button"
                    onClick={() => {
                      epicAudio.playTap();
                      onChangeIndex((currentIndex - 1 + total) % total);
                    }}
                    className={`inline-flex items-center gap-[6px] px-[20px] py-[12px] text-[17px] font-bold border-2 transition-colors whitespace-nowrap ${
                      isDark
                        ? 'bg-[#1B1613] hover:bg-[#2B221B] text-[#FAF6EE] border-[#4A3D31]'
                        : 'bg-[#FAF5EB] hover:bg-[#E4D9C3] text-[#1C1714] border-[#CBBCA5]'
                    }`}
                  >
                    <ChevronLeft className="w-[20px] h-[20px]" />
                    <span>Trước</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      epicAudio.playTap();
                      onChangeIndex((currentIndex + 1) % total);
                    }}
                    className="inline-flex items-center gap-[6px] px-[24px] py-[12px] text-[17px] font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors whitespace-nowrap"
                  >
                    <span>Tiếp</span>
                    <ChevronRight className="w-[20px] h-[20px]" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
