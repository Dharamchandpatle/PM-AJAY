/**
 * Glass Card Component
 * Provides glassmorphism effect for content cards
 */

import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-card p-6',
        hover && 'transition-transform duration-300 hover:scale-105 hover:shadow-2xl',
        className
      )}
    >
      {children}
    </div>
  );
}
