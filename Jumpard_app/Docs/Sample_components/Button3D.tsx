'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  type Shadow3DVariant,
  resolveVariant,
  FACE_CLASSES,
  getShadow3DStyle,
} from '@/lib/shadow3d';
import s3d from '@/styles/shadow3d.module.css';
import styles from './Button3D.module.css';

/* ── public types ─────────────────────────────────────────── */

export type Button3DVariant = Shadow3DVariant;

export interface Button3DProps {
  children: React.ReactNode;
  variant?: Button3DVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

/**
 * Button3D — 3-layer 3D press-effect button.
 *
 * Shadow palette & CSS transitions live in the shared shadow3d
 * module (DRY with Card3D). This file only adds:
 *   • face variant classes
 *   • gold-orange text glow on hover (Button3D.module.css)
 */
export function Button3D({
  children,
  variant = 'primary',
  href,
  onClick,
  className,
  ariaLabel,
  disabled = false,
}: Button3DProps) {

  const core = resolveVariant(variant);
  const cssVars = getShadow3DStyle(variant, 'press');

  const combinedClassName = cn(
    s3d.shadow3d,
    s3d.press,
    styles.button,                     // selector hook for text glow
    'relative inline-flex items-center justify-center gap-2',
    'px-8 py-4 rounded-full font-medium',
    'cursor-pointer select-none',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    disabled && 'opacity-50 pointer-events-none',
    FACE_CLASSES[core],
    className,
  );

  const inner = (
    <span className={cn(styles.text, 'relative z-10 flex items-center gap-2')}>
      {children}
    </span>
  );

  const wrapperClassName = cn(s3d.wrapper, styles.wrapper, 'inline-block');

  if (href && !disabled) {
    return (
      <span className={wrapperClassName}>
        <Link
          href={href}
          className={combinedClassName}
          style={cssVars as React.CSSProperties}
          aria-label={ariaLabel}
          onClick={onClick}
        >
          {inner}
        </Link>
      </span>
    );
  }

  return (
    <span className={wrapperClassName}>
      <button
        type="button"
        onClick={disabled ? undefined : onClick}
        disabled={disabled}
        className={combinedClassName}
        style={cssVars as React.CSSProperties}
        aria-label={ariaLabel}
      >
        {inner}
      </button>
    </span>
  );
}
