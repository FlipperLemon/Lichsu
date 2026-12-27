import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Film, Maximize2, Presentation } from 'lucide-react';
import { ARTWORK_PLATES, HERO_METRICS, type ArtworkPlate } from '../data/historicalData';
import { ResilientImage } from './ResilientImage';
import { EpicEmbers } from './EpicEmbers';
import { AnimatedCounter } from './AnimatedCounter';
import { EPIC_EASE, MaskedHeadline, TiltCard } from './SlideMotion';
import { AudioToggleButton } from './AudioToggleButton';

interface HeroEpicProps {
  onNavigate: (sectionId: string) => void;
  onInspectArtwork: (plate: ArtworkPlate) => void;
  onStartPresentation: () => void;
  onOpenFilm: () => void;
  activeFilter: 'all' | 'xiem' | 'thanh';
  onFilterChange: (filter: 'all' | 'xiem' | 'thanh') => void;
}

const FILTER_TABS: { id: 'all' | 'xiem' | 'thanh'; label: string; anchor?: string }[] = [
  { id: 'all', label: 'Cả hai' },
  { id: 'xiem', label: 'Chống Xiêm 1785', anchor: 'khang-chien-xiem' },
  { id: 'thanh', label: 'Chống Thanh 1789', anchor: 'khang-chien-thanh' },
];

export function HeroEpic({
  onNavigate,
  onInspectArtwork,
  onStartPresentation,
  onOpenFilm,
  activeFilter,
  onFilterChange,
}: HeroEpicProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      ref={heroRef}
      id="tong-quan"
      className="relative bg-[#120F0D] text-[#F6F1E7] overflow-hidden border-b border-[#2C241D]"
    >
      <div className="relative min-h-[82vh] lg:min-h-[86vh] flex items-end overflow-hidden">
        {/* Scroll Parallax + Slow Ken Burns Backdrop */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1.02 }}
          transition={{ duration: 1.5, ease: EPIC_EASE }}
          className="absolute inset-0 will-change-transform"
        >
          <ResilientImage
            src={ARTWORK_PLATES.hero.src}
            alt={ARTWORK_PLATES.hero.alt}
            title={ARTWORK_PLATES.hero.title}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
            priority
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#120F0D] via-[#120F0D]/58 to-[#120F0D]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#120F0D]/90 via-[#120F0D]/40 to-transparent"
            aria-hidden="true"
          />
        </motion.div>

        {/* Floating Battle Embers */}
        <EpicEmbers density={44} />

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onInspectArtwork(ARTWORK_PLATES.hero)}
          className="hidden md:inline-flex items-center gap-2 absolute top-6 right-8 z-20 px-4 py-2.5 text-sm md:text-base font-semibold text-[#E8DBC4] bg-[#120F0D]/80 hover:bg-[#9E2A1C] border border-[#42362B] backdrop-blur-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#D4A34B]"
          aria-label="Phóng to tranh minh họa Hoàng đế Quang Trung xuất quân"
        >
          <Maximize2 className="w-4 h-4 text-[#D4A34B]" />
          <span className="whitespace-nowrap">Xem tranh</span>
        </motion.button>

        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 max-w-[1480px] mx-auto w-full px-5 md:px-10 pt-24 pb-12 md:pb-16 will-change-transform"
        >
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: EPIC_EASE }}
              className="flex flex-wrap items-center gap-3 text-xl md:text-2xl tracking-wide text-[#D8C39E] mb-4 font-bold"
            >
              <span>Niên sử Tây Sơn</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">1784 – 1789</span>
              <span aria-hidden="true">·</span>
              <span>Áo vải cờ đào</span>
            </motion.div>

            <MaskedHeadline
              as="h1"
              inView={false}
              delay={0.08}
              className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] font-bold leading-[1.06] tracking-tight text-white"
            >
              Cuộc Kháng Chiến Chống Quân Xiêm &amp; Quân Thanh
            </MaskedHeadline>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: EPIC_EASE }}
              className="mt-6 text-2xl md:text-[1.7rem] text-[#FAF6EE] leading-snug max-w-4xl font-medium"
            >
              Bốn năm thần tốc dưới cờ Hoàng đế Quang Trung — đại phá 5 vạn quân Xiêm trên sông Tiền và 29 vạn quân Thanh nơi cửa ngõ Thăng Long.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.36, ease: EPIC_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onStartPresentation}
                className="inline-flex items-center gap-2.5 px-8 py-4 text-xl md:text-2xl font-bold bg-[#9E2A1C] hover:bg-[#B43323] text-[#FAF6EE] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-lg shadow-black/40 focus-visible:outline-2 focus-visible:outline-[#D4A34B]"
              >
                <Presentation className="w-6 h-6 text-[#F3D8A4]" />
                <span>Trình chiếu Slide</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenFilm}
                className="inline-flex items-center gap-2.5 px-7 py-4 text-xl md:text-2xl font-bold bg-[#D4A34B] hover:bg-[#E4B864] text-[#120F0D] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-lg shadow-black/40 focus-visible:outline-2 focus-visible:outline-[#FAF6EE]"
              >
                <Film className="w-6 h-6" />
                <span>Xem Phim Sử Thi Động</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  onFilterChange('all');
                  onNavigate('khang-chien-xiem');
                }}
                className="inline-flex items-center gap-2 px-7 py-4 text-xl font-bold bg-[#1B1613]/90 hover:bg-[#2A221C] text-[#FAF6EE] border-2 border-[#42362B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A34B]"
              >
                <span>Khám phá theo trang</span>
                <ArrowDownRight className="w-6 h-6 text-[#D4A34B]" />
              </motion.button>

              <AudioToggleButton variant="hero" />

              <div
                role="tablist"
                aria-label="Chọn phạm vi hiển thị"
                className="inline-flex items-center p-1.5 bg-[#1B1613]/90 border-2 border-[#3B3026] backdrop-blur-sm"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        onFilterChange(tab.id);
                        if (tab.anchor) onNavigate(tab.anchor);
                      }}
                      className={`relative px-4 py-2.5 text-base font-bold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#120F0D]'
                          : 'text-[#CBBCA5] hover:text-[#F6F1E7]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="heroFilterPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 bg-[#F6F1E7]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Animated Counter Strip with 3D Tilt & Hover Sheen */}
      <div className="bg-[#171310] border-t border-[#2C241D] relative z-10">
        <div className="max-w-[1480px] mx-auto px-5 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#2C241D]">
          {HERO_METRICS.map((metric, idx) => (
            <TiltCard
              key={metric.label}
              delay={idx * 0.08}
              glowColor="rgba(212, 163, 75, 0.12)"
              className="py-7 sm:px-7 first:pl-0 last:pr-0"
            >
              <p className="font-mono tabular-nums text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-[#D4A34B]">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  formatLocale={metric.formatLocale}
                />
              </p>
              <p className="mt-2 font-display text-2xl md:text-[1.7rem] font-bold text-[#FAF6EE]">
                {metric.label}
              </p>
              <p className="mt-1.5 text-lg md:text-xl text-[#EFE8DA]">
                {metric.detail}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
