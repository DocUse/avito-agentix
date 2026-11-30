import { useRef } from 'react'
import arrowPrev from '../assets/icons/arrow-prev.svg'
import arrowNext from '../assets/icons/arrow-next.svg'

const stops = [0, 10.4, 25.4]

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
        <img src={arrowPrev} alt="" width={44} height={44} />
      </button>

      <div className="motion-carousel-video">
        <video
          ref={videoRef}
          controls
          playsInline
          preload="metadata"
          poster="/motion/publication/poster.png"
          onTimeUpdate={syncIndex}
          onSeeked={syncIndex}
        >
          <source src="/motion/publication/publication.mp4" type="video/mp4" />
        </video>
      </div>

      <button className="motion-carousel-arrow" type="button" aria-label="Следующий фрагмент" onClick={() => jump(1)}>
        <img src={arrowNext} alt="" width={44} height={44} />
      </button>
    </div>
  )
}
