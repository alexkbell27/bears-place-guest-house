"use client"

import { useEffect } from "react"
import posthog from "posthog-js"

export function RoomsPageTracker() {
  useEffect(() => {
    posthog.capture("rooms_page_viewed")
  }, [])

  return null
}
