import { Pause, Play } from 'lucide-react'
import { motion } from 'framer-motion'

type MusicButtonProps = {
  playing: boolean
  onToggle: () => void
}

export function MusicButton({ playing, onToggle }: MusicButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={playing ? 'Pausar música' : 'Reproducir música'}
      className="music-fab flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/30"
      whileTap={{ scale: 0.92 }}
      animate={playing ? { scale: [1, 1.06, 1] } : { scale: 1 }}
      transition={
        playing
          ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 0.2 }
      }
    >
      {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
    </motion.button>
  )
}
