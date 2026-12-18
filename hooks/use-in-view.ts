'use client'

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'

export function useInView(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      // Any visible pixel counts. A tall section never reaches a high ratio.
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return inView
}

export function useReveal<T extends Element>(delay = 0) {
  const ref = useRef<T>(null)
  const inView = useInView(ref)
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties
  return { ref, inView, style }
}
