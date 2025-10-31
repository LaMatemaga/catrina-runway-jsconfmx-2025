export const RARITY_COLORS = {
  1: '#9CA3AF', // Común - Gris
  2: '#10B981', // Raro - Verde
  3: '#3B82F6', // Épico - Azul
  4: '#A855F7', // Legendario - Morado
  5: '#F59E0B', // Mítico - Dorado
} as const

export const RARITY_NAMES = {
  1: 'Común',
  2: 'Raro', 
  3: 'Épico',
  4: 'Legendario',
  5: 'Mítico',
} as const

export const SLOT_ICONS = {
  rostro: '💀',
  cabello: '💇‍♀️',
  vestido: '👗',
  calzado: '👠',
  joyeria: '💎',
  sombrero: '🎩',
  flores: '🌸',
  mascota: '🐕',
} as const

export const SLOT_NAMES = {
  rostro: 'Rostro',
  cabello: 'Cabello',
  vestido: 'Vestido',
  calzado: 'Calzado',
  joyeria: 'Joyería',
  sombrero: 'Sombrero',
  flores: 'Flores',
  mascota: 'Mascota',
} as const

export const GACHA_RATES = {
  1: 0.50, // 50%
  2: 0.30, // 30%
  3: 0.15, // 15%
  4: 0.04, // 4%
  5: 0.01, // 1%
} as const

export const GACHA_COSTS = {
  single: 10,
  multi: 90,
} as const

export const PITY_THRESHOLD = 80

export const STAT_NAMES = {
  elegancia: 'Elegancia',
  tradicion: 'Tradición',
  modernidad: 'Modernidad',
  fantasia: 'Fantasía',
  colorido: 'Colorido',
  oscuridad: 'Oscuridad',
} as const

export const MAX_STAT_VALUE = 500

export const ACHIEVEMENT_REWARDS = {
  first_victory: { velas: 50 },
  collector: { velas: 100 },
  perfectionist: { velas: 200 },
} as const