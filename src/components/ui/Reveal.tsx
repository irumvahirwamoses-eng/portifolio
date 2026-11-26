import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  as?: 'div' | 'li' | 'article';
}

const offsets = {
  up: { x: 0, y: 26 },
  left: { x: -28, y: 0 },
  right: { x: 28, y: 0 },
};

export function Reveal({ children, className, delay = 0, direction = 'up', as = 'div' }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={cn(className)}
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
