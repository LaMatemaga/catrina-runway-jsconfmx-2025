import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Sparkles, Flame, Star } from 'lucide-react'
import { useGameStore } from '../../store/gameStore'

const GachaScreen: React.FC = () => {
  const navigate = useNavigate()
  const { velas, performGachaPull, lastPullResults, gachaPity, showToast } = useGameStore()
  const [isAnimating, setIsAnimating] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handlePull = async (count: 1 | 10) => {
    const cost = count === 1 ? 10 : 90
    
    if (velas < cost) {
      showToast('No tienes suficientes velas', 'error')
      return
    }

    setIsAnimating(true)
    setShowResults(false)

    // Simular animación de gacha
    setTimeout(() => {
      const results = performGachaPull(count)
      setIsAnimating(false)
      setShowResults(true)
      
      // Mostrar notificación de piezas raras
      const rareResults = results.filter(p => p.rareza >= 4)
      if (rareResults.length > 0) {
        showToast(`¡Obtuviste ${rareResults.length} pieza(s) legendaria(s)!`, 'success')
      }
    }, 3000)
  }

  const getRarityColor = (rarity: number) => {
    switch (rarity) {
      case 1: return '#9CA3AF'
      case 2: return '#10B981'
      case 3: return '#3B82F6'
      case 4: return '#A855F7'
      case 5: return '#F59E0B'
      default: return '#9CA3AF'
    }
  }

  const getRarityName = (rarity: number) => {
    switch (rarity) {
      case 1: return 'Común'
      case 2: return 'Raro'
      case 3: return 'Épico'
      case 4: return 'Legendario'
      case 5: return 'Mítico'
      default: return 'Común'
    }
  }

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={() => navigate('/menu')}
          className="flex items-center gap-2 text-light/80 hover:text-light transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al Menú
        </button>
        
        <h1 className="font-decorative text-3xl text-primary">Altar de los Deseos</h1>
        
        <div className="flex items-center gap-2 bg-dark/50 px-4 py-2 rounded-lg">
          <Flame className="w-5 h-5 text-primary" />
          <span className="text-primary font-semibold">{velas}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Información del sistema gacha */}
        <motion.div
          className="card mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-decorative text-2xl text-secondary mb-4">
            Ofrenda a las Almas
          </h2>
          <p className="text-light/80 mb-4">
            Ofrece velas sagradas para recibir bendiciones en forma de nuevas piezas
          </p>
          
          {/* Sistema de pity (Estilo Genshin Impact) */}
          <div className="bg-dark/30 p-4 rounded-lg mb-4">
            <div className="mb-3">
              <p className="text-light/60 text-sm mb-2">
                Garantía Legendaria: {gachaPity}/90 invocaciones
              </p>
              <div className="w-full bg-dark/50 rounded-full h-2 mb-2">
                <motion.div
                  className={`h-2 rounded-full ${
                    gachaPity >= 75 
                      ? 'bg-gradient-to-r from-legendary to-mythic' 
                      : 'bg-gradient-to-r from-blue-500 to-legendary'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(gachaPity / 90) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              {gachaPity >= 75 && (
                <p className="text-legendary text-xs">
                  ⚡ Pity Suave Activo: +{((gachaPity - 75) * 6).toFixed(1)}% rate legendario
                </p>
              )}
            </div>
            
            <div className="text-xs text-light/50 space-y-1">
              <div>• Pity Suave: 75+ pulls (+6% por pull)</div>
              <div>• Pity Duro: 90 pulls (100% garantizado)</div>
              <div>• Pity Épico: 10 pulls sin épico/legendario</div>
            </div>
          </div>

          {/* Tasas de drop (Estilo Genshin Impact) */}
          <div className="grid grid-cols-5 gap-2 text-xs">
            <div className="bg-gray-400/10 p-2 rounded">
              <div className="text-gray-400 font-semibold">Común</div>
              <div>81.3%</div>
            </div>
            <div className="bg-green-400/10 p-2 rounded">
              <div className="text-green-400 font-semibold">Raro</div>
              <div>12.6%</div>
            </div>
            <div className="bg-blue-400/10 p-2 rounded">
              <div className="text-blue-400 font-semibold">Épico</div>
              <div>5.1%</div>
            </div>
            <div className="bg-legendary/10 p-2 rounded">
              <div className="text-legendary font-semibold">Legendario</div>
              <div>0.6%</div>
            </div>
            <div className="bg-mythic/10 p-2 rounded">
              <div className="text-mythic font-semibold">Mítico</div>
              <div>0.5%</div>
            </div>
          </div>
        </motion.div>

        {/* Botones de invocación */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Pull individual */}
          <div className="card text-center">
            <div className="mb-4">
              <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-xl text-light mb-2">Invocación Simple</h3>
              <p className="text-light/60 text-sm mb-4">Una ofrenda, una bendición</p>
              
              <div className="flex items-center justify-center gap-2 mb-4">
                <Flame className="w-5 h-5 text-primary" />
                <span className="text-primary font-bold text-lg">10 Velas</span>
              </div>
            </div>
            
            <button
              className="btn-primary w-full"
              disabled={velas < 10 || isAnimating}
              onClick={() => handlePull(1)}
            >
              {isAnimating ? 'Invocando...' : 'Invocar x1'}
            </button>
          </div>

          {/* Pull múltiple */}
          <div className="card text-center border-legendary/30 bg-legendary/5">
            <div className="mb-4">
              <div className="relative">
                <Sparkles className="w-16 h-16 text-legendary mx-auto mb-4" />
                <motion.div
                  className="absolute inset-0 w-16 h-16 mx-auto"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  <Star className="w-4 h-4 text-mythic absolute top-0 left-1/2 transform -translate-x-1/2" />
                </motion.div>
              </div>
              
              <h3 className="font-semibold text-xl text-legendary mb-2">Invocación Múltiple</h3>
              <p className="text-light/60 text-sm mb-2">Diez ofrendas, mayores bendiciones</p>
              <p className="text-legendary text-xs mb-4">¡Garantiza al menos un Épico!</p>
              
              <div className="flex items-center justify-center gap-2 mb-4">
                <Flame className="w-5 h-5 text-primary" />
                <span className="text-primary font-bold text-lg">90 Velas</span>
                <span className="text-green-400 text-sm">(10% descuento)</span>
              </div>
            </div>
            
            <button
              className="btn-secondary w-full"
              disabled={velas < 90 || isAnimating}
              onClick={() => handlePull(10)}
            >
              {isAnimating ? 'Invocando...' : 'Invocar x10'}
            </button>
          </div>
        </motion.div>

        {/* Animación de invocación */}
        <AnimatePresence>
          {isAnimating && (
            <motion.div
              className="fixed inset-0 bg-dark/90 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center">
                <motion.div
                  className="w-32 h-32 mx-auto mb-8"
                  animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-full h-full text-secondary" />
                </motion.div>
                
                <motion.h2
                  className="font-decorative text-3xl text-primary mb-4"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  Invocando...
                </motion.h2>
                
                <p className="text-light/60">Las almas escuchan tu ofrenda...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Resultados */}
        <AnimatePresence>
          {showResults && lastPullResults.length > 0 && (
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
            >
              <h3 className="font-decorative text-2xl text-secondary mb-6 text-center">
                ¡Bendiciones Recibidas!
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {lastPullResults.map((piece, index) => (
                  <motion.div
                    key={`${piece.id}-${index}`}
                    className="text-center p-4 rounded-lg border-2 relative overflow-hidden"
                    style={{ 
                      borderColor: getRarityColor(piece.rareza),
                      backgroundColor: `${getRarityColor(piece.rareza)}10`
                    }}
                    initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{ delay: index * 0.2, type: 'spring' }}
                  >
                    <div className="text-4xl mb-2">
                      {piece.slot === 'rostro' && '💀'}
                      {piece.slot === 'cabello' && '💇‍♀️'}
                      {piece.slot === 'vestido' && '👗'}
                      {piece.slot === 'calzado' && '👠'}
                      {piece.slot === 'joyeria' && '💎'}
                      {piece.slot === 'sombrero' && '🎩'}
                      {piece.slot === 'flores' && '🌸'}
                      {piece.slot === 'mascota' && '🐕'}
                    </div>
                    
                    <h4 className="font-semibold text-sm text-light mb-1 truncate">
                      {piece.nombre}
                    </h4>
                    
                    <div className="flex justify-center mb-2">
                      {[...Array(piece.rareza)].map((_, i) => (
                        <Star 
                          key={i} 
                          className="w-3 h-3 fill-current"
                          style={{ color: getRarityColor(piece.rareza) }}
                        />
                      ))}
                    </div>
                    
                    <p className="text-xs" style={{ color: getRarityColor(piece.rareza) }}>
                      {getRarityName(piece.rareza)}
                    </p>
                  </motion.div>
                ))}
              </div>
              
              <div className="text-center mt-6">
                <button
                  className="btn-primary"
                  onClick={() => setShowResults(false)}
                >
                  Continuar
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default GachaScreen