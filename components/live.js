'use client'
import { useEffect, useState } from 'react'
import { MapPin } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
export function Location({ city }) {
  const [time, set] = useState('')
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
    const read = () => set(formatter.format(new Date()))
    read()
    const id = setInterval(read, 10000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="place">
      <MapPin size={14} />
      {city}
      <span />
      {time || '--:--'} IST
    </div>
  )
}
export function Rotate({ words }) {
  const [index, set] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => set((i) => (i + 1) % words.length), 3300)
    return () => clearInterval(id)
  }, [words, reduce])
  return (
    <div className="rotate">
      I build{' '}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}
