'use client'

import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import type { ReactNode } from 'react'

interface RevealSectionProps {
  children: ReactNode
  className?: string
  delay?: 0 | 1 | 2 | 3 | 4 | 5 | 6
  as?: keyof JSX.IntrinsicElements
}

export default function RevealSection({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: RevealSectionProps) {
  const ref = useScrollReveal()
  const delayClass = delay > 0 ? `reveal-delay-${delay}` : ''

  return (
    // @ts-expect-error dynamic tag typing
    <Tag
      ref={ref}
      className={`reveal ${delayClass} ${className}`.trim()}
    >
      {children}
    </Tag>
  )
}
