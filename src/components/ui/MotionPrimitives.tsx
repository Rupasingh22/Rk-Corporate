import { motion, useScroll, useTransform } from 'framer-motion';
import type { ReactNode } from 'react';
import { useRef } from 'react';

const EASE_EXECUTIVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface AnimatedHeadlineProps {
  text: string;
  serifHighlight?: string;
  trailingText?: string;
  className?: string;
  as?: 'h1' | 'h2';
  theme?: 'light' | 'dark';
  delay?: number;
}

export function AnimatedHeadline({
  text,
  serifHighlight,
  trailingText,
  className = '',
  as = 'h1',
  theme = 'dark',
  delay = 0.05,
}: AnimatedHeadlineProps) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const highlightWords = serifHighlight ? serifHighlight.trim().split(/\s+/).filter(Boolean) : [];
  const trailingWords = trailingText ? trailingText.trim().split(/\s+/).filter(Boolean) : [];

  const Tag = as === 'h1' ? motion.h1 : motion.h2;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.045,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { y: '108%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: EASE_EXECUTIVE,
      },
    },
  };

  const renderWord = (word: string, key: string, isHighlight = false) => (
    <span key={key} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
      <motion.span
        variants={wordVariants}
        className={`inline-block ${
          isHighlight
            ? `font-serif italic font-normal tracking-normal px-1 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-ice-200 via-white to-royal-300 bg-clip-text text-transparent'
                  : 'text-royal-600'
              }`
            : ''
        }`}
      >
        {word}
      </motion.span>
    </span>
  );

  return (
    <Tag
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {words.map((word, idx) => (
        <span key={`w-${idx}`} className="inline-block mr-[0.26em]">
          {renderWord(word, `w-${idx}`)}
        </span>
      ))}
      {highlightWords.length > 0 ? (
        <span className="relative inline-block mr-[0.26em]">
          {highlightWords.map((word, idx) => (
            <span
              key={`h-${idx}`}
              className={idx < highlightWords.length - 1 ? 'inline-block mr-[0.22em]' : 'inline-block'}
            >
              {renderWord(word, `h-${idx}`, true)}
            </span>
          ))}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: delay + 0.35, ease: EASE_EXECUTIVE }}
            className={`absolute bottom-0.5 left-0 right-0 h-[2px] origin-left ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-royal-300 via-ice-200 to-transparent'
                : 'bg-gradient-to-r from-royal-600 via-royal-400 to-transparent'
            }`}
          />
        </span>
      ) : null}
      {trailingWords.map((word, idx) => (
        <span
          key={`t-${idx}`}
          className={idx < trailingWords.length - 1 ? 'inline-block mr-[0.26em]' : 'inline-block'}
        >
          {renderWord(word, `t-${idx}`)}
        </span>
      ))}
    </Tag>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  serifHighlight?: string;
  trailingTitle?: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export function SectionHeading({
  eyebrow,
  title,
  serifHighlight,
  trailingTitle,
  description,
  align = 'left',
  theme = 'light',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: EASE_EXECUTIVE }}
        className={isCentered ? 'flex justify-center' : ''}
      >
        <span className={isDark ? 'eyebrow-dark' : 'eyebrow-light'}>
          <span
            className={`h-[1px] w-6 ${isDark ? 'bg-royal-300' : 'bg-royal-600'}`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      </motion.div>

      <AnimatedHeadline
        as="h2"
        text={title}
        serifHighlight={serifHighlight}
        trailingText={trailingTitle}
        theme={theme}
        delay={0.08}
        className={`mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          isDark ? 'text-white' : 'text-midnight-900'
        }`}
      />

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.16, ease: EASE_EXECUTIVE }}
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-silver-300' : 'text-slate-600'
          }`}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealBlockProps) {
  const offset = {
    up: { y: 22, x: 0 },
    down: { y: -22, x: 0 },
    left: { x: 24, y: 0 },
    right: { x: -24, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: EASE_EXECUTIVE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export function ParallaxFrame({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/10]',
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: EASE_EXECUTIVE }}
      className={`relative overflow-hidden ${aspectClass} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="h-[108%] w-full object-cover will-change-transform"
      />
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.07,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_EXECUTIVE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
