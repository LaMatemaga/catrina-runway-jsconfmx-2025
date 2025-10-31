import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export const useEventSystem = () => {
  const { showToast, challenges, velas } = useGameStore()

  useEffect(() => {
    // Detectar nuevo desafío disponible (daily)
    const checkDailyChallenge = () => {
      const lastCheck = localStorage.getItem('last-daily-check')
      const today = new Date().toDateString()
      
      if (lastCheck !== today) {
        showToast('¡Nuevo desafío diario disponible! 🌸', 'info')
        localStorage.setItem('last-daily-check', today)
      }
    }

    checkDailyChallenge()
    
    // Verificar cada hora
    const dailyInterval = setInterval(checkDailyChallenge, 60 * 60 * 1000)
    
    return () => clearInterval(dailyInterval)
  }, [showToast])

  useEffect(() => {
    // Detectar banner limitado por expirar
    const checkLimitedBanner = () => {
      // Simulación de evento limitado
      const eventEndTime = new Date('2024-11-02').getTime()
      const now = Date.now()
      const timeLeft = eventEndTime - now
      
      if (timeLeft > 0 && timeLeft < 24 * 60 * 60 * 1000) { // Menos de 24 horas
        showToast('¡Banner limitado expira pronto! ⏰', 'info')
      }
    }

    const bannerInterval = setInterval(checkLimitedBanner, 60 * 60 * 1000) // Cada hora
    
    return () => clearInterval(bannerInterval)
  }, [showToast])

  useEffect(() => {
    // Detectar logros desbloqueados
    const completedChallenges = challenges.filter(c => c.completed).length
    
    if (completedChallenges === 1) {
      showToast('¡Logro desbloqueado: Primera Victoria! 🏆', 'success')
    }
  }, [challenges, showToast])

  useEffect(() => {
    // Notificación de recursos bajos
    if (velas < 10) {
      showToast('Tus velas están bajas. ¡Completa desafíos para obtener más! 🕯️', 'info')
    }
  }, [velas, showToast])
}