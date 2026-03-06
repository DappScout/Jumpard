'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import {
  type Shadow3DVariant,
  getShadow3DStyle,
} from '@/lib/shadow3d';
import s3d from '@/styles/shadow3d.module.css';

/* ── public types ─────────────────────────────────────────── */

export interface Card3DProps {
  children: React.ReactNode;
  /** Colour variant — defaults to 'white' (card bg). */
  variant?: Shadow3DVariant;
  className?: string;
  /** Semantic HTML element. */
  as?: 'div' | 'article' | 'section';
  onClick?: () => void;
}

/**
 * Card3D — 3-layer 3D card with lift-on-hover effect.
 *
 * Uses the shared shadow3d system (DRY with Button3D).
 *   Hover  → card lifts up (-2px, -3px), shadow grows
 *   Active → returns to default position
 *
 * Always renders `bg-card rounded-3xl` base styling.
 * Pass additional Tailwind via `className`.
 */
export function Card3D({
  children,
  variant = 'white',
  className,
  as: Component = 'div',
  onClick,
}: Card3DProps) {

  const cssVars = getShadow3DStyle(variant, 'lift');

  return (
    <div className={s3d.wrapper}>
      <Component
        className={cn(
          s3d.shadow3d,
          s3d.lift,
          'relative bg-card rounded-3xl',
          onClick && 'cursor-pointer',
          className,
        )}
        style={cssVars as React.CSSProperties}
        onClick={onClick}
      >
        {children}
      </Component>
    </div>
  );
}
