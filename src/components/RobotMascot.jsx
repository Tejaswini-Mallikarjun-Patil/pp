import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import '../styles/RobotMascot.css';

const LEFT_EYE_DOTS = [
  [84, 53], [88, 53], [92, 53],
  [82, 56], [86, 56], [90, 56], [94, 56],
  [84, 59], [88, 59], [92, 59],
];

const RIGHT_EYE_DOTS = [
  [108, 53], [112, 53], [116, 53],
  [106, 56], [110, 56], [114, 56], [118, 56],
  [108, 59], [112, 59], [116, 59],
];

export default function RobotMascot() {
  const stageRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 18 });

  const rotateY = useTransform(smoothX, [-1, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [-1, 1], [10, -10]);
  const eyeX = useTransform(smoothX, [-1, 1], [-3.5, 3.5]);
  const eyeY = useTransform(smoothY, [-1, 1], [-2.5, 2.5]);
  const headX = useTransform(smoothX, [-1, 1], [-2, 2]);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    let blinkTimeout;
    const interval = setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = setTimeout(() => setIsBlinking(false), 150);
    }, 3800);

    return () => {
      clearInterval(interval);
      if (blinkTimeout) clearTimeout(blinkTimeout);
    };
  }, [reducedMotion]);

  const handleMouseMove = (event) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(Math.max(-1, Math.min(1, nx)));
    mouseY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={stageRef}
      className="robot-stage"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
    >
      <div className="robot-aura" />

      <motion.div
        className="robot-tilt-wrapper"
        style={reducedMotion ? undefined : { rotateX, rotateY }}
        animate={
          reducedMotion
            ? undefined
            : { y: [0, -8, 0] }
        }
        transition={{
          y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <svg
          className="robot-svg"
          viewBox="0 0 200 230"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="chromeRim" x1="70" y1="18" x2="135" y2="85" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="45%" stopColor="#94a3b8" />
              <stop offset="70%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            <linearGradient id="visorGloss" x1="74" y1="26" x2="122" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0b0f17" />
              <stop offset="55%" stopColor="#111827" />
              <stop offset="100%" stopColor="#030712" />
            </linearGradient>

            <linearGradient id="armorBody" x1="60" y1="90" x2="145" y2="175" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2b3340" />
              <stop offset="35%" stopColor="#11161f" />
              <stop offset="100%" stopColor="#05070b" />
            </linearGradient>

            <linearGradient id="armorLimb" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2d3645" />
              <stop offset="50%" stopColor="#121721" />
              <stop offset="100%" stopColor="#06080d" />
            </linearGradient>

            <radialGradient id="visorHighlight" cx="38%" cy="28%" r="45%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>

            <filter id="ledGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="1.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Lower Hips & Upper Legs */}
          <g className="robot-legs">
            <rect x="78" y="162" width="44" height="14" rx="5" fill="#0d1118" stroke="#283140" strokeWidth="1.2" />
            <circle cx="80" cy="176" r="9" fill="url(#armorLimb)" stroke="#334155" strokeWidth="1.2" />
            <circle cx="120" cy="176" r="9" fill="url(#armorLimb)" stroke="#334155" strokeWidth="1.2" />
            <path d="M68 186 C68 180, 90 180, 91 188 L89 224 L70 224 Z" fill="url(#armorLimb)" stroke="#242c3a" strokeWidth="1.2" />
            <path d="M109 188 C110 180, 132 180, 132 186 L130 224 L111 224 Z" fill="url(#armorLimb)" stroke="#242c3a" strokeWidth="1.2" />
          </g>

          {/* Left Arm (Articulated, gently sways) */}
          <motion.g
            style={{ originX: '64px', originY: '104px' }}
            animate={
              reducedMotion
                ? undefined
                : isHovered
                  ? { rotate: [0, 14, 8, 14, 0] }
                  : { rotate: [0, 4, 0, -2, 0] }
            }
            transition={{
              duration: isHovered ? 1.4 : 4.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <ellipse cx="53" cy="112" rx="13" ry="22" transform="rotate(18 53 112)" fill="url(#armorLimb)" stroke="#2b3545" strokeWidth="1.2" />
            <circle cx="43" cy="133" r="6.5" fill="#18202c" stroke="#3b475c" strokeWidth="1" />
            <path d="M36 136 C31 146, 26 160, 29 170 C33 175, 42 173, 45 164 L49 140 Z" fill="url(#armorLimb)" stroke="#2b3545" strokeWidth="1.2" />
            <ellipse cx="33" cy="175" rx="6" ry="7" fill="#11161f" stroke="#334155" strokeWidth="1" />
          </motion.g>

          {/* Right Arm (Articulated, friendly wave on hover) */}
          <motion.g
            style={{ originX: '136px', originY: '104px' }}
            animate={
              reducedMotion
                ? undefined
                : isHovered
                  ? { rotate: [0, -26, -12, -26, 0] }
                  : { rotate: [0, -4, 0, 2, 0] }
            }
            transition={{
              duration: isHovered ? 1.2 : 4.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <ellipse cx="147" cy="112" rx="13" ry="22" transform="rotate(-18 147 112)" fill="url(#armorLimb)" stroke="#2b3545" strokeWidth="1.2" />
            <circle cx="157" cy="133" r="6.5" fill="#18202c" stroke="#3b475c" strokeWidth="1" />
            <path d="M164 136 C169 146, 174 160, 171 170 C167 175, 158 173, 155 164 L151 140 Z" fill="url(#armorLimb)" stroke="#2b3545" strokeWidth="1.2" />
            <ellipse cx="167" cy="175" rx="6" ry="7" fill="#11161f" stroke="#334155" strokeWidth="1" />
          </motion.g>

          {/* Torso Chestplate & Collar */}
          <g>
            <rect x="91" y="76" width="18" height="16" rx="4" fill="#18202c" stroke="#475569" strokeWidth="1" />
            <path
              d="M65 98 C65 89, 82 86, 100 86 C118 86, 135 89, 135 98 L128 154 C126 163, 115 166, 100 166 C85 166, 74 163, 72 154 Z"
              fill="url(#armorBody)"
              stroke="#2e3849"
              strokeWidth="1.4"
            />
            {/* Subtle Chest Core Accent Line */}
            <path
              d="M84 106 Q100 113 116 106"
              stroke="var(--accent)"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>

          {/* Head & Glossy Visor */}
          <motion.g
            style={reducedMotion ? undefined : { x: headX }}
            animate={
              reducedMotion
                ? undefined
                : { rotate: isHovered ? [0, -2, 2, 0] : [0, 1.5, 0, -1.5, 0] }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {/* Outer Chrome Helmet Shell */}
            <path
              d="M72 48 C72 24, 128 24, 128 48 C128 68, 117 81, 100 81 C83 81, 72 68, 72 48 Z"
              fill="url(#chromeRim)"
            />
            {/* Inner Obsidian Visor */}
            <path
              d="M75 49 C75 29, 121 29, 121 49 C121 66, 112 77, 98 77 C84 77, 75 66, 75 49 Z"
              fill="url(#visorGloss)"
            />
            {/* Glossy Visor Reflection */}
            <ellipse cx="90" cy="40" rx="14" ry="8" transform="rotate(-20 90 40)" fill="url(#visorHighlight)" />

            {/* Dot-Matrix LED Eyes (Track pointer + blink) */}
            <motion.g
              style={reducedMotion ? undefined : { x: eyeX, y: eyeY }}
              animate={{ scaleY: isBlinking ? 0.12 : 1 }}
              transition={{ duration: 0.09 }}
              filter="url(#ledGlow)"
            >
              {LEFT_EYE_DOTS.map(([cx, cy], idx) => (
                <circle
                  key={`l-${idx}`}
                  cx={cx}
                  cy={cy}
                  r="1.15"
                  fill={isHovered ? 'var(--accent)' : '#f8fafc'}
                />
              ))}
              {RIGHT_EYE_DOTS.map(([cx, cy], idx) => (
                <circle
                  key={`r-${idx}`}
                  cx={cx}
                  cy={cy}
                  r="1.15"
                  fill={isHovered ? 'var(--accent)' : '#f8fafc'}
                />
              ))}
            </motion.g>
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
