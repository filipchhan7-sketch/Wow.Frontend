import type { ReactNode } from 'react';
import * as motion from 'framer-motion/client';

type RevealTag = 'div' | 'section' | 'article' | 'li' | 'p' | 'span' | 'ul' | 'ol';

interface RevealProps {
  children?: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: RevealTag;
}

// Fade + slide up when scrolled into view.
// Server Component: `framer-motion/client` renders the animated element on the client.
export default function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }: RevealProps) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Tag>
  );
}
