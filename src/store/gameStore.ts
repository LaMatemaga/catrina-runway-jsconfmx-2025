import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import piecesData from '../data/pieces.json'
import '../lib/balanceHooks' // Inicializar hooks de balance dinámico

export interface Piece {
  id: string
  nombre: string
  slot: 'rostro' | 'cabello' | 'vestido' | 'calzado' | 'joyeria' | 'sombrero' | 'flores' | 'mascota'
  rareza: 1 | 2 | 3 | 4 | 5
  set?: string
  descripcion: string
  stats: {
    elegancia: number
    tradicion: number
    modernidad: number
    fantasia: number
    colorido: number
    oscuridad: number
  }
  tags: string[]
  imagen: string
  modelo3D?: string
  efectoEspecial?: string
  owned: boolean
}

export interface Challenge {
  id: string
  tema: string
  descripcion: string
  dificultad: number
  criterios: Array<{
    atributo: keyof Piece['stats']
    peso: number
    nombre: string
  }>
  tagsPreferidos: string[]
  oponenteIA: {
    nombre: string
    personalidad: string
    dialogoPre: string
    dialogoPost: {
      victoria: string
      derrota: string
    }
    outfitBase: (string | null)[]
    stats: Piece['stats']
  }
  recompensas: {
    petalos: number
    velas: number
    piezaNueva: boolean
    experiencia: number
  }
  completed: boolean
  bestScore: number
}

export interface Outfit {
  rostro: string | null
  cabello: string | null
  vestido: string | null
  calzado: string | null
  joyeria: string | null
  sombrero: string | null
  flores: string | null
  mascota: string | null
}

export interface GameState {
  // Estado del juego
  isFirstTime: boolean
  currentOutfit: Outfit
  
  // Recursos del jugador
  petalos: number
  velas: number
  experiencia: number
  nivel: number
  
  // Colección
  ownedPieces: string[]
  allPieces: Piece[]
  
  // Desafíos
  challenges: Challenge[]
  currentChallenge: Challenge | null
  
  // Gacha
  gachaPity: number
  gachaPityEpic: number
  lastPullResults: Piece[]
  totalPulls: number
  pullsSinceLegendary: number
  pullsSinceEpicOrBetter: number
  
  // Balance dinámico
  consecutiveLosses: number
  consecutiveWins: number
  recentScores: number[]
  difficultyModifier: number
  lastLoginDate: string
  dailySpent: number
  totalSpent: number
  sessionStartTime: number
  engagementMetrics: {
    sessionsThisWeek: number
    avgSessionLength: number
    challengesCompleted: number
    lastActivityDate: string
  }
  
  // Logros
  achievements: Array<{
    id: string
    nombre: string
    descripcion: string
    recompensa: { petalos?: number; velas?: number }
    unlocked: boolean
    progress: number
    maxProgress: number
  }>
  
  // UI State
  toast: {
    message: string
    type: 'success' | 'error' | 'info'
    visible: boolean
  }
  
  // Acciones
  setFirstTime: (value: boolean) => void
  updateOutfit: (slot: keyof Outfit, pieceId: string | null) => void
  addPieces: (pieces: Piece[]) => void
  spendCurrency: (petalos?: number, velas?: number) => boolean
  addCurrency: (petalos?: number, velas?: number) => void
  completeChallenge: (challengeId: string, score: number) => void
  setCurrentChallenge: (challenge: Challenge | null) => void
  performGachaPull: (count: 1 | 10) => Piece[]
  
  // Acciones de balance dinámico
  updateEngagementMetrics: () => void
  checkFrustrationLevel: () => void
  checkMasteryLevel: () => void
  adjustDifficulty: (modifier: number) => void
  trackSpending: (amount: number) => void
  resetDailySpending: () => void
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void
  hideToast: () => void
  unlockAchievement: (achievementId: string) => void
  updateAchievementProgress: (achievementId: string, progress: number) => void
  resetGame: () => void
}

const initializePieces = () => {
  return piecesData.map(piece => ({
    ...piece,
    slot: piece.slot as 'rostro' | 'cabello' | 'vestido' | 'calzado' | 'joyeria' | 'sombrero' | 'flores' | 'mascota',
    rareza: piece.rareza as 1 | 2 | 3 | 4 | 5,
    owned: piece.owned || false
  }))
}

const defaultAchievements = [
  {
    id: 'first_victory',
    nombre: 'Primera Victoria',
    descripcion: 'Completa tu primer desafío',
    recompensa: { velas: 50 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'collector',
    nombre: 'Coleccionista',
    descripcion: 'Obtén 50 piezas diferentes',
    recompensa: { velas: 100 },
    unlocked: false,
    progress: 0,
    maxProgress: 50
  },
  {
    id: 'perfectionist',
    nombre: 'Perfeccionista',
    descripcion: 'Obtén una puntuación de 95+ en un desafío',
    recompensa: { velas: 200 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'fashion_expert',
    nombre: 'Experta en Moda',
    descripcion: 'Completa 10 desafíos diferentes',
    recompensa: { petalos: 500, velas: 75 },
    unlocked: false,
    progress: 0,
    maxProgress: 10
  },
  {
    id: 'legendary_collector',
    nombre: 'Coleccionista Legendaria',
    descripcion: 'Obtén 5 piezas legendarias o míticas',
    recompensa: { velas: 150 },
    unlocked: false,
    progress: 0,
    maxProgress: 5
  },
  {
    id: 'gacha_master',
    nombre: 'Maestra del Gacha',
    descripcion: 'Realiza 50 invocaciones en el Altar de los Deseos',
    recompensa: { petalos: 300 },
    unlocked: false,
    progress: 0,
    maxProgress: 50
  },
  {
    id: 'tradition_keeper',
    nombre: 'Guardiana de Tradiciones',
    descripcion: 'Obtén puntuación perfecta en un desafío tradicional',
    recompensa: { velas: 100 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'style_innovator',
    nombre: 'Innovadora de Estilo',
    descripcion: 'Obtén puntuación perfecta en un desafío moderno',
    recompensa: { velas: 100 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'rainbow_catrina',
    nombre: 'Catrina Arcoíris',
    descripcion: 'Equipa piezas de 5 rarezas diferentes en un solo outfit',
    recompensa: { petalos: 200, velas: 50 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'winning_streak',
    nombre: 'Racha Victoriosa',
    descripcion: 'Gana 5 desafíos consecutivos',
    recompensa: { velas: 250 },
    unlocked: false,
    progress: 0,
    maxProgress: 5
  },
  {
    id: 'mythic_hunter',
    nombre: 'Cazadora de Mitos',
    descripcion: 'Obtén tu primera pieza mítica',
    recompensa: { petalos: 1000, velas: 100 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'set_master',
    nombre: 'Maestra de Conjuntos',
    descripcion: 'Equipa un conjunto completo (todas las piezas del mismo set)',
    recompensa: { velas: 150 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'challenge_conqueror',
    nombre: 'Conquistadora de Desafíos',
    descripcion: 'Completa todos los desafíos disponibles',
    recompensa: { petalos: 2000, velas: 500 },
    unlocked: false,
    progress: 0,
    maxProgress: 18
  },
  {
    id: 'gacha_lucky',
    nombre: 'Bendecida por la Suerte',
    descripcion: 'Obtén una pieza mítica en una sola invocación',
    recompensa: { velas: 300 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'wealthy_catrina',
    nombre: 'Catrina Adinerada',
    descripcion: 'Acumula 5000 pétalos',
    recompensa: { velas: 200 },
    unlocked: false,
    progress: 0,
    maxProgress: 5000
  },
  {
    id: 'candle_collector',
    nombre: 'Coleccionista de Velas',
    descripcion: 'Acumula 1000 velas sagradas',
    recompensa: { petalos: 800 },
    unlocked: false,
    progress: 0,
    maxProgress: 1000
  },
  {
    id: 'fashion_critic',
    nombre: 'Crítica de Moda',
    descripcion: 'Obtén más de 90 puntos en 10 desafíos diferentes',
    recompensa: { petalos: 600, velas: 150 },
    unlocked: false,
    progress: 0,
    maxProgress: 10
  },
  {
    id: 'diversity_champion',
    nombre: 'Campeona de la Diversidad',
    descripcion: 'Usa piezas de todos los slots en un solo desafío',
    recompensa: { velas: 100 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'regional_expert',
    nombre: 'Experta Regional',
    descripcion: 'Gana desafíos de 5 regiones diferentes de México',
    recompensa: { petalos: 400, velas: 120 },
    unlocked: false,
    progress: 0,
    maxProgress: 5
  },
  {
    id: 'night_owl',
    nombre: 'Búho Nocturno',
    descripcion: 'Gana 3 desafíos con temática nocturna u oscura',
    recompensa: { velas: 180 },
    unlocked: false,
    progress: 0,
    maxProgress: 3
  },
  {
    id: 'day_dreamer',
    nombre: 'Soñadora Diurna',
    descripcion: 'Gana 3 desafíos con temática colorida o alegre',
    recompensa: { petalos: 350 },
    unlocked: false,
    progress: 0,
    maxProgress: 3
  },
  {
    id: 'minimalist',
    nombre: 'Minimalista Elegante',
    descripcion: 'Gana un desafío usando solo 3 piezas o menos',
    recompensa: { velas: 200 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'maximalist',
    nombre: 'Maximalista Extravagante',
    descripcion: 'Gana un desafío usando todas las 8 categorías de piezas',
    recompensa: { velas: 200 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'comeback_queen',
    nombre: 'Reina del Regreso',
    descripcion: 'Gana un desafío después de perder 3 consecutivos',
    recompensa: { petalos: 300, velas: 100 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'speed_fashionista',
    nombre: 'Fashionista Veloz',
    descripcion: 'Completa 5 desafíos en menos de 1 hora',
    recompensa: { velas: 150 },
    unlocked: false,
    progress: 0,
    maxProgress: 5
  },
  {
    id: 'cultural_ambassador',
    nombre: 'Embajadora Cultural',
    descripcion: 'Gana desafíos de todas las épocas históricas',
    recompensa: { petalos: 800, velas: 200 },
    unlocked: false,
    progress: 0,
    maxProgress: 4
  },
  {
    id: 'lucky_thirteen',
    nombre: 'Trece de la Suerte',
    descripcion: 'Obtén exactamente 13 piezas épicas',
    recompensa: { velas: 130 },
    unlocked: false,
    progress: 0,
    maxProgress: 13
  },
  {
    id: 'social_butterfly',
    nombre: 'Mariposa Social',
    descripcion: 'Derrota a 10 oponentes diferentes',
    recompensa: { petalos: 500, velas: 100 },
    unlocked: false,
    progress: 0,
    maxProgress: 10
  },
  {
    id: 'perfectionist_plus',
    nombre: 'Perfeccionista Suprema',
    descripcion: 'Obtén puntuación perfecta (100) en un desafío',
    recompensa: { petalos: 1500, velas: 300 },
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'gacha_addict',
    nombre: 'Adicta al Gacha',
    descripcion: 'Realiza 100 invocaciones múltiples (x10)',
    recompensa: { petalos: 2000 },
    unlocked: false,
    progress: 0,
    maxProgress: 100
  },
  {
    id: 'flower_power',
    nombre: 'Poder Floral',
    descripcion: 'Gana 5 desafíos usando solo piezas con flores',
    recompensa: { petalos: 400, velas: 80 },
    unlocked: false,
    progress: 0,
    maxProgress: 5
  },
  {
    id: 'pet_lover',
    nombre: 'Amante de Mascotas',
    descripcion: 'Obtén 10 mascotas diferentes',
    recompensa: { velas: 250 },
    unlocked: false,
    progress: 0,
    maxProgress: 10
  },
  {
    id: 'hat_collector',
    nombre: 'Coleccionista de Sombreros',
    descripcion: 'Obtén 15 sombreros diferentes',
    recompensa: { petalos: 300, velas: 60 },
    unlocked: false,
    progress: 0,
    maxProgress: 15
  },
  {
    id: 'shoe_enthusiast',
    nombre: 'Entusiasta del Calzado',
    descripcion: 'Obtén 20 tipos de calzado diferentes',
    recompensa: { velas: 180 },
    unlocked: false,
    progress: 0,
    maxProgress: 20
  },
  {
    id: 'jewelry_maven',
    nombre: 'Experta en Joyería',
    descripcion: 'Obtén 12 piezas de joyería diferentes',
    recompensa: { petalos: 250, velas: 70 },
    unlocked: false,
    progress: 0,
    maxProgress: 12
  },
  {
    id: 'dress_designer',
    nombre: 'Diseñadora de Vestidos',
    descripcion: 'Obtén 25 vestidos diferentes',
    recompensa: { velas: 200 },
    unlocked: false,
    progress: 0,
    maxProgress: 25
  },
  {
    id: 'face_artist',
    nombre: 'Artista Facial',
    descripcion: 'Obtén 8 diseños de rostro diferentes',
    recompensa: { petalos: 200, velas: 50 },
    unlocked: false,
    progress: 0,
    maxProgress: 8
  },
  {
    id: 'hair_stylist',
    nombre: 'Estilista Capilar',
    descripcion: 'Obtén 18 peinados diferentes',
    recompensa: { velas: 160 },
    unlocked: false,
    progress: 0,
    maxProgress: 18
  }
]

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      // Estado inicial
      isFirstTime: true,
      currentOutfit: {
        rostro: null,
        cabello: null,
        vestido: null,
        calzado: null,
        joyeria: null,
        sombrero: null,
        flores: null,
        mascota: null,
      },
      
      petalos: 500,
      velas: 100,
      experiencia: 0,
      nivel: 1,
      
      ownedPieces: [],
      allPieces: initializePieces(),
      
      challenges: [],
      currentChallenge: null,
      
      gachaPity: 0,
      gachaPityEpic: 0,
      lastPullResults: [],
      totalPulls: 0,
      pullsSinceLegendary: 0,
      pullsSinceEpicOrBetter: 0,
      
      // Balance dinámico
      consecutiveLosses: 0,
      consecutiveWins: 0,
      recentScores: [],
      difficultyModifier: 1.0,
      lastLoginDate: new Date().toISOString(),
      dailySpent: 0,
      totalSpent: 0,
      sessionStartTime: Date.now(),
      engagementMetrics: {
        sessionsThisWeek: 1,
        avgSessionLength: 0,
        challengesCompleted: 0,
        lastActivityDate: new Date().toISOString()
      },
      
      achievements: defaultAchievements,
      
      toast: {
        message: '',
        type: 'info',
        visible: false
      },
      
      // Implementación de acciones
      setFirstTime: (value) => {
        console.log('Setting isFirstTime to:', value)
        set({ isFirstTime: value })
      },
      
      updateOutfit: (slot, pieceId) => set((state) => {
        const newOutfit = {
          ...state.currentOutfit,
          [slot]: pieceId
        }
        
        // Ejecutar Agent Hook para cambio de outfit
        if ((window as any).kiroHooks) {
          (window as any).kiroHooks.onOutfitChange(newOutfit)
        }
        
        return { currentOutfit: newOutfit }
      }),
      
      addPieces: (pieces) => set((state) => {
        console.log('Adding pieces:', pieces.length, 'Current allPieces:', state.allPieces.length)
        const newOwnedPieces = [...state.ownedPieces]
        
        // Si allPieces está vacío, inicializar con las nuevas piezas
        if (state.allPieces.length === 0) {
          console.log('Initializing allPieces with', pieces.length, 'pieces')
          pieces.forEach(piece => {
            if (piece.owned) {
              newOwnedPieces.push(piece.id)
            }
          })
          
          console.log('New owned pieces:', newOwnedPieces.length)
          return {
            ownedPieces: newOwnedPieces,
            allPieces: pieces
          }
        }
        
        // Si ya hay piezas, actualizar las existentes
        const updatedPieces = state.allPieces.map(piece => {
          const newPiece = pieces.find(p => p.id === piece.id)
          if (newPiece && !piece.owned) {
            newOwnedPieces.push(piece.id)
            return { ...piece, owned: true }
          }
          return piece
        })
        
        // Agregar piezas completamente nuevas
        const existingIds = state.allPieces.map(p => p.id)
        const newPieces = pieces.filter(p => !existingIds.includes(p.id))
        newPieces.forEach(piece => {
          if (piece.owned) {
            newOwnedPieces.push(piece.id)
          }
        })
        
        return {
          ownedPieces: newOwnedPieces,
          allPieces: [...updatedPieces, ...newPieces]
        }
      }),
      
      spendCurrency: (petalos = 0, velas = 0) => {
        const state = get()
        if (state.petalos >= petalos && state.velas >= velas) {
          set({
            petalos: state.petalos - petalos,
            velas: state.velas - velas
          })
          
          // Track spending para balance dinámico
          if (velas > 0) {
            get().trackSpending(velas)
          }
          
          return true
        }
        return false
      },
      
      addCurrency: (petalos = 0, velas = 0) => set((state) => {
        const newPetalos = state.petalos + petalos
        const newVelas = state.velas + velas
        
        // Verificar achievements de riqueza
        const wealthyAchievement = state.achievements.find(a => a.id === 'wealthy_catrina')
        if (wealthyAchievement && !wealthyAchievement.unlocked && newPetalos >= wealthyAchievement.maxProgress) {
          get().unlockAchievement('wealthy_catrina')
          get().addCurrency(0, wealthyAchievement.recompensa.velas || 0)
          get().showToast(`¡Logro desbloqueado: ${wealthyAchievement.nombre}! +${wealthyAchievement.recompensa.velas} velas`, 'success')
        }

        const candleAchievement = state.achievements.find(a => a.id === 'candle_collector')
        if (candleAchievement && !candleAchievement.unlocked && newVelas >= candleAchievement.maxProgress) {
          get().unlockAchievement('candle_collector')
          get().addCurrency(candleAchievement.recompensa.petalos || 0, 0)
          get().showToast(`¡Logro desbloqueado: ${candleAchievement.nombre}! +${candleAchievement.recompensa.petalos} pétalos`, 'success')
        }

        return {
          petalos: newPetalos,
          velas: newVelas
        }
      }),
      
      completeChallenge: (challengeId, score) => set((state) => {
        const updatedChallenges = state.challenges.map(challenge => {
          if (challenge.id === challengeId) {
            return {
              ...challenge,
              completed: true,
              bestScore: Math.max(challenge.bestScore, score)
            }
          }
          return challenge
        })
        
        const isVictory = score > 50 // Asumiendo que >50 es victoria
        
        // Actualizar contadores de balance dinámico
        const newConsecutiveLosses = isVictory ? 0 : state.consecutiveLosses + 1
        const newConsecutiveWins = isVictory ? state.consecutiveWins + 1 : 0
        const newRecentScores = [...state.recentScores, score].slice(-10) // Mantener últimos 10 scores
        const avgScore = newRecentScores.reduce((a, b) => a + b, 0) / newRecentScores.length
        
        // Ejecutar Agent Hook para desafío completado
        if ((window as any).kiroHooks) {
          (window as any).kiroHooks.onChallengeComplete({
            challengeId,
            score,
            victory: isVictory,
            consecutiveLosses: newConsecutiveLosses,
            consecutiveWins: newConsecutiveWins,
            avgScore,
            playerHistory: state.challenges.map(c => ({ 
              victory: c.bestScore > 50, 
              score: c.bestScore 
            })),
            playerCollection: state.allPieces,
            difficultyModifier: state.difficultyModifier,
            showToast: get().showToast
          })
        }
        
        return {
          challenges: updatedChallenges,
          experiencia: state.experiencia + (state.currentChallenge?.recompensas.experiencia || 0),
          consecutiveLosses: newConsecutiveLosses,
          consecutiveWins: newConsecutiveWins,
          recentScores: newRecentScores,
          engagementMetrics: {
            ...state.engagementMetrics,
            challengesCompleted: state.engagementMetrics.challengesCompleted + 1,
            lastActivityDate: new Date().toISOString()
          }
        }
      }),
      
      setCurrentChallenge: (challenge) => {
        console.log('🎯 Store: Setting currentChallenge to:', challenge?.id, 'Opponent:', challenge?.oponenteIA?.nombre)
        set({ currentChallenge: challenge })
      },
      
      performGachaPull: (count) => {
        const state = get()
        const cost = count === 1 ? 10 : 90
        
        console.log('Gacha pull - allPieces length:', state.allPieces.length)
        console.log('Gacha pull - velas:', state.velas, 'cost:', cost)
        
        if (!state.spendCurrency(0, cost)) {
          console.log('Not enough velas for gacha pull')
          return []
        }
        
        if (state.allPieces.length === 0) {
          console.error('No pieces available for gacha pull!')
          return []
        }
        
        const results: Piece[] = []
        let newPity = state.gachaPity
        let newPityEpic = state.gachaPityEpic
        let newPullsSinceLegendary = state.pullsSinceLegendary
        let newPullsSinceEpicOrBetter = state.pullsSinceEpicOrBetter
        
        for (let i = 0; i < count; i++) {
          newPity++
          newPityEpic++
          newPullsSinceLegendary++
          newPullsSinceEpicOrBetter++
          
          const roll = Math.random()
          let rarity: number
          
          // Sistema de pity más estricto (tipo Genshin Impact)
          if (newPullsSinceLegendary >= 90) {
            rarity = 4 // Garantizado legendario cada 90 pulls
            newPity = 0
            newPullsSinceLegendary = 0
            newPullsSinceEpicOrBetter = 0
          } else if (newPullsSinceEpicOrBetter >= 10) {
            // Garantizar mínimo épico después de 10 pulls sin épico/legendario
            if (roll < 0.005) {
              rarity = 5 // Mítico (0.5%)
              newPullsSinceLegendary = 0
              newPullsSinceEpicOrBetter = 0
            } else if (roll < 0.011) {
              rarity = 4 // Legendario (0.6%)
              newPity = 0
              newPullsSinceLegendary = 0
              newPullsSinceEpicOrBetter = 0
            } else {
              rarity = 3 // Épico garantizado
              newPullsSinceEpicOrBetter = 0
            }
          } else if (newPullsSinceLegendary >= 75) {
            // Pity suave: aumentar probabilidad legendaria gradualmente
            const pityBonus = (newPullsSinceLegendary - 75) * 0.006 // +0.6% por pull después del 75
            if (roll < 0.005) {
              rarity = 5 // Mítico (0.5%)
              newPullsSinceLegendary = 0
              newPullsSinceEpicOrBetter = 0
            } else if (roll < 0.006 + pityBonus) {
              rarity = 4 // Legendario con pity suave
              newPity = 0
              newPullsSinceLegendary = 0
              newPullsSinceEpicOrBetter = 0
            } else if (roll < 0.062) {
              rarity = 3 // Épico (5.1%)
              newPullsSinceEpicOrBetter = 0
            } else if (roll < 0.188) {
              rarity = 2 // Raro (12.6%)
            } else {
              rarity = 1 // Común (81.3%)
            }
          } else if (roll < 0.005) {
            rarity = 5 // Mítico (0.5%)
            newPullsSinceLegendary = 0
            newPullsSinceEpicOrBetter = 0
          } else if (roll < 0.011) {
            rarity = 4 // Legendario (0.6%)
            newPity = 0
            newPullsSinceLegendary = 0
            newPullsSinceEpicOrBetter = 0
          } else if (roll < 0.062) {
            rarity = 3 // Épico (5.1%)
            newPullsSinceEpicOrBetter = 0
          } else if (roll < 0.188) {
            rarity = 2 // Raro (12.6%)
          } else {
            rarity = 1 // Común (81.3%)
          }
          
          // Seleccionar pieza aleatoria de esa rareza
          const availablePieces = state.allPieces.filter(p => p.rareza === rarity)
          console.log(`Gacha pull ${i+1} - rarity: ${rarity}, available pieces: ${availablePieces.length}`)
          
          if (availablePieces.length > 0) {
            const randomPiece = availablePieces[Math.floor(Math.random() * availablePieces.length)]
            results.push({ ...randomPiece, owned: true })
          } else {
            console.warn(`No pieces available for rarity ${rarity}`)
            // Fallback a rareza común si no hay piezas de la rareza seleccionada
            const commonPieces = state.allPieces.filter(p => p.rareza === 1)
            if (commonPieces.length > 0) {
              const randomPiece = commonPieces[Math.floor(Math.random() * commonPieces.length)]
              results.push({ ...randomPiece, owned: true })
            }
          }
        }
        
        console.log('Gacha pull results:', results.length, 'pieces')
        
        set({
          gachaPity: newPity,
          lastPullResults: results
        })
        
        // Ejecutar Agent Hook para gacha pull
        if ((window as any).kiroHooks) {
          (window as any).kiroHooks.onGachaPull({
            results,
            count,
            pullsSinceEpic: newPity,
            pullsSinceRare: state.gachaPity,
            showToast: get().showToast
          })
        }
        
        // Agregar piezas a la colección
        if (results.length > 0) {
          get().addPieces(results)
          console.log('Added pieces to collection')
        } else {
          console.warn('No pieces to add to collection')
        }
        
        // Verificar achievement de Gacha Master
        const gachaMasterAchievement = state.achievements.find(a => a.id === 'gacha_master')
        if (gachaMasterAchievement && !gachaMasterAchievement.unlocked) {
          const newProgress = gachaMasterAchievement.progress + count
          get().updateAchievementProgress('gacha_master', newProgress)
          
          if (newProgress >= gachaMasterAchievement.maxProgress) {
            get().unlockAchievement('gacha_master')
            get().addCurrency(gachaMasterAchievement.recompensa.petalos || 0, 0)
            get().showToast(`¡Logro desbloqueado: ${gachaMasterAchievement.nombre}! +${gachaMasterAchievement.recompensa.petalos} pétalos`, 'success')
          }
        }

        // Verificar achievement de Gacha Addict (invocaciones x10)
        if (count === 10) {
          const gachaAddictAchievement = state.achievements.find(a => a.id === 'gacha_addict')
          if (gachaAddictAchievement && !gachaAddictAchievement.unlocked) {
            const newProgress = gachaAddictAchievement.progress + 1
            get().updateAchievementProgress('gacha_addict', newProgress)
            
            if (newProgress >= gachaAddictAchievement.maxProgress) {
              get().unlockAchievement('gacha_addict')
              get().addCurrency(gachaAddictAchievement.recompensa.petalos || 0, 0)
              get().showToast(`¡Logro desbloqueado: ${gachaAddictAchievement.nombre}! +${gachaAddictAchievement.recompensa.petalos} pétalos`, 'success')
            }
          }
        }

        // Verificar achievement de Bendecida por la Suerte (mítica en invocación simple)
        if (count === 1 && results.some(p => p.rareza === 5)) {
          const luckyAchievement = state.achievements.find(a => a.id === 'gacha_lucky')
          if (luckyAchievement && !luckyAchievement.unlocked) {
            get().unlockAchievement('gacha_lucky')
            get().addCurrency(0, luckyAchievement.recompensa.velas || 0)
            get().showToast(`¡Logro desbloqueado: ${luckyAchievement.nombre}! ¡Increíble suerte!`, 'success')
          }
        }

        // Verificar achievement de Cazadora de Mitos (primera mítica)
        if (results.some(p => p.rareza === 5)) {
          const mythicHunterAchievement = state.achievements.find(a => a.id === 'mythic_hunter')
          if (mythicHunterAchievement && !mythicHunterAchievement.unlocked) {
            const hasMythicBefore = state.allPieces.some(p => p.owned && p.rareza === 5)
            if (!hasMythicBefore) {
              get().unlockAchievement('mythic_hunter')
              get().addCurrency(mythicHunterAchievement.recompensa.petalos || 0, mythicHunterAchievement.recompensa.velas || 0)
              get().showToast(`¡Logro desbloqueado: ${mythicHunterAchievement.nombre}! ¡Primera mítica!`, 'success')
            }
          }
        }
        
        return results
      },
      
      showToast: (message, type = 'info') => set({
        toast: { message, type, visible: true }
      }),
      
      hideToast: () => set((state) => ({
        toast: { ...state.toast, visible: false }
      })),
      
      unlockAchievement: (achievementId) => set((state) => {
        const achievement = state.achievements.find(a => a.id === achievementId)
        
        // Ejecutar Agent Hook para logro desbloqueado
        if ((window as any).kiroHooks && achievement) {
          (window as any).kiroHooks.onAchievementUnlock(achievement)
        }
        
        return {
          achievements: state.achievements.map(achievement => 
            achievement.id === achievementId 
              ? { ...achievement, unlocked: true }
              : achievement
          )
        }
      }),
      
      updateAchievementProgress: (achievementId, progress) => set((state) => ({
        achievements: state.achievements.map(achievement => 
          achievement.id === achievementId 
            ? { ...achievement, progress: Math.min(progress, achievement.maxProgress) }
            : achievement
        )
      })),

      resetGame: () => set(() => ({
        isFirstTime: true,
        currentOutfit: {
          rostro: null,
          cabello: null,
          vestido: null,
          calzado: null,
          joyeria: null,
          sombrero: null,
          flores: null,
          mascota: null,
        },
        petalos: 0,
        velas: 1000, // Solo 1000 velas para 100 pulls
        experiencia: 0,
        nivel: 1,
        ownedPieces: [],
        allPieces: initializePieces(), // Inicializar piezas inmediatamente
        challenges: [],
        currentChallenge: null,
        gachaPity: 0,
        gachaPityEpic: 0,
        lastPullResults: [],
        totalPulls: 0,
        pullsSinceLegendary: 0,
        pullsSinceEpicOrBetter: 0,
        
        // Balance dinámico
        consecutiveLosses: 0,
        consecutiveWins: 0,
        recentScores: [],
        difficultyModifier: 1.0,
        lastLoginDate: new Date().toISOString(),
        dailySpent: 0,
        totalSpent: 0,
        sessionStartTime: Date.now(),
        engagementMetrics: {
          sessionsThisWeek: 1,
          avgSessionLength: 0,
          challengesCompleted: 0,
          lastActivityDate: new Date().toISOString()
        },
        achievements: defaultAchievements, // Achievements reseteados
        toast: {
          message: '',
          type: 'info',
          visible: false
        }
      })),
      
      // Funciones de balance dinámico
      updateEngagementMetrics: () => set((state) => {
        const now = Date.now()
        const sessionLength = (now - state.sessionStartTime) / 1000 / 60 // en minutos
        
        return {
          engagementMetrics: {
            ...state.engagementMetrics,
            avgSessionLength: (state.engagementMetrics.avgSessionLength + sessionLength) / 2,
            lastActivityDate: new Date().toISOString()
          },
          sessionStartTime: now
        }
      }),
      
      checkFrustrationLevel: () => {
        const state = get()
        if (state.consecutiveLosses >= 3) {
          // Activar mitigación de frustración
          get().adjustDifficulty(0.85) // Reducir dificultad 15%
          get().showToast('Los ancestros te bendicen con sabiduría adicional...', 'info')
        }
      },
      
      checkMasteryLevel: () => {
        const state = get()
        const avgScore = state.recentScores.length > 0 
          ? state.recentScores.reduce((a, b) => a + b, 0) / state.recentScores.length 
          : 0
          
        if (state.consecutiveWins >= 5 && avgScore > 85) {
          // Aumentar dificultad
          get().adjustDifficulty(1.15) // Aumentar dificultad 15%
          get().showToast('Los maestros de la pasarela te desafían con mayor intensidad...', 'info')
        }
      },
      
      adjustDifficulty: (modifier) => set(() => ({
        difficultyModifier: Math.max(0.5, Math.min(2.0, modifier)) // Limitar entre 0.5x y 2.0x
      })),
      
      trackSpending: (amount) => set((state) => {
        const newDailySpent = state.dailySpent + amount
        const newTotalSpent = state.totalSpent + amount
        
        // Ejecutar Agent Hook para gasto detectado
        if ((window as any).kiroHooks) {
          (window as any).kiroHooks.onCurrencySpent({
            amount,
            dailySpent: newDailySpent,
            totalSpent: newTotalSpent,
            showToast: get().showToast
          })
        }
        
        return {
          dailySpent: newDailySpent,
          totalSpent: newTotalSpent
        }
      }),
      
      resetDailySpending: () => set({ dailySpent: 0 })
    }),
    {
      name: 'catrina-runway-game',
      partialize: (state) => ({
        isFirstTime: state.isFirstTime,
        currentOutfit: state.currentOutfit,
        petalos: state.petalos,
        velas: state.velas,
        experiencia: state.experiencia,
        nivel: state.nivel,
        ownedPieces: state.ownedPieces,
        allPieces: state.allPieces,
        challenges: state.challenges,
        gachaPity: state.gachaPity,
        gachaPityEpic: state.gachaPityEpic,
        totalPulls: state.totalPulls,
        pullsSinceLegendary: state.pullsSinceLegendary,
        pullsSinceEpicOrBetter: state.pullsSinceEpicOrBetter,
        achievements: state.achievements,
        // Balance dinámico
        consecutiveLosses: state.consecutiveLosses,
        consecutiveWins: state.consecutiveWins,
        recentScores: state.recentScores,
        difficultyModifier: state.difficultyModifier,
        lastLoginDate: state.lastLoginDate,
        dailySpent: state.dailySpent,
        totalSpent: state.totalSpent,
        engagementMetrics: state.engagementMetrics
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Asegurar que las piezas existan
          if (!state.allPieces || state.allPieces.length === 0) {
            console.log('Initializing pieces from default')
            state.allPieces = initializePieces()
          }
          console.log('Pieces loaded:', state.allPieces.length)

          // Asegurar que los achievements existan y estén actualizados
          if (!state.achievements || state.achievements.length === 0) {
            console.log('Initializing achievements from default')
            state.achievements = defaultAchievements
          } else if (state.achievements.length < defaultAchievements.length) {
            // Añadir nuevos achievements que no existan
            console.log('Adding missing achievements')
            const existingIds = state.achievements.map(a => a.id)
            const missingAchievements = defaultAchievements.filter(a => !existingIds.includes(a.id))
            state.achievements = [...state.achievements, ...missingAchievements]
          }
          console.log('Achievements loaded:', state.achievements.length)
        }
      }
    }
  )
)