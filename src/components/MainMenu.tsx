import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Palette, Trophy, Sparkles, BookOpen, Coins, Flame, RotateCcw } from 'lucide-react'
import { useGameStore } from '../store/gameStore'

const MainMenu: React.FC = () => {
  const navigate = useNavigate()
  const { petalos, velas, nivel, experiencia, resetGame } = useGameStore()
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  console.log('MainMenu rendering, petalos:', petalos, 'velas:', velas)

  const handleResetGame = () => {
    resetGame()
    setShowResetConfirm(false)
    // Recargar la página para asegurar que todo se reinicie correctamente
    window.location.reload()
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-dark via-accent/20 to-primary/20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-decorative text-6xl text-primary mb-4">Catrina Runway</h1>
          <p className="text-light/80 text-xl">Nivel {nivel} • {experiencia} EXP</p>
          
          <div className="flex justify-center gap-6 mt-6">
            <div className="flex items-center gap-2 bg-dark/50 px-6 py-3 rounded-lg group relative">
              <Coins className="w-6 h-6 text-secondary" />
              <span className="text-secondary font-bold text-lg">{petalos}</span>
              
              {/* Tooltip para pétalos */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-dark/90 text-light text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                <div className="text-center">
                  <div className="font-semibold text-secondary mb-1">Pétalos de Cempasúchil</div>
                  <div>Se obtienen completando desafíos</div>
                  <div className="text-xs text-light/60 mt-1">Próximamente: tienda de accesorios</div>
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-dark/90"></div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 bg-dark/50 px-6 py-3 rounded-lg group relative">
              <Flame className="w-6 h-6 text-primary" />
              <span className="text-primary font-bold text-lg">{velas}</span>
              
              {/* Tooltip para velas */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-dark/90 text-light text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                <div className="text-center">
                  <div className="font-semibold text-primary mb-1">Velas Sagradas</div>
                  <div>Se usan en el Altar de los Deseos</div>
                  <div className="text-xs text-light/60 mt-1">1 invocación = 10 velas • 10 invocaciones = 90 velas</div>
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-dark/90"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Botones principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <button 
            className="card h-32 bg-gradient-to-br from-primary to-primary/80 hover:scale-105 transition-transform cursor-pointer"
            onClick={() => navigate('/dresser')}
          >
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <Palette className="w-12 h-12 text-white mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-white">Vestidor</h3>
                <p className="text-white/80">Personaliza tu catrina</p>
              </div>
            </div>
          </button>

          <button 
            className="card h-32 bg-gradient-to-br from-secondary to-secondary/80 hover:scale-105 transition-transform cursor-pointer"
            onClick={() => navigate('/challenges')}
          >
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <Trophy className="w-12 h-12 text-white mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-white">Desafíos</h3>
                <p className="text-white/80">Compite en la pasarela</p>
              </div>
            </div>
          </button>

          <button 
            className="card h-32 bg-gradient-to-br from-accent to-accent/80 hover:scale-105 transition-transform cursor-pointer"
            onClick={() => navigate('/gacha')}
          >
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <Sparkles className="w-12 h-12 text-white mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-white">Gacha</h3>
                <p className="text-white/80">Obtén nuevas piezas</p>
              </div>
            </div>
          </button>

          <button 
            className="card h-32 bg-gradient-to-br from-legendary to-legendary/80 hover:scale-105 transition-transform cursor-pointer"
            onClick={() => navigate('/collection')}
          >
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <BookOpen className="w-12 h-12 text-white mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-white">Colección</h3>
                <p className="text-white/80">Explora tus piezas</p>
              </div>
            </div>
          </button>

          <button 
            className="card h-32 bg-gradient-to-br from-mythic to-mythic/80 hover:scale-105 transition-transform cursor-pointer"
            onClick={() => navigate('/achievements')}
          >
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <Trophy className="w-12 h-12 text-white mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-white">Logros</h3>
                <p className="text-white/80">Tus achievements</p>
              </div>
            </div>
          </button>

          {/* Nueva Partida */}
          <button 
            className="card h-32 bg-gradient-to-br from-red-600 to-red-700 hover:scale-105 transition-transform cursor-pointer"
            onClick={() => setShowResetConfirm(true)}
          >
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <RotateCcw className="w-12 h-12 text-white mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-white">Nueva Partida</h3>
                <p className="text-white/80">Reiniciar progreso</p>
              </div>
            </div>
          </button>
        </div>

        {/* Mensaje de bienvenida */}
        <div className="text-center mt-12">
          <p className="text-light/60 text-lg mb-4">
            ¡Bienvenida al mundo de las catrinas! Selecciona una opción para comenzar.
          </p>
          
          {/* Debug info */}
          <div className="text-xs text-light/40 mb-4">
            Debug: Achievements loaded: {useGameStore.getState().achievements.length}
          </div>
          
          {/* Información sobre recursos */}
          <div className="max-w-2xl mx-auto bg-dark/30 p-6 rounded-lg">
            <h3 className="font-decorative text-xl text-light mb-4">Recursos del Juego</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3">
                <Coins className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <div className="font-semibold text-secondary">Pétalos de Cempasúchil</div>
                  <div className="text-light/70">Se obtienen al completar desafíos en la pasarela. Próximamente podrás usarlos en la tienda para comprar accesorios especiales.</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Flame className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <div className="font-semibold text-primary">Velas Sagradas</div>
                  <div className="text-light/70">Se usan en el Altar de los Deseos (Gacha) para invocar nuevas piezas. También se obtienen completando desafíos.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de confirmación para Nueva Partida */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-dark/80 flex items-center justify-center z-50">
          <div className="card max-w-md w-full mx-4 text-center">
            <h2 className="font-decorative text-2xl text-primary mb-4">
              ¿Nueva Partida?
            </h2>
            <p className="text-light/80 mb-6">
              Esto eliminará todo tu progreso actual:
            </p>
            <div className="text-left mb-6 bg-dark/30 p-4 rounded-lg">
              <ul className="text-light/70 text-sm space-y-1">
                <li>• Todos los logros desbloqueados</li>
                <li>• Todas las piezas obtenidas</li>
                <li>• Pétalos acumulados ({petalos})</li>
                <li>• Velas sagradas (quedarán 100)</li>
                <li>• Progreso en desafíos</li>
              </ul>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowResetConfirm(false)}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button 
                onClick={handleResetGame}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex-1"
              >
                Confirmar Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MainMenu