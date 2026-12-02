import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, Play, RotateCcw } from 'lucide-react';
import type { ArtworkPlate, DecisiveBattle } from '../data/historicalData';
import { ResilientImage } from './ResilientImage';
import { EpicEmbers } from './EpicEmbers';
import { CurtainReveal, EPIC_EASE, MaskedHeadline, TiltCard } from './SlideMotion';
import { NgocHoiTacticalSVG, RachGamTacticalSVG } from './TacticalMaps';
import { epicAudio } from '../utils/epicAudio';

interface DecisiveBattleDioramaProps {
  battle: DecisiveBattle;
  anchorId: string;
  onInspectArtwork: (plate: ArtworkPlate) => void;
}

export function DecisiveBattleDiorama({
  battle,
  anchorId,
  onInspectArtwork,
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

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.65, ease: EPIC_EASE }}
          className="pb-8 border-b border-[#2C241D] relative"
        >
          <div className="flex flex-wrap items-center gap-2.5 text-xs md:text-sm text-[#D4A34B] mb-2.5">
            <span>{battle.sectionIndex}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{battle.date}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#C4B49D]">{battle.location}</span>
          </div>

          <MaskedHeadline
            as="h3"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF6EE]"
          >
            {battle.name}
          </MaskedHeadline>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-2.5 text-base text-[#D1C6B4] max-w-2xl"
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
              <ResilientImage
                src={battle.artwork.src}
                alt={battle.artwork.alt}
                title={battle.artwork.title}
                className="w-full aspect-video max-h-[520px]"
                imgClassName="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/80 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onInspectArtwork(battle.artwork)}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#120F0D]/85 hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#42362B] backdrop-blur-sm transition-colors duration-200"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Phóng to bức họa</span>
              </motion.button>
            </div>
          </CurtainReveal>
          <p className="mt-2.5 text-xs italic text-[#A99B86]">
            {battle.artwork.caption}
          </p>
        </div>

        {/* 3D Tilt Tactical Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <TiltCard className="p-6 md:p-7 bg-[#191411] border border-[#3B3026]">
            <p className="text-base font-bold text-[#D4A34B]">Địa thế trận địa</p>
            <p className="mt-2.5 text-lg md:text-xl text-[#FAF6EE] leading-relaxed">
              {battle.terrainAdvantage}
            </p>
          </TiltCard>
          <TiltCard delay={0.1} className="p-6 md:p-7 bg-[#191411] border border-[#3B3026]">
            <p className="text-base font-bold text-[#D4A34B]">Nghệ thuật quân sự</p>
            <p className="mt-2.5 text-lg md:text-xl text-[#FAF6EE] leading-relaxed">
              {battle.tacticalArt}
            </p>
          </TiltCard>
        </div>

        {/* Interactive SVG Tactical Map + 3 Sliding Phases */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-7 bg-[#15110E] border border-[#3B3026] flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#2C241D]">
              <span className="text-base font-bold text-[#D4A34B]">
                Sơ đồ chiến thuật động
              </span>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-[#261E18] hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#3B3026] transition-colors duration-150 whitespace-nowrap"
              >
                {isAutoPlaying ? (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>Đang phát...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-[#D4A34B]" />
                    <span>Phát diễn biến</span>
                  </>
                )}
              </motion.button>
            </div>

            <div className="p-3 md:p-5 flex-1 flex items-center justify-center">
              {battle.id === 'rach-gam' ? (
                <RachGamTacticalSVG activePhase={activePhase} />
              ) : (
                <NgocHoiTacticalSVG activePhase={activePhase} />
              )}
            </div>
          </div>

          <div
            className="lg:col-span-5 flex flex-col justify-between bg-[#191411] border border-[#3B3026] p-6 md:p-8"
            style={{ perspective: 900 }}
          >
            <div>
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
                      className={`relative px-2.5 py-2.5 text-sm md:text-base font-bold transition-colors duration-150 truncate ${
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
                  <div className="flex items-center gap-2 text-base text-[#D4A34B] font-mono tabular-nums font-bold">
                    <span>Đợt {currentPhase.id}: {currentPhase.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentPhase.timeframe}</span>
                  </div>

                  <h4 className="mt-2.5 font-display text-2xl md:text-3xl font-bold text-white leading-snug">
                    {currentPhase.headline}
                  </h4>

                  <p className="mt-3.5 text-lg md:text-[19px] text-[#FAF6EE] leading-relaxed">
                    {currentPhase.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#2C241D]">
                    <p className="text-base font-bold text-[#D4A34B]">Điểm chốt</p>
                    <p className="mt-1.5 text-base md:text-lg text-[#EFE8DA] leading-relaxed">
                      {currentPhase.tacticalNote}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-3.5 border-t border-[#2C241D] flex items-center justify-between text-sm text-[#C4B49D]">
              <span>Chọn từng đợt để xem chuyển động</span>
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
