/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUp, Presentation } from 'lucide-react';
import {
  CAMPAIGNS,
  THANH_QUIZ_QUESTIONS,
  XIEM_QUIZ_QUESTIONS,
  type ArtworkPlate,
} from './data/historicalData';
import { TopBar } from './components/TopBar';
import { HeroEpic } from './components/HeroEpic';
import { CampaignChronicle } from './components/CampaignChronicle';
import { DecisiveBattleDiorama } from './components/DecisiveBattleDiorama';
import { ComparisonAndGallery } from './components/ComparisonAndGallery';
import { ArtworkLightbox } from './components/ArtworkLightbox';
import { PresentationDeck } from './components/PresentationDeck';
import { SlideRailNav, type RailSection } from './components/SlideMotion';
import { AudioToggleButton } from './components/AudioToggleButton';
import { CampaignQuizPanel } from './components/CuteMemoryStickers';
import { EpicFilmModal } from './components/EpicMotionFilm';
import {
  SpotlightFocusModal,
  useFontScale,
  type SpotlightSession,
} from './components/SpotlightFocus';
import { epicAudio } from './utils/epicAudio';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'xiem' | 'thanh'>(
    'all'
  );
  const [inspectedPlate, setInspectedPlate] = useState<ArtworkPlate | null>(
    null
  );
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  const [presentationStartSlide, setPresentationStartSlide] = useState(0);
  const [isFilmModalOpen, setIsFilmModalOpen] = useState(false);
  const [filmStartScene, setFilmStartScene] = useState(0);
  const [fontScale, setFontScale] = useFontScale();
  const [spotlight, setSpotlight] = useState<SpotlightSession | null>(null);

  const handleOpenPresentation = (startIdx = 0) => {
    epicAudio.enableIfNotMuted();
    epicAudio.playSlideTransition();
    setPresentationStartSlide(startIdx);
    setIsPresentationOpen(true);
  };

  const handleOpenFilm = (startSceneIdx = 0) => {
    epicAudio.enableIfNotMuted();
    setFilmStartScene(startSceneIdx);
    setIsFilmModalOpen(true);
  };

  const handleNavigate = (sectionId: string) => {
    if (
      (sectionId === 'khang-chien-xiem' ||
        sectionId === 'quyet-chien-rach-gam') &&
      activeFilter === 'thanh'
    ) {
      setActiveFilter('all');
    } else if (
      (sectionId === 'khang-chien-thanh' ||
        sectionId === 'quyet-chien-ngoc-hoi') &&
      activeFilter === 'xiem'
    ) {
      setActiveFilter('all');
    }

    window.requestAnimationFrame(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const xiemCampaign = CAMPAIGNS[0];
  const thanhCampaign = CAMPAIGNS[1];

  const showXiem = activeFilter === 'all' || activeFilter === 'xiem';
  const showThanh = activeFilter === 'all' || activeFilter === 'thanh';

  const railSections: RailSection[] = useMemo(() => {
    const list: RailSection[] = [
      { id: 'tong-quan', index: '01', label: 'Tổng quan' },
    ];
    if (showXiem) {
      list.push(
        { id: 'khang-chien-xiem', index: '02', label: 'Chống Xiêm' },
        { id: 'quyet-chien-rach-gam', index: '03', label: 'Rạch Gầm' }
      );
    }
    if (showThanh) {
      list.push(
        { id: 'khang-chien-thanh', index: showXiem ? '04' : '02', label: 'Chống Thanh' },
        { id: 'quyet-chien-ngoc-hoi', index: showXiem ? '05' : '03', label: 'Ngọc Hồi' }
      );
    }
    list.push({
      id: 'doi-chieu',
      index: String(list.length + 1).padStart(2, '0'),
      label: 'Đối chiếu',
    });
    return list;
  }, [showXiem, showThanh]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#120F0D] text-[#1C1714]">
        <TopBar
          onNavigate={handleNavigate}
          onStartPresentation={() => handleOpenPresentation(0)}
          fontScale={fontScale}
          onChangeFontScale={setFontScale}
        />

        <SlideRailNav sections={railSections} onNavigate={handleNavigate} />
        <AudioToggleButton variant="floating" />

        <main className="flex-1">
          <HeroEpic
            onNavigate={handleNavigate}
            onInspectArtwork={setInspectedPlate}
            onStartPresentation={() => handleOpenPresentation(0)}
            onOpenFilm={() => handleOpenFilm(0)}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          {showXiem && (
            <>
              <CampaignChronicle
                campaign={xiemCampaign}
                sectionId="khang-chien-xiem"
                battleAnchorId="quyet-chien-rach-gam"
                slideIndex={1}
                onInspectArtwork={setInspectedPlate}
                onJumpToBattle={handleNavigate}
                onOpenSlideAt={handleOpenPresentation}
                onOpenSpotlight={setSpotlight}
              />
              <DecisiveBattleDiorama
                battle={xiemCampaign.decisiveBattle}
                anchorId="quyet-chien-rach-gam"
                onInspectArtwork={setInspectedPlate}
                onOpenFilm={handleOpenFilm}
              />
              <section
                aria-label="Câu hỏi ôn tập kháng chiến chống quân Xiêm"
                className="bg-[#191411] text-[#FAF6EE] border-b border-[#2C241D]"
              >
                <div className="max-w-[1480px] mx-auto px-5 md:px-10 py-14">
                  <CampaignQuizPanel
                    title="Ôn Nhanh: Chiến Thắng Quân Xiêm (1785)"
                    subtitle="Thử tài khán giả sau trận Rạch Gầm – Xoài Mút"
                    mascot="boat"
                    questions={XIEM_QUIZ_QUESTIONS}
                    theme="dark"
                    onFinishAction={() => handleNavigate('khang-chien-thanh')}
                    finishActionLabel="Sang Phần II: Chống Thanh"
                  />
                </div>
              </section>
            </>
          )}

          {showThanh && (
            <>
              <CampaignChronicle
                campaign={thanhCampaign}
                sectionId="khang-chien-thanh"
                battleAnchorId="quyet-chien-ngoc-hoi"
                slideIndex={7}
                onInspectArtwork={setInspectedPlate}
                onJumpToBattle={handleNavigate}
                onOpenSlideAt={handleOpenPresentation}
                onOpenSpotlight={setSpotlight}
              />
              <DecisiveBattleDiorama
                battle={thanhCampaign.decisiveBattle}
                anchorId="quyet-chien-ngoc-hoi"
                onInspectArtwork={setInspectedPlate}
                onOpenFilm={handleOpenFilm}
              />
              <section
                aria-label="Câu hỏi ôn tập kháng chiến chống quân Thanh"
                className="bg-[#F6F1E7] text-[#1C1714] border-b border-[#DED4C3]"
              >
                <div className="max-w-[1480px] mx-auto px-5 md:px-10 py-14">
                  <CampaignQuizPanel
                    title="Ôn Nhanh: Đại Thắng Quân Thanh (1789)"
                    subtitle="Thử tài khán giả sau trận Ngọc Hồi – Đống Đa"
                    mascot="elephant"
                    questions={THANH_QUIZ_QUESTIONS}
                    theme="light"
                    onFinishAction={() => handleNavigate('doi-chieu')}
                    finishActionLabel="Xem bảng đối chiếu"
                  />
                </div>
              </section>
            </>
          )}

          <ComparisonAndGallery
            onInspectArtwork={setInspectedPlate}
            onOpenFilm={handleOpenFilm}
            onOpenSpotlight={setSpotlight}
          />
        </main>

        <footer className="bg-[#120F0D] text-[#B3A58F] border-t border-[#2C241D]">
          <div className="max-w-[1480px] mx-auto px-5 md:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="font-display text-2xl font-bold text-[#F6F1E7]">
                Hào Khí Tây Sơn (1784 – 1789)
              </p>
              <p className="mt-1.5 text-base text-[#A99B86]">
                Biên niên sử kháng chiến chống quân Xiêm và quân Thanh · Tư liệu tham khảo từ Đại Nam Chính Biên Liệt Truyện &amp; Hoàng Lê Nhất Thống Chí
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-base font-medium">
              <button
                type="button"
                onClick={() => handleOpenPresentation(0)}
                className="inline-flex items-center gap-2 text-[#D4A34B] hover:text-[#F6F1E7] font-bold transition-colors"
              >
                <Presentation className="w-4 h-4" />
                <span>Chế độ trình chiếu Slide</span>
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('khang-chien-xiem')}
                className="hover:text-[#F6F1E7] transition-colors"
              >
                Kháng chiến chống Xiêm
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('khang-chien-thanh')}
                className="hover:text-[#F6F1E7] transition-colors"
              >
                Kháng chiến chống Thanh
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('doi-chieu')}
                className="hover:text-[#F6F1E7] transition-colors"
              >
                Đối chiếu lịch sử
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('tong-quan')}
                className="inline-flex items-center gap-1.5 text-[#D4A34B] hover:text-[#F6F1E7] font-bold transition-colors"
              >
                <span>Lên đầu trang</span>
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </footer>

        <PresentationDeck
          isOpen={isPresentationOpen}
          initialSlideIndex={presentationStartSlide}
          onClose={() => setIsPresentationOpen(false)}
          onInspectArtwork={setInspectedPlate}
          onOpenFilm={handleOpenFilm}
          fontScale={fontScale}
          onChangeFontScale={setFontScale}
          onOpenSpotlight={setSpotlight}
          isSpotlightOpen={Boolean(spotlight)}
        />

        <EpicFilmModal
          isOpen={isFilmModalOpen}
          initialSceneIndex={filmStartScene}
          onClose={() => setIsFilmModalOpen(false)}
        />

        <SpotlightFocusModal
          session={spotlight}
          onChangeIndex={(nextIdx) =>
            setSpotlight((prev) => (prev ? { ...prev, index: nextIdx } : prev))
          }
          onClose={() => setSpotlight(null)}
        />

        <ArtworkLightbox
          plate={inspectedPlate}
          onClose={() => setInspectedPlate(null)}
        />
      </div>
    </MotionConfig>
  );
}
