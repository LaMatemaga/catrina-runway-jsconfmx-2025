import { Piece, Challenge } from '../store/gameStore'

export interface ScoringResult {
  totalScore: number
  criteriaScores: Array<{
    criterio: string
    score: number
    maxScore: number
  }>
  bonuses: Array<{
    name: string
    value: number
  }>
}

export const calculateOutfitScore = (pieces: Piece[], challenge: Challenge): ScoringResult => {
  const criteriaScores: ScoringResult['criteriaScores'] = []
  const bonuses: ScoringResult['bonuses'] = []
  
  // Calcular puntuación base por criterio
  challenge.criterios.forEach(criterio => {
    const maxPossibleScore = 100
    let rawScore = 0
    
    // Sumar stats de todas las piezas para este atributo
    pieces.forEach(piece => {
      if (piece && piece.stats[criterio.atributo]) {
        rawScore += piece.stats[criterio.atributo]
      }
    })
    
    // Sistema de scoring más desafiante basado en dificultad del desafío
    // Dificultad 2-3: Más accesible (divisor base 600-700)
    // Dificultad 4-5: Moderado (divisor base 800-900) 
    // Dificultad 6-7: Muy difícil (divisor base 1000-1200)
    const baseDivisor = 600 + (challenge.dificultad - 2) * 100
    const difficultyDivisor = baseDivisor + (challenge.dificultad >= 6 ? 200 : 0)
    
    // Curva logarítmica para hacer 100 puntos extremadamente difícil
    let normalizedScore = (rawScore / difficultyDivisor) * 100
    
    // Aplicar curva exponencial inversa para los últimos 20 puntos
    if (normalizedScore > 80) {
      const excess = normalizedScore - 80
      const curvedExcess = 20 * (1 - Math.exp(-excess / 10)) // Curva asintótica hacia 100
      normalizedScore = 80 + curvedExcess
    }
    
    normalizedScore = Math.min(100, normalizedScore)
    
    // Aplicar bonus por tags preferidos (escalado por dificultad)
    let tagBonus = 0
    pieces.forEach(piece => {
      if (piece && piece.tags) {
        const matchingTags = piece.tags.filter(tag => 
          challenge.tagsPreferidos.includes(tag)
        ).length
        // Bonus reducido en desafíos difíciles
        const tagMultiplier = Math.max(1, 4 - challenge.dificultad * 0.3)
        tagBonus += matchingTags * tagMultiplier
      }
    })
    
    // Penalización por no tener suficientes piezas (más severa en desafíos difíciles)
    let piecePenalty = 0
    const requiredPieces = Math.min(8, 3 + challenge.dificultad) // 5-9 piezas requeridas
    const missingPieces = Math.max(0, requiredPieces - pieces.filter(p => p !== null).length)
    piecePenalty = missingPieces * (5 + challenge.dificultad * 2) // Penalización escalada
    
    const finalScore = Math.max(0, Math.min(100, normalizedScore + tagBonus - piecePenalty))
    
    criteriaScores.push({
      criterio: criterio.nombre,
      score: finalScore,
      maxScore: maxPossibleScore
    })
  })
  
  // Calcular bonuses especiales (escalados por dificultad)
  
  // Bonus por set completo (más estricto y escalado)
  const setPieces = pieces.filter(piece => piece && piece.set)
  const setGroups = setPieces.reduce((groups, piece) => {
    if (piece.set) {
      groups[piece.set] = (groups[piece.set] || 0) + 1
    }
    return groups
  }, {} as Record<string, number>)
  
  Object.entries(setGroups).forEach(([setName, count]) => {
    const requiredPieces = Math.max(3, 5 - Math.floor(challenge.dificultad / 2)) // 3-4 piezas requeridas
    if (count >= requiredPieces) {
      // Bonus reducido en desafíos difíciles
      const baseBonus = count * 2
      const difficultyReduction = Math.max(0.3, 1 - challenge.dificultad * 0.1)
      const bonus = Math.floor(baseBonus * difficultyReduction)
      
      if (bonus > 0) {
        bonuses.push({
          name: `Set ${setName}`,
          value: bonus
        })
      }
    }
  })
  
  // Bonus por rareza (escalado inversamente con dificultad)
  const rarityBonus = pieces.reduce((total, piece) => {
    if (piece) {
      // En desafíos difíciles, las piezas raras dan menos bonus
      const rarityMultiplier = Math.max(0.5, 1.5 - challenge.dificultad * 0.15)
      return total + (piece.rareza - 1) * rarityMultiplier
    }
    return total
  }, 0)
  
  if (rarityBonus > 0) {
    const maxRarityBonus = Math.max(5, 15 - challenge.dificultad * 2) // 5-11 puntos máximo
    bonuses.push({
      name: 'Piezas Raras',
      value: Math.min(maxRarityBonus, Math.floor(rarityBonus))
    })
  }
  
  // Bonus por diversidad (más estricto en desafíos difíciles)
  const usedSlots = new Set(pieces.map(piece => piece?.slot).filter(Boolean))
  const requiredSlots = Math.min(8, 5 + challenge.dificultad) // 7-11 slots requeridos
  
  if (usedSlots.size >= requiredSlots) {
    // Bonus reducido significativamente en desafíos difíciles
    const baseBonus = 10
    const difficultyReduction = Math.max(0.2, 1 - challenge.dificultad * 0.12)
    const bonus = Math.floor(baseBonus * difficultyReduction)
    
    bonuses.push({
      name: 'Outfit Completo',
      value: bonus
    })
  }
  
  // Bonus especial por perfección (solo en desafíos muy difíciles)
  if (challenge.dificultad >= 6) {
    const perfectPieces = pieces.filter(piece => piece && piece.rareza >= 4).length
    const allSlotsFilled = pieces.filter(p => p !== null).length >= 8
    
    if (perfectPieces >= 6 && allSlotsFilled) {
      bonuses.push({
        name: 'Perfección Absoluta',
        value: 3 // Bonus muy pequeño pero crucial para 100 puntos
      })
    }
  }
  
  // Calcular puntuación total ponderada
  let totalScore = 0
  criteriaScores.forEach((criteriaScore, index) => {
    const peso = challenge.criterios[index].peso
    totalScore += criteriaScore.score * peso
  })
  
  // Agregar bonuses (máximo escalado por dificultad)
  const maxBonus = Math.max(8, 20 - challenge.dificultad * 2) // 8-16 puntos máximo
  const totalBonus = Math.min(maxBonus, bonuses.reduce((sum, bonus) => sum + bonus.value, 0))
  totalScore = totalScore + totalBonus
  
  // Aplicar curva de dificultad más agresiva
  // Dificultad 2-3: Multiplicador 0.95-0.90 (relativamente fácil)
  // Dificultad 4-5: Multiplicador 0.85-0.80 (moderado)
  // Dificultad 6-7: Multiplicador 0.75-0.70 (muy difícil)
  const baseDifficultyMultiplier = Math.max(0.70, 1.0 - (challenge.dificultad - 2) * 0.05)
  
  // Curva adicional para scores altos (hace 90+ extremadamente difícil)
  let finalMultiplier = baseDifficultyMultiplier
  if (totalScore > 85) {
    const highScorePenalty = Math.min(0.15, (totalScore - 85) * 0.01)
    finalMultiplier = Math.max(0.60, baseDifficultyMultiplier - highScorePenalty)
  }
  
  totalScore = totalScore * finalMultiplier
  
  // Aplicar curva final para hacer 100 puntos casi imposible
  if (totalScore > 95) {
    const excess = totalScore - 95
    const curvedExcess = 5 * (1 - Math.exp(-excess / 3)) // Asintótica hacia 100
    totalScore = 95 + curvedExcess
  }
  
  // Integrar el modificador de dificultad dinámico del balance system
  const gameStore = (window as any).useGameStore?.getState?.()
  if (gameStore?.difficultyModifier) {
    totalScore = totalScore * gameStore.difficultyModifier
  }
  
  totalScore = Math.max(0, Math.min(100, totalScore))
  
  return {
    totalScore,
    criteriaScores,
    bonuses
  }
}

export const getDifficultyInfo = (challenge: Challenge): {
  level: string
  description: string
  color: string
  scoreThresholds: {
    perfect: number
    excellent: number
    good: number
  }
} => {
  const difficulty = challenge.dificultad
  
  if (difficulty <= 2) {
    return {
      level: 'Principiante',
      description: 'Un desafío accesible para comenzar tu journey',
      color: '#10B981',
      scoreThresholds: { perfect: 85, excellent: 75, good: 60 }
    }
  } else if (difficulty <= 3) {
    return {
      level: 'Intermedio',
      description: 'Requiere atención a los detalles y buena colección',
      color: '#3B82F6',
      scoreThresholds: { perfect: 80, excellent: 70, good: 55 }
    }
  } else if (difficulty <= 4) {
    return {
      level: 'Avanzado',
      description: 'Un verdadero test de tu maestría en el styling',
      color: '#A855F7',
      scoreThresholds: { perfect: 75, excellent: 65, good: 50 }
    }
  } else if (difficulty <= 5) {
    return {
      level: 'Experto',
      description: 'Solo para las fashionistas más dedicadas',
      color: '#F59E0B',
      scoreThresholds: { perfect: 70, excellent: 60, good: 45 }
    }
  } else {
    return {
      level: 'Maestro',
      description: 'El desafío definitivo - 100 puntos es casi imposible',
      color: '#DC2626',
      scoreThresholds: { perfect: 65, excellent: 55, good: 40 }
    }
  }
}

export const getScoreRating = (score: number): {
  rating: string
  color: string
  stars: number
} => {
  if (score >= 95) { // Extremadamente difícil - casi imposible
    return { rating: 'Legendario', color: '#FFD700', stars: 5 }
  } else if (score >= 85) { // Muy difícil obtener perfecto
    return { rating: 'Perfecto', color: '#F59E0B', stars: 5 }
  } else if (score >= 75) { // Difícil obtener excelente
    return { rating: 'Excelente', color: '#A855F7', stars: 4 }
  } else if (score >= 65) { // Moderado obtener muy bueno
    return { rating: 'Muy Bueno', color: '#3B82F6', stars: 3 }
  } else if (score >= 50) { // Accesible obtener bueno
    return { rating: 'Bueno', color: '#10B981', stars: 2 }
  } else {
    return { rating: 'Regular', color: '#9CA3AF', stars: 1 }
  }
}

export const generateAIOpponentScore = (challenge: Challenge, playerScore: number): number => {
  // Calcular score base del oponente basado en sus stats y dificultad
  const baseStats = challenge.oponenteIA.stats
  const totalStats = Object.values(baseStats).reduce((a, b) => a + b, 0)
  
  // Normalizar basado en la dificultad del desafío
  // Oponentes más difíciles tienen stats más altos y mejor performance
  const statMultiplier = 0.8 + (challenge.dificultad - 2) * 0.1 // 0.8 a 1.3
  let opponentScore = (totalStats / 1800) * 100 * statMultiplier
  
  // Bonus por dificultad del desafío (oponentes más difíciles son más competentes)
  const difficultyBonus = (challenge.dificultad - 2) * 8 // 0 a 40 puntos
  opponentScore += difficultyBonus
  
  // Variabilidad controlada (menos aleatoriedad en desafíos difíciles)
  const randomRange = Math.max(5, 15 - challenge.dificultad * 1.5) // ±5 a ±12
  const randomVariation = (Math.random() - 0.5) * randomRange
  opponentScore += randomVariation
  
  // Los oponentes difíciles tienen un "floor" más alto
  const minimumScore = Math.max(30, 20 + challenge.dificultad * 8) // 36 a 76 mínimo
  opponentScore = Math.max(minimumScore, opponentScore)
  
  // Ajuste dinámico más sutil para mantener competitividad
  const scoreDifference = playerScore - opponentScore
  
  // Si el jugador está muy por encima, el oponente mejora ligeramente
  if (scoreDifference > 25) {
    opponentScore += scoreDifference * 0.15
  }
  // Si el jugador está muy por debajo, el oponente baja ligeramente
  else if (scoreDifference < -25) {
    opponentScore += scoreDifference * 0.1
  }
  
  // En desafíos muy difíciles (6-7), los oponentes pueden ser excepcionalmente buenos
  if (challenge.dificultad >= 6) {
    const expertBonus = Math.random() * 10 // 0-10 puntos adicionales aleatorios
    opponentScore += expertBonus
    
    // Pequeña posibilidad de oponente "perfecto"
    if (Math.random() < 0.05) { // 5% chance
      opponentScore = Math.max(opponentScore, 92 + Math.random() * 7) // 92-99 puntos
    }
  }
  
  // Integrar el modificador de dificultad dinámico del balance system
  const gameStore = (window as any).useGameStore?.getState?.()
  if (gameStore?.difficultyModifier) {
    // Los oponentes también se ven afectados por el balance dinámico
    opponentScore = opponentScore * gameStore.difficultyModifier
  }
  
  // Asegurar que esté en rango válido
  return Math.max(0, Math.min(100, opponentScore))
}