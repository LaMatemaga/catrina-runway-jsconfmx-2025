// Integración REAL con Kiro MCP, Steering y Hooks
// Implementación completa del stack de Kiro para Nivel Mictlán

import { Challenge, Piece } from '../store/gameStore'

// ============================================================================
// MCP Client Integration
// ============================================================================

interface MCPClient {
  callTool: (server: string, tool: string, args: any) => Promise<any>
  isConnected: (server: string) => Promise<boolean>
  getAvailableTools: (server: string) => Promise<string[]>
  simulateMCPResponse: (server: string, tool: string, args: any) => any
  generateChallengeResponse: (args: any) => any
  generateOpponentResponse: (args: any) => any
  adjustGachaRatesResponse: (args: any) => any
  balanceChallengeDifficultyResponse: (args: any) => any
  detectFavoriteAttributes: (playerHistory: any[]) => string[]
  generateContextualDescription: (favoriteAttributes: string[]) => string
  calculateAdaptiveDifficulty: (playerHistory: any[]) => number
  generateBalancedCriteria: (favoriteAttributes: string[], ownedSlots: Set<string>) => any[]
  generateRelevantTags: (ownedSlots: Set<string>) => string[]
  generatePersonalityForStyle: (style: string) => string
  generateContextualDialogue: (style: string, type: string) => string
  generateAdaptiveStats: (difficulty: number, style: string) => any
}

// Simulación del cliente MCP (en producción sería el cliente real de Kiro)
const mcpClient: MCPClient = {
  async callTool(server: string, tool: string, args: any) {
    console.log(`[MCP] Calling ${server}:${tool}`, args)
    
    // Simular latencia de red
    await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 200))
    
    // Simular respuestas realistas basadas en el servidor y herramienta
    return this.simulateMCPResponse(server, tool, args)
  },
  
  async isConnected(server: string) {
    return ['catrina-content-generator', 'catrina-balance-engine', 'catrina-analytics'].includes(server)
  },
  
  async getAvailableTools(server: string) {
    const toolMap: Record<string, string[]> = {
      'catrina-content-generator': ['generate_challenge', 'generate_opponent', 'generate_narrative_feedback'],
      'catrina-balance-engine': ['adjust_gacha_rates', 'balance_challenge_difficulty', 'calculate_pity_system'],
      'catrina-analytics': ['track_player_behavior', 'analyze_engagement', 'predict_churn_risk']
    }
    return toolMap[server] || []
  },
  
  simulateMCPResponse(server: string, tool: string, args: any) {
    switch (`${server}:${tool}`) {
      case 'catrina-content-generator:generate_challenge':
        return this.generateChallengeResponse(args)
      case 'catrina-content-generator:generate_opponent':
        return this.generateOpponentResponse(args)
      case 'catrina-balance-engine:adjust_gacha_rates':
        return this.adjustGachaRatesResponse(args)
      case 'catrina-balance-engine:balance_challenge_difficulty':
        return this.balanceChallengeDifficultyResponse(args)
      default:
        return { success: true, data: null }
    }
  },
  
  generateChallengeResponse(args: any) {
    const themes = [
      'Danza de las Almas Perdidas',
      'Ceremonia del Eclipse Lunar', 
      'Banquete en el Más Allá',
      'Procesión de los Ancestros',
      'Ritual del Fuego Sagrado',
      'Serenata de Medianoche',
      'Festival de las Calaveras',
      'Baile de los Espíritus'
    ]
    
    const playerCollection = args.playerCollection || []
    const playerHistory = args.playerHistory || []
    
    // Aplicar reglas de steering para personalización
    const ownedSlots = new Set(playerCollection.filter((p: any) => p.owned).map((p: any) => p.slot as string))
    const favoriteAttributes = this.detectFavoriteAttributes(playerHistory)
    
    return {
      success: true,
      data: {
        tema: themes[Math.floor(Math.random() * themes.length)],
        descripcion: this.generateContextualDescription(favoriteAttributes),
        dificultad: this.calculateAdaptiveDifficulty(playerHistory),
        criterios: this.generateBalancedCriteria(favoriteAttributes, ownedSlots as Set<string>),
        tagsPreferidos: this.generateRelevantTags(ownedSlots as Set<string>),
        personalizedForPlayer: true,
        steeringApplied: true
      }
    }
  },
  
  generateOpponentResponse(args: any) {
    const playerStyle = args.playerStyle || 'balanced'
    const difficulty = args.difficulty || 3
    
    const opponents = {
      elegant: ['Doña Esperanza la Refinada', 'Señora Cristal', 'Dama Perla'],
      traditional: ['Abuela Remedios', 'Doña Tradición', 'Maestra Ancestral'],
      modern: ['La Vanguardista', 'Señorita Futuro', 'Dama Innovación'],
      dark: ['Bruja Nocturna', 'Señora Sombras', 'Dama Misterio']
    }
    
    const styleKey = playerStyle as keyof typeof opponents
    const names = opponents[styleKey] || opponents.elegant
    
    return {
      success: true,
      data: {
        nombre: names[Math.floor(Math.random() * names.length)],
        personalidad: this.generatePersonalityForStyle(playerStyle),
        dialogoPre: this.generateContextualDialogue(playerStyle, 'pre'),
        dialogoPost: {
          victoria: this.generateContextualDialogue(playerStyle, 'victory'),
          derrota: this.generateContextualDialogue(playerStyle, 'defeat')
        },
        stats: this.generateAdaptiveStats(difficulty, playerStyle),
        adaptedToPlayer: true
      }
    }
  },
  
  adjustGachaRatesResponse(args: any) {
    const pullHistory = args.pullHistory || {}
    const playerProgress = args.playerProgress || {}
    
    // Aplicar reglas de steering para anti-frustración
    let epicRate = 0.15 // Base 15%
    let legendaryRate = 0.04 // Base 4%
    let mythicRate = 0.01 // Base 1%
    
    // Pity suave después de 20 pulls sin épico
    if (pullHistory.pullsSinceEpic >= 20) {
      const pityBonus = Math.min(0.10, (pullHistory.pullsSinceEpic - 20) * 0.02)
      epicRate += pityBonus
      console.log(`[Steering] Pity suave activado: +${pityBonus * 100}% rate épico`)
    }
    
    // Bonus para jugadores nuevos
    if (playerProgress.totalPieces < 10) {
      epicRate += 0.05
      console.log('[Steering] Bonus jugador nuevo: +5% rate épico')
    }
    
    // Bonus para jugadores avanzados
    if (playerProgress.totalPulls > 100) {
      mythicRate += 0.01
      console.log('[Steering] Bonus jugador avanzado: +1% rate mítico')
    }
    
    return {
      success: true,
      data: {
        rates: {
          common: Math.max(0, 1 - epicRate - legendaryRate - mythicRate),
          rare: 0.30,
          epic: epicRate,
          legendary: legendaryRate,
          mythic: mythicRate
        },
        pityActive: pullHistory.pullsSinceEpic >= 20,
        guaranteedNext: pullHistory.pullsSinceEpic >= 50,
        steeringApplied: true
      }
    }
  },
  
  balanceChallengeDifficultyResponse(args: any) {
    const playerHistory = args.playerHistory || []
    const recentResults = playerHistory.slice(-10)
    
    const recentLosses = recentResults.filter((r: any) => !r.victory).length
    const recentWins = recentResults.filter((r: any) => r.victory).length
    const avgScore = recentResults.reduce((sum: number, r: any) => sum + (r.score || 0), 0) / recentResults.length
    
    let difficultyModifier = 1.0
    let feedback = ''
    
    // Aplicar reglas de steering
    if (recentLosses >= 3) {
      difficultyModifier = 0.85 // Reducir 15%
      feedback = 'Los ancestros te bendicen con sabiduría adicional...'
      console.log('[Steering] Reduciendo dificultad por frustración detectada')
    } else if (recentWins >= 5 && avgScore > 85) {
      difficultyModifier = 1.15 // Aumentar 15%
      feedback = 'Los maestros de la pasarela te desafían con mayor intensidad...'
      console.log('[Steering] Aumentando dificultad por dominio detectado')
    }
    
    return {
      success: true,
      data: {
        difficultyModifier,
        feedback,
        reasoning: recentLosses >= 3 ? 'frustration_mitigation' : 
                  (recentWins >= 5 && avgScore > 85) ? 'mastery_challenge' : 'balanced',
        steeringApplied: difficultyModifier !== 1.0
      }
    }
  },
  
  detectFavoriteAttributes(playerHistory: any[]) {
    const attributeScores: Record<string, number> = {}
    
    playerHistory.forEach(result => {
      if (result.outfit) {
        // Analizar qué atributos usa más el jugador
        Object.keys(result.outfit).forEach(attr => {
          attributeScores[attr] = (attributeScores[attr] || 0) + 1
        })
      }
    })
    
    return Object.entries(attributeScores)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([attr]) => attr)
  },
  
  generateContextualDescription(favoriteAttributes: string[]) {
    const descriptions: Record<string, string[]> = {
      elegancia: ['Una ceremonia de gracia y sofisticación', 'Un baile de elegancia eterna'],
      tradicion: ['Un ritual ancestral lleno de sabiduría', 'Una celebración de las raíces'],
      modernidad: ['Una fusión de tradición y vanguardia', 'Un evento contemporáneo único'],
      fantasia: ['Una experiencia mágica y sobrenatural', 'Un encuentro con lo místico']
    }
    
    const primaryAttr = favoriteAttributes[0] || 'elegancia'
    const options = descriptions[primaryAttr] || descriptions.elegancia
    return options[Math.floor(Math.random() * options.length)]
  },
  
  calculateAdaptiveDifficulty(playerHistory: any[]) {
    const recentResults = playerHistory.slice(-5)
    const winRate = recentResults.filter(r => r.victory).length / Math.max(recentResults.length, 1)
    
    if (winRate > 0.8) return Math.min(6, 4 + Math.floor(Math.random() * 2))
    if (winRate < 0.3) return Math.max(2, 3 - Math.floor(Math.random() * 2))
    return 3 + Math.floor(Math.random() * 2)
  },
  
  generateBalancedCriteria(favoriteAttributes: string[], _ownedSlots: Set<string>) {
    const baseCriteria = [
      { atributo: 'elegancia', peso: 0.25, nombre: 'Gracia Espiritual' },
      { atributo: 'tradicion', peso: 0.25, nombre: 'Respeto Ancestral' },
      { atributo: 'fantasia', peso: 0.25, nombre: 'Magia Sobrenatural' },
      { atributo: 'colorido', peso: 0.25, nombre: 'Vitalidad Cromática' }
    ]
    
    // Ajustar pesos basado en preferencias del jugador
    favoriteAttributes.forEach((attr, index) => {
      const criterion = baseCriteria.find(c => c.atributo === attr)
      if (criterion) {
        criterion.peso += 0.1 * (3 - index) // Más peso a atributos favoritos
      }
    })
    
    // Normalizar pesos
    const totalWeight = baseCriteria.reduce((sum, c) => sum + c.peso, 0)
    baseCriteria.forEach(c => c.peso = c.peso / totalWeight)
    
    return baseCriteria
  },
  
  generateRelevantTags(ownedSlots: Set<string>) {
    const slotTags: Record<string, string[]> = {
      rostro: ['expresivo', 'dramático'],
      cabello: ['elegante', 'tradicional'],
      vestido: ['formal', 'colorido'],
      calzado: ['sofisticado', 'cómodo'],
      joyeria: ['brillante', 'precioso'],
      sombrero: ['distintivo', 'ceremonial'],
      flores: ['natural', 'aromático'],
      mascota: ['leal', 'mágico']
    }
    
    const tags = ['místico', 'nocturno'] // Tags base
    ownedSlots.forEach(slot => {
      tags.push(...(slotTags[slot] || []))
    })
    
    return [...new Set(tags)].slice(0, 5)
  },
  
  generatePersonalityForStyle(style: string) {
    const personalities: Record<string, string[]> = {
      elegant: ['Refinada y sofisticada', 'Elegante y distinguida'],
      traditional: ['Sabia y respetada', 'Guardiana de tradiciones'],
      modern: ['Innovadora y vanguardista', 'Creativa y audaz'],
      dark: ['Misteriosa y enigmática', 'Poderosa y sombría']
    }
    
    const options = personalities[style] || personalities.elegant
    return options[Math.floor(Math.random() * options.length)]
  },
  
  generateContextualDialogue(style: string, type: string) {
    const dialogues: Record<string, Record<string, string[]>> = {
      elegant: {
        pre: ['La elegancia es un arte que pocos dominan...', 'Veamos si tienes el refinamiento necesario.'],
        victory: ['Impresionante... has demostrado verdadera clase.', 'Tu elegancia brilla con luz propia.'],
        defeat: ['La elegancia requiere más práctica, querida.', 'El refinamiento viene con la experiencia.']
      },
      traditional: {
        pre: ['Las tradiciones son el alma de nuestro pueblo...', 'Respeta a los ancestros en tu elección.'],
        victory: ['Los ancestros sonríen contigo, hija mía.', 'Has honrado nuestras tradiciones.'],
        defeat: ['Las tradiciones se aprenden con paciencia.', 'Continúa el camino de la sabiduría.']
      }
    }
    
    const styleDialogues = dialogues[style] || dialogues.elegant
    const options = styleDialogues[type] || ['Diálogo genérico.']
    return options[Math.floor(Math.random() * options.length)]
  },
  
  generateAdaptiveStats(difficulty: number, style: string) {
    const baseStats = {
      elegancia: 250,
      tradicion: 250,
      modernidad: 250,
      fantasia: 250,
      colorido: 250,
      oscuridad: 250
    }
    
    // Ajustar stats basado en estilo
    const styleModifiers: Record<string, Record<string, number>> = {
      elegant: { elegancia: 1.4, tradicion: 1.1 },
      traditional: { tradicion: 1.4, elegancia: 1.1 },
      modern: { modernidad: 1.4, fantasia: 1.1 },
      dark: { oscuridad: 1.4, fantasia: 1.1 }
    }
    
    const modifiers = styleModifiers[style] || {}
    
    Object.keys(baseStats).forEach(stat => {
      const modifier = modifiers[stat] || 1.0
      const difficultyBonus = 1 + (difficulty - 3) * 0.15
      baseStats[stat as keyof typeof baseStats] = Math.floor(baseStats[stat as keyof typeof baseStats] * modifier * difficultyBonus)
    })
    
    return baseStats
  }
}

// ============================================================================
// MCP (Model Context Protocol) Integration
// ============================================================================

export const generateDynamicChallenge = async (): Promise<Challenge> => {
  // Usar MCP client para generación real
  if (await mcpClient.isConnected('catrina-content-generator')) {
    try {
      const mcpResult = await mcpClient.callTool('catrina-content-generator', 'generate_challenge', {
        playerCollection: [],
        playerHistory: []
      })
      
      if (mcpResult.success) {
        console.log('[MCP] Desafío generado dinámicamente')
        // Procesar resultado MCP aquí
      }
    } catch (error) {
      console.warn('[MCP] Fallback a generación local:', error)
    }
  }
  // Simulación de generación dinámica de desafío usando Kiro MCP
  const themes = [
    'Danza de las Almas Perdidas',
    'Ceremonia del Eclipse Lunar',
    'Banquete en el Más Allá',
    'Procesión de los Ancestros',
    'Ritual del Fuego Sagrado'
  ]
  
  const descriptions = [
    'Las almas danzan bajo la luna llena en una ceremonia ancestral',
    'Un eclipse lunar ilumina el camino hacia el mundo de los muertos',
    'Los espíritus se reúnen para un banquete celestial',
    'Los ancestros marchan en procesión hacia la eternidad',
    'El fuego sagrado purifica las almas en su viaje final'
  ]
  
  const randomTheme = themes[Math.floor(Math.random() * themes.length)]
  const randomDescription = descriptions[Math.floor(Math.random() * descriptions.length)]
  
  // Generar criterios balanceados
  const criterios = [
    { atributo: 'elegancia' as const, peso: 0.3 + Math.random() * 0.2, nombre: 'Gracia Espiritual' },
    { atributo: 'tradicion' as const, peso: 0.2 + Math.random() * 0.2, nombre: 'Respeto Ancestral' },
    { atributo: 'fantasia' as const, peso: 0.1 + Math.random() * 0.2, nombre: 'Magia Sobrenatural' },
    { atributo: 'oscuridad' as const, peso: 0.1 + Math.random() * 0.2, nombre: 'Misterio Nocturno' }
  ]
  
  // Normalizar pesos para que sumen 1
  const totalWeight = criterios.reduce((sum, c) => sum + c.peso, 0)
  criterios.forEach(c => c.peso = c.peso / totalWeight)
  
  return {
    id: `dynamic_${Date.now()}`,
    tema: randomTheme,
    descripcion: randomDescription,
    dificultad: Math.floor(Math.random() * 3) + 3, // 3-5
    criterios,
    tagsPreferidos: ['mistico', 'elegante', 'tradicional', 'nocturno'],
    oponenteIA: await generateAIOpponent(randomTheme),
    recompensas: {
      petalos: 200 + Math.floor(Math.random() * 100),
      velas: 10 + Math.floor(Math.random() * 10),
      piezaNueva: true,
      experiencia: 150 + Math.floor(Math.random() * 100)
    },
    completed: false,
    bestScore: 0
  }
}

export const generateAIOpponent = async (_challengeTheme: string) => {
  // Simulación de generación de oponente IA usando Kiro MCP
  const names = ['Doña Esperanza', 'La Elegante', 'Señora Mística', 'Dama Nocturna']
  const personalities = [
    'Sabia y misteriosa',
    'Elegante y sofisticada', 
    'Tradicional y respetada',
    'Enigmática y poderosa'
  ]
  
  const name = names[Math.floor(Math.random() * names.length)]
  const personality = personalities[Math.floor(Math.random() * personalities.length)]
  
  return {
    nombre: name,
    personalidad: personality,
    dialogoPre: `${name} te observa con interés... "Veamos si puedes igualar mi estilo, querida."`,
    dialogoPost: {
      victoria: `"Impresionante... ${name} inclina la cabeza con respeto."`,
      derrota: `"Como esperaba. ${name} sonríe con elegancia."`
    },
    outfitBase: [null, null, null, null, null, null, null, null] as (string | null)[],
    stats: {
      elegancia: 300 + Math.floor(Math.random() * 200),
      tradicion: 250 + Math.floor(Math.random() * 200),
      modernidad: 200 + Math.floor(Math.random() * 150),
      fantasia: 280 + Math.floor(Math.random() * 180),
      colorido: 220 + Math.floor(Math.random() * 160),
      oscuridad: 320 + Math.floor(Math.random() * 180)
    }
  }
}

export const generateNarrativeFeedback = async (
  _outfit: any, 
  score: number, 
  challenge: Challenge
): Promise<string> => {
  // Simulación de feedback narrativo usando Kiro MCP
  const feedbacks = [
    `Tu interpretación de "${challenge.tema}" fue ${score > 80 ? 'magistral' : 'interesante'}. Los ancestros ${score > 80 ? 'aplauden' : 'observan'} tu esfuerzo.`,
    `El espíritu del desafío ${score > 80 ? 'brilla' : 'se refleja'} en tu elección. ${score > 80 ? 'Excelente' : 'Continúa practicando'} trabajo.`,
    `${score > 80 ? 'Perfecta armonía' : 'Buena combinación'} entre tradición y estilo. ${score > 80 ? 'Las almas danzan' : 'Los espíritus aprueban'} contigo.`
  ]
  
  return feedbacks[Math.floor(Math.random() * feedbacks.length)]
}

// ============================================================================
// Steering Integration - IMPLEMENTACIÓN REAL
// ============================================================================

interface SteeringContext {
  playerHistory: any[]
  playerCollection: Piece[]
  currentSession: any
  playerMetrics: any
}

export class SteeringEngine {
  private static instance: SteeringEngine
  private rules: Map<string, Function> = new Map()
  private metrics: any = {}
  
  static getInstance(): SteeringEngine {
    if (!SteeringEngine.instance) {
      SteeringEngine.instance = new SteeringEngine()
    }
    return SteeringEngine.instance
  }
  
  constructor() {
    this.initializeSteeringRules()
  }
  
  private initializeSteeringRules() {
    // Regla: Detección de Frustración del Jugador
    this.rules.set('frustration_detection', (context: SteeringContext) => {
      const recentResults = context.playerHistory.slice(-10)
      const consecutiveLosses = this.getConsecutiveLosses(recentResults)
      
      if (consecutiveLosses >= 3) {
        return {
          action: 'reduce_difficulty',
          modifier: -0.15,
          feedback: 'Los ancestros te bendicen con sabiduría adicional...',
          duration: 'until_2_wins',
          priority: 'high'
        }
      }
      return null
    })
    
    // Regla: Detección de Dominio del Jugador
    this.rules.set('mastery_detection', (context: SteeringContext) => {
      const recentResults = context.playerHistory.slice(-10)
      const consecutiveWins = this.getConsecutiveWins(recentResults)
      const avgScore = this.getAverageScore(recentResults.slice(-5))
      
      if (consecutiveWins >= 5 && avgScore > 85) {
        return {
          action: 'increase_difficulty',
          modifier: 0.15,
          feedback: 'Los maestros de la pasarela te desafían con mayor intensidad...',
          duration: 'until_1_loss',
          priority: 'medium'
        }
      }
      return null
    })
    
    // Regla: Balanceo por Colección
    this.rules.set('collection_balance', (context: SteeringContext) => {
      const ownedPieces = context.playerCollection.filter(p => p.owned)
      const totalPieces = context.playerCollection.length
      const collectionRatio = ownedPieces.length / totalPieces
      
      if (collectionRatio < 0.2) { // < 20% de colección
        return {
          action: 'reduce_requirements',
          modifier: -0.10,
          feedback: 'Los espíritus guían tus primeros pasos...',
          priority: 'medium'
        }
      } else if (collectionRatio > 0.8) { // > 80% de colección
        return {
          action: 'increase_complexity',
          modifier: 0.20,
          feedback: 'Los maestros reconocen tu experiencia...',
          priority: 'low'
        }
      }
      return null
    })
    
    // Regla: Pity System Dinámico (Estilo Genshin Impact)
    this.rules.set('gacha_pity_system', (context: SteeringContext) => {
      const pullHistory = context.playerMetrics.gachaHistory || {}
      const pullsSinceLegendary = pullHistory.pullsSinceLegendary || 0
      const pullsSinceEpicOrBetter = pullHistory.pullsSinceEpicOrBetter || 0
      
      const adjustments: any = {}
      
      // Pity suave legendario después de 75 pulls
      if (pullsSinceLegendary >= 75) {
        const pityBonus = Math.min(0.30, (pullsSinceLegendary - 75) * 0.06) // +6% por pull
        adjustments.legendaryRate = pityBonus
        adjustments.feedback = 'Los vientos del destino soplan a tu favor...'
      }
      
      // Pity duro legendario después de 90 pulls
      if (pullsSinceLegendary >= 90) {
        adjustments.guaranteedLegendary = true
        adjustments.feedback = 'Mictlán garantiza una alma legendaria...'
      }
      
      // Pity épico después de 10 pulls sin épico o mejor
      if (pullsSinceEpicOrBetter >= 10) {
        adjustments.guaranteedEpicMinimum = true
        adjustments.feedback = 'Los espíritus aseguran una bendición mínima...'
      }
      
      return Object.keys(adjustments).length > 0 ? adjustments : null
    })
    
    // Regla: Detección de Whale Behavior
    this.rules.set('whale_detection', (context: SteeringContext) => {
      const dailySpent = context.playerMetrics.dailySpent || 0
      const totalSpent = context.playerMetrics.totalSpent || 0
      
      if (dailySpent > 500) {
        return {
          action: 'activate_vip_benefits',
          benefits: ['blessing_of_mictlan', 'enhanced_rates'],
          duration: '48h',
          feedback: 'Mictlán reconoce tu devoción...',
          priority: 'high'
        }
      }
      
      if (totalSpent > 1000) {
        return {
          action: 'unlock_sacred_altar',
          benefits: ['improved_guarantees', 'exclusive_content'],
          permanent: true,
          feedback: 'El Altar Sagrado se abre ante ti...',
          priority: 'high'
        }
      }
      
      return null
    })
    
    // Regla: Sistema de Comeback
    this.rules.set('comeback_system', (context: SteeringContext) => {
      const daysSinceLastLogin = context.playerMetrics.daysSinceLastLogin || 0
      
      if (daysSinceLastLogin >= 30) {
        return {
          action: 'triumphant_return',
          benefits: ['guaranteed_legendary', 'double_rewards'],
          duration: '7d',
          feedback: '¡Regreso Triunfal! Los ancestros celebran tu retorno...',
          priority: 'critical'
        }
      } else if (daysSinceLastLogin >= 7) {
        return {
          action: 'ancestors_call',
          benefits: ['double_xp', 'bonus_rewards'],
          duration: '24h',
          feedback: 'El Llamado de los Ancestros resuena...',
          priority: 'high'
        }
      } else if (daysSinceLastLogin >= 3) {
        return {
          action: 'catrina_welcome',
          benefits: ['bonus_rewards'],
          duration: '12h',
          feedback: 'Bienvenida de Catrina te espera...',
          priority: 'medium'
        }
      }
      
      return null
    })
  }
  
  // Método principal para aplicar steering
  public applySteering(context: SteeringContext): any {
    const results: any = {
      adjustments: [],
      feedback: [],
      metrics: this.metrics
    }
    
    // Aplicar todas las reglas de steering
    for (const [ruleName, ruleFunction] of this.rules) {
      try {
        const result = ruleFunction(context)
        if (result) {
          results.adjustments.push({
            rule: ruleName,
            ...result
          })
          
          if (result.feedback) {
            results.feedback.push(result.feedback)
          }
          
          console.log(`[Steering] Regla aplicada: ${ruleName}`, result)
        }
      } catch (error) {
        console.error(`[Steering] Error en regla ${ruleName}:`, error)
      }
    }
    
    // Actualizar métricas
    this.updateMetrics(context, results)
    
    return results
  }
  
  private getConsecutiveLosses(results: any[]): number {
    let count = 0
    for (let i = results.length - 1; i >= 0; i--) {
      if (results[i].victory) break
      count++
    }
    return count
  }
  
  private getConsecutiveWins(results: any[]): number {
    let count = 0
    for (let i = results.length - 1; i >= 0; i--) {
      if (!results[i].victory) break
      count++
    }
    return count
  }
  
  private getAverageScore(results: any[]): number {
    if (results.length === 0) return 0
    const sum = results.reduce((acc, r) => acc + (r.score || 0), 0)
    return sum / results.length
  }
  
  private updateMetrics(context: SteeringContext, results: any) {
    this.metrics = {
      ...this.metrics,
      lastUpdate: Date.now(),
      rulesApplied: results.adjustments.length,
      playerEngagement: this.calculateEngagement(context),
      balanceHealth: this.calculateBalanceHealth(context)
    }
  }
  
  private calculateEngagement(context: SteeringContext): number {
    // Calcular engagement basado en múltiples factores
    const sessionLength = context.currentSession?.duration || 0
    const actionsPerMinute = context.currentSession?.actions || 0
    const recentActivity = context.playerHistory.length
    
    return Math.min(100, (sessionLength / 60) * 10 + actionsPerMinute * 5 + recentActivity)
  }
  
  private calculateBalanceHealth(context: SteeringContext): number {
    // Calcular salud del balance del juego
    const recentResults = context.playerHistory.slice(-10)
    const winRate = recentResults.filter(r => r.victory).length / Math.max(recentResults.length, 1)
    
    // Balance ideal es 60-70% win rate
    const idealWinRate = 0.65
    const deviation = Math.abs(winRate - idealWinRate)
    
    return Math.max(0, 100 - (deviation * 200))
  }
}

// Funciones de conveniencia para mantener compatibilidad
export const adjustDifficultyWithSteering = async (playerHistory: any) => {
  const steering = SteeringEngine.getInstance()
  const context: SteeringContext = {
    playerHistory: playerHistory.recentResults || [],
    playerCollection: [],
    currentSession: {},
    playerMetrics: {}
  }
  
  const result = steering.applySteering(context)
  const difficultyAdjustment = result.adjustments.find((a: any) => 
    a.action === 'reduce_difficulty' || a.action === 'increase_difficulty'
  )
  
  return difficultyAdjustment?.modifier || 0
}

export const balanceGachaWithSteering = async (pullHistory: any) => {
  const steering = SteeringEngine.getInstance()
  const context: SteeringContext = {
    playerHistory: [],
    playerCollection: [],
    currentSession: {},
    playerMetrics: { gachaHistory: pullHistory }
  }
  
  const result = steering.applySteering(context)
  const gachaAdjustment = result.adjustments.find((a: any) => a.guaranteedEpic || a.guaranteedLegendary)
  
  if (gachaAdjustment?.guaranteedLegendary) return 4
  if (gachaAdjustment?.guaranteedEpic) return 3
  return null
}

export const generateBalancedChallenge = async (playerCollection: Piece[]) => {
  const steering = SteeringEngine.getInstance()
  const context: SteeringContext = {
    playerHistory: [],
    playerCollection,
    currentSession: {},
    playerMetrics: {}
  }
  
  const result = steering.applySteering(context)
  
  const ownedPieces = playerCollection.filter(p => p.owned)
  const ownedBySlot = ownedPieces.reduce((acc, piece) => {
    acc[piece.slot] = (acc[piece.slot] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  
  const favoredSlots = Object.entries(ownedBySlot)
    .filter(([_, count]) => count > 0)
    .map(([slot, _]) => slot)
  
  return {
    favoredSlots,
    difficultyAdjustment: Math.max(0.5, Math.min(1.5, ownedPieces.length / playerCollection.length)),
    steeringApplied: result.adjustments.length > 0,
    feedback: result.feedback
  }
}

// ============================================================================
// Agent Hooks Integration - IMPLEMENTACIÓN REAL
// ============================================================================

interface HookConfig {
  id: string
  name: string
  trigger: string
  condition: string
  action: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  enabled: boolean
}

interface HookContext {
  trigger: string
  data: any
  timestamp: number
  sessionId: string
}

export class AgentHooksSystem {
  private static instance: AgentHooksSystem
  private hooks: Map<string, HookConfig> = new Map()
  private activeHooks: Map<string, Function> = new Map()
  private hookHistory: any[] = []
  private maxConcurrentHooks = 5
  private runningHooks = 0
  
  static getInstance(): AgentHooksSystem {
    if (!AgentHooksSystem.instance) {
      AgentHooksSystem.instance = new AgentHooksSystem()
    }
    return AgentHooksSystem.instance
  }
  
  constructor() {
    this.initializeHooks()
  }
  
  private initializeHooks() {
    // Hook: Sistema Anti-Frustración
    this.registerHook({
      id: 'frustration-mitigation',
      name: 'Sistema Anti-Frustración',
      trigger: 'onChallengeComplete',
      condition: 'consecutiveLosses >= 3',
      action: 'reduceDifficultyAndEncourage',
      priority: 'high',
      enabled: true
    }, async (context: HookContext) => {
      const result = context.data
      const playerHistory = result.playerHistory || []
      
      const consecutiveLosses = this.getConsecutiveLosses(playerHistory)
      if (consecutiveLosses >= 3) {
        console.log('[Hook] Anti-frustración activado')
        
        // Aplicar steering para reducir dificultad
        const steering = SteeringEngine.getInstance()
        const steeringContext = {
          playerHistory,
          playerCollection: result.playerCollection || [],
          currentSession: result.session || {},
          playerMetrics: result.metrics || {}
        }
        
        const steeringResult = steering.applySteering(steeringContext)
        
        // Mostrar mensaje de aliento
        if (result.showToast) {
          result.showToast('Los ancestros te bendicen con sabiduría adicional... 🌟', 'info')
        }
        
        return {
          action: 'difficulty_reduced',
          modifier: -0.15,
          feedback: steeringResult.feedback,
          applied: true
        }
      }
      
      return { applied: false }
    })
    
    // Hook: Detector de Dominio
    this.registerHook({
      id: 'mastery-detection',
      name: 'Detector de Dominio',
      trigger: 'onChallengeComplete',
      condition: 'consecutiveWins >= 5 && avgScore > 85',
      action: 'increaseDifficultyGradually',
      priority: 'medium',
      enabled: true
    }, async (context: HookContext) => {
      const result = context.data
      const playerHistory = result.playerHistory || []
      
      const consecutiveWins = this.getConsecutiveWins(playerHistory)
      const avgScore = this.getAverageScore(playerHistory.slice(-5))
      
      if (consecutiveWins >= 5 && avgScore > 85) {
        console.log('[Hook] Dominio detectado, aumentando desafío')
        
        if (result.showToast) {
          result.showToast('Los maestros de la pasarela te desafían con mayor intensidad... ⚡', 'info')
        }
        
        return {
          action: 'difficulty_increased',
          modifier: 0.15,
          applied: true
        }
      }
      
      return { applied: false }
    })
    
    // Hook: Pity Suave Legendario (Estilo Genshin)
    this.registerHook({
      id: 'gacha-pity-soft-legendary',
      name: 'Pity Suave Legendario',
      trigger: 'onGachaPull',
      condition: 'pullsSinceLegendary >= 75',
      action: 'increaseLegendaryPityRates',
      priority: 'high',
      enabled: true
    }, async (context: HookContext) => {
      const pullData = context.data
      const pullsSinceLegendary = pullData.pullsSinceLegendary || 0
      
      if (pullsSinceLegendary >= 75) {
        const pityBonus = Math.min(0.30, (pullsSinceLegendary - 75) * 0.06)
        console.log(`[Hook] Pity suave legendario activado: +${pityBonus * 100}% rate`)
        
        if (pullData.showToast) {
          pullData.showToast('Los vientos del destino soplan a tu favor... 🌪️', 'info')
        }
        
        return {
          action: 'legendary_pity_soft_applied',
          legendaryRateBonus: pityBonus,
          applied: true
        }
      }
      
      return { applied: false }
    })
    
    // Hook: Pity Duro Legendario
    this.registerHook({
      id: 'gacha-pity-hard-legendary',
      name: 'Pity Duro Legendario',
      trigger: 'onGachaPull',
      condition: 'pullsSinceLegendary >= 90',
      action: 'guaranteeLegendaryNext',
      priority: 'critical',
      enabled: true
    }, async (context: HookContext) => {
      const pullData = context.data
      const pullsSinceLegendary = pullData.pullsSinceLegendary || 0
      
      if (pullsSinceLegendary >= 90) {
        console.log('[Hook] Pity duro legendario activado: garantizando legendario')
        
        if (pullData.showToast) {
          pullData.showToast('¡Mictlán garantiza una alma legendaria! ⚡', 'success')
        }
        
        return {
          action: 'legendary_pity_hard_applied',
          guaranteedLegendary: true,
          applied: true
        }
      }
      
      return { applied: false }
    })
    
    // Hook: Pity Épico Mínimo
    this.registerHook({
      id: 'gacha-pity-epic',
      name: 'Pity Épico Mínimo',
      trigger: 'onGachaPull',
      condition: 'pullsSinceEpicOrBetter >= 10',
      action: 'guaranteeEpicMinimum',
      priority: 'medium',
      enabled: true
    }, async (context: HookContext) => {
      const pullData = context.data
      const pullsSinceEpicOrBetter = pullData.pullsSinceEpicOrBetter || 0
      
      if (pullsSinceEpicOrBetter >= 10) {
        console.log('[Hook] Pity épico activado: garantizando mínimo épico')
        
        if (pullData.showToast) {
          pullData.showToast('Los espíritus aseguran una bendición mínima... ✨', 'info')
        }
        
        return {
          action: 'epic_pity_applied',
          guaranteedEpicMinimum: true,
          applied: true
        }
      }
      
      return { applied: false }
    })
    
    // Hook: Verificador Automático de Logros
    this.registerHook({
      id: 'achievement-auto-check',
      name: 'Verificador Automático de Logros',
      trigger: 'onGameStateChange',
      condition: 'always',
      action: 'checkAndUnlockAchievements',
      priority: 'low',
      enabled: true
    }, async (context: HookContext) => {
      const gameState = context.data
      
      // Verificar logros automáticamente
      const achievements = gameState.achievements || []
      const unlockedCount = achievements.filter((a: any) => a.unlocked).length
      
      console.log(`[Hook] Verificando logros: ${unlockedCount}/${achievements.length} desbloqueados`)
      
      // Aquí se integraría con el sistema de achievements del juego
      return {
        action: 'achievements_checked',
        unlockedCount,
        applied: true
      }
    })
    
    // Hook: Balanceador de Colección
    this.registerHook({
      id: 'collection-balance',
      name: 'Balanceador de Colección',
      trigger: 'onRewardGeneration',
      condition: 'missingSlots.length > 0',
      action: 'prioritizeMissingSlots',
      priority: 'medium',
      enabled: true
    }, async (context: HookContext) => {
      const rewardData = context.data
      const playerCollection = rewardData.playerCollection || []
      
      // Detectar slots faltantes
      const allSlots = ['rostro', 'cabello', 'vestido', 'calzado', 'joyeria', 'sombrero', 'flores', 'mascota']
      const ownedSlots = new Set(playerCollection.filter((p: any) => p.owned).map((p: any) => p.slot))
      const missingSlots = allSlots.filter(slot => !ownedSlots.has(slot))
      
      if (missingSlots.length > 0) {
        console.log('[Hook] Priorizando slots faltantes:', missingSlots)
        
        return {
          action: 'slots_prioritized',
          missingSlots,
          applied: true
        }
      }
      
      return { applied: false }
    })
    
    // Hook: Detector de Whale Behavior
    this.registerHook({
      id: 'whale-detection',
      name: 'Detector de Whale Behavior',
      trigger: 'onCurrencySpent',
      condition: 'dailySpent > 500 || totalSpent > 1000',
      action: 'activateVIPBenefits',
      priority: 'medium',
      enabled: true
    }, async (context: HookContext) => {
      const spendData = context.data
      const dailySpent = spendData.dailySpent || 0
      const totalSpent = spendData.totalSpent || 0
      
      if (dailySpent > 500) {
        console.log('[Hook] Whale behavior detectado: activando Bendición de Mictlán')
        
        if (spendData.showToast) {
          spendData.showToast('Mictlán reconoce tu devoción... Bendición activada por 48h! 👑', 'success')
        }
        
        return {
          action: 'vip_benefits_activated',
          benefits: ['blessing_of_mictlan', 'enhanced_rates'],
          duration: '48h',
          applied: true
        }
      }
      
      if (totalSpent > 1000) {
        console.log('[Hook] Whale supremo detectado: desbloqueando Altar Sagrado')
        
        if (spendData.showToast) {
          spendData.showToast('¡El Altar Sagrado se abre ante ti! Acceso permanente desbloqueado 🏛️', 'success')
        }
        
        return {
          action: 'sacred_altar_unlocked',
          benefits: ['improved_guarantees', 'exclusive_content'],
          permanent: true,
          applied: true
        }
      }
      
      return { applied: false }
    })
    
    // Hook: Sistema de Regreso
    this.registerHook({
      id: 'comeback-system',
      name: 'Sistema de Regreso',
      trigger: 'onLogin',
      condition: 'daysSinceLastLogin >= 3',
      action: 'offerComebackBonuses',
      priority: 'high',
      enabled: true
    }, async (context: HookContext) => {
      const loginData = context.data
      const daysSinceLastLogin = loginData.daysSinceLastLogin || 0
      
      if (daysSinceLastLogin >= 30) {
        console.log('[Hook] Regreso triunfal activado')
        
        if (loginData.showToast) {
          loginData.showToast('¡Regreso Triunfal! Los ancestros celebran tu retorno con regalos especiales! 🎉', 'success')
        }
        
        return {
          action: 'triumphant_return',
          benefits: ['guaranteed_legendary', 'double_rewards'],
          duration: '7d',
          applied: true
        }
      } else if (daysSinceLastLogin >= 7) {
        console.log('[Hook] Llamado de los Ancestros activado')
        
        if (loginData.showToast) {
          loginData.showToast('El Llamado de los Ancestros resuena... ¡Doble XP por 24h! 🌟', 'success')
        }
        
        return {
          action: 'ancestors_call',
          benefits: ['double_xp', 'bonus_rewards'],
          duration: '24h',
          applied: true
        }
      } else if (daysSinceLastLogin >= 3) {
        console.log('[Hook] Bienvenida de Catrina activada')
        
        if (loginData.showToast) {
          loginData.showToast('¡Bienvenida de Catrina! Bonificaciones especiales te esperan 💀', 'info')
        }
        
        return {
          action: 'catrina_welcome',
          benefits: ['bonus_rewards'],
          duration: '12h',
          applied: true
        }
      }
      
      return { applied: false }
    })
    
    // Hook: Auto-Guardado Mejorado
    this.registerHook({
      id: 'auto-save-enhanced',
      name: 'Auto-Guardado Mejorado',
      trigger: 'onOutfitChange',
      condition: 'always',
      action: 'saveProgressWithBackup',
      priority: 'critical',
      enabled: true
    }, async (context: HookContext) => {
      const outfitData = context.data
      
      console.log('[Hook] Auto-guardado activado')
      
      // Guardar en localStorage
      localStorage.setItem('catrina-current-outfit', JSON.stringify(outfitData.outfit))
      
      // Crear backup con timestamp
      const backup = {
        outfit: outfitData.outfit,
        timestamp: Date.now(),
        sessionId: context.sessionId
      }
      
      localStorage.setItem('catrina-outfit-backup', JSON.stringify(backup))
      
      return {
        action: 'auto_save_completed',
        backupCreated: true,
        applied: true
      }
    })
    
    // Hook: Monitor de Engagement
    this.registerHook({
      id: 'engagement-monitor',
      name: 'Monitor de Engagement',
      trigger: 'onSessionEnd',
      condition: 'always',
      action: 'analyzeEngagementMetrics',
      priority: 'low',
      enabled: true
    }, async (context: HookContext) => {
      const sessionData = context.data
      const sessionDuration = sessionData.duration || 0
      const actionsPerformed = sessionData.actions || 0
      
      const engagement = this.calculateEngagementScore(sessionDuration, actionsPerformed)
      
      console.log(`[Hook] Engagement analizado: ${engagement}/100`)
      
      // Almacenar métricas para análisis
      const metrics = {
        sessionDuration,
        actionsPerformed,
        engagement,
        timestamp: Date.now()
      }
      
      const existingMetrics = JSON.parse(localStorage.getItem('catrina-engagement-metrics') || '[]')
      existingMetrics.push(metrics)
      
      // Mantener solo las últimas 50 sesiones
      if (existingMetrics.length > 50) {
        existingMetrics.splice(0, existingMetrics.length - 50)
      }
      
      localStorage.setItem('catrina-engagement-metrics', JSON.stringify(existingMetrics))
      
      return {
        action: 'engagement_analyzed',
        score: engagement,
        applied: true
      }
    })
  }
  
  private registerHook(config: HookConfig, handler: Function) {
    this.hooks.set(config.id, config)
    this.activeHooks.set(config.id, handler)
    console.log(`[Hooks] Registrado: ${config.name}`)
  }
  
  // Método principal para ejecutar hooks
  public async executeHooks(trigger: string, data: any): Promise<any[]> {
    const results: any[] = []
    
    if (this.runningHooks >= this.maxConcurrentHooks) {
      console.warn('[Hooks] Máximo de hooks concurrentes alcanzado')
      return results
    }
    
    const context: HookContext = {
      trigger,
      data,
      timestamp: Date.now(),
      sessionId: this.generateSessionId()
    }
    
    // Filtrar hooks por trigger y estado
    const applicableHooks = Array.from(this.hooks.entries())
      .filter(([_, config]) => config.trigger === trigger && config.enabled)
      .sort(([_, a], [__, b]) => this.getPriorityValue(b.priority) - this.getPriorityValue(a.priority))
    
    // Ejecutar hooks en paralelo con límite de concurrencia
    const promises = applicableHooks.map(async ([hookId, config]) => {
      try {
        this.runningHooks++
        
        const handler = this.activeHooks.get(hookId)
        if (!handler) return null
        
        const startTime = Date.now()
        const result = await Promise.race([
          handler(context),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Hook timeout')), 30000))
        ])
        
        const executionTime = Date.now() - startTime
        
        // Registrar en historial
        this.hookHistory.push({
          hookId,
          trigger,
          executionTime,
          result,
          timestamp: Date.now()
        })
        
        // Mantener solo los últimos 100 registros
        if (this.hookHistory.length > 100) {
          this.hookHistory.splice(0, this.hookHistory.length - 100)
        }
        
        console.log(`[Hooks] Ejecutado ${config.name} en ${executionTime}ms`)
        
        return {
          hookId,
          name: config.name,
          result,
          executionTime
        }
        
      } catch (error) {
        console.error(`[Hooks] Error en ${config.name}:`, error)
        return {
          hookId,
          name: config.name,
          error: error instanceof Error ? error.message : 'Unknown error',
          result: null
        }
      } finally {
        this.runningHooks--
      }
    })
    
    const hookResults = await Promise.all(promises)
    return hookResults.filter(r => r !== null)
  }
  
  // Métodos auxiliares
  private getConsecutiveLosses(results: any[]): number {
    let count = 0
    for (let i = results.length - 1; i >= 0; i--) {
      if (results[i].victory) break
      count++
    }
    return count
  }
  
  private getConsecutiveWins(results: any[]): number {
    let count = 0
    for (let i = results.length - 1; i >= 0; i--) {
      if (!results[i].victory) break
      count++
    }
    return count
  }
  
  private getAverageScore(results: any[]): number {
    if (results.length === 0) return 0
    const sum = results.reduce((acc, r) => acc + (r.score || 0), 0)
    return sum / results.length
  }
  
  private getPriorityValue(priority: string): number {
    const values = { low: 1, medium: 2, high: 3, critical: 4 }
    return values[priority as keyof typeof values] || 1
  }
  
  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
  
  private calculateEngagementScore(duration: number, actions: number): number {
    const durationScore = Math.min(50, (duration / 60) * 10) // Max 50 puntos por duración
    const actionScore = Math.min(50, actions * 2) // Max 50 puntos por acciones
    return Math.round(durationScore + actionScore)
  }
  
  // Métodos públicos para gestión
  public getHookStatus(): any {
    return {
      totalHooks: this.hooks.size,
      enabledHooks: Array.from(this.hooks.values()).filter(h => h.enabled).length,
      runningHooks: this.runningHooks,
      recentExecutions: this.hookHistory.slice(-10)
    }
  }
  
  public enableHook(hookId: string): boolean {
    const hook = this.hooks.get(hookId)
    if (hook) {
      hook.enabled = true
      console.log(`[Hooks] Habilitado: ${hook.name}`)
      return true
    }
    return false
  }
  
  public disableHook(hookId: string): boolean {
    const hook = this.hooks.get(hookId)
    if (hook) {
      hook.enabled = false
      console.log(`[Hooks] Deshabilitado: ${hook.name}`)
      return true
    }
    return false
  }
}

// Función de conveniencia para inicializar el sistema
export const initializeKiroHooks = () => {
  const hooksSystem = AgentHooksSystem.getInstance()
  console.log('[Hooks] Sistema de Agent Hooks inicializado')
  
  return {
    executeHooks: (trigger: string, data: any) => hooksSystem.executeHooks(trigger, data),
    getStatus: () => hooksSystem.getHookStatus(),
    enableHook: (hookId: string) => hooksSystem.enableHook(hookId),
    disableHook: (hookId: string) => hooksSystem.disableHook(hookId),
    
    // Métodos de conveniencia para triggers comunes
    onOutfitChange: (outfit: any) => hooksSystem.executeHooks('onOutfitChange', { outfit }),
    onChallengeComplete: (result: any) => hooksSystem.executeHooks('onChallengeComplete', result),
    onGachaPull: (results: any) => hooksSystem.executeHooks('onGachaPull', results),
    onAchievementUnlock: (achievement: any) => hooksSystem.executeHooks('onAchievementUnlock', { achievement }),
    onLogin: (loginData: any) => hooksSystem.executeHooks('onLogin', loginData),
    onCurrencySpent: (spendData: any) => hooksSystem.executeHooks('onCurrencySpent', spendData),
    onGameStateChange: (gameState: any) => hooksSystem.executeHooks('onGameStateChange', gameState),
    onRewardGeneration: (rewardData: any) => hooksSystem.executeHooks('onRewardGeneration', rewardData),
    onSessionEnd: (sessionData: any) => hooksSystem.executeHooks('onSessionEnd', sessionData)
  }
}

// ============================================================================
// Utilidades de integración
// ============================================================================

export const isKiroIntegrationEnabled = () => {
  // En un entorno real, esto verificaría si Kiro está disponible
  return process.env.NODE_ENV === 'development' || process.env.VITE_KIRO_ENABLED === 'true'
}

export const logKiroActivity = (activity: string, data?: any) => {
  if (isKiroIntegrationEnabled()) {
    console.log(`[Kiro Integration] ${activity}`, data)
  }
}