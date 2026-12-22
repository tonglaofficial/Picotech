"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useLang } from "@/components/language"
import { getHeroPhotos } from "@/lib/content"

const INTERVAL_MS = 6000

/** Still photos that crossfade in an endless loop, in a golden-ratio (1.618:1) frame. */
export function HeroPhotos({ className = "" }: { className?: string }) {
  const { tl } = useLang()
  const photos = getHeroPhotos()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % photos.length), INTERVAL_MS)
    return () => clearInterval(timer)
  }, [photos.length])

  return (
    <div className={`relative aspect-[1.618] overflow-hidden rounded-lg bg-navy-900 ${className}`}>
      {photos.map((photo, i) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={tl(photo.alt)}
          aria-hidden={i !== index}
          fill
          loading="eager"
          sizes="(min-width: 768px) 490px, 100vw"
          className={`object-cover transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  )
}
