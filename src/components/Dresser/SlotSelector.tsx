import React from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { Outfit, Piece } from '../../store/gameStore'

interface SlotSelectorProps {
  slots: Array<{
    key: keyof Outfit
    name: string
    icon: string
  }>
  currentOutfit: Outfit
  selectedSlot: keyof Outfit
  onSlotSelect: (slot: keyof Outfit) => void
  onRemovePiece: (slot: keyof Outfit) => void
  pieces: Piece[]
}

const SlotSelector: React.FC<SlotSelectorProps> = ({
  slots,
  currentOutfit,
  selectedSlot,
  onSlotSelect,
  onRemovePiece,
  pieces
}) => {
  const getPieceForSlot = (slot: keyof Outfit) => {
    const pieceId = currentOutfit[slot]
    return pieceId ? pieces.find(p => p.id === pieceId) : null
  }

  const getRarityClass = (rarity?: number) => {
    switch (rarity) {
      case 1: return 'rarity-common'
      case 2: return 'rarity-rare'
      case 3: return 'rarity-epic'
      case 4: return 'rarity-legendary'
      case 5: return 'rarity-mythic'
      default: return 'border-gray-600'
    }
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {slots.map((slot) => {
        const equippedPiece = getPieceForSlot(slot.key)
        const isSelected = selectedSlot === slot.key
        const isEmpty = !equippedPiece

        return (
          <motion.div
            key={slot.key}
            className={`
              relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 overflow-hidden
              ${isSelected 
                ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20' 
                : isEmpty 
                  ? 'border-gray-600 bg-gray-800/50 hover:border-gray-500' 
                  : `${getRarityClass(equippedPiece.rareza)} hover:brightness-110`
              }
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSlotSelect(slot.key)}
          >
            {/* Indicador de selección */}
            {isSelected && (
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
            )}

            <div className="flex items-center gap-3">
              {/* Icono del slot */}
              <div className="text-2xl">{slot.icon}</div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm text-light">{slot.name}</h4>
                
                {equippedPiece ? (
                  <div>
                    <p className="text-xs text-light/80 truncate">
                      {equippedPiece.nombre}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(equippedPiece.rareza)].map((_, i) => (
                        <div 
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            equippedPiece.rareza === 1 ? 'bg-gray-400' :
                            equippedPiece.rareza === 2 ? 'bg-green-400' :
                            equippedPiece.rareza === 3 ? 'bg-blue-400' :
                            equippedPiece.rareza === 4 ? 'bg-legendary' :
                            'bg-mythic'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-gray-500">Vacío</p>
                )}
              </div>

              {/* Botón para quitar pieza */}
              {equippedPiece && (
                <button
                  className="p-1 rounded-full bg-red-500/20 hover:bg-red-500/30 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    console.log('Removing piece from slot:', slot.key)
                    onRemovePiece(slot.key)
                  }}
                >
                  <X className="w-3 h-3 text-red-400" />
                </button>
              )}
            </div>

            {/* Efecto de brillo para piezas míticas */}
            {equippedPiece && equippedPiece.rareza === 5 && (
              <motion.div
                className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-mythic/20 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </motion.div>
        )
      })}
    </div>
  )
}

export default SlotSelector