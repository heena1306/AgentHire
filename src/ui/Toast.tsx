import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface ToastProps {
  message: string
  type: 'success' | 'error' | 'info'
  duration?: number
}

export function Toast({ message, type = 'success', duration = 4000 }: ToastProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
    }, duration)

    return () => clearTimeout(timer)
  }, [duration])

  const bgColors = {
    success: 'bg-emerald-500/10 border-emerald-400/30 text-emerald-100',
    error: 'bg-red-500/10 border-red-400/30 text-red-100',
    info: 'bg-blue-500/10 border-blue-400/30 text-blue-100'
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className={`
            fixed top-5 right-5 z-50 glass-panel max-w-md rounded-2xl border shadow-2xl
            ${bgColors[type]}
            shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]
          `}
        >
          <div className="p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-white/20" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-5 truncate">{message}</p>
              </div>
              <button
                className="ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-white/70 backdrop-blur-sm hover:bg-white/10"
                onClick={() => setVisible(false)}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

