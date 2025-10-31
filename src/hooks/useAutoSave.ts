import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export const useAutoSave = () => {
  const { currentOutfit, ownedPieces, achievements } = useGameStore()

  useEffect(() => {
    // Auto-save cada cambio en outfit
    const saveOutfit = () => {
      localStorage.setItem('catrina-current-outfit', JSON.stringify(currentOutfit))
    }
    
    saveOutfit()
  }, [currentOutfit])

  useEffect(() => {
    // Backup de colección cada hora
    const backupInterval = setInterval(() => {
      const backupData = {
        ownedPieces,
        achievements,
        timestamp: Date.now()
      }
      localStorage.setItem('catrina-backup', JSON.stringify(backupData))
    }, 60 * 60 * 1000) // 1 hora

    return () => clearInterval(backupInterval)
  }, [ownedPieces, achievements])

  useEffect(() => {
    // Sincronización con Supabase cada minuto (simulado)
    const syncInterval = setInterval(() => {
      // Aquí iría la lógica de sincronización con Supabase
      console.log('Sincronizando datos con la nube...')
    }, 60 * 1000) // 1 minuto

    return () => clearInterval(syncInterval)
  }, [])
}