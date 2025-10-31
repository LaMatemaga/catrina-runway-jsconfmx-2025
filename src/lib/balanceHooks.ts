// Balance Dinámico - Agent Hooks Implementation
// Implementación de las reglas de steering para Catrina Runway

interface ChallengeCompleteData {
  challengeId: string
  score: number
  victory: boolean
  consecutiveLosses: number
  consecutiveWins: number
  avgScore: number
  playerHistory: Array<{ victory: boolean; score: number }>
  playerCollection: any[]
  difficultyModifier: number
  showToast: (message: string, type: 'success' | 'error' | 'info') => void
}

interface GachaPullData {
  results: any[]
  count: number
  pullsSinceLegendary: number
  pullsSinceEpicOrBetter: number
  totalPulls: number
  showToast: (message: string, type: 'success' | 'error' | 'info') => void
}

interface CurrencySpentData {
  amount: number
  dailySpent: number
  totalSpent: number
  showToast: (message: string, type: 'success' | 'error' | 'info') => void
}

export class BalanceHooks {
  // Sistema Anti-Frustración
  static onChallengeComplete(data: ChallengeCompleteData) {
    console.log('🎯 Balance Hook - Challenge Complete:', data)
    
    // Detección de Frustración del Jugador
    if (data.consecutiveLosses >= 3) {
      this.activateFrustrationMitigation(data)
    }
    
    // Detección de Dominio del Jugador
    if (data.consecutiveWins >= 5 && data.avgScore > 85) {
      this.activateMasteryChallenge(data)
    }
    
    // Balanceo por Colección
    this.adjustByCollection(data)
  }
  
  private static activateFrustrationMitigation(data: ChallengeCompleteData) {
    console.log('😤 Activando mitigación de frustración...')
    
    // Reducir dificultad de oponentes en 15%
    const newModifier = Math.max(0.5, data.difficultyModifier * 0.85)
    
    // Feedback positivo
    data.showToast('Los ancestros te bendicen con sabiduría adicional...', 'info')
    
    // Log para analytics
    console.log(`📉 Dificultad reducida: ${data.difficultyModifier} → ${newModifier}`)
    
    // Activar hasta obtener 2 victorias consecutivas
    localStorage.setItem('frustrationMitigation', JSON.stringify({
      active: true,
      startTime: Date.now(),
      targetWins: 2
    }))
  }
  
  private static activateMasteryChallenge(data: ChallengeCompleteData) {
    console.log('🏆 Activando desafío de maestría...')
    
    // Aumentar dificultad de oponentes en 15%
    const newModifier = Math.min(2.0, data.difficultyModifier * 1.15)
    
    // Feedback de desafío
    data.showToast('Los maestros de la pasarela te desafían con mayor intensidad...', 'info')
    
    // Log para analytics
    console.log(`📈 Dificultad aumentada: ${data.difficultyModifier} → ${newModifier}`)
    
    // Activar hasta obtener 1 derrota
    localStorage.setItem('masteryChallenge', JSON.stringify({
      active: true,
      startTime: Date.now(),
      targetLosses: 1
    }))
  }
  
  private static adjustByCollection(data: ChallengeCompleteData) {
    const collectionSize = data.playerCollection.filter(p => p.owned).length
    
    if (collectionSize < 20) {
      console.log('👶 Jugador nuevo - Aplicando bonus de colección pequeña')
      // Reducir requisitos de desafíos en 10%
      localStorage.setItem('collectionBonus', JSON.stringify({
        type: 'small_collection',
        modifier: 0.9,
        reason: 'Colección < 20 piezas'
      }))
    } else if (collectionSize > 100) {
      console.log('🎓 Jugador avanzado - Aumentando complejidad')
      // Aumentar complejidad de criterios en 20%
      localStorage.setItem('collectionBonus', JSON.stringify({
        type: 'large_collection',
        modifier: 1.2,
        reason: 'Colección > 100 piezas'
      }))
    }
  }
  
  // Sistema Gacha Anti-Frustración
  static onGachaPull(data: GachaPullData) {
    console.log('🎰 Balance Hook - Gacha Pull:', data)
    
    // Pity System Dinámico
    this.handlePitySystem(data)
    
    // Detección de Whale Behavior
    this.detectWhaleSpending(data)
  }
  
  private static handlePitySystem(data: GachaPullData) {
    // Pity Suave Legendario (después de 75 pulls)
    if (data.pullsSinceLegendary >= 75) {
      const pityBonus = (data.pullsSinceLegendary - 74) * 0.6 // +0.6% por pull
      console.log(`✨ Pity Suave Legendario activo: +${pityBonus}% rate`)
      
      data.showToast(`Pity Suave: +${pityBonus.toFixed(1)}% probabilidad legendaria`, 'info')
    }
    
    // Pity Duro Legendario (después de 90 pulls)
    if (data.pullsSinceLegendary >= 90) {
      console.log('💎 Pity Duro Legendario - Garantizando legendario')
      data.showToast('¡Legendario garantizado en el próximo pull!', 'success')
    }
    
    // Pity Épico (después de 10 pulls sin épico/legendario)
    if (data.pullsSinceEpicOrBetter >= 10) {
      console.log('🟣 Pity Épico - Garantizando épico mínimo')
      data.showToast('Épico garantizado en el próximo pull', 'info')
    }
  }
  
  private static detectWhaleSpending(data: GachaPullData) {
    // Esta función se llamará desde onCurrencySpent
    // Aquí solo loggeamos para tracking
    console.log(`💰 Gacha spending tracked: ${data.count} pulls, total: ${data.totalPulls}`)
  }
  
  // Detección de Whale Behavior
  static onCurrencySpent(data: CurrencySpentData) {
    console.log('💸 Balance Hook - Currency Spent:', data)
    
    // Si gasto > 500 velas en 24h
    if (data.dailySpent > 500) {
      this.activateWhaleBonus(data, 'daily')
    }
    
    // Si gasto > 1000 velas total
    if (data.totalSpent > 1000) {
      this.activateWhaleBonus(data, 'total')
    }
  }
  
  private static activateWhaleBonus(data: CurrencySpentData, type: 'daily' | 'total') {
    if (type === 'daily') {
      console.log('🐋 Activando "Bendición de Mictlán" - Whale Daily Bonus')
      
      // +10% rates por 48h
      localStorage.setItem('whaleBonusDaily', JSON.stringify({
        active: true,
        startTime: Date.now(),
        duration: 48 * 60 * 60 * 1000, // 48 horas
        bonus: 0.1
      }))
      
      data.showToast('¡Bendición de Mictlán activada! +10% rates por 48h', 'success')
    }
    
    if (type === 'total') {
      console.log('🏛️ Desbloqueando "Altar Sagrado" - Whale Total Bonus')
      
      // Garantías mejoradas permanentes
      localStorage.setItem('whaleBonusTotal', JSON.stringify({
        active: true,
        unlocked: true,
        benefits: ['improved_pity', 'exclusive_pieces', 'priority_support']
      }))
      
      data.showToast('¡Altar Sagrado desbloqueado! Garantías mejoradas permanentes', 'success')
    }
  }
  
  // Sistema de Comeback
  static onLogin() {
    const lastLogin = localStorage.getItem('lastLoginDate')
    const now = Date.now()
    
    if (lastLogin) {
      const daysSince = (now - parseInt(lastLogin)) / (1000 * 60 * 60 * 24)
      
      if (daysSince >= 3 && daysSince < 7) {
        this.activateComebackBonus('short')
      } else if (daysSince >= 7 && daysSince < 30) {
        this.activateComebackBonus('medium')
      } else if (daysSince >= 30) {
        this.activateComebackBonus('long')
      }
    }
    
    localStorage.setItem('lastLoginDate', now.toString())
  }
  
  private static activateComebackBonus(type: 'short' | 'medium' | 'long') {
    console.log(`🎊 Activando comeback bonus: ${type}`)
    
    switch (type) {
      case 'short': // 3-7 días
        localStorage.setItem('comebackBonus', JSON.stringify({
          type: 'bienvenida_catrina',
          rewards: { petalos: 200, velas: 50 },
          message: '¡Bienvenida de Catrina! Bonus rewards'
        }))
        break
        
      case 'medium': // 7-30 días
        localStorage.setItem('comebackBonus', JSON.stringify({
          type: 'llamado_ancestros',
          duration: 24 * 60 * 60 * 1000, // 24h
          bonus: 'double_xp',
          message: '¡Llamado de los Ancestros! Double XP por 24h'
        }))
        break
        
      case 'long': // 30+ días
        localStorage.setItem('comebackBonus', JSON.stringify({
          type: 'regreso_triunfal',
          rewards: { guaranteed_legendary: true },
          message: '¡Regreso Triunfal! Legendary pull garantizado'
        }))
        break
    }
  }
  
  // Métricas y Analytics
  static trackEngagementMetrics(sessionData: any) {
    const metrics = {
      sessionLength: sessionData.duration,
      challengesCompleted: sessionData.challenges,
      gachaPulls: sessionData.pulls,
      timestamp: Date.now()
    }
    
    // Guardar métricas para análisis
    const existingMetrics = JSON.parse(localStorage.getItem('engagementMetrics') || '[]')
    existingMetrics.push(metrics)
    
    // Mantener solo últimas 100 sesiones
    if (existingMetrics.length > 100) {
      existingMetrics.splice(0, existingMetrics.length - 100)
    }
    
    localStorage.setItem('engagementMetrics', JSON.stringify(existingMetrics))
    
    console.log('📊 Métricas de engagement guardadas:', metrics)
  }
}

// Exportar para uso global
declare global {
  interface Window {
    kiroHooks: typeof BalanceHooks
  }
}

// Registrar hooks globalmente
if (typeof window !== 'undefined') {
  window.kiroHooks = BalanceHooks
}