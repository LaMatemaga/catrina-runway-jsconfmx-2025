import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Search, Filter, Star, Grid, List } from 'lucide-react'
import { useGameStore } from '../../store/gameStore'

const CollectionScreen: React.FC = () => {
  const navigate = useNavigate()
  const { allPieces, ownedPieces } = useGameStore()
  
  console.log('CollectionScreen - allPieces:', allPieces.length)
  console.log('CollectionScreen - ownedPieces array:', ownedPieces.length)
  console.log('CollectionScreen - owned pieces (from allPieces):', allPieces.filter(p => p.owned).length)
  
  const [searchTerm, setSearchTerm] = useState('')
  const [rarityFilter, setRarityFilter] = useState<number | null>(null)
  const [slotFilter, setSlotFilter] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showOnlyOwned, setShowOnlyOwned] = useState(false)

  // Filtrar piezas
  const filteredPieces = allPieces.filter(piece => {
    const matchesSearch = piece.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         piece.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesRarity = rarityFilter === null || piece.rareza === rarityFilter
    const matchesSlot = slotFilter === null || piece.slot === slotFilter
    const matchesOwned = !showOnlyOwned || piece.owned
    
    return matchesSearch && matchesRarity && matchesSlot && matchesOwned
  })

  const getRarityColor = (rarity: number) => {
    switch (rarity) {
      case 1: return '#9CA3AF'
      case 2: return '#10B981'
      case 3: return '#3B82F6'
      case 4: return '#A855F7'
      case 5: return '#F59E0B'
      default: return '#9CA3AF'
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

  const getSlotIcon = (slot: string) => {
    switch (slot) {
      case 'rostro': return '💀'
      case 'cabello': return '💇‍♀️'
      case 'vestido': return '👗'
      case 'calzado': return '👠'
      case 'joyeria': return '💎'
      case 'sombrero': return '🎩'
      case 'flores': return '🌸'
      case 'mascota': return '🐕'
      default: return '❓'
    }
  }

  // Estadísticas de la colección
  const totalPieces = allPieces.length
  const ownedCount = allPieces.filter(piece => piece.owned).length
  const completionPercentage = totalPieces > 0 ? Math.round((ownedCount / totalPieces) * 100) : 0

  const rarityStats = [1, 2, 3, 4, 5].map(rarity => {
    const totalOfRarity = allPieces.filter(p => p.rareza === rarity).length
    const ownedOfRarity = allPieces.filter(p => p.rareza === rarity && p.owned).length
    return {
      rarity,
      total: totalOfRarity,
      owned: ownedOfRarity,
      percentage: totalOfRarity > 0 ? Math.round((ownedOfRarity / totalOfRarity) * 100) : 0
    }
  })

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={() => navigate('/menu')}
          className="flex items-center gap-2 text-light/80 hover:text-light transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al Menú
        </button>
        
        <div className="text-center">
          <h1 className="font-decorative text-3xl text-primary">Mi Colección</h1>
          <p className="text-light/60 text-sm mt-1">
            {allPieces.filter(p => p.owned).length} de {allPieces.length} piezas obtenidas
          </p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="p-2 bg-dark/50 rounded-lg hover:bg-dark/70 transition-colors"
          >
            {viewMode === 'grid' ? <List className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Estadísticas de la colección */}
        <motion.div
          className="card mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-6">
            <h2 className="font-decorative text-2xl text-secondary mb-2">
              Progreso de Colección
            </h2>
            <div className="text-4xl font-bold text-primary mb-2">
              {ownedCount}/{totalPieces}
            </div>
            <div className="w-full bg-dark/50 rounded-full h-3 mb-2">
              <motion.div
                className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 1 }}
              />
            </div>
            <p className="text-light/60">{completionPercentage}% Completado</p>
          </div>

          {/* Estadísticas por rareza */}
          <div className="grid grid-cols-5 gap-4">
            {rarityStats.map(stat => (
              <div key={stat.rarity} className="text-center">
                <div className="flex justify-center mb-2">
                  {[...Array(stat.rarity)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-4 h-4 fill-current"
                      style={{ color: getRarityColor(stat.rarity) }}
                    />
                  ))}
                </div>
                <div className="text-lg font-bold" style={{ color: getRarityColor(stat.rarity) }}>
                  {stat.owned}/{stat.total}
                </div>
                <div className="text-xs text-light/60">
                  {getRarityName(stat.rarity)}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Filtros */}
        <motion.div
          className="card mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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

            {/* Filtro de rareza */}
            <select
              className="px-3 py-2 bg-dark/50 border border-gray-600 rounded-lg text-light focus:border-primary focus:outline-none"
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

            {/* Filtro de slot */}
            <select
              className="px-3 py-2 bg-dark/50 border border-gray-600 rounded-lg text-light focus:border-primary focus:outline-none"
              value={slotFilter || ''}
              onChange={(e) => setSlotFilter(e.target.value || null)}
            >
              <option value="">Todas las partes</option>
              <option value="rostro">Rostro</option>
              <option value="cabello">Cabello</option>
              <option value="vestido">Vestido</option>
              <option value="calzado">Calzado</option>
              <option value="joyeria">Joyería</option>
              <option value="sombrero">Sombrero</option>
              <option value="flores">Flores</option>
              <option value="mascota">Mascota</option>
            </select>

            {/* Toggle solo piezas poseídas */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showOnlyOwned}
                onChange={(e) => setShowOnlyOwned(e.target.checked)}
                className="rounded"
              />
              <span className="text-light">Solo poseídas</span>
            </label>
          </div>
        </motion.div>

        {/* Contador de piezas filtradas */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-light/60">
            Mostrando {filteredPieces.length} de {allPieces.length} piezas
            {showOnlyOwned && ` (solo poseídas: ${filteredPieces.filter(p => p.owned).length})`}
          </p>
          {(searchTerm || rarityFilter || slotFilter || showOnlyOwned) && (
            <button
              onClick={() => {
                setSearchTerm('')
                setRarityFilter(null)
                setSlotFilter(null)
                setShowOnlyOwned(false)
              }}
              className="text-primary hover:text-primary/80 text-sm"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Grid/Lista de piezas */}
        <motion.div
          className={`
            ${viewMode === 'grid' 
              ? 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4' 
              : 'space-y-2'
            }
          `}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {filteredPieces.map((piece, index) => (
            <motion.div
              key={piece.id}
              className={`
                ${viewMode === 'grid' ? 'card p-4' : 'card p-3 flex items-center gap-4'}
                ${piece.owned 
                  ? `border-2` 
                  : 'opacity-50 border border-gray-600'
                }
                relative overflow-hidden
              `}
              style={{ 
                borderColor: piece.owned ? getRarityColor(piece.rareza) : undefined,
                backgroundColor: piece.owned ? `${getRarityColor(piece.rareza)}10` : undefined
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              whileHover={{ scale: 1.02 }}
            >
              {viewMode === 'grid' ? (
                <div className="text-center">
                  <div className="text-4xl mb-2">{getSlotIcon(piece.slot)}</div>
                  <h4 className="font-semibold text-sm text-light mb-1 truncate">
                    {piece.nombre}
                  </h4>
                  <div className="flex justify-center mb-2">
                    {[...Array(piece.rareza)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-3 h-3 fill-current"
                        style={{ color: getRarityColor(piece.rareza) }}
                      />
                    ))}
                  </div>
                  <p className="text-xs" style={{ color: getRarityColor(piece.rareza) }}>
                    {getRarityName(piece.rareza)}
                  </p>
                  {piece.set && (
                    <p className="text-xs text-accent mt-1">Set: {piece.set}</p>
                  )}
                </div>
              ) : (
                <>
                  <div className="text-3xl">{getSlotIcon(piece.slot)}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-light">{piece.nombre}</h4>
                    <p className="text-xs text-light/60">{piece.descripcion}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex">
                        {[...Array(piece.rareza)].map((_, i) => (
                          <Star 
                            key={i} 
                            className="w-3 h-3 fill-current"
                            style={{ color: getRarityColor(piece.rareza) }}
                          />
                        ))}
                      </div>
                      <span className="text-xs" style={{ color: getRarityColor(piece.rareza) }}>
                        {getRarityName(piece.rareza)}
                      </span>
                      {piece.set && (
                        <span className="text-xs text-accent">• {piece.set}</span>
                      )}
                    </div>
                  </div>
                  {!piece.owned && (
                    <div className="text-gray-500 text-sm">No poseída</div>
                  )}
                </>
              )}

              {/* Efecto de brillo para piezas míticas */}
              {piece.owned && piece.rareza === 5 && (
                <motion.div
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-mythic/20 to-transparent pointer-events-none"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        {filteredPieces.length === 0 && (
          <div className="text-center py-12">
            <Filter className="w-16 h-16 mx-auto mb-4 text-gray-400 opacity-50" />
            <h3 className="text-xl font-semibold text-light mb-2">No se encontraron piezas</h3>
            <p className="text-light/60">Intenta ajustar los filtros de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CollectionScreen