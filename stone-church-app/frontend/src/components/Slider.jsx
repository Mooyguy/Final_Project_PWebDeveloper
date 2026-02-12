import { useEffect, useRef, useState } from 'react'

const theme = { blue: '#1E3A8A', darkBlue: '#0B1E5B', lightBlue: '#3B82F6' }
const defaultSlides = [
  { id: 1, title: 'Welcome to The Stone Church', subtitle: 'Join us this Sunday', bg: theme.blue },
  { id: 2, title: 'Sermons & Teaching', subtitle: 'Grow in the Word', bg: theme.darkBlue },
  { id: 3, title: 'Community & Events', subtitle: 'Get involved', bg: theme.lightBlue }
]

export default function Slider({ slides = defaultSlides, interval = 4000, height = 220 }) {
  const [index, setIndex] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIndex(i => (i + 1) % slides.length)
    }, interval)
    return () => clearInterval(timerRef.current)
  }, [slides.length, interval])

  const prev = () => setIndex(i => (i - 1 + slides.length) % slides.length)
  const next = () => setIndex(i => (i + 1) % slides.length)

  const slide = slides[index]

  return (
    <div style={{
      position: 'relative',
      borderRadius: 8,
      overflow: 'hidden',
      margin: '1rem 0',
      background: slide.bg,
      height
    }}>
      <div style={{
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        textAlign: 'center',
        padding: '0 1rem'
      }}>
        <h2 style={{margin: 0}}>{slide.title}</h2>
        <p style={{marginTop: 8, opacity: 0.9}}>{slide.subtitle}</p>
      </div>

      <button onClick={prev} aria-label="Previous slide" style={navBtn('left')}>‹</button>
      <button onClick={next} aria-label="Next slide" style={navBtn('right')}>›</button>

      <div style={{position: 'absolute', bottom: 8, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 6}}>
        {slides.map((s, i) => (
          <span key={s.id} style={{
            width: 8, height: 8, borderRadius: '50%',
            background: i === index ? 'white' : 'rgba(255,255,255,0.5)'
          }} />
        ))}
      </div>
    </div>
  )
}

function navBtn(side) {
  return {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    [side]: 8,
    background: 'rgba(0,0,0,0.4)',
    color: 'white',
    border: 'none',
    borderRadius: 999,
    width: 32,
    height: 32,
    cursor: 'pointer'
  }
}
