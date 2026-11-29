import { ReactNode, MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
} from 'motion/react';

interface InteractiveCardProps {
  children: ReactNode;
  index?: number;
  className?: string;
  variant?: 'light' | 'dark';
  as?: 'article' | 'div';
  animateOnMount?: boolean;
}

export function InteractiveCard({
  children,
  index = 0,
  className = '',
  variant = 'light',
  as = 'article',
  animateOnMount = false,
}: InteractiveCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const glowColor =
    variant === 'dark' ? 'rgba(255, 222, 170, 0.18)' : 'var(--card-glow)';

  const borderGlowColor =
    variant === 'dark'
      ? 'rgba(241, 190, 101, 0.35)'
      : 'var(--card-border-glow)';

  const spotlightBackground = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 75%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, ${borderGlowColor}, transparent 70%)`;

  const MotionTag = as === 'div' ? motion.div : motion.article;

  const entranceProps = animateOnMount
    ? {
        initial: { opacity: 0, y: 24, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
      }
    : {
        initial: { opacity: 0, y: 28, scale: 0.98 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: { once: true, amount: 'some' as const },
      };

  return (
    <MotionTag
      {...entranceProps}
      whileHover={{
        y: -6,
        scale: 1.012,
        transition: { type: 'spring', stiffness: 340, damping: 24 },
      }}
      whileTap={{
        scale: 0.992,
        transition: { type: 'spring', stiffness: 400, damping: 28 },
      }}
      transition={{
        duration: 0.55,
        delay: index * 0.09,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden group ${className}`}
    >
      {/* Cursor-following warm surface glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{ background: spotlightBackground }}
      />

      {/* Subtle cursor-tracking edge shimmer */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: borderSpotlight,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px',
        }}
      />

      {/* Card content */}
      <div className="relative z-10 flex flex-col justify-between h-full w-full">
        {children}
      </div>

      {/* Hover bottom accent line */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 inset-x-6 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full ${
          variant === 'dark'
            ? 'bg-gradient-to-r from-tertiary-fixed-dim via-tertiary-fixed to-transparent'
            : 'bg-gradient-to-r from-primary via-tertiary-fixed-dim to-transparent'
        }`}
      />
    </MotionTag>
  );
}
