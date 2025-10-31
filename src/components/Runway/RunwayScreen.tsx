import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei'
import { useGameStore, Piece } from '../../store/gameStore'
import RunwayScene from './RunwayScene'
import ScoringDisplay from './ScoringDisplay'
import { calculateOutfitScore } from '../../utils/scoring'

interface RunwayPhase {
  phase: 'entering' | 'walking' | 'scoring' | 'posing' | 'comparison' | 'results'
  duration: number
}

const RunwayScreen: React.FC = () => {
  const navigate = useNavigate()
  const { 
    currentChallenge, 
    currentOutfit, 
    allPieces, 
    completeChallenge, 
    addCurrency,
    unlockAchievement,
    updateAchievementProgress,
    achievements,
    ownedPieces,
    showToast
  } = useGameStore()
  
  console.log('RunwayScreen rendering')
  console.log('currentChallenge:', currentChallenge)
  console.log('currentOutfit:', currentOutfit)
  console.log('allPieces length:', allPieces.length)
  
  const [currentPhase, setCurrentPhase] = useState<RunwayPhase['phase']>('entering')
  const [scores, setScores] = useState<Array<{ criterio: string; score: number; maxScore: number }>>([])
  const [totalScore, setTotalScore] = useState(0)
  const [opponentScore, setOpponentScore] = useState(0)
  const [isVictory, setIsVictory] = useState(false)
  const [showSparkles, setShowSparkles] = useState(false)
  const [phaseTimeLeft, setPhaseTimeLeft] = useState(0)

  const phases: RunwayPhase[] = [
    { phase: 'entering', duration: 3000 },    // 3 segundos - entrada dramática
    { phase: 'walking', duration: 8000 },     // 8 segundos - caminata elegante
    { phase: 'scoring', duration: 6000 },     // 6 segundos - evaluación detallada
    { phase: 'posing', duration: 4000 },      // 4 segundos - pose final impactante
    { phase: 'comparison', duration: 4000 },  // 4 segundos - comparación dramática
    { phase: 'results', duration: 0 }         // Infinito - hasta que el usuario continúe
  ]

  useEffect(() => {
    console.log('RunwayScreen useEffect triggered')
    console.log('🎭 Current Challenge:', currentChallenge?.id, 'Opponent:', currentChallenge?.oponenteIA?.nombre)
    
    if (!currentChallenge) {
      console.log('No challenge found, navigating to menu')
      navigate('/menu')
      return
    }

    console.log('Starting runway sequence...')

    // Calcular puntuaciones
    const playerOutfitPieces = Object.values(currentOutfit)
      .filter(pieceId => pieceId)
      .map(pieceId => allPieces.find(p => p.id === pieceId))
      .filter((piece): piece is Piece => piece !== undefined)

    console.log('Player outfit pieces:', playerOutfitPieces.length)

    const calculatedScores = calculateOutfitScore(playerOutfitPieces, currentChallenge)
    setScores(calculatedScores.criteriaScores)
    setTotalScore(calculatedScores.totalScore)

    console.log('Calculated scores:', calculatedScores.totalScore)

    // Calcular puntuación del oponente (con algo de variabilidad)
    const baseOpponentScore = Object.values(currentChallenge.oponenteIA.stats).reduce((a, b) => a + b, 0) / 6
    const variation = (Math.random() - 0.5) * 20 // ±10 puntos de variación
    const finalOpponentScore = Math.max(0, Math.min(100, baseOpponentScore / 5 + variation))
    setOpponentScore(finalOpponentScore)

    console.log('Opponent score:', finalOpponentScore)

    // Ejecutar secuencia de fases
    let currentPhaseIndex = 0
    
    const executePhase = () => {
      console.log('Executing phase:', currentPhaseIndex, phases[currentPhaseIndex]?.phase)
      
      if (currentPhaseIndex < phases.length) {
        const phase = phases[currentPhaseIndex]
        setCurrentPhase(phase.phase)
        
        if (phase.phase === 'scoring') {
          setShowSparkles(calculatedScores.totalScore > 80)
        }
        
        if (phase.phase === 'comparison') {
          setIsVictory(calculatedScores.totalScore > finalOpponentScore)
        }
        
        if (phase.duration > 0) {
          // Configurar contador de tiempo
          setPhaseTimeLeft(Math.ceil(phase.duration / 1000))
          
          const countdownInterval = setInterval(() => {
            setPhaseTimeLeft(prev => {
              if (prev <= 1) {
                clearInterval(countdownInterval)
                return 0
              }
              return prev - 1
            })
          }, 1000)

          setTimeout(() => {
            clearInterval(countdownInterval)
            currentPhaseIndex++
            executePhase()
          }, phase.duration)
        }
      }
    }

    // Iniciar la secuencia después de un pequeño delay
    setTimeout(() => {
      console.log('Starting phase sequence...')
      executePhase()
    }, 500)

  }, [currentChallenge, currentOutfit, allPieces, navigate])

  const getPhaseTitle = (phase: string) => {
    switch (phase) {
      case 'entering': return '🚪 Entrada'
      case 'walking': return '🚶‍♀️ Desfile'
      case 'scoring': return '📊 Evaluación'
      case 'posing': return '💃 Pose Final'
      case 'comparison': return '⚖️ Comparación'
      case 'results': return '🏆 Resultados'
      default: return ''
    }
  }

  const getPhaseDescription = (phase: string) => {
    switch (phase) {
      case 'entering': return 'Tu catrina hace su entrada triunfal'
      case 'walking': return 'Caminando con elegancia por la pasarela'
      case 'scoring': return 'Los jueces evalúan cada detalle'
      case 'posing': return 'Momento culminante en el centro'
      case 'comparison': return 'Enfrentando a tu oponente'
      case 'results': return 'El veredicto final'
      default: return ''
    }
  }

  const handleFinish = () => {
    if (currentChallenge) {
      completeChallenge(currentChallenge.id, totalScore)
      
      if (isVictory) {
        addCurrency(currentChallenge.recompensas.petalos, currentChallenge.recompensas.velas)
        
        // Verificar y activar achievements
        checkAndUnlockAchievements()
      }
    }
    
    navigate('/menu')
  }

  const checkAndUnlockAchievements = () => {
    if (!isVictory) return // Solo verificar achievements en victorias

    // Achievement: Primera Victoria
    const firstVictoryAchievement = achievements.find(a => a.id === 'first_victory')
    if (firstVictoryAchievement && !firstVictoryAchievement.unlocked) {
      unlockAchievement('first_victory')
      addCurrency(0, firstVictoryAchievement.recompensa.velas || 0)
      showToast(`¡Logro desbloqueado: ${firstVictoryAchievement.nombre}! +${firstVictoryAchievement.recompensa.velas} velas`, 'success')
    }

    // Achievement: Perfeccionista (95+ puntos)
    const perfectionistAchievement = achievements.find(a => a.id === 'perfectionist')
    if (perfectionistAchievement && !perfectionistAchievement.unlocked && totalScore >= 95) {
      unlockAchievement('perfectionist')
      addCurrency(0, perfectionistAchievement.recompensa.velas || 0)
      showToast(`¡Logro desbloqueado: ${perfectionistAchievement.nombre}! +${perfectionistAchievement.recompensa.velas} velas`, 'success')
    }

    // Achievement: Experta en Moda (10 desafíos completados)
    const fashionExpertAchievement = achievements.find(a => a.id === 'fashion_expert')
    if (fashionExpertAchievement && !fashionExpertAchievement.unlocked) {
      // Contar desafíos completados (esto se haría mejor con un contador en el store)
      const completedChallenges = 1 // Por ahora, incrementar en 1
      updateAchievementProgress('fashion_expert', Math.min(completedChallenges, fashionExpertAchievement.maxProgress))
      
      if (completedChallenges >= fashionExpertAchievement.maxProgress) {
        unlockAchievement('fashion_expert')
        addCurrency(fashionExpertAchievement.recompensa.petalos || 0, fashionExpertAchievement.recompensa.velas || 0)
        showToast(`¡Logro desbloqueado: ${fashionExpertAchievement.nombre}!`, 'success')
      }
    }

    // Achievement: Coleccionista (actualizar progreso)
    const collectorAchievement = achievements.find(a => a.id === 'collector')
    if (collectorAchievement && !collectorAchievement.unlocked) {
      const currentPiecesCount = ownedPieces.length
      updateAchievementProgress('collector', currentPiecesCount)
      
      if (currentPiecesCount >= collectorAchievement.maxProgress) {
        unlockAchievement('collector')
        addCurrency(0, collectorAchievement.recompensa.velas || 0)
        showToast(`¡Logro desbloqueado: ${collectorAchievement.nombre}! +${collectorAchievement.recompensa.velas} velas`, 'success')
      }
    }

    // Achievement: Coleccionista Legendaria (piezas raras)
    const legendaryCollectorAchievement = achievements.find(a => a.id === 'legendary_collector')
    if (legendaryCollectorAchievement && !legendaryCollectorAchievement.unlocked) {
      const ownedRarePieces = allPieces.filter(p => p.owned && p.rareza >= 4).length
      updateAchievementProgress('legendary_collector', ownedRarePieces)
      
      if (ownedRarePieces >= legendaryCollectorAchievement.maxProgress) {
        unlockAchievement('legendary_collector')
        addCurrency(0, legendaryCollectorAchievement.recompensa.velas || 0)
        showToast(`¡Logro desbloqueado: ${legendaryCollectorAchievement.nombre}! +${legendaryCollectorAchievement.recompensa.velas} velas`, 'success')
      }
    }

    // Achievement: Guardiana de Tradiciones (100 puntos en desafío tradicional)
    if (currentChallenge && totalScore >= 100) {
      const isTraditionalChallenge = currentChallenge.criterios.some(c => c.atributo === 'tradicion' && c.peso >= 0.3)
      const traditionKeeperAchievement = achievements.find(a => a.id === 'tradition_keeper')
      
      if (isTraditionalChallenge && traditionKeeperAchievement && !traditionKeeperAchievement.unlocked) {
        unlockAchievement('tradition_keeper')
        addCurrency(0, traditionKeeperAchievement.recompensa.velas || 0)
        showToast(`¡Logro desbloqueado: ${traditionKeeperAchievement.nombre}! +${traditionKeeperAchievement.recompensa.velas} velas`, 'success')
      }
    }

    // Achievement: Innovadora de Estilo (100 puntos en desafío moderno)
    if (currentChallenge && totalScore >= 100) {
      const isModernChallenge = currentChallenge.criterios.some(c => c.atributo === 'modernidad' && c.peso >= 0.3)
      const styleInnovatorAchievement = achievements.find(a => a.id === 'style_innovator')
      
      if (isModernChallenge && styleInnovatorAchievement && !styleInnovatorAchievement.unlocked) {
        unlockAchievement('style_innovator')
        addCurrency(0, styleInnovatorAchievement.recompensa.velas || 0)
        showToast(`¡Logro desbloqueado: ${styleInnovatorAchievement.nombre}! +${styleInnovatorAchievement.recompensa.velas} velas`, 'success')
      }
    }

    // Achievement: Perfeccionista Suprema (puntuación perfecta 100)
    if (totalScore >= 100) {
      const perfectionistPlusAchievement = achievements.find(a => a.id === 'perfectionist_plus')
      if (perfectionistPlusAchievement && !perfectionistPlusAchievement.unlocked) {
        unlockAchievement('perfectionist_plus')
        addCurrency(perfectionistPlusAchievement.recompensa.petalos || 0, perfectionistPlusAchievement.recompensa.velas || 0)
        showToast(`¡Logro desbloqueado: ${perfectionistPlusAchievement.nombre}! ¡Puntuación perfecta!`, 'success')
      }
    }

    // Achievement: Catrina Arcoíris (5 rarezas diferentes)
    const equippedPieces = Object.values(currentOutfit)
      .filter(pieceId => pieceId)
      .map(pieceId => allPieces.find(p => p.id === pieceId))
      .filter(piece => piece)
    
    const uniqueRarities = new Set(equippedPieces.map(p => p!.rareza))
    const rainbowAchievement = achievements.find(a => a.id === 'rainbow_catrina')
    
    if (uniqueRarities.size >= 5 && rainbowAchievement && !rainbowAchievement.unlocked) {
      unlockAchievement('rainbow_catrina')
      addCurrency(rainbowAchievement.recompensa.petalos || 0, rainbowAchievement.recompensa.velas || 0)
      showToast(`¡Logro desbloqueado: ${rainbowAchievement.nombre}! ¡Outfit diverso!`, 'success')
    }

    // Achievement: Diversidad Champion (usar todos los slots)
    const usedSlots = Object.values(currentOutfit).filter(pieceId => pieceId).length
    const diversityAchievement = achievements.find(a => a.id === 'diversity_champion')
    
    if (usedSlots === 8 && diversityAchievement && !diversityAchievement.unlocked) {
      unlockAchievement('diversity_champion')
      addCurrency(0, diversityAchievement.recompensa.velas || 0)
      showToast(`¡Logro desbloqueado: ${diversityAchievement.nombre}! ¡Outfit completo!`, 'success')
    }

    // Achievement: Minimalista Elegante (3 piezas o menos)
    const minimalistAchievement = achievements.find(a => a.id === 'minimalist')
    
    if (usedSlots <= 3 && minimalistAchievement && !minimalistAchievement.unlocked) {
      unlockAchievement('minimalist')
      addCurrency(0, minimalistAchievement.recompensa.velas || 0)
      showToast(`¡Logro desbloqueado: ${minimalistAchievement.nombre}! ¡Menos es más!`, 'success')
    }

    // Achievement: Maximalista Extravagante (todas las 8 categorías)
    const maximalistAchievement = achievements.find(a => a.id === 'maximalist')
    
    if (usedSlots === 8 && maximalistAchievement && !maximalistAchievement.unlocked) {
      unlockAchievement('maximalist')
      addCurrency(0, maximalistAchievement.recompensa.velas || 0)
      showToast(`¡Logro desbloqueado: ${maximalistAchievement.nombre}! ¡Más es más!`, 'success')
    }

    // Achievement: Crítica de Moda (90+ puntos)
    if (totalScore >= 90) {
      const fashionCriticAchievement = achievements.find(a => a.id === 'fashion_critic')
      if (fashionCriticAchievement && !fashionCriticAchievement.unlocked) {
        const newProgress = fashionCriticAchievement.progress + 1
        updateAchievementProgress('fashion_critic', newProgress)
        
        if (newProgress >= fashionCriticAchievement.maxProgress) {
          unlockAchievement('fashion_critic')
          addCurrency(fashionCriticAchievement.recompensa.petalos || 0, fashionCriticAchievement.recompensa.velas || 0)
          showToast(`¡Logro desbloqueado: ${fashionCriticAchievement.nombre}!`, 'success')
        }
      }
    }
  }

  if (!currentChallenge) return null

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-dark to-accent/20">
      {/* Indicador de fase actual */}
      <div className="absolute top-4 left-4 z-50 bg-dark/90 px-6 py-4 rounded-xl border border-primary/30">
        <div className="text-center">
          <p className="text-primary font-bold text-lg mb-1">
            {getPhaseTitle(currentPhase)}
          </p>
          <p className="text-light/80 text-sm mb-2">
            {getPhaseDescription(currentPhase)}
          </p>
          {phaseTimeLeft > 0 && (
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
              <span className="text-secondary font-semibold">{phaseTimeLeft}s</span>
            </div>
          )}
        </div>
      </div>

      {/* Escena 3D de la pasarela */}
      <div className="absolute inset-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 2, 8]} />
          <OrbitControls 
            enablePan={false} 
            enableZoom={false}
            enableRotate={currentPhase === 'entering'}
            autoRotate={currentPhase === 'walking'}
            autoRotateSpeed={0.5}
          />
          <Environment preset="night" />
          <RunwayScene 
            phase={currentPhase}
            outfit={currentOutfit}
            pieces={allPieces}
            showSparkles={showSparkles}
          />
        </Canvas>
      </div>

      {/* Overlay de puntuación */}
      <AnimatePresence>
        {currentPhase === 'scoring' && (
          <ScoringDisplay 
            scores={scores}
            totalScore={totalScore}
            challengeName={currentChallenge.tema}
          />
        )}
      </AnimatePresence>

      {/* Comparación con oponente */}
      <AnimatePresence>
        {currentPhase === 'comparison' && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-dark/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-center">
              <motion.div 
                className="grid grid-cols-2 gap-8 mb-8"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
              >
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-primary mb-2">Tu Puntuación</h3>
                  <div className="text-6xl font-bold text-primary">{Math.round(totalScore)}</div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-secondary mb-2">{currentChallenge.oponenteIA.nombre}</h3>
                  <div className="text-6xl font-bold text-secondary">{Math.round(opponentScore)}</div>
                </div>
              </motion.div>
              
              <motion.div
                className={`text-4xl font-decorative ${isVictory ? 'text-success' : 'text-red-400'}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: 'spring', stiffness: 200 }}
              >
                {isVictory ? '¡VICTORIA! ✨' : 'Derrota... 💔'}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pantalla de resultados */}
      <AnimatePresence>
        {currentPhase === 'results' && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-dark/90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="card max-w-md w-full mx-4 text-center">
              <h2 className="font-decorative text-3xl text-primary mb-4">
                {currentChallenge.tema}
              </h2>
              
              <div className="mb-6">
                <div className="text-5xl font-bold text-primary mb-2">
                  {Math.round(totalScore)}/100
                </div>
                <div className={`text-xl ${isVictory ? 'text-success' : 'text-red-400'}`}>
                  {isVictory ? '¡Victoria!' : 'Derrota'}
                </div>
              </div>

              {/* Feedback narrativo del oponente */}
              <div className="bg-dark/50 p-4 rounded-lg mb-6">
                <p className="text-light/80 italic">
                  "{isVictory 
                    ? currentChallenge.oponenteIA.dialogoPost.victoria 
                    : currentChallenge.oponenteIA.dialogoPost.derrota}"
                </p>
                <p className="text-secondary text-sm mt-2">
                  - {currentChallenge.oponenteIA.nombre}
                </p>
              </div>

              {/* Recompensas */}
              {isVictory && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-secondary mb-2">Recompensas</h3>
                  <div className="flex justify-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-secondary">🌸</span>
                      <span>+{currentChallenge.recompensas.petalos}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary">🕯️</span>
                      <span>+{currentChallenge.recompensas.velas}</span>
                    </div>
                  </div>
                </div>
              )}

              <button 
                className="btn-primary w-full"
                onClick={handleFinish}
              >
                Continuar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Efectos de partículas para puntuaciones altas */}
      {showSparkles && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-secondary rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: 0
              }}
              animate={{
                scale: [0, 1, 0],
                rotate: 360
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default RunwayScreen