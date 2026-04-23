import { motion } from 'framer-motion'

export function CardSkeleton({ className = '' }: { className?: string }) {
  return (
    <motion.div
      animate={{
        background: [
          'linear-gradient(90deg, #0a0e1a 25%, #1a233a 50%, #0a0e1a 75%)',
          'linear-gradient(90deg, #1a233a 25%, #0a0e1a 50%, #1a233a 75%)',
        ],
      }}
      transition={{ 
        duration: 1.5,
        repeat: Infinity,
        repeatType: 'reverse',
      }}
      className={['glass-panel p-6 rounded-2xl border border-white/5 animate-pulse backdrop-blur-sm overflow-hidden', className].join(' ')}
    >
      <div className="space-y-3">
        <div className="h-5 w-48 bg-white/5 rounded-full"></div>
        <div className="h-4 w-32 bg-white/5 rounded-full"></div>
        <div className="h-3 w-64 bg-white/5 rounded-full"></div>
        <div className="h-12 bg-white/5 rounded-xl mt-4"></div>
      </div>
    </motion.div>
  )
}

export function ListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  )
}

