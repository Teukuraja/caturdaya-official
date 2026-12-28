'use client'

import { useEffect, useRef, useState } from 'react'

// Ordered top-to-bottom so increasing translateY moves the strip downward
// (digits roll and drop from top to bottom into view). Index 10 is the resting "0",
// and index 0 is the target "0" after a full drop cycle (so "0" in 250+ / 50+ also rolls).
const DIGIT_STRIP = ['0', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0'] as const
const START_INDEX = 10
const LINE_HEIGHT_EM = 1.15

type Token =
  | { kind: 'digit'; char: string; digit: number; staggerIndex: number }
  | { kind: 'symbol'; char: string }

function tokenize(value: string): Token[] {
  const tokens: Token[] = []
  let digitCount = 0
  for (const char of Array.from(value)) {
    if (char >= '0' && char <= '9') {
      tokens.push({ kind: 'digit', char, digit: Number(char), staggerIndex: digitCount })
      digitCount += 1
    } else {
      tokens.push({ kind: 'symbol', char })
    }
  }
  return tokens
}

/** Odometer / rolling digit drop-down animation triggered once on viewport entry. */
export function RollingNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const raf = requestAnimationFrame(() => {
        setReducedMotion(true)
        setVisible(true)
      })
      return () => cancelAnimationFrame(raf)
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.2 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  const tokens = tokenize(value)

  return (
    <span ref={ref} className="inline-flex items-baseline tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex items-start">
        {tokens.map((token, i) => {
          if (token.kind === 'symbol') {
            return (
              <span key={`sym-${i}`} className="inline-block h-[1.15em] leading-[1.15]">
                {token.char === ' ' ? '\u00A0' : token.char}
              </span>
            )
          }

          const targetIndex = token.digit === 0 ? 0 : START_INDEX - token.digit
          const steps = START_INDEX - targetIndex
          const currentIndex = visible ? targetIndex : START_INDEX

          return (
            <span
              key={`dig-${i}`}
              className="inline-block h-[1.15em] overflow-hidden leading-[1.15]"
            >
              <span
                className="flex flex-col will-change-transform motion-reduce:transition-none"
                style={{
                  transform: `translate3d(0, -${currentIndex * LINE_HEIGHT_EM}em, 0)`,
                  transitionProperty: 'transform',
                  transitionDuration: reducedMotion ? '0ms' : `${750 + steps * 45}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: reducedMotion ? '0ms' : `${token.staggerIndex * 90}ms`,
                }}
              >
                {DIGIT_STRIP.map((d, j) => (
                  <span key={j} className="block h-[1.15em] leading-[1.15]">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          )
        })}
      </span>
    </span>
  )
}
