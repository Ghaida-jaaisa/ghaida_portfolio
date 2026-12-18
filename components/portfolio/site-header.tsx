'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type SiteHeaderProps = {
  brand: string
  email: string
  navItems: string[]
}

export function SiteHeader({ brand, email, navItems }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const targets = navItems
      .map((item) => ({
        item,
        el: document.getElementById(item === 'projects' ? 'work' : item),
      }))
      .filter((target): target is { item: string; el: HTMLElement } => target.el instanceof HTMLElement)

    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        const match = targets.find((target) => target.el === visible.target)
        if (match) setActive(match.item)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.2, 0.4, 0.6] },
    )

    targets.forEach((target) => observer.observe(target.el))
    return () => observer.disconnect()
  }, [navItems])

  return (
    <>
      <header
        className={cn(
          'hero-fade fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-[#6A4951] px-6 py-6 text-[#F0E8CD] transition-shadow duration-300 md:px-12',
          scrolled && 'shadow-[0_10px_30px_-18px_rgba(26,18,16,0.8)]',
        )}
      >
        <a
          href="#top"
          className="font-sans text-sm font-bold uppercase tracking-[0.22em] transition-colors duration-300 hover:text-[#987E29]"
        >
          {brand}
          <span className="text-[#987E29]">.</span>
        </a>
        <nav className="hidden gap-8 font-sans text-xs font-medium uppercase tracking-[0.16em] sm:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              aria-current={active === item ? 'true' : undefined}
              className={cn(
                'relative py-1 transition-colors duration-300 hover:text-[#987E29] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-[#987E29] after:transition-transform after:duration-300',
                active === item ? 'text-[#987E29] after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
              )}
            >
              {item}
            </a>
          ))}
        </nav>
        <button
          className="font-sans text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-300 hover:text-[#987E29] sm:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
        >
          Menu
        </button>
        <a
          href={`mailto:${email}`}
          className="hidden font-sans text-xs font-bold uppercase tracking-[0.16em] underline decoration-[#987E29] underline-offset-4 transition-colors duration-300 hover:text-[#987E29] sm:block"
        >
          Let&apos;s talk
        </a>
      </header>
      {menuOpen && (
        <nav
          className="menu-in fixed inset-0 z-20 flex flex-col items-center justify-center gap-8 bg-[#F0E8CD] font-serif text-5xl"
          aria-label="Mobile navigation"
        >
          {navItems.map((item, index) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setMenuOpen(false)}
              style={{ animationDelay: `${80 + index * 45}ms` }}
              className={cn(
                'menu-link transition-colors duration-300 hover:text-[#987E29]',
                active === item && 'text-[#987E29]',
              )}
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </>
  )
}
