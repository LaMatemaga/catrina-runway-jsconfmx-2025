import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Sparkles } from 'lucide-react'

interface ScoringDisplayProps {
  scores: Array<{
    criterio: string
    score: number
    maxScore: number
  }>
  totalScore: number
  challengeName: string
}

const ScoringDisplay: React.FC<ScoringDisplayProps> = ({ scores, totalScore, challengeName }) => {
  const [currentCriteriaIndex, setCurrentCriteriaIndex] = useState(-1)
  const [showTotal, setShowTotal] = useState(false)

  useEffect(() => {
    // Mostrar criterios uno por uno
    const showCriteria = async () => {
      for (let i = 0; i < scores.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 800))
        setCurrentCriteriaIndex(i)
      }
      
      // Mostrar total después de todos los criterios
      await new Promise(resolve => setTimeout(resolve, 1000))
      setShowTotal(true)
    }

    showCriteria()
  }, [scores])

  const getScoreColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100
    if (percentage >= 90) return 'text-mythic'
    if (percentage >= 80) return 'text-legendary'
    if (percentage >= 70) return 'text-blue-400'
    if (percentage >= 60) return 'text-green-400'
    return 'text-gray-400'
  }

  const getScoreStars = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100
    if (percentage >= 90) return 5
    if (percentage >= 80) return 4
    if (percentage >= 70) return 3
    if (percentage >= 60) return 2
    return 1
  }

  return (
    <div className="absolute top-4 right-4 w-80 space-y-4">
      {/* Título del desafío */}
      <motion.div
        className="card bg-dark/90 text-center"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h3 className="font-decorative text-xl text-primary">{challengeName}</h3>
        <p className="text-light/60 text-sm">Evaluando tu estilo...</p>
      </motion.div>

      {/* Criterios individuales */}
      <AnimatePresence>
        {scores.map((criteriaScore, index) => (
          index <= currentCriteriaIndex && (
            <motion.div
              key={criteriaScore.criterio}
              className="card bg-dark/90"
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ 
                type: 'spring', 
                stiffness: 200, 
                damping: 20,
                delay: 0.2 
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-light">{criteriaScore.criterio}</h4>
                <div className="flex">
                  {[...Array(5)].map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className={`w-4 h-4 ${
                        starIndex < getScoreStars(criteriaScore.score, criteriaScore.maxScore)
                          ? 'text-secondary fill-current'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex-1 bg-dark/50 rounded-full h-2 mr-3">
                  <motion.div
                    className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: `${(criteriaScore.score / criteriaScore.maxScore) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                
                <motion.span
                  className={`font-bold text-lg ${getScoreColor(criteriaScore.score, criteriaScore.maxScore)}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: 'spring', stiffness: 300 }}
                >
                  {Math.round(criteriaScore.score)}/{criteriaScore.maxScore}
                </motion.span>
              </div>
            </motion.div>
          )
        ))}
      </AnimatePresence>

      {/* Puntuación total */}
      <AnimatePresence>
        {showTotal && (
          <motion.div
            className="card bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/50"
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Sparkles className="w-6 h-6 text-secondary animate-pulse" />
              </div>
              
              <h3 className="font-decorative text-xl text-secondary mb-2">
                Puntuación Total
              </h3>
              
              <motion.div
                className="text-5xl font-bold text-primary mb-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
              >
                {Math.round(totalScore)}
              </motion.div>
              
              <div className="text-light/60">de 100 puntos</div>
              
              {/* Estrellas para puntuación total */}
              <div className="flex justify-center mt-3">
                {[...Array(5)].map((_, starIndex) => (
                  <motion.div
                    key={starIndex}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5 + starIndex * 0.1 }}
                  >
                    <Star
                      className={`w-6 h-6 mx-1 ${
                        starIndex < getScoreStars(totalScore, 100)
                          ? 'text-secondary fill-current'
                          : 'text-gray-600'
                      }`}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Mensaje de evaluación */}
              <motion.p
                className={`mt-3 font-semibold ${getScoreColor(totalScore, 100)}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                {totalScore >= 90 && "¡Perfección absoluta! ✨"}
                {totalScore >= 80 && totalScore < 90 && "¡Excelente presentación! 🌟"}
                {totalScore >= 70 && totalScore < 80 && "¡Muy buen estilo! 👏"}
                {totalScore >= 60 && totalScore < 70 && "Buen intento 👍"}
                {totalScore < 60 && "Sigue practicando 💪"}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ScoringDisplay