import { motion, useScroll, useSpring } from 'motion/react';
import { Presentation } from 'lucide-react';
import { FontScaleSwitcher, type FontScaleMode } from './SpotlightFocus';

interface TopBarProps {
  onNavigate: (sectionId: string) => void;
  onStartPresentation: () => void;
  fontScale: FontScaleMode;
  onChangeFontScale: (mode: FontScaleMode) => void;
}

export function TopBar({
  onNavigate,
  onStartPresentation,
  fontScale,
  onChangeFontScale,
}: TopBarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#120F0D]/92 backdrop-blur-md border-b border-[#2C241D]">
      <div className="max-w-[1480px] mx-auto px-[20px] md:px-[40px] h-[72px] flex items-center justify-between gap-[20px]">
        <a
          href="#tong-quan"
          onClick={(e) => handleNavClick(e, 'tong-quan')}
          className="font-display text-[22px] md:text-[26px] font-bold tracking-tight text-[#F6F1E7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A34B]"
        >
          Hào Khí Tây Sơn
        </a>

        <nav
          aria-label="Điều hướng nội dung sử thi"
          className="hidden lg:flex items-center gap-[28px] text-[16px] xl:text-[18px] font-medium text-[#DFD5C5]"
        >
          <a
            href="#tong-quan"
            onClick={(e) => handleNavClick(e, 'tong-quan')}
            className="hover:text-[#F6F1E7] transition-colors duration-200 whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#D4A34B]"
          >
            Tổng quan
          </a>
          <a
            href="#khang-chien-xiem"
            onClick={(e) => handleNavClick(e, 'khang-chien-xiem')}
            className="hover:text-[#F6F1E7] transition-colors duration-200 whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#D4A34B]"
          >
            Chống Xiêm 1785
          </a>
          <a
            href="#khang-chien-thanh"
            onClick={(e) => handleNavClick(e, 'khang-chien-thanh')}
            className="hover:text-[#F6F1E7] transition-colors duration-200 whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#D4A34B]"
          >
            Chống Thanh 1789
          </a>
          <a
            href="#doi-chieu"
            onClick={(e) => handleNavClick(e, 'doi-chieu')}
            className="hover:text-[#F6F1E7] transition-colors duration-200 whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#D4A34B]"
          >
            Đối chiếu
          </a>
        </nav>

        <div className="flex items-center gap-[12px] shrink-0">
          <FontScaleSwitcher
            value={fontScale}
            onChange={onChangeFontScale}
            variant="topbar"
          />

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onStartPresentation}
            className="inline-flex items-center gap-[8px] px-[18px] py-[10px] text-[15px] md:text-[16px] font-bold text-[#F6F1E7] bg-[#9E2A1C] hover:bg-[#B43323] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4A34B]"
          >
            <Presentation className="w-[18px] h-[18px] text-[#F3D8A4]" />
            <span className="hidden sm:inline">Trình chiếu Slide</span>
            <span className="sm:hidden">Slide</span>
          </motion.button>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full bg-gradient-to-r from-[#9E2A1C] via-[#D4A34B] to-[#9E2A1C] origin-left"
      />
    </header>
  );
}
