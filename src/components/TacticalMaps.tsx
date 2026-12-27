import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Compass,
  Film,
  Flame,
  MapPin,
  Shield,
  Swords,
  XCircle,
} from 'lucide-react';
import { EpicMotionFilm, getBattleFilmScenes } from './EpicMotionFilm';
import {
  COMMANDER_CHALLENGES,
  NGOC_HOI_FORCES,
  NGOC_HOI_HOTSPOTS,
  RACH_GAM_FORCES,
  RACH_GAM_HOTSPOTS,
  type BattleHotspot,
} from '../data/historicalData';
import { EPIC_EASE } from './SlideMotion';
import { epicAudio } from '../utils/epicAudio';

function ShockwaveRing({
  cx,
  cy,
  color = '#DC4C3E',
}: {
  cx: number;
  cy: number;
  color?: string;
}) {
  return (
    <g>
      <motion.circle
        cx={cx}
        cy={cy}
        r={11}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        initial={{ scale: 0.6, opacity: 0.95 }}
        animate={{ scale: 2.8, opacity: 0 }}
        transition={{
          duration: 1.7,
          repeat: Infinity,
          ease: 'easeOut',
        }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r={8}
        fill="none"
        stroke="#F3D8A4"
        strokeWidth="1.6"
        initial={{ scale: 0.6, opacity: 0.85 }}
        animate={{ scale: 2.2, opacity: 0 }}
        transition={{
          duration: 1.7,
          delay: 0.55,
          repeat: Infinity,
          ease: 'easeOut',
        }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
    </g>
  );
}

function MapHotspotPin({
  hotspot,
  isSelected,
  onSelect,
}: {
  hotspot: BattleHotspot;
  isSelected: boolean;
  onSelect: (h: BattleHotspot) => void;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Khám phá điểm nóng ${hotspot.label}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(hotspot);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(hotspot);
        }
      }}
      className="cursor-pointer focus:outline-none"
    >
      {/* Invisible generous hit target */}
      <circle cx={hotspot.x} cy={hotspot.y} r={22} fill="transparent" />

      {/* Outer pulsing ring */}
      <motion.circle
        cx={hotspot.x}
        cy={hotspot.y}
        r={isSelected ? 17 : 13}
        fill="none"
        stroke={isSelected ? '#F3D8A4' : '#D4A34B'}
        strokeWidth={isSelected ? 2.2 : 1.5}
        animate={{
          scale: isSelected ? [1, 1.25, 1] : [1, 1.35, 1],
          opacity: isSelected ? [0.95, 0.45, 0.95] : [0.75, 0.15, 0.75],
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: `${hotspot.x}px ${hotspot.y}px` }}
      />

      {/* Core clickable node */}
      <circle
        cx={hotspot.x}
        cy={hotspot.y}
        r={isSelected ? 9 : 7}
        fill={isSelected ? '#D4A34B' : '#9E2A1C'}
        stroke="#FAF6EE"
        strokeWidth="2"
      />
      <circle
        cx={hotspot.x}
        cy={hotspot.y}
        r={2.8}
        fill={isSelected ? '#120F0D' : '#F3D8A4'}
      />
    </g>
  );
}

interface TacticalSvgProps {
  activePhase: number;
  selectedHotspotId?: string | null;
  onSelectHotspot?: (hotspot: BattleHotspot) => void;
  strikeCount?: number;
}

export function RachGamTacticalSVG({
  activePhase,
  selectedHotspotId = null,
  onSelectHotspot,
  strikeCount = 0,
}: TacticalSvgProps) {
  const isClimax = activePhase >= 3;

  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Sơ đồ chiến thuật tương tác trận Rạch Gầm - Xoài Mút năm 1785"
    >
      <defs>
        <linearGradient id="riverFlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#16232D" />
          <stop offset="50%" stopColor="#233849" />
          <stop offset="100%" stopColor="#16232D" />
        </linearGradient>
        <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF9E44" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#DC4C3E" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#DC4C3E" stopOpacity="0" />
        </radialGradient>
        <marker
          id="arrowCrimson"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L7,3 z" fill="#DC4C3E" />
        </marker>
        <marker
          id="arrowGold"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L7,3 z" fill="#D4A34B" />
        </marker>
      </defs>

      <rect width="640" height="360" fill="#15110E" />

      {/* Subtle shoreline foliage contours */}
      <path
        d="M0,115 Q95,108 182,122 M242,126 Q335,134 420,120 M472,118 Q555,112 640,118"
        fill="none"
        stroke="#2E261C"
        strokeWidth="3"
        strokeDasharray="3 7"
      />
      <path
        d="M0,238 Q130,248 260,230 Q410,245 640,236"
        fill="none"
        stroke="#2E261C"
        strokeWidth="3"
        strokeDasharray="3 7"
      />

      {/* River Body + Creeks */}
      <path
        d="M0,128 Q120,122 195,134 L208,65 L226,65 L218,136 Q310,145 430,132 L442,60 L460,60 L452,130 Q545,120 640,126 L640,225 Q520,235 410,222 Q290,210 180,228 Q90,236 0,222 Z"
        fill="url(#riverFlow)"
        stroke="#364A58"
        strokeWidth="1.5"
      />

      {/* Animated River Current / Ebb Tide Lines */}
      {[145, 206].map((yPos, idx) => (
        <motion.path
          key={yPos}
          d={`M25,${yPos} Q180,${yPos - 8} 330,${yPos + 4} T615,${yPos - 2}`}
          fill="none"
          stroke={activePhase >= 2 ? '#6AB7D6' : '#3C5B6E'}
          strokeWidth={activePhase >= 2 ? '2' : '1.4'}
          strokeDasharray="12 18"
          animate={{
            strokeDashoffset: activePhase >= 2 ? [0, -120] : [0, -60],
          }}
          transition={{
            duration: activePhase >= 2 ? 1.8 : 4.2,
            repeat: Infinity,
            ease: 'linear',
            delay: idx * 0.4,
          }}
          opacity={activePhase >= 2 ? 0.72 : 0.4}
        />
      ))}

      {activePhase >= 2 && (
        <motion.text
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2, repeat: Infinity }}
          x="520"
          y="209"
          textAnchor="middle"
          fill="#8CD3EE"
          fontSize="14"
          fontWeight="700"
          fontFamily="Lora, serif"
        >
          ← Thủy triều rút xiết
        </motion.text>
      )}

      {/* Fire Glow Overlay on Climax */}
      {isClimax && (
        <motion.ellipse
          key={`fire-glow-${strikeCount}`}
          cx="330"
          cy="154"
          rx="145"
          ry="44"
          fill="url(#fireGlow)"
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: [0.6, 1, 0.75], scale: [0.96, 1.04, 0.98] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '330px 154px' }}
        />
      )}

      {/* Thới Sơn Island */}
      <ellipse
        cx="330"
        cy="184"
        rx="80"
        ry="21"
        fill="#2A241A"
        stroke="#8C6B32"
        strokeWidth="1.8"
      />
      <text
        x="330"
        y="190"
        textAnchor="middle"
        fill="#F3D8A4"
        fontSize="18"
        fontWeight="700"
        fontFamily="Lora, serif"
      >
        Cù lao Thới Sơn
      </text>

      {/* Map Titles */}
      <text x="26" y="106" fill="#E6D8C2" fontSize="18" fontWeight="700" fontFamily="Lora, serif">
        Trà Tân (Xiêm)
      </text>
      <text x="168" y="46" fill="#D4A34B" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
        Rạch Gầm
      </text>
      <text x="415" y="44" fill="#D4A34B" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
        Xoài Mút
      </text>
      <text x="534" y="108" fill="#FAF6EE" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
        Mỹ Tho
      </text>

      {/* Phase 1: Siamese Fleet Advance Path + Animated Fleet Ships */}
      <motion.path
        d="M84,154 Q180,152 295,156"
        fill="none"
        stroke="#8AA5B8"
        strokeWidth="3"
        strokeDasharray="6 4"
        markerEnd="url(#arrowGold)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: activePhase >= 1 ? 1 : 0,
          opacity: activePhase >= 1 ? 0.95 : 0.25,
        }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Animated Enemy Fleet Boats trapped in river */}
      {[0, 1, 2].map((shipIdx) => {
        const baseX = activePhase === 1 ? 150 + shipIdx * 42 : 272 + shipIdx * 54;
        const baseY = 148 + (shipIdx % 2 === 0 ? -4 : 6);
        return (
          <motion.g
            key={shipIdx}
            animate={{
              x: baseX,
              y: isClimax ? [baseY, baseY - 2, baseY + 2, baseY] : [baseY, baseY - 2, baseY],
              rotate: isClimax ? [-8, 12, -10] : [-2, 2, -2],
            }}
            transition={{
              x: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
              y: { duration: isClimax ? 0.45 : 2.2, repeat: Infinity },
              rotate: { duration: isClimax ? 0.5 : 2.5, repeat: Infinity },
            }}
          >
            {/* Hull */}
            <path
              d="M-14,0 L14,0 L10,7 L-10,7 Z"
              fill={isClimax ? '#63261E' : '#526575'}
              stroke="#C9D6DF"
              strokeWidth="1.2"
            />
            {/* Sail */}
            <path
              d="M-2,-13 L10,-2 L-2,-2 Z"
              fill={isClimax ? '#DC4C3E' : '#9EB1BF'}
              stroke="#FAF6EE"
              strokeWidth="1"
            />
            {/* Fire Flame on ship when climax */}
            {isClimax && (
              <motion.path
                d="M-4,-3 Q0,-19 4,-3 Q8,-13 2,1 Z"
                fill="#FFAE42"
                animate={{ scaleY: [0.85, 1.3, 0.9], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 0.42, repeat: Infinity, delay: shipIdx * 0.12 }}
                style={{ transformOrigin: '0px -3px' }}
              />
            )}
          </motion.g>
        );
      })}

      {/* Phase 2: Ambush Pincers from Rach Gam & Xoai Mut + Hidden Island Artillery */}
      <motion.path
        d="M216,74 L212,146"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3.8"
        markerEnd="url(#arrowCrimson)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: activePhase >= 2 ? 1 : 0,
          opacity: activePhase >= 2 ? 1 : 0,
        }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M450,70 L442,146"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3.8"
        markerEnd="url(#arrowCrimson)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: activePhase >= 2 ? 1 : 0,
          opacity: activePhase >= 2 ? 1 : 0,
        }}
        transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      />

      {activePhase >= 2 && (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {/* Animated Cannon Tracers from Thoi Son Island */}
          {[
            { x1: 300, y1: 168, x2: 266, y2: 145 },
            { x1: 330, y1: 165, x2: 330, y2: 140 },
            { x1: 360, y1: 168, x2: 394, y2: 145 },
          ].map((shot, i) => (
            <g key={i}>
              <line
                x1={shot.x1}
                y1={shot.y1}
                x2={shot.x2}
                y2={shot.y2}
                stroke="#D4A34B"
                strokeWidth="1.6"
                strokeDasharray="3 3"
              />
              <motion.circle
                r="3.6"
                fill="#FFBF5E"
                animate={{
                  cx: [shot.x1, shot.x2],
                  cy: [shot.y1, shot.y2],
                  opacity: [1, 0.2],
                }}
                transition={{
                  duration: 0.85,
                  repeat: Infinity,
                  delay: i * 0.22,
                  ease: 'easeOut',
                }}
              />
            </g>
          ))}
        </motion.g>
      )}

      {/* Phase 3: Fire-ship Assault & Encirclement */}
      {isClimax && (
        <motion.g
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <ShockwaveRing cx={330} cy={150} />
          <ellipse
            cx="330"
            cy="152"
            rx="104"
            ry="22"
            fill="#DC4C3E"
            fillOpacity="0.22"
            stroke="#FF8E3C"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          <motion.path
            d="M262,226 L288,168"
            fill="none"
            stroke="#DC4C3E"
            strokeWidth="3"
            markerEnd="url(#arrowCrimson)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55 }}
          />
          <motion.path
            d="M398,224 L372,168"
            fill="none"
            stroke="#DC4C3E"
            strokeWidth="3"
            markerEnd="url(#arrowCrimson)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          />

          {/* Animated Fire Embers rising */}
          {[295, 325, 355, 382].map((fx, i) => (
            <motion.circle
              key={fx}
              cx={fx}
              r="3"
              fill="#FFAE42"
              animate={{
                cy: [158, 124 - (i % 2) * 14],
                opacity: [1, 0],
                scale: [1, 0.4],
              }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}

          <text
            x="330"
            y="278"
            textAnchor="middle"
            fill="#F3B06B"
            fontSize="19"
            fontWeight="700"
            fontFamily="Lora, serif"
          >
            Hỏa công hợp vây thiêu rụi 300 chiến thuyền Xiêm
          </text>
        </motion.g>
      )}

      {/* Interactive Clickable Landmarks */}
      {RACH_GAM_HOTSPOTS.map((spot) => (
        <MapHotspotPin
          key={spot.id}
          hotspot={spot}
          isSelected={selectedHotspotId === spot.id}
          onSelect={(h) => onSelectHotspot?.(h)}
        />
      ))}

      {/* Map Legend */}
      <g transform="translate(24, 324)">
        <line x1="0" y1="6" x2="22" y2="6" stroke="#DC4C3E" strokeWidth="4" />
        <text x="28" y="12" fill="#FAF6EE" fontSize="16" fontWeight="600" fontFamily="Lora, serif">
          Mũi phục kích Tây Sơn
        </text>
        <line x1="220" y1="6" x2="242" y2="6" stroke="#8AA5B8" strokeWidth="3.5" strokeDasharray="4 3" />
        <text x="250" y="12" fill="#FAF6EE" fontSize="16" fontWeight="600" fontFamily="Lora, serif">
          Hạm đội Xiêm
        </text>
        <circle cx="395" cy="6" r="5.5" fill="#9E2A1C" stroke="#FAF6EE" strokeWidth="1.5" />
        <text x="407" y="12" fill="#F3D8A4" fontSize="16" fontWeight="700" fontFamily="Lora, serif">
          Chạm điểm sáng xem chi tiết
        </text>
      </g>
    </svg>
  );
}

export function NgocHoiTacticalSVG({
  activePhase,
  selectedHotspotId = null,
  onSelectHotspot,
  strikeCount = 0,
}: TacticalSvgProps) {
  const isClimax = activePhase >= 3;

  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Sơ đồ chiến thuật tương tác trận Ngọc Hồi - Đống Đa mùa xuân 1789"
    >
      <defs>
        <marker
          id="arrowRed"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L7,3 z" fill="#DC4C3E" />
        </marker>
        <marker
          id="arrowAmber"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L7,3 z" fill="#D4A34B" />
        </marker>
        <radialGradient id="liberationGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F3D8A4" stopOpacity="0.6" />
          <stop offset="65%" stopColor="#DC4C3E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#DC4C3E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="360" fill="#15110E" />

      {/* Red River */}
      <path
        d="M465,0 Q495,95 470,185 Q448,265 510,360 L555,360 Q495,260 515,180 Q540,90 508,0 Z"
        fill="#1E303C"
        stroke="#365061"
        strokeWidth="1.5"
      />

      {/* Animated River Current on Sông Hồng */}
      <motion.path
        d="M486,10 Q514,95 492,185 Q472,265 530,352"
        fill="none"
        stroke="#598CA8"
        strokeWidth="1.6"
        strokeDasharray="10 14"
        animate={{ strokeDashoffset: [0, -96] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
        opacity={0.65}
      />

      <text x="536" y="130" fill="#B6D2E4" fontSize="18" fontWeight="700" fontFamily="Lora, serif">
        Sông Hồng
      </text>

      {/* Pontoon Bridge across Red River (Intact in Phase 1-2, Snaps apart in Phase 3!) */}
      <g>
        <motion.g
          animate={
            isClimax
              ? { x: -6, y: 8, rotate: -14, opacity: 0.65 }
              : { x: 0, y: 0, rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '472px 54px' }}
        >
          <rect x="468" y="49" width="24" height="9" fill="#8C6B32" stroke="#D4A34B" strokeWidth="1" />
        </motion.g>
        <motion.g
          animate={
            isClimax
              ? { x: 8, y: 18, rotate: 22, opacity: 0.45 }
              : { x: 0, y: 0, rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '506px 54px' }}
        >
          <rect x="494" y="49" width="24" height="9" fill="#8C6B32" stroke="#D4A34B" strokeWidth="1" />
        </motion.g>
        {isClimax && (
          <motion.text
            key={`bridge-${strikeCount}`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            x="540"
            y="72"
            fill="#F3B06B"
            fontSize="14"
            fontWeight="700"
            fontFamily="Lora, serif"
          >
            Cầu phao gãy!
          </motion.text>
        )}
      </g>

      {/* Liberation Glow around Thang Long in Phase 3 */}
      {isClimax && (
        <motion.circle
          cx="396"
          cy="58"
          r="78"
          fill="url(#liberationGlow)"
          animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: '396px 58px' }}
        />
      )}

      {/* Thang Long Citadel */}
      <rect
        x="324"
        y="30"
        width="142"
        height="54"
        fill={isClimax ? '#4E1A14' : '#251C16'}
        stroke="#D4A34B"
        strokeWidth="2.2"
      />
      <text
        x="395"
        y="63"
        textAnchor="middle"
        fill="#FAF6EE"
        fontSize="19"
        fontWeight="700"
        fontFamily="Playfair Display, serif"
      >
        THĂNG LONG
      </text>

      {/* Blooming Peach Blossoms around Thang Long in Phase 3 */}
      {isClimax &&
        [
          { cx: 316, cy: 36, delay: 0 },
          { cx: 342, cy: 20, delay: 0.25 },
          { cx: 432, cy: 20, delay: 0.45 },
          { cx: 458, cy: 84, delay: 0.65 },
        ].map((petal, idx) => (
          <motion.circle
            key={idx}
            cx={petal.cx}
            cy={petal.cy}
            r="4.5"
            fill="#F29B92"
            stroke="#FAF6EE"
            strokeWidth="1"
            initial={{ scale: 0 }}
            animate={{ scale: [0.9, 1.25, 0.9] }}
            transition={{ duration: 2, repeat: Infinity, delay: petal.delay }}
          />
        ))}

      {/* Shockwaves */}
      {activePhase === 1 && <ShockwaveRing cx={330} cy={240} color="#D4A34B" />}
      {activePhase >= 2 && <ShockwaveRing cx={355} cy={168} />}
      {isClimax && <ShockwaveRing cx={250} cy={96} />}

      {/* Forts */}
      <circle
        cx="250"
        cy="96"
        r="11"
        fill={isClimax ? '#9E2A1C' : '#3B3026'}
        stroke="#D4A34B"
        strokeWidth="1.5"
      />
      <text x="106" y="88" fill="#FAF6EE" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
        Đồn Đống Đa
      </text>

      <circle
        cx="355"
        cy="168"
        r="12"
        fill={activePhase >= 2 ? '#9E2A1C' : '#3B3026'}
        stroke="#D4A34B"
        strokeWidth="1.5"
      />
      <text x="376" y="173" fill="#FAF6EE" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
        Đồn Ngọc Hồi
      </text>

      <circle
        cx="330"
        cy="240"
        r="9"
        fill={activePhase >= 1 ? '#9E2A1C' : '#3B3026'}
        stroke="#D4A34B"
        strokeWidth="1.5"
      />
      <text x="348" y="246" fill="#FAF6EE" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
        Đồn Hà Hồi
      </text>

      {/* Tam Diep Base */}
      <rect
        x="224"
        y="290"
        width="158"
        height="36"
        fill="#241914"
        stroke="#9E2A1C"
        strokeWidth="1.8"
      />
      <text
        x="303"
        y="314"
        textAnchor="middle"
        fill="#F3B06B"
        fontSize="18"
        fontWeight="700"
        fontFamily="Lora, serif"
      >
        Tam Điệp
      </text>

      {/* Phase 1 Arrow: Tam Diep -> Ha Hoi */}
      <motion.path
        d="M312,294 L327,255"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3.5"
        markerEnd="url(#arrowRed)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: activePhase >= 1 ? 1 : 0,
          opacity: activePhase >= 1 ? 1 : 0.25,
        }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />

      {activePhase === 1 && (
        <motion.text
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          x="185"
          y="246"
          fill="#F3D8A4"
          fontSize="15"
          fontWeight="700"
          fontFamily="Lora, serif"
        >
          Hàng không tốn tên!
        </motion.text>
      )}

      {/* Phase 2 Arrow + Mobile Wet-Straw Shield Graphic near Ngoc Hoi */}
      <motion.path
        d="M332,226 L350,186"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="4"
        markerEnd="url(#arrowRed)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: activePhase >= 2 ? 1 : 0,
          opacity: activePhase >= 2 ? 1 : 0,
        }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      />

      {activePhase >= 2 && (
        <motion.g
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {/* Animated Shield Arc protecting advancing troops */}
          <motion.path
            d="M324,196 Q344,178 364,196"
            fill="none"
            stroke="#F3D8A4"
            strokeWidth="4"
            strokeLinecap="round"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <text
            x="212"
            y="196"
            fill="#F3D8A4"
            fontSize="15"
            fontWeight="700"
            fontFamily="Lora, serif"
          >
            Mộc rơm &amp; 100 Voi chiến
          </text>
        </motion.g>
      )}

      {/* Phase 3 Arrows: Flanking Dong Da + Final Push into Thang Long */}
      <motion.path
        d="M235,292 Q155,200 238,108"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3.2"
        markerEnd="url(#arrowRed)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: isClimax ? 1 : 0,
          opacity: isClimax ? 1 : 0,
        }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M266,94 L338,68"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3.2"
        markerEnd="url(#arrowRed)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: isClimax ? 1 : 0,
          opacity: isClimax ? 1 : 0,
        }}
        transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M360,152 L392,90"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3.6"
        markerEnd="url(#arrowRed)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: isClimax ? 1 : 0,
          opacity: isClimax ? 1 : 0,
        }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Enemy Retreat Arrow */}
      <motion.path
        d="M452,58 Q515,48 568,24"
        fill="none"
        stroke="#8AA5B8"
        strokeWidth="2.8"
        strokeDasharray="5 4"
        markerEnd="url(#arrowAmber)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: isClimax ? 1 : 0,
          opacity: isClimax ? 0.95 : 0,
        }}
        transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      {isClimax && (
        <text x="444" y="21" fill="#FAF6EE" fontSize="16" fontWeight="700" fontFamily="Lora, serif">
          Tôn Sĩ Nghị tháo chạy
        </text>
      )}

      {/* Interactive Clickable Hotspots */}
      {NGOC_HOI_HOTSPOTS.map((spot) => (
        <MapHotspotPin
          key={spot.id}
          hotspot={spot}
          isSelected={selectedHotspotId === spot.id}
          onSelect={(h) => onSelectHotspot?.(h)}
        />
      ))}

      {/* Map Legend */}
      <g transform="translate(24, 336)">
        <line x1="0" y1="6" x2="22" y2="6" stroke="#DC4C3E" strokeWidth="4" />
        <text x="28" y="12" fill="#FAF6EE" fontSize="16" fontWeight="600" fontFamily="Lora, serif">
          Đạo quân Tây Sơn
        </text>
        <line x1="196" y1="6" x2="218" y2="6" stroke="#8AA5B8" strokeWidth="3.5" strokeDasharray="4 3" />
        <text x="226" y="12" fill="#FAF6EE" fontSize="16" fontWeight="600" fontFamily="Lora, serif">
          Quân Thanh rút chạy
        </text>
        <circle cx="404" cy="6" r="5.5" fill="#9E2A1C" stroke="#FAF6EE" strokeWidth="1.5" />
        <text x="416" y="12" fill="#F3D8A4" fontSize="16" fontWeight="700" fontFamily="Lora, serif">
          Chạm điểm sáng xem chi tiết
        </text>
      </g>
    </svg>
  );
}

interface InteractiveBattleMapPanelProps {
  battleId: 'rach-gam' | 'ngoc-hoi';
  locationLabel: string;
  activePhase: number;
  onSelectPhase: (phase: number) => void;
  showForcesTab?: boolean;
  compact?: boolean;
  forceMapTick?: number;
  onOpenFilmModal?: (startSceneIdx: number) => void;
}

export function InteractiveBattleMapPanel({
  battleId,
  locationLabel,
  activePhase,
  onSelectPhase,
  showForcesTab = true,
  compact = false,
  forceMapTick = 0,
  onOpenFilmModal,
}: InteractiveBattleMapPanelProps) {
  const hotspots = battleId === 'rach-gam' ? RACH_GAM_HOTSPOTS : NGOC_HOI_HOTSPOTS;
  const challenge = COMMANDER_CHALLENGES[battleId];
  const battleFilmScenes = getBattleFilmScenes(battleId);

  const [viewMode, setViewMode] = useState<'map' | 'film' | 'command' | 'forces'>('map');
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(
    hotspots[hotspots.length - 1].id
  );
  const [strikeCount, setStrikeCount] = useState(0);
  const [pickedOptionId, setPickedOptionId] = useState<string | null>(null);

  useEffect(() => {
    if (forceMapTick > 0) {
      setViewMode('map');
    }
  }, [forceMapTick]);

  const selectedHotspot =
    hotspots.find((h) => h.id === selectedHotspotId) ?? hotspots[0];

  const handleSelectHotspot = (spot: BattleHotspot) => {
    epicAudio.enableIfNotMuted();
    epicAudio.playTap();
    setSelectedHotspotId(spot.id);
    onSelectPhase(spot.phaseHint);
  };

  const handleTriggerStrike = () => {
    epicAudio.enableIfNotMuted();
    epicAudio.playBattlePhase(3);
    setViewMode('map');
    onSelectPhase(3);
    setStrikeCount((c) => c + 1);
    setSelectedHotspotId(hotspots[hotspots.length - 1].id);
  };

  const handlePickCommandOption = (optId: string, isOptimal: boolean, mapPhase: number) => {
    epicAudio.enableIfNotMuted();
    setPickedOptionId(optId);
    onSelectPhase(mapPhase);
    if (isOptimal) {
      epicAudio.playVictoryFanfare();
      setStrikeCount((c) => c + 1);
    } else {
      epicAudio.playWarDrum(0.45, 52);
    }
  };

  const pickedOption = challenge.options.find((o) => o.id === pickedOptionId) ?? null;

  return (
    <div className="bg-[#15110E] border-2 border-[#3B3026] flex flex-col justify-between h-full">
      {/* Interactive Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-5 py-3.5 border-b border-[#2C241D]">
        <div className="inline-flex flex-wrap bg-[#120F0D] border border-[#2C241D] p-1 gap-1">
          <button
            type="button"
            onClick={() => {
              epicAudio.playTap();
              setViewMode('map');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-base md:text-lg font-bold transition-colors whitespace-nowrap ${
              viewMode === 'map'
                ? 'bg-[#9E2A1C] text-[#FAF6EE]'
                : 'text-[#CBBCA5] hover:text-[#FAF6EE]'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Bản đồ điểm nóng</span>
          </button>

          <button
            type="button"
            onClick={() => {
              epicAudio.enableIfNotMuted();
              epicAudio.playTap();
              setViewMode('film');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-base md:text-lg font-bold transition-colors whitespace-nowrap ${
              viewMode === 'film'
                ? 'bg-[#9E2A1C] text-[#FAF6EE]'
                : 'text-[#F3D8A4] hover:text-white'
            }`}
          >
            <Film className="w-4 h-4 text-[#D4A34B]" />
            <span>Phim trận đánh</span>
          </button>

          <button
            type="button"
            onClick={() => {
              epicAudio.playTap();
              setViewMode('command');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-base md:text-lg font-bold transition-colors whitespace-nowrap ${
              viewMode === 'command'
                ? 'bg-[#D4A34B] text-[#120F0D]'
                : 'text-[#F3D8A4] hover:text-white'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>Thử tài Chỉ huy</span>
          </button>

          {showForcesTab && (
            <button
              type="button"
              onClick={() => {
                epicAudio.playTap();
                setViewMode('forces');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-base md:text-lg font-bold transition-colors whitespace-nowrap ${
                viewMode === 'forces'
                  ? 'bg-[#9E2A1C] text-[#FAF6EE]'
                  : 'text-[#CBBCA5] hover:text-[#FAF6EE]'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>{battleId === 'rach-gam' ? 'Binh lực & Hỏa công' : 'Vũ khí phá lũy'}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleTriggerStrike}
            className="inline-flex items-center gap-2 px-4 py-2 text-base md:text-lg font-bold bg-[#9E2A1C] hover:bg-[#B83424] text-[#FAF6EE] border border-[#D4A34B]/70 transition-colors whitespace-nowrap"
          >
            <Flame className="w-5 h-5 text-[#F3D8A4]" />
            <span>
              {battleId === 'rach-gam' ? 'Khai hỏa Hỏa công!' : 'Tổng tiến công!'}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Main Interactive Body */}
      <div className="flex-1 flex flex-col justify-between p-3 sm:p-4 gap-3">
        {viewMode === 'map' && (
          <>
            <motion.div
              key={`shake-${strikeCount}`}
              animate={
                strikeCount > 0
                  ? { x: [0, -7, 7, -4, 4, 0], y: [0, 3, -3, 2, 0] }
                  : undefined
              }
              transition={{ duration: 0.45 }}
              className="relative"
            >
              {battleId === 'rach-gam' ? (
                <RachGamTacticalSVG
                  activePhase={activePhase}
                  selectedHotspotId={selectedHotspotId}
                  onSelectHotspot={handleSelectHotspot}
                  strikeCount={strikeCount}
                />
              ) : (
                <NgocHoiTacticalSVG
                  activePhase={activePhase}
                  selectedHotspotId={selectedHotspotId}
                  onSelectHotspot={handleSelectHotspot}
                  strikeCount={strikeCount}
                />
              )}
            </motion.div>

            {/* Quick Landmark Strip + Live Hotspot Intelligence Drawer */}
            <div className="bg-[#1B1613] border border-[#3B3026] p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#2C241D]">
                <div className="flex flex-wrap items-center gap-1.5">
                  {hotspots.map((spot) => {
                    const active = spot.id === selectedHotspot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleSelectHotspot(spot)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm sm:text-base font-bold border transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#D4A34B] text-[#120F0D] border-[#D4A34B]'
                            : 'bg-[#120F0D] text-[#E6D8C2] border-[#3B3026] hover:border-[#D4A34B]'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{spot.label}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="hidden xl:inline font-mono text-sm text-[#A99B86]">
                  {locationLabel}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedHotspot.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EPIC_EASE }}
                  className="mt-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF6EE]">
                      {selectedHotspot.title}
                    </h4>
                    <span className="font-mono text-base sm:text-lg font-bold text-[#D4A34B]">
                      {selectedHotspot.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-xl sm:text-2xl text-[#EFE8DA] leading-snug font-medium">
                    {selectedHotspot.detail}
                  </p>
                  <p className="mt-2.5 pt-2.5 border-t border-[#2C241D] text-lg sm:text-xl font-bold text-[#F3D8A4] leading-snug">
                    ★ Bất ngờ ít người biết: {selectedHotspot.surpriseFact}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </>
        )}

        {viewMode === 'film' && (
          <div className="flex-1 flex flex-col justify-center">
            <EpicMotionFilm
              scenes={battleFilmScenes}
              initialSceneIndex={battleId === 'rach-gam' ? 1 : 1}
              autoPlay={true}
              compact={compact}
              onExpandModal={
                onOpenFilmModal
                  ? () => onOpenFilmModal(battleId === 'rach-gam' ? 1 : 3)
                  : undefined
              }
            />
          </div>
        )}

        {viewMode === 'command' && (
          <div className="flex-1 flex flex-col justify-between gap-4 p-2 sm:p-3">
            <div>
              <p className="font-mono text-lg sm:text-xl font-bold text-[#D4A34B]">
                Tình huống chiến trường · Quyền Tổng Chỉ Huy
              </p>
              <h4 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-white leading-snug">
                {challenge.prompt}
              </h4>
              <p className="mt-2 text-xl sm:text-2xl text-[#E6D8C2]">
                {challenge.situation}
              </p>

              <div className="mt-4 space-y-3">
                {challenge.options.map((opt, idx) => {
                  const isSelected = pickedOptionId === opt.id;
                  const letter = String.fromCharCode(65 + idx);
                  let cardClass =
                    'bg-[#191411] border-[#3B3026] text-[#FAF6EE] hover:border-[#D4A34B]';

                  if (isSelected) {
                    cardClass = opt.isOptimal
                      ? 'bg-[#1B3B28] border-[#52B77C] text-white'
                      : 'bg-[#4E1B16] border-[#DC4C3E] text-[#FAF6EE]';
                  }

                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      onClick={() =>
                        handlePickCommandOption(
                          opt.id,
                          opt.isOptimal,
                          opt.mapActionPhase
                        )
                      }
                      className={`w-full text-left p-4 sm:p-5 border-2 transition-colors flex items-center justify-between gap-3 ${cardClass}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-2xl font-bold text-[#D4A34B] shrink-0">
                          {letter}.
                        </span>
                        <span className="text-xl sm:text-2xl font-semibold leading-snug">
                          {opt.label}
                        </span>
                      </div>
                      {isSelected &&
                        (opt.isOptimal ? (
                          <CheckCircle2 className="w-7 h-7 text-[#67D595] shrink-0" />
                        ) : (
                          <XCircle className="w-7 h-7 text-[#E86D61] shrink-0" />
                        ))}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {pickedOption ? (
                <motion.div
                  key={pickedOption.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`p-4 sm:p-5 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    pickedOption.isOptimal
                      ? 'bg-[#172B1F] border-[#52B77C]/70'
                      : 'bg-[#2C1411] border-[#DC4C3E]/70'
                  }`}
                >
                  <div>
                    <p
                      className={`font-display text-2xl sm:text-3xl font-bold ${
                        pickedOption.isOptimal ? 'text-[#8BE8B1]' : 'text-[#F6A59D]'
                      }`}
                    >
                      {pickedOption.verdictTitle}
                    </p>
                    <p className="mt-1 text-lg sm:text-xl text-[#FAF6EE] leading-snug">
                      {pickedOption.outcome}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      epicAudio.playTap();
                      setViewMode('map');
                    }}
                    className="px-5 py-3 text-lg font-bold bg-[#D4A34B] hover:bg-[#E5B865] text-[#120F0D] whitespace-nowrap shrink-0"
                  >
                    Xem trên bản đồ →
                  </button>
                </motion.div>
              ) : (
                <div className="p-4 bg-[#191411] border border-[#2C241D] text-lg sm:text-xl text-[#CBBCA5]">
                  Mời cả lớp chọn nhanh phương án A, B hoặc C để xem cục diện bản đồ thay đổi ra sao!
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        {viewMode === 'forces' && (
          <div className="flex-1 flex flex-col justify-center space-y-4 p-2">
            {battleId === 'rach-gam' ? (
              <>
                <div className="p-5 bg-[#191411] border border-[#3B3026] space-y-4">
                  <div>
                    <div className="flex justify-between text-xl sm:text-2xl font-bold text-[#FAF6EE] mb-1.5">
                      <span>{RACH_GAM_FORCES.xiemLabel}</span>
                      <span className="font-mono text-[#D4A34B]">
                        {RACH_GAM_FORCES.xiemCount}
                      </span>
                    </div>
                    <div className="h-4 bg-[#261E18] overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: RACH_GAM_FORCES.xiemPercent / 100 }}
                        transition={{ duration: 0.8, ease: EPIC_EASE }}
                        className="h-full w-full bg-[#8C7E6A] origin-left"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xl sm:text-2xl font-bold text-[#FAF6EE] mb-1.5">
                      <span>{RACH_GAM_FORCES.taySonLabel}</span>
                      <span className="font-mono text-[#E88578]">
                        {RACH_GAM_FORCES.taySonCount}
                      </span>
                    </div>
                    <div className="h-4 bg-[#261E18] overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: RACH_GAM_FORCES.taySonPercent / 100 }}
                        transition={{ duration: 0.8, delay: 0.15, ease: EPIC_EASE }}
                        className="h-full w-full bg-[#9E2A1C] origin-left"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {RACH_GAM_FORCES.weapons.map((w) => (
                    <div
                      key={w.name}
                      className="p-5 bg-[#1B1613] border border-[#3B3026]"
                    >
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#F3D8A4]">
                        {w.name}
                      </p>
                      <p className="mt-2 text-xl sm:text-2xl text-[#EFE8DA] leading-snug">
                        {w.role}
                      </p>
                      <p className="mt-2.5 font-mono text-lg font-bold text-[#D4A34B]">
                        Kết quả: {w.impact}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-3.5">
                {NGOC_HOI_FORCES.weapons.map((w, idx) => (
                  <motion.div
                    key={w.name}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-5 bg-[#191411] border border-[#3B3026]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#F3D8A4]">
                        0{idx + 1}. {w.name}
                      </p>
                      <Shield className="w-6 h-6 text-[#D4A34B]" />
                    </div>
                    <p className="mt-2 text-xl sm:text-2xl text-[#FAF6EE] leading-snug">
                      {w.role}
                    </p>
                    <p className="mt-2 font-mono text-lg font-bold text-[#D4A34B]">
                      Tác dụng: {w.impact}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
