import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, Star } from 'lucide-react'
import { Piece } from '../../store/gameStore'

interface PieceInventoryProps {
  pieces: Piece[]
  selectedPieceId: string | null
  onPieceSelect: (pieceId: string | null) => void
}

const PieceInventory: React.FC<PieceInventoryProps> = ({
  pieces,
  selectedPieceId,
  onPieceSelect
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [rarityFilter, setRarityFilter] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState<'name' | 'rarity' | 'recent'>('rarity')

  // Filtrar y ordenar piezas
  const filteredPieces = pieces
    .filter(piece => {
      const matchesSearch = piece.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           piece.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesRarity = rarityFilter === null || piece.rareza === rarityFilter
      return matchesSearch && matchesRarity
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.nombre.localeCompare(b.nombre)
        case 'rarity':
          return b.rareza - a.rareza
        case 'recent':
          return b.id.localeCompare(a.id) // Simulación de orden por fecha
        default:
          return 0
      }
    })

  const getRarityClass = (rarity: number) => {
    switch (rarity) {
      case 1: return 'rarity-common'
      case 2: return 'rarity-rare'
      case 3: return 'rarity-epic'
      case 4: return 'rarity-legendary'
      case 5: return 'rarity-mythic'
      default: return 'rarity-common'
    }
  }

  const getRarityName = (rarity: number) => {
    switch (rarity) {
      case 1: return 'Común'
      case 2: return 'Raro'
      case 3: return 'Épico'
      case 4: return 'Legendario'
      case 5: return 'Mítico'
      default: return 'Común'
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Controles de filtrado */}
      <div className="mb-3 space-y-2 flex-shrink-0">
        {/* Búsqueda */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar piezas..."
            className="w-full pl-10 pr-4 py-2 bg-dark/50 border border-gray-600 rounded-lg text-light placeholder-gray-400 focus:border-primary focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filtros */}
        <div className="flex gap-2 flex-wrap">
          <select
            className="px-3 py-1 bg-dark/50 border border-gray-600 rounded text-sm text-light focus:border-primary focus:outline-none"
            value={rarityFilter || ''}
            onChange={(e) => setRarityFilter(e.target.value ? Number(e.target.value) : null)}
          >
            <option value="">Todas las rarezas</option>
            <option value="1">Común</option>
            <option value="2">Raro</option>
            <option value="3">Épico</option>
            <option value="4">Legendario</option>
            <option value="5">Mítico</option>
          </select>

          <select
            className="px-3 py-1 bg-dark/50 border border-gray-600 rounded text-sm text-light focus:border-primary focus:outline-none"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'rarity' | 'recent')}
          >
            <option value="rarity">Por rareza</option>
            <option value="name">Por nombre</option>
            <option value="recent">Más recientes</option>
          </select>
        </div>
      </div>

      {/* Lista de piezas */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-2 min-h-0">
        {/* Opción para quitar pieza */}
        <motion.div
          className={`
            p-2 rounded-lg border-2 cursor-pointer transition-all duration-200
            ${selectedPieceId === null 
              ? 'border-primary bg-primary/10' 
              : 'border-gray-600 bg-gray-800/50 hover:border-gray-500'
            }
          `}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onPieceSelect(null)}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center">
              <span className="text-xl">❌</span>
            </div>
            <div>
              <h4 className="font-semibold text-light">Quitar pieza</h4>
              <p className="text-xs text-gray-400">Dejar slot vacío</p>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {filteredPieces.map((piece, index) => (
            <motion.div
              key={piece.id}
              className={`
                p-2 rounded-lg border-2 cursor-pointer transition-all duration-200 relative overflow-hidden
                ${selectedPieceId === piece.id 
                  ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20' 
                  : `${getRarityClass(piece.rareza)} hover:brightness-110`
                }
              `}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onPieceSelect(piece.id)}
            >
              <div className="flex items-center gap-3">
                {/* Imagen placeholder */}
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getRarityClass(piece.rareza)}`}>
                  <span className="text-xl">
                    {piece.slot === 'rostro' && '💀'}
                    {piece.slot === 'cabello' && '💇‍♀️'}
                    {piece.slot === 'vestido' && '👗'}
                    {piece.slot === 'calzado' && '👠'}
                    {piece.slot === 'joyeria' && '💎'}
                    {piece.slot === 'sombrero' && '🎩'}
                    {piece.slot === 'flores' && '🌸'}
                    {piece.slot === 'mascota' && '🐕'}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-light truncate">{piece.nombre}</h4>
                  <p className="text-xs text-light/60 truncate">{piece.descripcion}</p>
                  
                  {/* Rareza */}
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(piece.rareza)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-secondary fill-current" />
                    ))}
                    <span className="text-xs text-light/60 ml-1">
                      {getRarityName(piece.rareza)}
                    </span>
                  </div>

                  {/* Set bonus */}
                  {piece.set && (
                    <div className="text-xs text-accent mt-1">
                      Set: {piece.set}
                    </div>
                  )}
                </div>

                {/* Indicador de selección */}
                {selectedPieceId === piece.id && (
                  <motion.div
                    className="w-3 h-3 bg-primary rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  />
                )}
              </div>

              {/* Efecto de brillo para piezas míticas */}
              {piece.rareza === 5 && (
                <motion.div
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-mythic/20 to-transparent pointer-events-none"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredPieces.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No se encontraron piezas</p>
            <p className="text-sm">Intenta ajustar los filtros</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default PieceInventory