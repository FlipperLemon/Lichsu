import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';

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

  return (
    <aside
      aria-label="Mục lục slide trình chiếu"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      <div className="bg-[#120F0D]/80 backdrop-blur-md border border-[#3B3026] px-2.5 py-3 flex flex-col gap-2 shadow-xl">
        {sections.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onNavigate(sec.id)}
              className="group flex items-center justify-end gap-2.5 text-right focus-visible:outline-2 focus-visible:outline-[#D4A34B]"
              aria-label={`Đi tới slide ${sec.index}: ${sec.label}`}
            >
              <span
                className={`text-[11px] font-medium whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'text-[#FAF6EE] opacity-100 translate-x-0'
                    : 'text-[#B3A58F] opacity-75 group-hover:opacity-100 group-hover:text-[#FAF6EE]'
                }`}
              >
                {sec.label}
              </span>
              <span className="relative flex items-center justify-center w-6 h-5">
                {isActive && (
                  <motion.span
                    layoutId="slideRailActive"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-[#9E2A1C] border border-[#D4A34B]/60"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`relative z-10 font-mono text-[10px] tabular-nums ${
                    isActive
                      ? 'text-[#FAF6EE] font-semibold'
                      : 'text-[#8C7E6A] group-hover:text-[#D4A34B]'
                  }`}
                >
                  {sec.index}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
