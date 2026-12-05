import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Maximize2, Presentation } from 'lucide-react';
import type { ArtworkPlate, CampaignData } from '../data/historicalData';
import { ResilientImage } from './ResilientImage';
import {
  CurtainReveal,
  EPIC_EASE,
  MaskedHeadline,
  StaggeredQuote,
  TiltCard,
} from './SlideMotion';
import { CUTE_MEMORY_TIPS } from '../data/historicalData';
import { CuteMemoryNote } from './CuteMemoryStickers';
import { epicAudio } from '../utils/epicAudio';

interface CampaignChronicleProps {
  campaign: CampaignData;
  sectionId: string;
  battleAnchorId: string;
  slideIndex: number;
  onInspectArtwork: (plate: ArtworkPlate) => void;
  onJumpToBattle: (battleId: string) => void;
  onOpenSlideAt: (slideIdx: number) => void;
}

export function CampaignChronicle({
  campaign,
  sectionId,
  battleAnchorId,
  slideIndex,
  onInspectArtwork,
  onJumpToBattle,
  onOpenSlideAt,
}: CampaignChronicleProps) {
  const [activeEventId, setActiveEventId] = useState<string>(
    campaign.developments[0]?.id ?? ''
  );

  const selectedEvent =
    campaign.developments.find((item) => item.id === activeEventId) ??
    campaign.developments[0];

  return (
    <section
      id={sectionId}
      className="bg-[#F6F1E7] text-[#1C1714] border-b border-[#DED4C3] overflow-hidden"
    >
      <div className="max-w-[1480px] mx-auto px-5 md:px-10 py-14 md:py-20">
        {/* Header with Masked Title & Animated Underline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.65, ease: EPIC_EASE }}
          className="pb-8 border-b border-[#D6CBB8] relative"
        >
          <div className="flex flex-wrap items-center gap-3 text-lg md:text-xl text-[#786B59] mb-2.5 font-bold">
            <span className="font-bold text-[#9E2A1C]">
              {campaign.partLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{campaign.era}</span>
            <span aria-hidden="true">·</span>
            <span>{campaign.enemySummary}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div>
              <MaskedHeadline
                as="h2"
                className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-[#1C1714] leading-tight"
              >
                {campaign.title}
              </MaskedHeadline>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.14, ease: EPIC_EASE }}
                className="mt-3 text-2xl md:text-[1.65rem] text-[#383028] max-w-4xl font-medium leading-snug"
              >
                {campaign.subtitle}
              </motion.p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenSlideAt(slideIndex)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-lg font-bold bg-[#EFE8DA] hover:bg-[#E4D9C3] text-[#1C1714] border-2 border-[#CBBCA5] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Presentation className="w-5 h-5 text-[#9E2A1C]" />
                <span>Chiếu Slide phần này</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03, x: 2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onJumpToBattle(battleAnchorId)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-lg font-bold bg-[#1C1714] hover:bg-[#9E2A1C] text-[#F6F1E7] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E2A1C]"
              >
                <span>Trận quyết chiến</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EPIC_EASE }}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9E2A1C] via-[#D4A34B] to-transparent origin-left"
            aria-hidden="true"
          />
        </motion.div>

        {/* 01. Causes with 3D Tilt & Hover Sheen */}
        <div className="py-11 border-b border-[#D6CBB8]">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-6">
            <MaskedHeadline
              as="h3"
              className="font-display text-3xl md:text-[2.4rem] font-bold text-[#1C1714]"
            >
              <span className="font-mono text-xl text-[#9E2A1C] mr-3">01</span>
              {campaign.causes.heading}
            </MaskedHeadline>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {campaign.causes.points.map((point, index) => (
              <TiltCard
                key={point.index}
                delay={index * 0.1}
                className="bg-[#EFE8DA] border-2 border-[#CBBCA5] hover:border-[#9E2A1C] p-7 md:p-8 transition-colors duration-200"
              >
                <span className="font-mono tabular-nums text-3xl md:text-4xl text-[#9E2A1C] font-bold">
                  {point.index}
                </span>
                <h4 className="mt-2.5 font-display text-3xl md:text-[2rem] font-bold text-[#1C1714] leading-tight">
                  {point.title}
                </h4>
                <p className="mt-3 text-2xl md:text-[1.6rem] text-[#1C1714] leading-snug font-medium">
                  {point.description}
                </p>
              </TiltCard>
            ))}
          </div>

          <CuteMemoryNote
            tip={
              campaign.id === 'xiem'
                ? CUTE_MEMORY_TIPS.xiemCauses
                : CUTE_MEMORY_TIPS.thanhCauses
            }
            theme="light"
          />
        </div>

        {/* 02. Leadership with Curtain Image Wipe & Staggered Quote */}
        <div className="py-11 border-b border-[#D6CBB8]">
          <MaskedHeadline
            as="h3"
            className="font-display text-3xl md:text-[2.4rem] font-bold text-[#1C1714] mb-6"
          >
            <span className="font-mono text-xl text-[#9E2A1C] mr-3">02</span>
            Người Lãnh Đạo &amp; Bộ Chỉ Huy
          </MaskedHeadline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <CurtainReveal
              direction="left"
              className="lg:col-span-4 flex flex-col bg-[#16120F] border border-[#3B3026] text-[#F6F1E7] overflow-hidden"
            >
              <div className="relative aspect-[4/4.4] w-full overflow-hidden group">
                <ResilientImage
                  src={campaign.leadership.chiefPortrait.src}
                  alt={campaign.leadership.chiefPortrait.alt}
                  title={campaign.leadership.chiefName}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <button
                  type="button"
                  onClick={() =>
                    onInspectArtwork(campaign.leadership.chiefPortrait)
                  }
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-4 py-2 text-base font-bold bg-[#120F0D]/85 hover:bg-[#9E2A1C] text-[#F6F1E7] border border-[#42362B] transition-colors duration-200"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Phóng to</span>
                </button>
              </div>
              <div className="p-6 border-t border-[#2C241D]">
                <p className="text-base md:text-lg text-[#D4A34B] font-bold">
                  {campaign.leadership.chiefTitle}
                </p>
                <p className="mt-1 font-display text-2xl md:text-3xl font-bold text-[#FAF6EE]">
                  {campaign.leadership.chiefName}
                </p>
              </div>
            </CurtainReveal>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: EPIC_EASE }}
              className="lg:col-span-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <p className="text-2xl md:text-[1.6rem] text-[#1C1714] leading-snug font-medium">
                  {campaign.leadership.chiefBio}
                </p>

                <blockquote className="py-5 border-y border-[#CBBCA5] text-2xl md:text-4xl font-display italic text-[#1C1714] leading-snug">
                  “<StaggeredQuote text={campaign.leadership.keyQuote} delay={0.12} />”
                </blockquote>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {campaign.leadership.commanders.map((cmd, idx) => (
                  <TiltCard
                    key={cmd.name}
                    delay={idx * 0.08}
                    className="p-6 bg-[#EFE8DA] border-2 border-[#CBBCA5] hover:border-[#9E2A1C] transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-display text-2xl md:text-3xl font-bold text-[#1C1714]">
                        {cmd.name}
                      </p>
                      <span className="text-lg font-bold text-[#9E2A1C] shrink-0">
                        {cmd.title}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xl md:text-[1.35rem] text-[#1C1714] leading-snug">
                      {cmd.role}
                    </p>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* 03. Key Developments (Interactive Slide-List Timeline) */}
        <div className="py-11 border-b border-[#D6CBB8]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <MaskedHeadline
              as="h3"
              className="font-display text-3xl md:text-[2.4rem] font-bold text-[#1C1714]"
            >
              <span className="font-mono text-xl text-[#9E2A1C] mr-3">03</span>
              Nét Chính Diễn Biến
            </MaskedHeadline>
            <span className="text-lg font-semibold text-[#6B5F51]">
              Chạm vào từng mốc để xem chi tiết chuyển biến
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-7 divide-y divide-[#CBBCA5] border-y border-[#CBBCA5]">
              {campaign.developments.map((event, idx) => {
                const isSelected = event.id === selectedEvent.id;
                return (
                  <motion.button
                    key={event.id}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EPIC_EASE }}
                    onClick={() => {
                      epicAudio.playTap();
                      setActiveEventId(event.id);
                    }}
                    className="relative w-full text-left py-5 px-4 transition-colors duration-200 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5 focus-visible:outline-2 focus-visible:outline-[#9E2A1C]"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={`timelineActive-${campaign.id}`}
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 bg-[#E6DBC6]"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 sm:w-44 shrink-0 flex sm:block items-center gap-2">
                      <span className="font-mono tabular-nums text-xl md:text-2xl font-bold text-[#9E2A1C] block">
                        {event.date}
                      </span>
                      <span className="text-lg font-bold text-[#5E5243]">
                        {event.phase}
                      </span>
                    </div>
                    <div className="relative z-10 flex-1">
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-[#1C1714] leading-tight">
                        {event.title}
                      </h4>
                      <p className="mt-1.5 text-xl md:text-2xl text-[#1C1714] leading-snug">
                        {event.summary}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="lg:col-span-5 bg-[#EFE8DA] border-2 border-[#CBBCA5] p-7 md:p-8" style={{ perspective: 900 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedEvent.id}
                  initial={{ opacity: 0, rotateX: 12, y: 12, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, rotateX: 0, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, rotateX: -10, y: -10, filter: 'blur(3px)' }}
                  transition={{ duration: 0.34, ease: EPIC_EASE }}
                >
                  <div className="flex items-center gap-2 text-xl font-bold text-[#9E2A1C] font-mono tabular-nums">
                    <span>{selectedEvent.phase}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedEvent.date}</span>
                  </div>
                  <h4 className="mt-2.5 font-display text-3xl md:text-4xl font-bold text-[#1C1714] leading-tight">
                    {selectedEvent.title}
                  </h4>
                  <p className="mt-4 text-2xl md:text-[1.6rem] text-[#1C1714] leading-snug font-medium">
                    {selectedEvent.detail}
                  </p>
                  <div className="mt-6 pt-4 border-t border-[#CBBCA5] flex justify-end">
                    <button
                      type="button"
                      onClick={() => onJumpToBattle(battleAnchorId)}
                      className="text-xl text-[#9E2A1C] font-bold hover:underline inline-flex items-center gap-2"
                    >
                      <span>Xem trận quyết chiến</span>
                      <ArrowRight className="w-6 h-6" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 04. Results & Significance */}
        <div className="pt-11">
          <MaskedHeadline
            as="h3"
            className="font-display text-3xl md:text-[2.4rem] font-bold text-[#1C1714] mb-6"
          >
            <span className="font-mono text-xl text-[#9E2A1C] mr-3">04</span>
            Kết Quả &amp; Ý Nghĩa Lịch Sử
          </MaskedHeadline>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TiltCard className="bg-[#EFE8DA] border-2 border-[#CBBCA5] p-7 md:p-8">
              <h4 className="font-display text-3xl md:text-4xl font-bold text-[#1C1714] pb-3 border-b border-[#CBBCA5]">
                Kết quả chiến dịch
              </h4>
              <ul className="mt-5 space-y-4">
                {campaign.outcomes.results.map((item, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <span className="font-mono tabular-nums text-2xl font-bold text-[#9E2A1C] mt-0.5 shrink-0">
                      0{i + 1}
                    </span>
                    <p className="text-2xl md:text-[1.55rem] text-[#1C1714] leading-snug font-medium">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </TiltCard>

            <TiltCard delay={0.1} className="bg-[#EFE8DA] border-2 border-[#CBBCA5] p-7 md:p-8">
              <h4 className="font-display text-3xl md:text-4xl font-bold text-[#1C1714] pb-3 border-b border-[#CBBCA5]">
                Ý nghĩa lịch sử
              </h4>
              <ul className="mt-5 space-y-4">
                {campaign.outcomes.significance.map((item, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <span className="font-mono tabular-nums text-2xl font-bold text-[#8C5B19] mt-0.5 shrink-0">
                      0{i + 1}
                    </span>
                    <p className="text-2xl md:text-[1.55rem] text-[#1C1714] leading-snug font-medium">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EPIC_EASE }}
            className="mt-8 py-6 border-y border-[#D6CBB8] text-center max-w-5xl mx-auto"
          >
            <p className="font-display text-2xl md:text-3xl italic text-[#1C1714] leading-snug">
              “<StaggeredQuote text={campaign.outcomes.epicQuote.text} delay={0.1} />”
            </p>
            <p className="mt-2 text-lg font-semibold text-[#786B59]">
              — {campaign.outcomes.epicQuote.attribution}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
