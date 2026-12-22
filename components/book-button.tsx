"use client"

import posthog from "posthog-js"

interface BookButtonProps {
  href: string
  location: string
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

export function BookButton({ href, location, className, children, onClick }: BookButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => {
        posthog.capture("book_click", { location })
        onClick?.()
      }}
    >
      {children}
    </a>
  )
}
