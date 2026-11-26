import { motion, useReducedMotion } from 'motion/react';

interface ItalianLogoProps {
  variant?: 'navbar' | 'footer';
  scrolled?: boolean;
  className?: string;
}

const BRAND_WORDMARK = 'ITALIANO VERO';
const BRAND_LETTERS = BRAND_WORDMARK.split('');

export function ItalianLogo({
  variant = 'navbar',
  scrolled = false,
  className = '',
}: ItalianLogoProps) {
  const shouldReduceMotion = useReducedMotion();
  const isNavbar = variant === 'navbar';

  const strokeColor =
    isNavbar && scrolled ? '#183D32' : '#F7F2E8';
  const accentCream =
    isNavbar && scrolled ? '#E7DCC9' : '#F7F2E8';

  return (
    <motion.span
      initial={shouldReduceMotion ? false : 'hidden'}
      animate="visible"
      whileHover={shouldReduceMotion ? undefined : 'hover'}
      className={`inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      {/* Animated Italian Crest Emblem */}
      <motion.svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={isNavbar ? 'w-8 h-8 md:w-9 md:h-9 shrink-0' : 'w-11 h-11 shrink-0'}
        variants={{
          hover: { scale: 1.06 },
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Outer fine medallion ring */}
        <motion.circle
          cx="24"
          cy="24"
          r="21"
          stroke={strokeColor}
          strokeOpacity={isNavbar && scrolled ? 0.35 : 0.45}
          strokeWidth="1.25"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Subtle rotating inner dashed ring */}
        <motion.circle
          cx="24"
          cy="24"
          r="17.5"
          stroke={strokeColor}
          strokeOpacity={0.22}
          strokeWidth="0.75"
          strokeDasharray="2 3"
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '24px', originY: '24px' }}
        />

        {/* Wood-fired oven arch & delicate flame motif */}
        <motion.path
          d="M15 27V21.5C15 16.5294 19.0294 12.5 24 12.5C28.9706 12.5 33 16.5294 33 21.5V27"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Animated subtle aroma / oven warmth curve */}
        <motion.path
          d="M24 23.5C22.2 21.5 22.8 18.8 24 17C25.2 18.8 25.8 21.5 24 23.5Z"
          fill="#B83A32"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1, 1.12, 1],
                  opacity: [0.9, 1, 0.9],
                }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '24px', originY: '21px' }}
        />

        {/* Left & right olive sprigs */}
        <path
          d="M14 29.5C16.5 31.2 19.2 31.8 21.5 31.5"
          stroke="#183D32"
          strokeWidth="1.35"
          strokeLinecap="round"
          className={isNavbar && !scrolled ? 'brightness-150' : ''}
        />
        <path
          d="M34 29.5C31.5 31.2 28.8 31.8 26.5 31.5"
          stroke="#183D32"
          strokeWidth="1.35"
          strokeLinecap="round"
          className={isNavbar && !scrolled ? 'brightness-150' : ''}
        />

        {/* Animated Italian Tricolore Ribbon Bars */}
        <g>
          <motion.rect
            x="13.5"
            y="34"
            width="6.5"
            height="2.4"
            rx="0.6"
            fill="#183D32"
            stroke={isNavbar && !scrolled ? '#F7F2E8' : 'none'}
            strokeOpacity={0.35}
            strokeWidth="0.4"
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.45, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '13.5px' }}
          />
          <motion.rect
            x="20.75"
            y="34"
            width="6.5"
            height="2.4"
            rx="0.6"
            fill={accentCream}
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.45, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '20.75px' }}
          />
          <motion.rect
            x="28"
            y="34"
            width="6.5"
            height="2.4"
            rx="0.6"
            fill="#B83A32"
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.45, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '28px' }}
          />
        </g>
      </motion.svg>

      {/* Animated Letter-by-Letter Brand Wordmark + Tricolore Hairline */}
      <span className="inline-flex flex-col">
        <span
          aria-label={BRAND_WORDMARK}
          className={`font-serif-display font-semibold tracking-[0.14em] uppercase leading-none inline-flex items-baseline ${
            isNavbar ? 'text-xl md:text-2xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {BRAND_LETTERS.map((char, idx) => (
            <motion.span
              key={`${idx}-${char}`}
              aria-hidden="true"
              className="inline-block"
              variants={
                shouldReduceMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 8 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.42,
                          delay: 0.08 + idx * 0.032,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      },
                      hover: {
                        y: -1.5,
                        transition: {
                          duration: 0.18,
                          delay: idx * 0.015,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      },
                    }
              }
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </span>

        <span className="mt-1 flex h-[2px] w-full overflow-hidden rounded-full opacity-90">
          <motion.span
            className="h-full flex-1 bg-[#183D32]"
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ originX: 0 }}
          />
          <motion.span
            className={`h-full flex-1 ${isNavbar && scrolled ? 'bg-[#E7DCC9]' : 'bg-[#F7F2E8]'}`}
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ originX: 0 }}
          />
          <motion.span
            className="h-full flex-1 bg-[#B83A32]"
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{ originX: 0 }}
          />
        </span>
      </span>
    </motion.span>
  );
}
