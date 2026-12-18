'use client'

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { useReveal } from '@/hooks/use-in-view'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  variant?: 'rise' | 'fade'
}

export function Reveal({ children, className, delay = 0, variant = 'rise' }: RevealProps) {
  const { ref, inView, style } = useReveal<HTMLDivElement>(delay)

  return (
    <div
      ref={ref}
      className={cn('reveal', className)}
      data-inview={inView ? '' : undefined}
      data-variant={variant === 'fade' ? 'fade' : undefined}
      style={style}
    >
      {children}
    </div>
  )
}
