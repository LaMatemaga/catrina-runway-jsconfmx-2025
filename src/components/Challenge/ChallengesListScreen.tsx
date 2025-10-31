import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, Trophy, Coins, Flame, Target } from 'lucide-react'
import { useGameStore } from '../../store/gameStore'
import { getDifficultyInfo } from '../../utils/scoring'
import challengesData from '../../data/challenges.json'
import type { Challenge } from '../../store/gameStore'

const ChallengesListScreen: React.FC = () => {
  const navigate = useNavigate()
  const { petalos, velas } = useGameStore()

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return 'text-green-400'
    if (difficulty <= 4) return 'text-secondary'
    if (difficulty <= 6) return 'text-red-400'
    return 'text-mythic'
  }



  const getRegionFlag = (challengeId: string) => {
    // Mapear desafíos a regiones mexicanas
    const regionMap: { [key: string]: string } = {
      'challenge_001': '🌅', // Amanecer
      'challenge_002': '🏛️', // Panteón
      'challenge_003': '🦋', // Mariposas
      'challenge_004': '🚤', // Xochimilco
      'challenge_005': '🏺', // Teotihuacán
      'challenge_006': '🎨', // Puebla
      'challenge_007': '🤼', // Lucha Libre
      'challenge_008': '🕯️', // Ofrenda
      'challenge_009': '👑', // Quinceañera
      'challenge_010': '⚔️', // Revolución
      'challenge_011': '🏖️', // Veracruz
      'challenge_012': '🧵', // Oaxaca
      'challenge_013': '🔮', // Catemaco
      'challenge_014': '🎭', // Las Pozas
      'challenge_015': '⛪', // Candelaria
      'challenge_016': '🎪', // Cervantino
      'challenge_017': '🥕', // Rábanos
      'challenge_018': '🌟', // Chichén Itzá
    }
    return regionMap[challengeId] || '🎯'
  }

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => navigate('/menu')}
          className="flex items-center gap-2 text-light/80 hover:text-light transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al Menú
        </button>
        
        <h1 className="font-decorative text-3xl text-primary">Desafíos</h1>
        
        <div className="flex gap-4 ml-auto">
          <div className="flex items-center gap-2 bg-dark/50 px-4 py-2 rounded-lg">
            <Coins className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-semibold">{petalos}</span>
          </div>
          <div className="flex items-center gap-2 bg-dark/50 px-4 py-2 rounded-lg">
            <Flame className="w-5 h-5 text-primary" />
            <span className="text-primary font-semibold">{velas}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Información general */}
        <motion.div
          className="card mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-decorative text-2xl text-secondary mb-4">
            Elige tu Desafío
          </h2>
          <p className="text-light/80 max-w-2xl mx-auto">
            Compite contra oponentes únicos en diferentes regiones de México. 
            Cada desafío tiene sus propios criterios y recompensas.
          </p>
        </motion.div>

        {/* Lista de desafíos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(challengesData as Challenge[]).map((challenge, index) => (
            <motion.div
              key={challenge.id}
              className="card hover:scale-105 transition-transform cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/challenge/${challenge.id}`)}
            >
              {/* Header del desafío */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl">{getRegionFlag(challenge.id)}</div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < challenge.dificultad 
                          ? 'text-secondary fill-current' 
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Título y descripción */}
              <h3 className="font-decorative text-xl text-primary mb-2">
                {challenge.tema}
              </h3>
              <p className="text-light/70 text-sm mb-4 line-clamp-2">
                {challenge.descripcion}
              </p>

              {/* Oponente */}
              <div className="bg-dark/30 p-3 rounded-lg mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-4 h-4 text-secondary" />
                  <span className="font-semibold text-secondary text-sm">
                    {challenge.oponenteIA.nombre}
                  </span>
                </div>
                <p className="text-light/60 text-xs italic">
                  "{challenge.oponenteIA.dialogoPre.substring(0, 60)}..."
                </p>
              </div>

              {/* Dificultad Mejorada */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-light/60" />
                    <span className="text-light/60 text-sm">Dificultad:</span>
                    <span className={`font-semibold text-sm ${getDifficultyColor(challenge.dificultad)}`}>
                      {getDifficultyInfo(challenge).level}
                    </span>
                  </div>
                  <div className="text-xs text-light/50">
                    Lv.{challenge.dificultad}
                  </div>
                </div>
                
                {/* Información de thresholds */}
                <div className="text-xs text-light/50 bg-dark/20 p-2 rounded">
                  <div className="flex justify-between">
                    <span>Perfecto: {getDifficultyInfo(challenge).scoreThresholds.perfect}+</span>
                    <span>Bueno: {getDifficultyInfo(challenge).scoreThresholds.good}+</span>
                  </div>
                  <div className="mt-1 text-center italic">
                    "{getDifficultyInfo(challenge).description}"
                  </div>
                </div>
              </div>

              {/* Recompensas */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Coins className="w-4 h-4 text-secondary" />
                    <span className="text-secondary">+{challenge.recompensas.petalos}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame className="w-4 h-4 text-primary" />
                    <span className="text-primary">+{challenge.recompensas.velas}</span>
                  </div>
                </div>
                
                {challenge.completed && (
                  <div className="flex items-center gap-1 text-success">
                    <Trophy className="w-4 h-4" />
                    <span className="text-xs">Completado</span>
                  </div>
                )}
              </div>

              {/* Indicador de hover */}
              <div className="mt-4 text-center">
                <span className="text-primary text-sm font-semibold">
                  Clic para comenzar →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Estadísticas */}
        <motion.div
          className="card mt-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="font-decorative text-xl text-secondary mb-4">
            Tu Progreso
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-2xl font-bold text-primary mb-1">
                {challengesData.filter(c => c.completed).length}/{challengesData.length}
              </div>
              <p className="text-light/60 text-sm">Desafíos Completados</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-secondary mb-1">
                {challengesData.reduce((total, c) => total + (c.bestScore || 0), 0)}
              </div>
              <p className="text-light/60 text-sm">Puntos Totales</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-legendary mb-1">
                {Math.round(challengesData.reduce((total, c) => total + (c.bestScore || 0), 0) / challengesData.length) || 0}
              </div>
              <p className="text-light/60 text-sm">Promedio</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ChallengesListScreen