import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Star, Trophy, Coins, Flame } from 'lucide-react'
import { useGameStore } from '../../store/gameStore'
import challengesData from '../../data/challenges.json'
import type { Challenge } from '../../store/gameStore'

const ChallengeScreen: React.FC = () => {
  const navigate = useNavigate()
  const { challengeId } = useParams()
  const { setCurrentChallenge, petalos, velas } = useGameStore()

  const challenge = (challengesData as Challenge[]).find(c => c.id === challengeId)

  if (!challenge) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-light mb-4">Desafío no encontrado</h2>
          <button 
            onClick={() => navigate('/menu')}
            className="btn-primary"
          >
            Volver al Menú
          </button>
        </div>
      </div>
    )
  }

  const handleStartChallenge = () => {
    console.log('🎯 Setting challenge:', challenge.id, 'Opponent:', challenge.oponenteIA.nombre)
    setCurrentChallenge(challenge)
    navigate('/dresser')
  }

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return 'text-green-400'
    if (difficulty <= 4) return 'text-secondary'
    return 'text-red-400'
  }

  const getDifficultyName = (difficulty: number) => {
    if (difficulty <= 2) return 'Fácil'
    if (difficulty <= 4) return 'Medio'
    return 'Difícil'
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
          Volver
        </button>
        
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

      <div className="max-w-4xl mx-auto">
        {/* Información del desafío */}
        <motion.div
          className="card mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-6">
            <h1 className="font-decorative text-4xl text-primary mb-2">
              {challenge.tema}
            </h1>
            <p className="text-light/80 text-lg max-w-2xl mx-auto">
              {challenge.descripcion}
            </p>
          </div>

          {/* Dificultad */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-2 bg-dark/50 px-4 py-2 rounded-lg">
              <Trophy className="w-5 h-5" />
              <span className="text-light">Dificultad:</span>
              <span className={`font-semibold ${getDifficultyColor(challenge.dificultad)}`}>
                {getDifficultyName(challenge.dificultad)}
              </span>
              <div className="flex ml-2">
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
          </div>

          {/* Criterios de evaluación */}
          <div className="mb-8">
            <h3 className="font-semibold text-xl text-secondary mb-4 text-center">
              Criterios de Evaluación
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challenge.criterios.map((criterio, index) => (
                <motion.div
                  key={index}
                  className="bg-dark/30 p-4 rounded-lg border border-primary/20"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-light">{criterio.nombre}</h4>
                    <span className="text-primary font-bold">
                      {Math.round(criterio.peso * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-dark/50 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${criterio.peso * 100}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tags preferidos */}
          <div className="mb-8">
            <h3 className="font-semibold text-lg text-secondary mb-3 text-center">
              Elementos Preferidos
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {challenge.tagsPreferidos.map((tag, index) => (
                <motion.span
                  key={tag}
                  className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm border border-accent/30"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.05 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Oponente */}
          <div className="mb-8">
            <h3 className="font-semibold text-lg text-secondary mb-4 text-center">
              Tu Oponente
            </h3>
            <div className="bg-dark/30 p-6 rounded-lg border border-secondary/20">
              <div className="text-center">
                <h4 className="font-decorative text-2xl text-secondary mb-2">
                  {challenge.oponenteIA.nombre}
                </h4>
                <p className="text-light/60 mb-4">{challenge.oponenteIA.personalidad}</p>
                <div className="bg-dark/50 p-4 rounded-lg">
                  <p className="text-light/80 italic">
                    "{challenge.oponenteIA.dialogoPre}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Recompensas */}
          <div className="mb-8">
            <h3 className="font-semibold text-lg text-secondary mb-4 text-center">
              Recompensas por Victoria
            </h3>
            <div className="flex justify-center gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mb-2 mx-auto">
                  <Coins className="w-8 h-8 text-secondary" />
                </div>
                <p className="text-secondary font-bold text-xl">+{challenge.recompensas.petalos}</p>
                <p className="text-light/60 text-sm">Pétalos</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-2 mx-auto">
                  <Flame className="w-8 h-8 text-primary" />
                </div>
                <p className="text-primary font-bold text-xl">+{challenge.recompensas.velas}</p>
                <p className="text-light/60 text-sm">Velas</p>
              </div>
              
              {challenge.recompensas.piezaNueva && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-legendary/20 rounded-full flex items-center justify-center mb-2 mx-auto">
                    <Star className="w-8 h-8 text-legendary" />
                  </div>
                  <p className="text-legendary font-bold text-xl">+1</p>
                  <p className="text-light/60 text-sm">Pieza Nueva</p>
                </div>
              )}
            </div>
          </div>

          {/* Botón de inicio */}
          <div className="text-center">
            <motion.button
              className="btn-primary text-xl px-12 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStartChallenge}
            >
              ¡Aceptar Desafío!
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ChallengeScreen