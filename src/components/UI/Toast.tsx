import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'
import { useGameStore } from '../../store/gameStore'

const Toast: React.FC = () => {
  const { toast, hideToast } = useGameStore()

  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        hideToast()
      }, 4000)

      return () => clearTimeout(timer)
    }
  }, [toast.visible, hideToast])

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-success" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />
      case 'info':
      default:
        return <Info className="w-5 h-5 text-blue-400" />
    }
  }

  const getBackgroundColor = () => {
    switch (toast.type) {
      case 'success':
        return 'bg-success/10 border-success/30'
      case 'error':
        return 'bg-red-500/10 border-red-500/30'
      case 'info':
      default:
        return 'bg-blue-500/10 border-blue-500/30'
    }
  }

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          className="fixed top-4 right-4 z-50 max-w-sm"
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <div className={`card ${getBackgroundColor()} backdrop-blur-sm`}>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {getIcon()}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-light text-sm leading-relaxed">
                  {toast.message}
                </p>
              </div>
              
              <button
                onClick={hideToast}
                className="flex-shrink-0 p-1 rounded-full hover:bg-light/10 transition-colors"
              >
                <X className="w-4 h-4 text-light/60" />
              </button>
            </div>
            
            {/* Barra de progreso */}
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-current opacity-30 rounded-b-xl"
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 4, ease: 'linear' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Toast