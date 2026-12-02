/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUp, Presentation } from 'lucide-react';
import { CAMPAIGNS, type ArtworkPlate } from './data/historicalData';
import { TopBar } from './components/TopBar';
import { HeroEpic } from './components/HeroEpic';
import { CampaignChronicle } from './components/CampaignChronicle';
import { DecisiveBattleDiorama } from './components/DecisiveBattleDiorama';
import { ComparisonAndGallery } from './components/ComparisonAndGallery';
import { ArtworkLightbox } from './components/ArtworkLightbox';
import { PresentationDeck } from './components/PresentationDeck';
import { SlideRailNav, type RailSection } from './components/SlideMotion';
import { AudioToggleButton } from './components/AudioToggleButton';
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

  const handleOpenPresentation = (startIdx = 0) => {
    epicAudio.enableIfNotMuted();
    epicAudio.playSlideTransition();
    setPresentationStartSlide(startIdx);
    setIsPresentationOpen(true);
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
        />

        <SlideRailNav sections={railSections} onNavigate={handleNavigate} />
        <AudioToggleButton variant="floating" />

        <main className="flex-1">
          <HeroEpic
            onNavigate={handleNavigate}
            onInspectArtwork={setInspectedPlate}
            onStartPresentation={() => handleOpenPresentation(0)}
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
              />
              <DecisiveBattleDiorama
                battle={xiemCampaign.decisiveBattle}
                anchorId="quyet-chien-rach-gam"
                onInspectArtwork={setInspectedPlate}
              />
            </>
          )}

          {showThanh && (
            <>
              <CampaignChronicle
                campaign={thanhCampaign}
                sectionId="khang-chien-thanh"
                battleAnchorId="quyet-chien-ngoc-hoi"
                slideIndex={6}
                onInspectArtwork={setInspectedPlate}
                onJumpToBattle={handleNavigate}
                onOpenSlideAt={handleOpenPresentation}
              />
              <DecisiveBattleDiorama
                battle={thanhCampaign.decisiveBattle}
                anchorId="quyet-chien-ngoc-hoi"
                onInspectArtwork={setInspectedPlate}
              />
            </>
          )}

          <ComparisonAndGallery onInspectArtwork={setInspectedPlate} />
        </main>

        <footer className="bg-[#120F0D] text-[#B3A58F] border-t border-[#2C241D]">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="font-display text-lg font-semibold text-[#F6F1E7]">
                Hào Khí Tây Sơn (1784 – 1789)
              </p>
              <p className="mt-1 text-xs text-[#948671]">
                Biên niên sử kháng chiến chống quân Xiêm và quân Thanh · Tư liệu tham khảo từ Đại Nam Chính Biên Liệt Truyện &amp; Hoàng Lê Nhất Thống Chí
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs">
              <button
                type="button"
                onClick={() => handleOpenPresentation(0)}
                className="inline-flex items-center gap-1.5 text-[#D4A34B] hover:text-[#F6F1E7] transition-colors"
              >
                <Presentation className="w-3.5 h-3.5" />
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
                className="inline-flex items-center gap-1.5 text-[#D4A34B] hover:text-[#F6F1E7] transition-colors"
              >
                <span>Lên đầu trang</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </footer>

        <PresentationDeck
          isOpen={isPresentationOpen}
          initialSlideIndex={presentationStartSlide}
          onClose={() => setIsPresentationOpen(false)}
          onInspectArtwork={setInspectedPlate}
        />

        <ArtworkLightbox
          plate={inspectedPlate}
          onClose={() => setInspectedPlate(null)}
        />
      </div>
    </MotionConfig>
  );
}
