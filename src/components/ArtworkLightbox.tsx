import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { ArtworkPlate } from '../data/historicalData';
import { ResilientImage } from './ResilientImage';

interface ArtworkLightboxProps {
  plate: ArtworkPlate | null;
  onClose: () => void;
}

export function ArtworkLightbox({ plate, onClose }: ArtworkLightboxProps) {
  useEffect(() => {
    if (!plate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [plate, onClose]);

  return (
    <AnimatePresence>
      {plate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0C0A08]/92 backdrop-blur-sm p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={plate.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl bg-[#16120F] border-2 border-[#3B3026] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#2C241D]">
              <div className="flex items-center gap-3 text-base text-[#C4B49D] min-w-0">
                <span className="font-mono font-bold text-[#D4A34B] whitespace-nowrap shrink-0">
                  {plate.figLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate font-display text-xl text-[#F6F1E7] font-bold">
                  {plate.title}
                </span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline text-[#B3A58F] whitespace-nowrap shrink-0">
                  {plate.era}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center w-10 h-10 text-[#D6C8B4] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#D4A34B] shrink-0"
                aria-label="Đóng khung xem tranh"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-[#0E0B09] flex items-center justify-center max-h-[75vh] overflow-hidden">
              <ResilientImage
                src={plate.src}
                alt={plate.alt}
                title={plate.title}
                className="w-full max-h-[75vh] aspect-video"
                imgClassName="w-full h-full object-contain"
                priority
              />
            </div>

            <div className="px-6 py-5 border-t border-[#2C241D] bg-[#16120F]">
              <p className="text-lg md:text-xl text-[#EFE8DA] leading-relaxed italic">
                {plate.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
