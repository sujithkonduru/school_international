import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './StatCounter.css'

export function StatCounter({ number, label, suffix = '', prefix = '', animated = true }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!animated || !isInView) return

    let isMounted = true
    const target = parseInt(number) || 0
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps
    const increment = target / steps

    let current = 0
    const timer = setInterval(() => {
      if (isMounted) {
        current += increment
        if (current >= target) {
          setCount(target)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }
    }, stepDuration)

    return () => {
      isMounted = false
      clearInterval(timer)
    }
  }, [isInView, number, animated])

  return (
    <motion.div
      ref={ref}
      className="stat-counter"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="stat-counter-number">
        <span className="stat-counter-prefix">{prefix}</span>
        <span className="stat-counter-value">{count.toLocaleString()}</span>
        <span className="stat-counter-suffix">{suffix}</span>
      </div>
      <p className="stat-counter-label">{label}</p>
    </motion.div>
  )
}
