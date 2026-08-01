'use client'

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react'

type EditableRevealProps = {
  children: ReactNode
  index?: number
  className?: string
  as?: 'div' | 'section' | 'article' | 'li' | 'span'
  delayMs?: number
}

/*
  Scroll-driven reveal. Hidden state is applied only after mount so JS-off
  visitors still see content. Uses per-item index stagger via transitionDelay.
*/
export function EditableReveal({ children, index = 0, className = '', as = 'div', delayMs }: EditableRevealProps) {
  const [armed, setArmed] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    setArmed(true)
  }, [])

  useEffect(() => {
    if (!armed) return
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            io.disconnect()
            break
          }
        }
      },
      { rootMargin: '-40px 0px -40px 0px', threshold: 0.05 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [armed])

  const style: CSSProperties = {
    transitionDelay: `${delayMs ?? Math.min(index * 80, 480)}ms`,
  }

  const cls = `editable-reveal ${armed ? 'is-armed' : ''} ${visible ? 'is-visible' : ''} ${className}`

  const Tag = as as any
  return (
    <Tag ref={ref as any} className={cls} style={style}>
      {children}
    </Tag>
  )
}
