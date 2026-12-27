import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import { epicAudio } from '../utils/epicAudio';

interface AudioToggleButtonProps {
  variant?: 'hero' | 'deck' | 'floating';
  className?: string;
}

export function useEpicAudioState() {
  const [enabled, setEnabled] = useState(epicAudio.getEnabled());

  useEffect(() => {
    return epicAudio.subscribe(setEnabled);
  }, []);

  return {
    enabled,
    toggle: () => epicAudio.toggle(),
    enable: () => epicAudio.enable(),
  };
}

export function AudioToggleButton({
  variant = 'hero',
  className = '',
}: AudioToggleButtonProps) {
  const { enabled, toggle } = useEpicAudioState();

  if (variant === 'deck') {
    return (
      <button
        type="button"
        onClick={toggle}
        className={`inline-flex items-center gap-2 px-4 py-2 text-sm md:text-base font-bold border transition-colors whitespace-nowrap shrink-0 ${
          enabled
            ? 'bg-[#9E2A1C] text-[#FAF6EE] border-[#D4A34B]'
            : 'bg-[#1B1613] text-[#CBBCA5] border-[#3B3026] hover:text-[#FAF6EE]'
        } ${className}`}
        title="Bật/tắt âm thanh trống trận hào hùng"
      >
        {enabled ? (
          <>
            <Volume2 className="w-4 h-4 text-[#F3D8A4]" />
            <span className="inline-flex items-end gap-[2px] h-3.5" aria-hidden="true">
              {[0, 1, 2].map((bar) => (
                <motion.span
                  key={bar}
                  animate={{
                    scaleY: [0.35, 1, 0.5, 0.9, 0.35],
                  }}
                  transition={{
                    duration: 0.75 + bar * 0.14,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-[2.5px] h-full bg-[#F3D8A4] origin-bottom"
                />
              ))}
            </span>
          </>
        ) : (
          <VolumeX className="w-4 h-4" />
        )}
        <span>{enabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
      </button>
    );
  }

  if (variant === 'floating') {
    return (
      <motion.button
        type="button"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        onClick={toggle}
        title={enabled ? 'Đang phát trống trận (bấm để tắt)' : 'Bật âm thanh hào hùng'}
        aria-label={enabled ? 'Tắt âm thanh hào hùng' : 'Bật âm thanh hào hùng'}
        className={`hidden sm:inline-flex fixed bottom-[22px] left-[20px] z-30 w-[48px] h-[48px] rounded-full items-center justify-center border-2 shadow-xl backdrop-blur-md transition-colors ${
          enabled
            ? 'bg-[#9E2A1C]/95 text-[#FAF6EE] border-[#D4A34B]'
            : 'bg-[#14100D]/92 text-[#D4A34B] border-[#42362B] hover:border-[#D4A34B]'
        } ${className}`}
      >
        {enabled ? (
          <Volume2 className="w-[20px] h-[20px] text-[#F3D8A4]" />
        ) : (
          <VolumeX className="w-[20px] h-[20px] text-[#D4A34B]" />
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={toggle}
      className={`inline-flex items-center gap-2.5 px-6 py-4 text-lg font-bold border-2 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A34B] ${
        enabled
          ? 'bg-[#D4A34B] text-[#120F0D] border-[#D4A34B]'
          : 'bg-[#1B1613]/90 hover:bg-[#2A221C] text-[#FAF6EE] border-[#42362B]'
      } ${className}`}
    >
      {enabled ? (
        <Volume2 className="w-5 h-5" />
      ) : (
        <VolumeX className="w-5 h-5 text-[#D4A34B]" />
      )}
      <span>{enabled ? 'Đang bật trống trận' : 'Bật âm thanh hào hùng'}</span>
    </motion.button>
  );
}
