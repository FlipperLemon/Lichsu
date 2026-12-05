import { motion } from 'motion/react';

function ShockwaveRing({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <motion.circle
        cx={cx}
        cy={cy}
        r={10}
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="2"
        initial={{ scale: 0.6, opacity: 0.9 }}
        animate={{ scale: 2.6, opacity: 0 }}
        transition={{
          duration: 1.8,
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
        stroke="#D4A34B"
        strokeWidth="1.5"
        initial={{ scale: 0.6, opacity: 0.8 }}
        animate={{ scale: 2.1, opacity: 0 }}
        transition={{
          duration: 1.8,
          delay: 0.6,
          repeat: Infinity,
          ease: 'easeOut',
        }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
    </g>
  );
}

export function RachGamTacticalSVG({ activePhase }: { activePhase: number }) {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Sơ đồ chiến thuật trận quyết chiến Rạch Gầm - Xoài Mút năm 1785"
    >
      <defs>
        <linearGradient id="riverFlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1B2832" />
          <stop offset="50%" stopColor="#233747" />
          <stop offset="100%" stopColor="#1B2832" />
        </linearGradient>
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

      <path
        d="M0,128 Q120,122 195,134 L208,65 L226,65 L218,136 Q310,145 430,132 L442,60 L460,60 L452,130 Q545,120 640,126 L640,225 Q520,235 410,222 Q290,210 180,228 Q90,236 0,222 Z"
        fill="url(#riverFlow)"
        stroke="#364A58"
        strokeWidth="1.5"
      />

      <ellipse
        cx="330"
        cy="184"
        rx="74"
        ry="18"
        fill="#2A241A"
        stroke="#8C6B32"
        strokeWidth="1.5"
      />
      <text
        x="330"
        y="189"
        textAnchor="middle"
        fill="#F3D8A4"
        fontSize="18"
        fontWeight="700"
        fontFamily="Lora, serif"
      >
        Cù lao Thới Sơn
      </text>

      <text x="26" y="112" fill="#E6D8C2" fontSize="18" fontWeight="700" fontFamily="Lora, serif">
        Trà Tân (Xiêm)
      </text>
      <circle cx="72" cy="154" r="7" fill="#687B8C" />

      <text x="172" y="48" fill="#D4A34B" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
        Rạch Gầm
      </text>
      <text x="418" y="46" fill="#D4A34B" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
        Xoài Mút
      </text>
      <text x="530" y="112" fill="#FAF6EE" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
        Mỹ Tho
      </text>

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

      <motion.path
        d="M216,74 L212,146"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3.5"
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
        strokeWidth="3.5"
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
          <line x1="310" y1="168" x2="280" y2="148" stroke="#D4A34B" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="350" y1="168" x2="380" y2="148" stroke="#D4A34B" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="330" y1="166" x2="330" y2="144" stroke="#D4A34B" strokeWidth="1.5" strokeDasharray="3 3" />
        </motion.g>
      )}

      {activePhase >= 3 && (
        <motion.g
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <ShockwaveRing cx={330} cy={150} />
          <ellipse
            cx="330"
            cy="152"
            rx="98"
            ry="20"
            fill="#DC4C3E"
            fillOpacity="0.22"
            stroke="#DC4C3E"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <motion.path
            d="M270,224 L292,168"
            fill="none"
            stroke="#DC4C3E"
            strokeWidth="2.5"
            markerEnd="url(#arrowCrimson)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55 }}
          />
          <motion.path
            d="M390,222 L368,168"
            fill="none"
            stroke="#DC4C3E"
            strokeWidth="2.5"
            markerEnd="url(#arrowCrimson)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          />
          <text
            x="330"
            y="296"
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

      <g transform="translate(24, 326)">
        <line x1="0" y1="6" x2="22" y2="6" stroke="#DC4C3E" strokeWidth="4" />
        <text x="28" y="12" fill="#FAF6EE" fontSize="17" fontWeight="600" fontFamily="Lora, serif">
          Mũi tiến công Tây Sơn
        </text>
        <line x1="238" y1="6" x2="260" y2="6" stroke="#8AA5B8" strokeWidth="3.5" strokeDasharray="4 3" />
        <text x="268" y="12" fill="#FAF6EE" fontSize="17" fontWeight="600" fontFamily="Lora, serif">
          Hướng tiến quân Xiêm
        </text>
      </g>
    </svg>
  );
}

export function NgocHoiTacticalSVG({ activePhase }: { activePhase: number }) {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Sơ đồ chiến thuật trận quyết chiến Ngọc Hồi - Đống Đa mùa xuân 1789"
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
      </defs>

      <rect width="640" height="360" fill="#15110E" />

      <path
        d="M465,0 Q495,95 470,185 Q448,265 510,360 L555,360 Q495,260 515,180 Q540,90 508,0 Z"
        fill="#1E303C"
        stroke="#365061"
        strokeWidth="1.5"
      />
      <text x="524" y="125" fill="#B6D2E4" fontSize="18" fontWeight="700" fontFamily="Lora, serif">
        Sông Hồng
      </text>

      <rect
        x="328"
        y="30"
        width="142"
        height="54"
        fill="#251C16"
        stroke="#D4A34B"
        strokeWidth="2"
      />
      <text
        x="399"
        y="63"
        textAnchor="middle"
        fill="#FAF6EE"
        fontSize="19"
        fontWeight="700"
        fontFamily="Playfair Display, serif"
      >
        THĂNG LONG
      </text>

      {activePhase >= 2 && <ShockwaveRing cx={355} cy={168} />}
      {activePhase >= 3 && <ShockwaveRing cx={250} cy={96} />}

      <circle
        cx="250"
        cy="96"
        r="11"
        fill={activePhase >= 3 ? '#9E2A1C' : '#3B3026'}
        stroke="#D4A34B"
        strokeWidth="1.5"
      />
      <text x="102" y="88" fill="#FAF6EE" fontSize="19" fontWeight="700" fontFamily="Lora, serif">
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

      <motion.path
        d="M235,292 Q155,200 238,108"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3"
        markerEnd="url(#arrowRed)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: activePhase >= 3 ? 1 : 0,
          opacity: activePhase >= 3 ? 1 : 0,
        }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M266,94 L338,68"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3"
        markerEnd="url(#arrowRed)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: activePhase >= 3 ? 1 : 0,
          opacity: activePhase >= 3 ? 1 : 0,
        }}
        transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M360,152 L392,90"
        fill="none"
        stroke="#DC4C3E"
        strokeWidth="3.5"
        markerEnd="url(#arrowRed)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: activePhase >= 3 ? 1 : 0,
          opacity: activePhase >= 3 ? 1 : 0,
        }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />

      <motion.path
        d="M452,58 Q515,48 565,24"
        fill="none"
        stroke="#8AA5B8"
        strokeWidth="2.5"
        strokeDasharray="5 4"
        markerEnd="url(#arrowAmber)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: activePhase >= 3 ? 1 : 0,
          opacity: activePhase >= 3 ? 0.95 : 0,
        }}
        transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      {activePhase >= 3 && (
        <text x="444" y="22" fill="#FAF6EE" fontSize="17" fontWeight="700" fontFamily="Lora, serif">
          Tôn Sĩ Nghị tháo chạy
        </text>
      )}

      <g transform="translate(24, 336)">
        <line x1="0" y1="6" x2="22" y2="6" stroke="#DC4C3E" strokeWidth="4" />
        <text x="28" y="12" fill="#FAF6EE" fontSize="17" fontWeight="600" fontFamily="Lora, serif">
          Đạo quân Tây Sơn
        </text>
        <line x1="208" y1="6" x2="230" y2="6" stroke="#8AA5B8" strokeWidth="3.5" strokeDasharray="4 3" />
        <text x="238" y="12" fill="#FAF6EE" fontSize="17" fontWeight="600" fontFamily="Lora, serif">
          Quân Thanh tháo chạy
        </text>
      </g>
    </svg>
  );
}
