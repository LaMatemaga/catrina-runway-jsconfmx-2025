import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, RotateCcw, Play } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { useGameStore, Outfit } from '../../store/gameStore'
import CatrinaViewer from './CatrinaViewer'
import SlotSelector from './SlotSelector'
import PieceInventory from './PieceInventory'
import CameraController from './CameraController'

const DresserScreen: React.FC = () => {
  const navigate = useNavigate()
  const { currentOutfit, updateOutfit, allPieces, currentChallenge } = useGameStore()
  const [selectedSlot, setSelectedSlot] = useState<keyof typeof currentOutfit>('rostro')
  const [cameraPosition, setCameraPosition] = useState<[number, number, number]>([0, 0, 5])

  const slots = [
    { key: 'rostro' as const, name: 'Rostro', icon: '💀' },
    { key: 'cabello' as const, name: 'Cabello', icon: '💇‍♀️' },
    { key: 'vestido' as const, name: 'Vestido', icon: '👗' },
    { key: 'calzado' as const, name: 'Calzado', icon: '👠' },
    { key: 'joyeria' as const, name: 'Joyería', icon: '💎' },
    { key: 'sombrero' as const, name: 'Sombrero', icon: '🎩' },
    { key: 'flores' as const, name: 'Flores', icon: '🌸' },
    { key: 'mascota' as const, name: 'Mascota', icon: '🐕' },
  ]

  const availablePieces = allPieces.filter(piece => 
    piece.owned && piece.slot === selectedSlot
  )

  const handlePieceSelect = (pieceId: string | null) => {
    console.log('handlePieceSelect called with:', pieceId, 'for slot:', selectedSlot)
    updateOutfit(selectedSlot, pieceId)
  }

  const handleRemovePiece = (slot: keyof Outfit) => {
    console.log('handleRemovePiece called for slot:', slot)
    updateOutfit(slot, null)
  }

  const handleResetOutfit = () => {
    slots.forEach(slot => {
      updateOutfit(slot.key, null)
    })
  }

  const setCameraView = (view: 'front' | 'profile' | 'back') => {
    console.log('Changing camera view to:', view)
    switch (view) {
      case 'front':
        setCameraPosition([0, 0, 5])
        break
      case 'profile':
        setCameraPosition([4, 0, 2])
        break
      case 'back':
        setCameraPosition([0, 0, -5])
        break
    }
  }

  const handleStartChallenge = () => {
    console.log('Starting challenge from dresser...')
    console.log('Current challenge:', currentChallenge?.id, 'Opponent:', currentChallenge?.oponenteIA?.nombre)
    
    if (!currentChallenge) {
      console.error('No current challenge set!')
      navigate('/challenges')
      return
    }
    
    console.log('Navigating to runway with challenge:', currentChallenge.id)
    navigate('/runway')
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
        
        <h1 className="font-decorative text-3xl text-primary">Vestidor</h1>
        
        <div className="flex gap-2">
          <button 
            onClick={handleResetOutfit}
            className="flex items-center gap-2 px-4 py-2 bg-dark/50 rounded-lg hover:bg-dark/70 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Limpiar
          </button>
          
          <button 
            onClick={handleStartChallenge}
            className="btn-primary flex items-center gap-2"
          >
            <Play className="w-4 h-4" />
            ¡A la Pasarela!
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* Visor 3D de la Catrina */}
        <div className="lg:col-span-1">
          <div className="card h-96 lg:h-[600px] relative overflow-hidden">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <CameraController cameraPosition={cameraPosition} />
              <Environment preset="studio" />
              <CatrinaViewer 
                outfit={currentOutfit} 
                pieces={allPieces}
              />
            </Canvas>
            
            {/* Controles de cámara */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-center">
              <div className="bg-dark/80 rounded-lg p-2 flex gap-2">
                <button 
                  className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                    cameraPosition[0] === 0 && cameraPosition[2] === 5
                      ? 'bg-primary text-white shadow-lg' 
                      : 'bg-primary/20 hover:bg-primary/30 text-light'
                  }`}
                  onClick={() => setCameraView('front')}
                >
                  👁️ Frente
                </button>
                <button 
                  className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                    cameraPosition[0] === 4 && cameraPosition[2] === 2
                      ? 'bg-primary text-white shadow-lg' 
                      : 'bg-primary/20 hover:bg-primary/30 text-light'
                  }`}
                  onClick={() => setCameraView('profile')}
                >
                  👤 Perfil
                </button>
                <button 
                  className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                    cameraPosition[0] === 0 && cameraPosition[2] === -5
                      ? 'bg-primary text-white shadow-lg' 
                      : 'bg-primary/20 hover:bg-primary/30 text-light'
                  }`}
                  onClick={() => setCameraView('back')}
                >
                  🔄 Espalda
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Selector de slots */}
        <div className="lg:col-span-1">
          <div className="card h-fit mb-6">
            <h3 className="font-semibold text-lg text-secondary mb-4">Partes del Outfit</h3>
            <SlotSelector 
              slots={slots}
              currentOutfit={currentOutfit}
              selectedSlot={selectedSlot}
              onSlotSelect={setSelectedSlot}
              onRemovePiece={handleRemovePiece}
              pieces={allPieces}
            />
          </div>

          {/* Stats del outfit actual */}
          <div className="card">
            <h3 className="font-semibold text-lg text-secondary mb-4">Estadísticas</h3>
            <OutfitStats outfit={currentOutfit} pieces={allPieces} />
            
            {/* Predictor de puntuación para desafíos */}
            <div className="mt-6 p-3 bg-dark/30 rounded-lg border border-primary/20">
              <h4 className="text-sm font-semibold text-primary mb-2">💡 Predictor de Desafíos</h4>
              <ScorePredictor outfit={currentOutfit} pieces={allPieces} />
            </div>
          </div>
        </div>

        {/* Inventario de piezas */}
        <div className="lg:col-span-1">
          <div className="card h-[600px] flex flex-col">
            <h3 className="font-semibold text-lg text-secondary mb-4 flex-shrink-0">
              {slots.find(s => s.key === selectedSlot)?.name} ({availablePieces.length})
            </h3>
            <div className="flex-1 min-h-0">
              <PieceInventory 
                pieces={availablePieces}
                selectedPieceId={currentOutfit[selectedSlot]}
                onPieceSelect={handlePieceSelect}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Componente para mostrar las estadísticas del outfit
const OutfitStats: React.FC<{ outfit: any, pieces: any[] }> = ({ outfit, pieces }) => {
  const equippedPieces = Object.values(outfit)
    .filter(pieceId => pieceId)
    .map(pieceId => pieces.find(p => p.id === pieceId))
    .filter(Boolean)

  const totalStats = equippedPieces.reduce((total, piece) => {
    if (piece && piece.stats) {
      Object.entries(piece.stats).forEach(([stat, value]) => {
        total[stat] = (total[stat] || 0) + value
      })
    }
    return total
  }, {} as Record<string, number>)

  const statNames = {
    elegancia: 'Elegancia',
    tradicion: 'Tradición',
    modernidad: 'Modernidad',
    fantasia: 'Fantasía',
    colorido: 'Colorido',
    oscuridad: 'Oscuridad'
  }

  // Función para calcular el "poder de puntuación" basado en el sistema real
  const getScoreEstimate = (statValue: number) => {
    // Usar la misma lógica que el sistema de puntuación
    const normalizedScore = Math.min(100, (statValue / 800) * 100)
    return Math.round(normalizedScore)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-mythic'
    if (score >= 60) return 'text-legendary' 
    if (score >= 40) return 'text-blue-400'
    if (score >= 20) return 'text-green-400'
    return 'text-gray-400'
  }

  const getBarColor = (score: number) => {
    if (score >= 80) return 'from-mythic to-mythic/80'
    if (score >= 60) return 'from-legendary to-legendary/80'
    if (score >= 40) return 'from-blue-400 to-blue-500'
    if (score >= 20) return 'from-green-400 to-green-500'
    return 'from-gray-400 to-gray-500'
  }

  return (
    <div className="space-y-3">
      <div className="text-center mb-4">
        <p className="text-xs text-light/60">
          Poder de Puntuación (estimado)
        </p>
        <p className="text-xs text-light/40">
          {equippedPieces.length}/8 piezas equipadas
        </p>
      </div>
      
      {Object.entries(statNames).map(([key, name]) => {
        const rawValue = totalStats[key] || 0
        const scoreEstimate = getScoreEstimate(rawValue)
        const percentage = Math.min(100, scoreEstimate)
        
        return (
          <div key={key}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-light/80">{name}</span>
              <div className="flex items-center gap-2">
                <span className="text-light/60 text-xs">{rawValue}</span>
                <span className={`font-semibold ${getScoreColor(scoreEstimate)}`}>
                  {scoreEstimate}/100
                </span>
              </div>
            </div>
            <div className="w-full bg-dark/50 rounded-full h-2">
              <motion.div
                className={`bg-gradient-to-r ${getBarColor(scoreEstimate)} h-2 rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        )
      })}
      
      {/* Indicador de penalizaciones */}
      {equippedPieces.length < 4 && (
        <div className="mt-4 p-2 bg-red-500/10 border border-red-500/30 rounded-lg">
          <p className="text-red-400 text-xs text-center">
            ⚠️ Penalización: -{(4 - equippedPieces.length) * 10} puntos por slots vacíos
          </p>
        </div>
      )}
    </div>
  )
}

// Componente para predecir puntuaciones en diferentes tipos de desafíos
const ScorePredictor: React.FC<{ outfit: any, pieces: any[] }> = ({ outfit, pieces }) => {
  const equippedPieces = Object.values(outfit)
    .filter(pieceId => pieceId)
    .map(pieceId => pieces.find(p => p.id === pieceId))
    .filter(Boolean)

  // Simular diferentes tipos de desafíos
  const challengeTypes = [
    {
      name: 'Elegancia',
      criteria: [
        { atributo: 'elegancia', peso: 0.6 },
        { atributo: 'tradicion', peso: 0.3 },
        { atributo: 'fantasia', peso: 0.1 }
      ],
      icon: '👑'
    },
    {
      name: 'Tradición',
      criteria: [
        { atributo: 'tradicion', peso: 0.5 },
        { atributo: 'elegancia', peso: 0.3 },
        { atributo: 'colorido', peso: 0.2 }
      ],
      icon: '🏺'
    },
    {
      name: 'Modernidad',
      criteria: [
        { atributo: 'modernidad', peso: 0.5 },
        { atributo: 'fantasia', peso: 0.3 },
        { atributo: 'colorido', peso: 0.2 }
      ],
      icon: '🚀'
    }
  ]

  const calculateChallengeScore = (criteria: any[]) => {
    let totalScore = 0
    
    criteria.forEach(criterio => {
      let rawScore = 0
      equippedPieces.forEach(piece => {
        if (piece && piece.stats[criterio.atributo]) {
          rawScore += piece.stats[criterio.atributo]
        }
      })
      
      const normalizedScore = Math.min(100, (rawScore / 800) * 100)
      totalScore += normalizedScore * criterio.peso
    })
    
    // Penalización por slots vacíos
    if (equippedPieces.length < 4) {
      totalScore -= (4 - equippedPieces.length) * 10
    }
    
    return Math.max(0, Math.round(totalScore))
  }

  const getScoreRating = (score: number) => {
    if (score >= 80) return { text: 'Excelente', color: 'text-mythic' }
    if (score >= 60) return { text: 'Muy Bueno', color: 'text-legendary' }
    if (score >= 40) return { text: 'Bueno', color: 'text-blue-400' }
    if (score >= 20) return { text: 'Regular', color: 'text-green-400' }
    return { text: 'Pobre', color: 'text-gray-400' }
  }

  return (
    <div className="space-y-2">
      {challengeTypes.map((challenge, index) => {
        const score = calculateChallengeScore(challenge.criteria)
        const rating = getScoreRating(score)
        
        return (
          <div key={index} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span>{challenge.icon}</span>
              <span className="text-light/80">{challenge.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={rating.color}>{score}/100</span>
              <span className={`${rating.color} text-xs`}>({rating.text})</span>
            </div>
          </div>
        )
      })}
      
      <div className="mt-2 pt-2 border-t border-light/10">
        <p className="text-xs text-light/50 text-center">
          Puntuaciones estimadas • Resultados reales pueden variar
        </p>
      </div>
    </div>
  )
}

export default DresserScreen