import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Trophy, Lock, Coins, Flame } from 'lucide-react'
import { useGameStore } from '../../store/gameStore'

const AchievementsScreen: React.FC = () => {
  const navigate = useNavigate()
  const { achievements, petalos, velas } = useGameStore()

  console.log('AchievementsScreen - achievements:', achievements)
  console.log('AchievementsScreen - achievements length:', achievements.length)

  const unlockedAchievements = achievements.filter(a => a.unlocked)
  const lockedAchievements = achievements.filter(a => !a.unlocked)

  console.log('AchievementsScreen - unlocked:', unlockedAchievements.length)
  console.log('AchievementsScreen - locked:', lockedAchievements.length)

  const getProgressPercentage = (progress: number, maxProgress: number) => {
    return Math.min((progress / maxProgress) * 100, 100)
  }

  const getAchievementIcon = (achievementId: string) => {
    switch (achievementId) {
      case 'first_victory':
        return '🏆'
      case 'collector':
        return '🎨'
      case 'perfectionist':
        return '⭐'
      case 'fashion_expert':
        return '👗'
      case 'legendary_collector':
        return '💎'
      case 'gacha_master':
        return '🎰'
      case 'tradition_keeper':
        return '🏛️'
      case 'style_innovator':
        return '🚀'
      case 'rainbow_catrina':
        return '🌈'
      case 'winning_streak':
        return '🔥'
      case 'mythic_hunter':
        return '🦄'
      case 'set_master':
        return '👑'
      case 'challenge_conqueror':
        return '⚔️'
      case 'gacha_lucky':
        return '🍀'
      case 'wealthy_catrina':
        return '💰'
      case 'candle_collector':
        return '🕯️'
      case 'fashion_critic':
        return '📝'
      case 'diversity_champion':
        return '🎭'
      case 'regional_expert':
        return '🗺️'
      case 'night_owl':
        return '🦉'
      case 'day_dreamer':
        return '☀️'
      case 'minimalist':
        return '✨'
      case 'maximalist':
        return '🎪'
      case 'comeback_queen':
        return '👸'
      case 'speed_fashionista':
        return '⚡'
      case 'cultural_ambassador':
        return '🌍'
      case 'lucky_thirteen':
        return '🎲'
      case 'social_butterfly':
        return '🦋'
      case 'perfectionist_plus':
        return '💯'
      case 'gacha_addict':
        return '🎯'
      case 'flower_power':
        return '🌸'
      case 'pet_lover':
        return '🐕'
      case 'hat_collector':
        return '🎩'
      case 'shoe_enthusiast':
        return '👠'
      case 'jewelry_maven':
        return '💍'
      case 'dress_designer':
        return '👘'
      case 'face_artist':
        return '🎨'
      case 'hair_stylist':
        return '💇‍♀️'
      default:
        return '🏅'
    }
  }

  const resetAchievements = () => {
    // Limpiar localStorage y recargar
    localStorage.removeItem('catrina-runway-game')
    window.location.reload()
  }

  // Si no hay achievements, mostrar mensaje de debug
  if (achievements.length === 0) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <div className="card text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">Debug: No Achievements Found</h2>
          <p className="text-light/80 mb-4">Los achievements no se han cargado correctamente.</p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => navigate('/menu')}
              className="btn-primary"
            >
              Volver al Menú
            </button>
            <button 
              onClick={resetAchievements}
              className="btn-secondary"
            >
              Reset Game Data
            </button>
          </div>
        </div>
      </div>
    )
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
        
        <h1 className="font-decorative text-3xl text-primary">Logros</h1>
        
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
        {/* Estadísticas generales */}
        <motion.div
          className="card mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-decorative text-2xl text-secondary mb-4">
            Progreso General
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                {unlockedAchievements.length}/{achievements.length}
              </div>
              <p className="text-light/60">Logros Desbloqueados</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">
                {Math.round((unlockedAchievements.length / achievements.length) * 100)}%
              </div>
              <p className="text-light/60">Completado</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-legendary mb-2">
                {unlockedAchievements.reduce((total, achievement) => {
                  return total + (achievement.recompensa.petalos || 0) + (achievement.recompensa.velas || 0)
                }, 0)}
              </div>
              <p className="text-light/60">Recompensas Obtenidas</p>
            </div>
          </div>
        </motion.div>

        {/* Logros desbloqueados */}
        {unlockedAchievements.length > 0 && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-decorative text-2xl text-success mb-4">
              ✨ Logros Desbloqueados
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {unlockedAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  className="card bg-success/10 border-success/30"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{getAchievementIcon(achievement.id)}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-success">{achievement.nombre}</h4>
                        <Trophy className="w-4 h-4 text-success" />
                      </div>
                      <p className="text-light/80 text-sm mb-3">{achievement.descripcion}</p>
                      
                      {/* Recompensas */}
                      <div className="flex items-center gap-4">
                        {achievement.recompensa.petalos && (
                          <div className="flex items-center gap-1">
                            <Coins className="w-4 h-4 text-secondary" />
                            <span className="text-secondary text-sm">+{achievement.recompensa.petalos}</span>
                          </div>
                        )}
                        {achievement.recompensa.velas && (
                          <div className="flex items-center gap-1">
                            <Flame className="w-4 h-4 text-primary" />
                            <span className="text-primary text-sm">+{achievement.recompensa.velas}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Logros bloqueados */}
        {lockedAchievements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-decorative text-2xl text-light/60 mb-4">
              🔒 Logros por Desbloquear
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lockedAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  className="card bg-dark/30 border-light/20"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl opacity-50">{getAchievementIcon(achievement.id)}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-light/60">{achievement.nombre}</h4>
                        <Lock className="w-4 h-4 text-light/40" />
                      </div>
                      <p className="text-light/60 text-sm mb-3">{achievement.descripcion}</p>
                      
                      {/* Barra de progreso */}
                      <div className="mb-3">
                        <div className="flex justify-between text-xs text-light/60 mb-1">
                          <span>Progreso</span>
                          <span>{achievement.progress}/{achievement.maxProgress}</span>
                        </div>
                        <div className="w-full bg-dark/50 rounded-full h-2">
                          <motion.div
                            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${getProgressPercentage(achievement.progress, achievement.maxProgress)}%` }}
                            transition={{ delay: 0.8 + index * 0.1, duration: 0.8 }}
                          />
                        </div>
                      </div>
                      
                      {/* Recompensas futuras */}
                      <div className="flex items-center gap-4">
                        {achievement.recompensa.petalos && (
                          <div className="flex items-center gap-1 opacity-60">
                            <Coins className="w-4 h-4 text-secondary" />
                            <span className="text-secondary text-sm">+{achievement.recompensa.petalos}</span>
                          </div>
                        )}
                        {achievement.recompensa.velas && (
                          <div className="flex items-center gap-1 opacity-60">
                            <Flame className="w-4 h-4 text-primary" />
                            <span className="text-primary text-sm">+{achievement.recompensa.velas}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default AchievementsScreen