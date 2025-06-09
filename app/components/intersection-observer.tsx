"use client"

import type React from "react"

import { useEffect, useRef } from "react"

interface IntersectionObserverProps {
  children: React.ReactNode
  threshold?: number
  rootMargin?: string
  className?: string
}

export default function IntersectionObserver({
  children,
  threshold = 0.1,
  rootMargin = "0px",
  className = "",
}: IntersectionObserverProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active")
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold,
        rootMargin,
      },
    )

    const currentRef = ref.current
    const elements = currentRef?.querySelectorAll(".reveal")

    if (elements) {
      elements.forEach((el) => observer.observe(el))
    }

    return () => {
      if (elements) {
        elements.forEach((el) => observer.unobserve(el))
      }
    }
  }, [threshold, rootMargin])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

