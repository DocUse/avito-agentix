import { useRef } from 'react'

const stops = [0, 6.1, 12.0, 18.25, 24.4, 27.4, 45.4, 50.45, 55.7]

export default function MotionCarousel() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const indexRef = useRef(0)

  const jump = (delta: number) => {
    const video = videoRef.current
    if (!video) return
    const next = (indexRef.current + delta + stops.length) % stops.length
    indexRef.current = next
    video.currentTime = stops[next]
    void video.play().catch(() => {})
  }

  const syncIndex = () => {
    const video = videoRef.current
    if (!video) return
    const time = video.currentTime
    let next = 0
    for (let i = 0; i < stops.length; i += 1) {
      if (time >= stops[i]) next = i
    }
    indexRef.current = next
  }

  return (
    <div className="motion-carousel">
      <button className="motion-carousel-arrow" type="button" aria-label="Предыдущий фрагмент" onClick={() => jump(-1)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="motion-carousel-video">
        <video
          ref={videoRef}
          controls
          playsInline
          preload="none"
          poster="/motion/publication/poster.webp"
          onTimeUpdate={syncIndex}
          onSeeked={syncIndex}
        >
          <source src="/motion/publication/publication.mp4" type="video/mp4" />
        </video>
      </div>

      <button className="motion-carousel-arrow" type="button" aria-label="Следующий фрагмент" onClick={() => jump(1)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  )
}
