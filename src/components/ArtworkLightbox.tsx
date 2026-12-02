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
            className="relative w-full max-w-5xl bg-[#16120F] border border-[#3B3026] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#2C241D]">
              <div className="flex items-center gap-3 text-xs text-[#C4B49D] min-w-0">
                <span className="font-mono text-[#D4A34B] whitespace-nowrap shrink-0">
                  {plate.figLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate font-display text-sm text-[#F6F1E7] font-medium">
                  {plate.title}
                </span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline text-[#9C8E79] whitespace-nowrap shrink-0">
                  {plate.era}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 text-[#D6C8B4] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#D4A34B] shrink-0"
                aria-label="Đóng khung xem tranh"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#0E0B09] flex items-center justify-center max-h-[72vh] overflow-hidden">
              <ResilientImage
                src={plate.src}
                alt={plate.alt}
                title={plate.title}
                className="w-full max-h-[72vh] aspect-video"
                imgClassName="w-full h-full object-contain"
                priority
              />
            </div>

            <div className="px-6 py-4 border-t border-[#2C241D] bg-[#16120F]">
              <p className="text-sm text-[#D6C9B5] leading-relaxed italic">
                {plate.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
