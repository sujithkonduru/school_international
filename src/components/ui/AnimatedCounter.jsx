import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/**
 * AnimatedCounter Component
 * Counts up to a target number when scrolled into view
 * Perfect for statistics, achievements, and key metrics
 */
export function AnimatedCounter({ 
  target = 100, 
  duration = 2000, 
  prefix = '', 
  suffix = '', 
  decimals = 0,
  delay = 0 
}) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const hasStarted = useRef(false)

  useEffect(() => {
    if (!isInView || hasStarted.current) return

    hasStarted.current = true
    let startTime = Date.now()
    let animationFrameId

    const animate = () => {
      const now = Date.now()
      const elapsed = now - startTime

      if (elapsed < delay) {
        animationFrameId = requestAnimationFrame(animate)
        return
      }

      const adjustedElapsed = elapsed - delay
      const progress = Math.min(adjustedElapsed / duration, 1)
      
      // Easing function for smooth animation
      const easeOutQuad = (t) => t * (2 - t)
      const eased = easeOutQuad(progress)
      
      const currentCount = eased * target
      setCount(currentCount)

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    animationFrameId = requestAnimationFrame(animate)

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
    }
  }, [isInView, target, duration, delay])

  const displayValue = decimals === 0 
    ? Math.round(count).toLocaleString()
    : count.toFixed(decimals).toLocaleString()

  return (
    <span ref={ref} style={{ display: 'inline-block' }}>
      {prefix}{displayValue}{suffix}
    </span>
  )
}

/**
 * Alternative: Use with Framer Motion for more control
 * Example: <motion.span>{count}%</motion.span>
 */
export function useCounter(target, duration = 2000, isActive = true) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isActive) return

    let startTime = Date.now()
    let animationFrameId

    const animate = () => {
      const now = Date.now()
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      // Easing: ease-out-quad
      const eased = progress * (2 - progress)
      setCount(Math.floor(eased * target))

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate)
      }
    }

    animationFrameId = requestAnimationFrame(animate)

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
    }
  }, [target, duration, isActive])

  return count
}
