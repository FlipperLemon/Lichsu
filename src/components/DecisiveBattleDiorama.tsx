import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, Play, RotateCcw } from 'lucide-react';
import type { ArtworkPlate, DecisiveBattle } from '../data/historicalData';
import { ResilientImage } from './ResilientImage';
import { EpicEmbers } from './EpicEmbers';
import { CurtainReveal, EPIC_EASE, MaskedHeadline, TiltCard } from './SlideMotion';
import { InteractiveBattleMapPanel } from './TacticalMaps';
import { epicAudio } from '../utils/epicAudio';

interface DecisiveBattleDioramaProps {
  battle: DecisiveBattle;
  anchorId: string;
  onInspectArtwork: (plate: ArtworkPlate) => void;
  onOpenFilm?: (startSceneIdx: number) => void;
}

export function DecisiveBattleDiorama({
  battle,
  anchorId,
  onInspectArtwork,
  onOpenFilm,
}: DecisiveBattleDioramaProps) {
  const [activePhase, setActivePhase] = useState<number>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActivePhase((prev) => {
        if (prev >= 3) {
          setIsAutoPlaying(false);
          return 3;
        }
        const next = prev + 1;
        epicAudio.playBattlePhase(next);
        return next;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const currentPhase =
    battle.phases.find((p) => p.id === activePhase) ?? battle.phases[0];

  const handleReplay = () => {
    epicAudio.enableIfNotMuted();
    epicAudio.playBattlePhase(1);
    setActivePhase(1);
    setIsAutoPlaying(true);
  };

  return (
    <section
      id={anchorId}
      className="relative bg-[#120F0D] text-[#F6F1E7] border-b border-[#2C241D] overflow-hidden"
    >
      <EpicEmbers density={28} />

      <div className="relative z-10 max-w-[1480px] mx-auto px-5 md:px-10 py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.65, ease: EPIC_EASE }}
          className="pb-8 border-b border-[#2C241D] relative"
        >
          <div className="flex flex-wrap items-center gap-3 text-lg md:text-xl text-[#D4A34B] mb-2.5 font-bold">
            <span>{battle.sectionIndex}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{battle.date}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#E6D8C2]">{battle.location}</span>
          </div>

          <MaskedHeadline
            as="h3"
            className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#FAF6EE] leading-tight"
          >
            {battle.name}
          </MaskedHeadline>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-3 text-2xl md:text-[1.65rem] text-[#EFE8DA] max-w-4xl font-medium leading-snug"
          >
            {battle.subtitle}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EPIC_EASE }}
            className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#D4A34B] via-[#9E2A1C] to-transparent origin-left"
            aria-hidden="true"
          />
        </motion.div>

        {/* Cinematic Victory Painting with Center Curtain Shutter Reveal */}
        <div className="mt-8">
          <CurtainReveal direction="center" duration={0.95}>
            <div className="relative bg-[#1B1613] border border-[#3B3026] overflow-hidden group">
              <motion.div
                animate={{ scale: [1, 1.06, 1], x: ['0%', '-1.2%', '0%'] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full aspect-video max-h-[580px] will-change-transform"
              >
                <ResilientImage
                  src={battle.artwork.src}
                  alt={battle.artwork.alt}
                  title={battle.artwork.title}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                />
              </motion.div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/80 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onInspectArtwork(battle.artwork)}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-5 py-2.5 text-base font-bold bg-[#120F0D]/85 hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#42362B] backdrop-blur-sm transition-colors duration-200"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Phóng to bức họa</span>
              </motion.button>
            </div>
          </CurtainReveal>
          <p className="mt-3 text-base md:text-lg italic text-[#C4B49D]">
            {battle.artwork.caption}
          </p>
        </div>

        {/* 3D Tilt Tactical Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <TiltCard className="p-7 md:p-8 bg-[#191411] border-2 border-[#3B3026]">
            <p className="text-xl font-bold text-[#D4A34B]">Địa thế trận địa</p>
            <p className="mt-3 text-2xl md:text-[1.6rem] text-[#FAF6EE] leading-snug font-medium">
              {battle.terrainAdvantage}
            </p>
          </TiltCard>
          <TiltCard delay={0.1} className="p-7 md:p-8 bg-[#191411] border-2 border-[#3B3026]">
            <p className="text-xl font-bold text-[#D4A34B]">Nghệ thuật quân sự</p>
            <p className="mt-3 text-2xl md:text-[1.6rem] text-[#FAF6EE] leading-snug font-medium">
              {battle.tacticalArt}
            </p>
          </TiltCard>
        </div>

        {/* Interactive Tactical Map + Commander Challenge + 3 Sliding Phases */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-7">
            <InteractiveBattleMapPanel
              battleId={battle.id}
              locationLabel={battle.location}
              activePhase={activePhase}
              onSelectPhase={(phase) => {
                setIsAutoPlaying(false);
                setActivePhase(phase);
              }}
              showForcesTab={true}
              onOpenFilmModal={onOpenFilm}
            />
          </div>

          <div
            className="lg:col-span-5 flex flex-col justify-between bg-[#191411] border-2 border-[#3B3026] p-6 md:p-8"
            style={{ perspective: 900 }}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="text-lg font-bold text-[#D4A34B]">
                  Diễn biến 3 đợt tiến công
                </span>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 px-4 py-2 text-base font-bold bg-[#261E18] hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#3B3026] transition-colors duration-150 whitespace-nowrap"
                >
                  {isAutoPlaying ? (
                    <>
                      <RotateCcw className="w-4 h-4" />
                      <span>Đang phát...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 text-[#D4A34B]" />
                      <span>Phát 3 đợt</span>
                    </>
                  )}
                </motion.button>
              </div>

              <div
                role="tablist"
                aria-label="Các đợt tiến công"
                className="grid grid-cols-3 gap-1 p-1 bg-[#120F0D] border border-[#2C241D]"
              >
                {battle.phases.map((phase) => {
                  const isActive = phase.id === activePhase;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setIsAutoPlaying(false);
                        setActivePhase(phase.id);
                        epicAudio.playBattlePhase(phase.id);
                      }}
                      className={`relative px-3 py-3 text-lg md:text-xl font-bold transition-colors duration-150 truncate ${
                        isActive
                          ? 'text-[#FAF6EE]'
                          : 'text-[#CBBCA5] hover:text-[#FAF6EE]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`battlePhase-${battle.id}`}
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 bg-[#9E2A1C]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">Đợt {phase.id}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhase.id}
                  initial={{ opacity: 0, rotateX: 12, y: 12, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, rotateX: 0, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, rotateX: -10, y: -10, filter: 'blur(4px)' }}
                  transition={{ duration: 0.3, ease: EPIC_EASE }}
                  className="mt-6"
                >
                  <div className="flex items-center gap-2 text-xl text-[#D4A34B] font-mono tabular-nums font-bold">
                    <span>Đợt {currentPhase.id}: {currentPhase.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentPhase.timeframe}</span>
                  </div>

                  <h4 className="mt-2.5 font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                    {currentPhase.headline}
                  </h4>

                  <p className="mt-4 text-2xl md:text-[1.6rem] text-[#FAF6EE] leading-snug font-medium">
                    {currentPhase.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#2C241D]">
                    <p className="text-xl font-bold text-[#D4A34B]">Điểm chốt</p>
                    <p className="mt-1.5 text-xl md:text-2xl text-[#EFE8DA] leading-snug">
                      {currentPhase.tacticalNote}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-3.5 border-t border-[#2C241D] flex items-center justify-between text-lg text-[#C4B49D]">
              <span>Chạm điểm sáng trên bản đồ hoặc thử tài Chỉ huy</span>
              <span className="font-mono tabular-nums font-bold text-[#D4A34B]">
                0{activePhase}/03
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
