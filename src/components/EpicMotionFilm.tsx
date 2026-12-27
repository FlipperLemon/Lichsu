import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { ARTWORK_PLATES } from '../data/historicalData';
import { ResilientImage } from './ResilientImage';
import { EPIC_EASE } from './SlideMotion';
import { epicAudio } from '../utils/epicAudio';

export type FilmVfxMode =
  | 'embers'
  | 'fire-naval'
  | 'gold-aura'
  | 'cannon-siege'
  | 'blossoms';

export interface EpicFilmScene {
  id: string;
  chapter: string;
  era: string;
  title: string;
  subtitle: string;
  plateSrc: string;
  plateAlt: string;
  plateTitle: string;
  vfx: FilmVfxMode;
  durationMs: number;
  kenBurnsFrom: { scale: number; x: string; y: string };
  kenBurnsTo: { scale: number; x: string; y: string };
  soundCue: 'horn' | 'cannon' | 'swell' | 'drum' | 'gong';
}

export const ALL_FILM_SCENES: EpicFilmScene[] = [
  {
    id: 'scene-xuat-quan',
    chapter: 'Hồi I',
    era: '1784 – 1789',
    title: 'Áo Vải Cờ Đào Xuất Quân',
    subtitle:
      'Từ đất Tây Sơn, cờ đào phất lên quy tụ muôn dân đứng dậy bảo vệ non sông Đại Việt.',
    plateSrc: ARTWORK_PLATES.hero.src,
    plateAlt: ARTWORK_PLATES.hero.alt,
    plateTitle: ARTWORK_PLATES.hero.title,
    vfx: 'embers',
    durationMs: 6500,
    kenBurnsFrom: { scale: 1.04, x: '-2%', y: '1%' },
    kenBurnsTo: { scale: 1.18, x: '2%', y: '-2%' },
    soundCue: 'horn',
  },
  {
    id: 'scene-rach-gam',
    chapter: 'Hồi II',
    era: 'Đêm 19 – 20/1/1785',
    title: 'Biển Lửa Rạch Gầm – Xoài Mút',
    subtitle:
      'Lợi dụng thủy triều rút xiết, thuyền hỏa công và pháo cù lao Thới Sơn thiêu rụi 300 chiến thuyền Xiêm trong một đêm.',
    plateSrc: ARTWORK_PLATES.rachGam.src,
    plateAlt: ARTWORK_PLATES.rachGam.alt,
    plateTitle: ARTWORK_PLATES.rachGam.title,
    vfx: 'fire-naval',
    durationMs: 7000,
    kenBurnsFrom: { scale: 1.16, x: '2.5%', y: '0%' },
    kenBurnsTo: { scale: 1.04, x: '-2.5%', y: '-1.5%' },
    soundCue: 'cannon',
  },
  {
    id: 'scene-quang-trung',
    chapter: 'Hồi III',
    era: '22/12/1788',
    title: 'Hoàng Đế Quang Trung Lên Ngôi',
    subtitle:
      '“Đánh cho sử tri Nam quốc anh hùng chi hữu chủ!” — 10 vạn tinh binh thần tốc vượt 1.000 km ra Bắc.',
    plateSrc: ARTWORK_PLATES.portrait.src,
    plateAlt: ARTWORK_PLATES.portrait.alt,
    plateTitle: ARTWORK_PLATES.portrait.title,
    vfx: 'gold-aura',
    durationMs: 6500,
    kenBurnsFrom: { scale: 1.03, x: '0%', y: '2%' },
    kenBurnsTo: { scale: 1.16, x: '0%', y: '-2.5%' },
    soundCue: 'swell',
  },
  {
    id: 'scene-ngoc-hoi',
    chapter: 'Hồi IV',
    era: 'Mờ sáng Mùng 5 Tết 1789',
    title: 'Sấm Sét Phá Đồn Ngọc Hồi – Đống Đa',
    subtitle:
      'Mộc rơm tẩm nước che đạn đại bác cùng 100 thớt voi chiến và hỏa hổ chọc thủng phòng tuyến quân Thanh.',
    plateSrc: ARTWORK_PLATES.ngocHoi.src,
    plateAlt: ARTWORK_PLATES.ngocHoi.alt,
    plateTitle: ARTWORK_PLATES.ngocHoi.title,
    vfx: 'cannon-siege',
    durationMs: 7000,
    kenBurnsFrom: { scale: 1.06, x: '-2%', y: '1.5%' },
    kenBurnsTo: { scale: 1.21, x: '2%', y: '-1.5%' },
    soundCue: 'cannon',
  },
  {
    id: 'scene-khai-hoan',
    chapter: 'Hồi V',
    era: 'Trưa Mùng 5 Tết Kỷ Dậu',
    title: 'Khải Hoàn Tiến Vào Thăng Long',
    subtitle:
      'Áo bào sạm khói súng giữa rừng hoa đào ngày Tết — sớm hơn lời hẹn 2 ngày, giữ vững độc lập dân tộc.',
    plateSrc: ARTWORK_PLATES.triumph.src,
    plateAlt: ARTWORK_PLATES.triumph.alt,
    plateTitle: ARTWORK_PLATES.triumph.title,
    vfx: 'blossoms',
    durationMs: 7000,
    kenBurnsFrom: { scale: 1.18, x: '1.5%', y: '-1.5%' },
    kenBurnsTo: { scale: 1.04, x: '-1.5%', y: '1%' },
    soundCue: 'gong',
  },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vr: number;
  kind: 'ember' | 'smoke' | 'blossom' | 'spark';
  color: string;
}

function CinemaVfxCanvas({
  mode,
  isPlaying,
}: {
  mode: FilmVfxMode;
  isPlaying: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let flashAlpha = 0;
    let frameTick = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, rect.width);
      height = Math.max(180, rect.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const count =
      mode === 'fire-naval' || mode === 'cannon-siege'
        ? 68
        : mode === 'blossoms'
          ? 52
          : 44;

    const spawnParticle = (initial = false): Particle => {
      if (mode === 'blossoms') {
        const colors = ['#F5A39B', '#F9C4BD', '#FADCD7', '#F3D8A4'];
        return {
          x: Math.random() * width,
          y: initial ? Math.random() * height : -15,
          vx: (Math.random() - 0.3) * 0.9,
          vy: 0.7 + Math.random() * 1.1,
          size: 4 + Math.random() * 5,
          alpha: 0.55 + Math.random() * 0.4,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.04,
          kind: 'blossom',
          color: colors[Math.floor(Math.random() * colors.length)],
        };
      }

      if (mode === 'fire-naval' || mode === 'cannon-siege') {
        const isSpark = Math.random() > 0.25;
        return {
          x: Math.random() * width,
          y: initial ? Math.random() * height : height + 10,
          vx: (Math.random() - 0.45) * 1.4,
          vy: isSpark ? -(1.2 + Math.random() * 2.4) : -(0.4 + Math.random() * 0.8),
          size: isSpark ? 1.8 + Math.random() * 3.4 : 18 + Math.random() * 28,
          alpha: isSpark ? 0.65 + Math.random() * 0.35 : 0.08 + Math.random() * 0.08,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.03,
          kind: isSpark ? 'spark' : 'smoke',
          color: isSpark
            ? Math.random() > 0.35
              ? '#FFAE42'
              : '#FF5C3A'
            : '#CBBCA5',
        };
      }

      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + 10,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -(0.6 + Math.random() * 1.3),
        size: 1.5 + Math.random() * 3,
        alpha: 0.45 + Math.random() * 0.45,
        rotation: 0,
        vr: 0,
        kind: 'ember',
        color: mode === 'gold-aura' ? '#F3D8A4' : '#D4A34B',
      };
    };

    const particles: Particle[] = Array.from({ length: count }, () =>
      spawnParticle(true)
    );

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      frameTick += 1;

      // Occasional dramatic cannon flash during battle scenes
      if (
        isPlaying &&
        (mode === 'cannon-siege' || mode === 'fire-naval') &&
        frameTick % 145 === 20
      ) {
        flashAlpha = 0.28;
      }

      if (flashAlpha > 0.005) {
        const grad = ctx.createRadialGradient(
          width * (0.3 + (frameTick % 40) * 0.01),
          height * 0.55,
          10,
          width * 0.5,
          height * 0.55,
          width * 0.65
        );
        grad.addColorStop(0, `rgba(255, 210, 120, ${flashAlpha})`);
        grad.addColorStop(1, 'rgba(255, 90, 40, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        flashAlpha *= 0.88;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (isPlaying) {
          p.x += p.vx + Math.sin(frameTick * 0.02 + i) * 0.22;
          p.y += p.vy;
          p.rotation += p.vr;
        }

        if (
          p.y < -40 ||
          p.y > height + 40 ||
          p.x < -50 ||
          p.x > width + 50
        ) {
          particles[i] = spawnParticle(false);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (p.kind === 'blossom') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'smoke') {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.shadowBlur = p.kind === 'spark' ? 12 : 8;
          ctx.shadowColor = p.color;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [mode, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
    />
  );
}

interface EpicMotionFilmProps {
  scenes?: EpicFilmScene[];
  initialSceneIndex?: number;
  autoPlay?: boolean;
  onExpandModal?: () => void;
  compact?: boolean;
}

export function EpicMotionFilm({
  scenes = ALL_FILM_SCENES,
  initialSceneIndex = 0,
  autoPlay = true,
  onExpandModal,
  compact = false,
}: EpicMotionFilmProps) {
  const [sceneIdx, setSceneIdx] = useState(
    Math.max(0, Math.min(scenes.length - 1, initialSceneIndex))
  );
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0);

  const currentScene = scenes[sceneIdx] ?? scenes[0];

  const triggerSceneAudio = useCallback((cue: EpicFilmScene['soundCue']) => {
    if (!epicAudio.getEnabled()) return;
    if (cue === 'horn') epicAudio.playWarHorn(0.24);
    else if (cue === 'cannon') epicAudio.playCannonImpact(0.42);
    else if (cue === 'swell') epicAudio.playHeroicSwell(146.83, 0.18, 2.5);
    else if (cue === 'gong') epicAudio.playGong(0.38);
    else epicAudio.playWarDrum(0.45, 66);
  }, []);

  const goToScene = useCallback(
    (idx: number) => {
      const clamped = (idx + scenes.length) % scenes.length;
      setSceneIdx(clamped);
      setProgress(0);
      triggerSceneAudio(scenes[clamped].soundCue);
    },
    [scenes, triggerSceneAudio]
  );

  // Scene timeline progress loop
  useEffect(() => {
    if (!isPlaying) return;
    const stepMs = 80;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + stepMs / currentScene.durationMs;
        if (next >= 1) {
          const nextIdx = (sceneIdx + 1) % scenes.length;
          setSceneIdx(nextIdx);
          triggerSceneAudio(scenes[nextIdx].soundCue);
          return 0;
        }
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentScene.durationMs, sceneIdx, scenes, triggerSceneAudio]);

  return (
    <div className="bg-[#0F0C0A] border-2 border-[#3B3026] overflow-hidden flex flex-col">
      {/* Widescreen Animated Cinema Stage */}
      <div className="relative aspect-video w-full bg-[#090706] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: EPIC_EASE }}
            className="absolute inset-0"
          >
            <motion.div
              initial={{
                scale: currentScene.kenBurnsFrom.scale,
                x: currentScene.kenBurnsFrom.x,
                y: currentScene.kenBurnsFrom.y,
              }}
              animate={
                isPlaying
                  ? {
                      scale: currentScene.kenBurnsTo.scale,
                      x: currentScene.kenBurnsTo.x,
                      y: currentScene.kenBurnsTo.y,
                    }
                  : undefined
              }
              transition={{
                duration: currentScene.durationMs / 1000,
                ease: 'linear',
              }}
              className="w-full h-full will-change-transform"
            >
              <ResilientImage
                src={currentScene.plateSrc}
                alt={currentScene.plateAlt}
                title={currentScene.plateTitle}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
                priority
              />
            </motion.div>

            {/* Cinema contrast scrims & letterbox framing */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0D0A08] via-[#0D0A08]/35 to-[#0D0A08]/45 pointer-events-none"
              aria-hidden="true"
            />
          </motion.div>
        </AnimatePresence>

        {/* Live 60fps Particle / Fire / Blossom Canvas Layer */}
        <CinemaVfxCanvas mode={currentScene.vfx} isPlaying={isPlaying} />

        {/* Subtle Cinema Top Letterbox Bar & Header Info */}
        <div className="relative z-20 flex items-center justify-between gap-3 px-4 sm:px-6 pt-3 sm:pt-4">
          <div className="flex flex-wrap items-center gap-2.5 text-base sm:text-xl font-bold text-[#F3D8A4] drop-shadow">
            <span>{currentScene.chapter}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{currentScene.era}</span>
          </div>

          <div className="flex items-center gap-2">
            {onExpandModal && (
              <button
                type="button"
                onClick={onExpandModal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm sm:text-base font-bold bg-[#120F0D]/85 hover:bg-[#9E2A1C] text-[#FAF6EE] border border-[#42362B] backdrop-blur-sm transition-colors whitespace-nowrap"
              >
                <Maximize2 className="w-4 h-4 text-[#D4A34B]" />
                <span>Màn hình lớn</span>
              </button>
            )}
          </div>
        </div>

        {/* Synchronized Giant Subtitles at Bottom */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-4 sm:px-8 pb-4 sm:pb-6 pt-10 bg-gradient-to-t from-[#0B0807] via-[#0B0807]/85 to-transparent">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EPIC_EASE }}
            >
              <h3
                className={`font-display font-bold text-[#F3D8A4] leading-tight ${
                  compact
                    ? 'text-2xl sm:text-3xl lg:text-4xl'
                    : 'text-3xl sm:text-4xl lg:text-[2.75rem]'
                }`}
              >
                {currentScene.title}
              </h3>
              <p
                className={`mt-1.5 text-white font-medium leading-snug ${
                  compact
                    ? 'text-lg sm:text-xl lg:text-2xl'
                    : 'text-xl sm:text-2xl lg:text-[1.75rem]'
                }`}
              >
                {currentScene.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Scene Progress Track */}
          <div className="mt-3.5 h-1.5 w-full bg-[#3B3026]/80 overflow-hidden">
            <div
              style={{ transform: `scaleX(${Math.min(1, Math.max(0.02, progress))})` }}
              className="h-full w-full bg-[#D4A34B] origin-left transition-transform duration-100 ease-linear"
            />
          </div>
        </div>
      </div>

      {/* Interactive Film Controls & Chapter Selector */}
      <div className="bg-[#171310] border-t border-[#2C241D] px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              epicAudio.enableIfNotMuted();
              if (!isPlaying) triggerSceneAudio(currentScene.soundCue);
              setIsPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-base sm:text-lg font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors whitespace-nowrap"
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5" />
                <span>Tạm dừng</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 text-[#F3D8A4]" />
                <span>Phát phim</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => goToScene(sceneIdx - 1)}
            className="inline-flex items-center justify-center w-10 h-10 bg-[#221B16] hover:bg-[#332820] text-[#FAF6EE] border border-[#3B3026] transition-colors"
            aria-label="Cảnh trước"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => goToScene(sceneIdx + 1)}
            className="inline-flex items-center justify-center w-10 h-10 bg-[#221B16] hover:bg-[#332820] text-[#FAF6EE] border border-[#3B3026] transition-colors"
            aria-label="Cảnh tiếp theo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              epicAudio.enableIfNotMuted();
              goToScene(0);
              setIsPlaying(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-base font-bold bg-[#1B1613] hover:bg-[#2B221B] text-[#E6D8C2] border border-[#3B3026] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4 text-[#D4A34B]" />
            <span className="hidden sm:inline">Từ đầu</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {scenes.map((sc, idx) => {
            const active = idx === sceneIdx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  epicAudio.enableIfNotMuted();
                  goToScene(idx);
                }}
                className={`px-3 py-1.5 text-sm sm:text-base font-bold border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#D4A34B] text-[#120F0D] border-[#D4A34B]'
                    : 'bg-[#120F0D] text-[#CBBCA5] border-[#3B3026] hover:text-white'
                }`}
              >
                {sc.chapter}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function getBattleFilmScenes(
  battleId: 'rach-gam' | 'ngoc-hoi'
): EpicFilmScene[] {
  if (battleId === 'rach-gam') {
    return [ALL_FILM_SCENES[0], ALL_FILM_SCENES[1]];
  }
  return [ALL_FILM_SCENES[2], ALL_FILM_SCENES[3], ALL_FILM_SCENES[4]];
}

interface EpicFilmModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSceneIndex?: number;
}

export function EpicFilmModal({
  isOpen,
  onClose,
  initialSceneIndex = 0,
}: EpicFilmModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#090706]/95 backdrop-blur-md p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Thước phim sử thi động Tây Sơn"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.3, ease: EPIC_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl bg-[#120F0D] border-2 border-[#D4A34B]/60 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 border-b border-[#2C241D]">
              <div className="flex items-center gap-3">
                <Film className="w-6 h-6 text-[#D4A34B]" />
                <span className="font-display text-xl sm:text-2xl font-bold text-[#FAF6EE]">
                  Thước Phim Sử Thi Động: Tây Sơn (1784 – 1789)
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-base font-bold bg-[#261E18] hover:bg-[#9E2A1C] text-[#FAF6EE] border border-[#3B3026] transition-colors"
              >
                <X className="w-5 h-5" />
                <span>Đóng phim</span>
              </button>
            </div>

            <EpicMotionFilm
              scenes={ALL_FILM_SCENES}
              initialSceneIndex={initialSceneIndex}
              autoPlay={true}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
