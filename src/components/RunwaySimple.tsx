import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore, Piece } from '../store/gameStore'
import { calculateOutfitScore } from '../utils/scoring'

interface RunwayPhase {
  phase: 'entering' | 'walking' | 'scoring' | 'posing' | 'comparison' | 'results'
  duration: number
}

const RunwaySimple: React.FC = () => {
  const navigate = useNavigate()
  const { currentChallenge, currentOutfit, allPieces, completeChallenge, addCurrency } = useGameStore()
  
  const [currentPhase, setCurrentPhase] = useState<RunwayPhase['phase']>('entering')
  const [scores, setScores] = useState<Array<{ criterio: string; score: number; maxScore: number }>>([])
  const [totalScore, setTotalScore] = useState(0)
  const [opponentScore, setOpponentScore] = useState(0)
  const [isVictory, setIsVictory] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)

  const phases: RunwayPhase[] = [
    { phase: 'entering', duration: 2000 },
    { phase: 'walking', duration: 3000 },
    { phase: 'scoring', duration: 4000 },
    { phase: 'posing', duration: 2000 },
    { phase: 'comparison', duration: 3000 },
    { phase: 'results', duration: 0 }
  ]

  useEffect(() => {
    console.log('RunwaySimple useEffect triggered')
    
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

    // Calcular puntuación del oponente
    const baseOpponentScore = Object.values(currentChallenge.oponenteIA.stats).reduce((a, b) => a + b, 0) / 6
    const variation = (Math.random() - 0.5) * 20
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
        setTimeLeft(phase.duration / 1000)
        
        if (phase.phase === 'comparison') {
          setIsVictory(calculatedScores.totalScore > finalOpponentScore)
        }
        
        if (phase.duration > 0) {
          // Countdown timer
          const interval = setInterval(() => {
            setTimeLeft(prev => {
              if (prev <= 1) {
                clearInterval(interval)
                return 0
              }
              return prev - 1
            })
          }, 1000)

          setTimeout(() => {
            clearInterval(interval)
            currentPhaseIndex++
            executePhase()
          }, phase.duration)
        }
      }
    }

    // Iniciar la secuencia
    setTimeout(() => {
      console.log('Starting phase sequence...')
      executePhase()
    }, 500)

  }, [currentChallenge, currentOutfit, allPieces, navigate])

  const handleFinish = () => {
    if (currentChallenge) {
      completeChallenge(currentChallenge.id, totalScore)
      
      if (isVictory) {
        addCurrency(currentChallenge.recompensas.petalos, currentChallenge.recompensas.velas)
      }
    }
    
    navigate('/menu')
  }

  if (!currentChallenge) return null

  const getPhaseDescription = () => {
    switch (currentPhase) {
      case 'entering':
        return '🚪 Tu catrina entra a la pasarela...'
      case 'walking':
        return '🚶‍♀️ Caminando por la pasarela con elegancia...'
      case 'scoring':
        return '📊 Los jueces evalúan tu outfit...'
      case 'posing':
        return '💃 Pose final en el centro de la pasarela...'
      case 'comparison':
        return '⚖️ Comparando con tu oponente...'
      case 'results':
        return '🏆 ¡Resultados finales!'
      default:
        return ''
    }
  }

  const getPhaseColor = () => {
    switch (currentPhase) {
      case 'entering': return '#3B82F6'
      case 'walking': return '#10B981'
      case 'scoring': return '#F59E0B'
      case 'posing': return '#A855F7'
      case 'comparison': return '#EF4444'
      case 'results': return '#06B6D4'
      default: return '#6B7280'
    }
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: getPhaseColor(),
      color: 'white', 
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background-color 0.5s ease'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '600px' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
          🎭 PASARELA ANIMADA
        </h1>
        
        <div style={{ 
          fontSize: '24px', 
          marginBottom: '30px',
          backgroundColor: 'rgba(0,0,0,0.3)',
          padding: '20px',
          borderRadius: '10px'
        }}>
          <p><strong>Desafío:</strong> {currentChallenge.tema}</p>
          <p><strong>Fase Actual:</strong> {currentPhase.toUpperCase()}</p>
          {timeLeft > 0 && <p><strong>Tiempo restante:</strong> {timeLeft}s</p>}
        </div>

        <div style={{ 
          fontSize: '32px', 
          marginBottom: '30px',
          minHeight: '80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {getPhaseDescription()}
        </div>

        {/* Mostrar puntuaciones durante la fase de scoring */}
        {currentPhase === 'scoring' && scores.length > 0 && (
          <div style={{ 
            backgroundColor: 'rgba(0,0,0,0.5)', 
            padding: '20px', 
            borderRadius: '10px',
            marginBottom: '20px'
          }}>
            <h3>📊 Evaluación en Progreso:</h3>
            {scores.map((score, index) => (
              <div key={index} style={{ margin: '10px 0' }}>
                <strong>{score.criterio}:</strong> {Math.round(score.score)}/{score.maxScore}
              </div>
            ))}
          </div>
        )}

        {/* Mostrar comparación */}
        {currentPhase === 'comparison' && (
          <div style={{ 
            backgroundColor: 'rgba(0,0,0,0.5)', 
            padding: '20px', 
            borderRadius: '10px',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <h3>Tu Puntuación</h3>
                <div style={{ fontSize: '48px' }}>{Math.round(totalScore)}</div>
              </div>
              <div>
                <h3>{currentChallenge.oponenteIA.nombre}</h3>
                <div style={{ fontSize: '48px' }}>{Math.round(opponentScore)}</div>
              </div>
            </div>
            <div style={{ fontSize: '32px', marginTop: '20px' }}>
              {isVictory ? '🏆 ¡VICTORIA!' : '💔 Derrota...'}
            </div>
          </div>
        )}

        {/* Botón de continuar en la fase de resultados */}
        {currentPhase === 'results' && (
          <div style={{ 
            backgroundColor: 'rgba(0,0,0,0.5)', 
            padding: '30px', 
            borderRadius: '10px'
          }}>
            <h2>🏆 Resultados Finales</h2>
            <div style={{ fontSize: '64px', margin: '20px 0' }}>
              {Math.round(totalScore)}/100
            </div>
            <div style={{ fontSize: '24px', marginBottom: '20px' }}>
              {isVictory ? '¡Victoria!' : 'Derrota'}
            </div>
            
            {isVictory && (
              <div style={{ marginBottom: '20px' }}>
                <h3>Recompensas:</h3>
                <p>🌸 +{currentChallenge.recompensas.petalos} Pétalos</p>
                <p>🕯️ +{currentChallenge.recompensas.velas} Velas</p>
              </div>
            )}

            <button 
              style={{ 
                padding: '15px 30px', 
                fontSize: '18px',
                backgroundColor: '#10B981', 
                color: 'white', 
                border: 'none', 
                borderRadius: '10px',
                cursor: 'pointer'
              }}
              onClick={handleFinish}
            >
              Continuar
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default RunwaySimple