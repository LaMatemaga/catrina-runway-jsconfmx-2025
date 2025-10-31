import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export const useAchievements = () => {
  const { 
    challenges, 
    ownedPieces, 
    achievements, 
    unlockAchievement, 
    updateAchievementProgress,
    addCurrency,
    showToast 
  } = useGameStore()

  useEffect(() => {
    // Verificar "Primera Victoria"
    const completedChallenges = challenges.filter(c => c.completed)
    const firstVictoryAchievement = achievements.find(a => a.id === 'first_victory')
    
    if (completedChallenges.length > 0 && firstVictoryAchievement && !firstVictoryAchievement.unlocked) {
      unlockAchievement('first_victory')
      addCurrency(0, 50) // 50 velas de recompensa
      showToast('¡Logro desbloqueado: Primera Victoria! +50 velas 🏆', 'success')
    }
  }, [challenges, achievements, unlockAchievement, addCurrency, showToast])

  useEffect(() => {
    // Verificar "Coleccionista"
    const collectorAchievement = achievements.find(a => a.id === 'collector')
    
    if (collectorAchievement) {
      updateAchievementProgress('collector', ownedPieces.length)
      
      if (ownedPieces.length >= 50 && !collectorAchievement.unlocked) {
        unlockAchievement('collector')
        addCurrency(0, 100) // 100 velas de recompensa
        showToast('¡Logro desbloqueado: Coleccionista! +100 velas 🎨', 'success')
      }
    }
  }, [ownedPieces, achievements, updateAchievementProgress, unlockAchievement, addCurrency, showToast])

  useEffect(() => {
    // Verificar "Perfeccionista"
    const perfectionist = achievements.find(a => a.id === 'perfectionist')
    const highScoreChallenge = challenges.find(c => c.bestScore >= 95)
    
    if (highScoreChallenge && perfectionist && !perfectionist.unlocked) {
      unlockAchievement('perfectionist')
      addCurrency(0, 200) // 200 velas de recompensa
      showToast('¡Logro desbloqueado: Perfeccionista! +200 velas ⭐', 'success')
    }
  }, [challenges, achievements, unlockAchievement, addCurrency, showToast])

  // Función para detectar condiciones de logros personalizados
  const checkCustomAchievements = () => {
    // Aquí se pueden agregar más logros dinámicos
    // Por ejemplo: usar todas las piezas de un set, ganar X desafíos seguidos, etc.
  }

  useEffect(() => {
    checkCustomAchievements()
  }, [challenges, ownedPieces])
}