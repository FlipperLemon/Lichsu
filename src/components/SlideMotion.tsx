import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { List, X } from 'lucide-react';

export const EPIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface MaskedHeadlineProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  inView?: boolean;
}

export function MaskedHeadline({
  children,
  className = '',
  delay = 0,
  as = 'h2',
  inView = true,
}: MaskedHeadlineProps) {
  const Tag = motion[as];

  return (
    <div className="overflow-hidden">
      <Tag
        initial={{ y: '105%', opacity: 0 }}
        {...(inView
          ? {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, margin: '-50px' },
            }
          : {
              animate: { y: '0%', opacity: 1 },
            })}
        transition={{ duration: 0.78, delay, ease: EPIC_EASE }}
        className={className}
        style={{ textWrap: 'balance' }}
      >
        {children}
      </Tag>
    </div>
  );
}

interface CurtainRevealProps {
  children: ReactNode;
  direction?: 'left' | 'right' | 'up' | 'center';
  delay?: number;
  duration?: number;
  className?: string;
  inView?: boolean;
}

export function CurtainReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.85,
  className = '',
  inView = true,
}: CurtainRevealProps) {
  const initialClip =
    direction === 'left'
      ? 'inset(0 100% 0 0)'
      : direction === 'right'
        ? 'inset(0 0 0 100%)'
        : direction === 'center'
          ? 'inset(0 50% 0 50%)'
          : 'inset(100% 0 0 0)';

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.4, scale: 1.03 }}
      {...(inView
        ? {
            whileInView: {
              clipPath: 'inset(0 0% 0 0)',
              opacity: 1,
              scale: 1,
            },
            viewport: { once: true, margin: '-60px' },
          }
        : {
            animate: {
              clipPath: 'inset(0 0% 0 0)',
              opacity: 1,
              scale: 1,
            },
          })}
      transition={{ duration, delay, ease: EPIC_EASE }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  delay?: number;
  inView?: boolean;
}

export function TiltCard({
  children,
  className = '',
  glowColor = 'rgba(212, 163, 75, 0.16)',
  delay = 0,
  inView = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 24 });

  const sheenBackground = useMotionTemplate`radial-gradient(320px circle at ${mouseX}% ${mouseY}%, ${glowColor}, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    mouseX.set(xPct);
    mouseY.set(yPct);
    rotateX.set(((50 - yPct) / 50) * 4.5);
    rotateY.set(((xPct - 50) / 50) * 4.5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24, rotateX: 6 }}
      {...(inView
        ? {
            whileInView: { opacity: 1, y: 0, rotateX: 0 },
            viewport: { once: true, margin: '-40px' },
          }
        : {
            animate: { opacity: 1, y: 0, rotateX: 0 },
          })}
      transition={{ duration: 0.65, delay, ease: EPIC_EASE }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className={`relative overflow-hidden group ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: sheenBackground }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
      />
      <div className="relative z-20 h-full">{children}</div>
    </motion.div>
  );
}

interface StaggeredQuoteProps {
  text: string;
  className?: string;
  delay?: number;
  inView?: boolean;
}

export function StaggeredQuote({
  text,
  className = '',
  delay = 0.1,
  inView = true,
}: StaggeredQuoteProps) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
          {...(inView
            ? {
                whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
                viewport: { once: true, margin: '-30px' },
              }
            : {
                animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
              })}
          transition={{
            duration: 0.4,
            delay: delay + idx * 0.032,
            ease: EPIC_EASE,
          }}
          className="inline-block mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export interface RailSection {
  id: string;
  index: string;
  label: string;
}

interface SlideRailNavProps {
  sections: RailSection[];
  onNavigate: (id: string) => void;
}

export function SlideRailNav({ sections, onNavigate }: SlideRailNavProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(sec.id);
            }
          });
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [sections]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const activeSection =
    sections.find((sec) => sec.id === activeId) ?? sections[0];

  return (
    <aside
      ref={containerRef}
      aria-label="Mục lục tổng quan"
      className="fixed right-[20px] bottom-[22px] z-30 flex flex-col items-end gap-[10px]"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.2, ease: EPIC_EASE }}
            className="bg-[#14100D]/95 backdrop-blur-md border border-[#4A3D31] p-[8px] flex flex-col gap-[4px] shadow-2xl min-w-[186px]"
          >
            <div className="px-[10px] pt-[6px] pb-[8px] border-b border-[#2F261F] flex items-center justify-between gap-[8px]">
              <span className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#D4A34B]">
                Mục lục nhanh
              </span>
              <span className="font-mono text-[11px] text-[#A99B86] tabular-nums">
                {activeSection?.index ?? '01'}/{String(sections.length).padStart(2, '0')}
              </span>
            </div>

            {sections.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    onNavigate(sec.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center justify-between gap-[12px] px-[10px] py-[8px] text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#D4A34B] ${
                    isActive
                      ? 'bg-[#9E2A1C] text-[#FAF6EE]'
                      : 'text-[#DFD5C5] hover:bg-[#231C16] hover:text-[#FAF6EE]'
                  }`}
                  aria-label={`Đi tới mục ${sec.index}: ${sec.label}`}
                >
                  <span className="text-[14px] font-semibold whitespace-nowrap">
                    {sec.label}
                  </span>
                  <span
                    className={`font-mono text-[12px] tabular-nums ${
                      isActive ? 'text-[#F3D8A4] font-bold' : 'text-[#A99B86]'
                    }`}
                  >
                    {sec.index}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Đóng mục lục tổng quan' : 'Mở mục lục tổng quan'}
        title={activeSection ? `Mục lục (${activeSection.label})` : 'Mục lục'}
        className={`relative w-[48px] h-[48px] rounded-full flex items-center justify-center border-2 shadow-xl backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-[#D4A34B] ${
          isOpen
            ? 'bg-[#9E2A1C] text-[#FAF6EE] border-[#D4A34B]'
            : 'bg-[#14100D]/92 text-[#F3D8A4] border-[#D4A34B]/70 hover:bg-[#221B15]'
        }`}
      >
        {isOpen ? (
          <X className="w-[20px] h-[20px]" />
        ) : (
          <List className="w-[20px] h-[20px]" />
        )}
      </motion.button>
    </aside>
  );
}
