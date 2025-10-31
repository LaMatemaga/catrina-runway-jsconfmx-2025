import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'
import piecesData from '../data/pieces.json'

const SplashScreen: React.FC = () => {
  const navigate = useNavigate()
  const { setFirstTime, addPieces } = useGameStore()
  const [loading, setLoading] = useState(true)

  console.log('SplashScreen rendering')

  useEffect(() => {
    // Inicializar datos del juego
    const initializeGame = async () => {
      console.log('Initializing game...')
      // Cargar piezas iniciales
      const initialPieces = piecesData.map(piece => ({
        ...piece,
        slot: piece.slot as 'rostro' | 'cabello' | 'vestido' | 'calzado' | 'joyeria' | 'sombrero' | 'flores' | 'mascota',
        rareza: piece.rareza as 1 | 2 | 3 | 4 | 5,
        owned: piece.owned || false
      }))
      
      console.log('Adding pieces:', initialPieces.length)
      addPieces(initialPieces)
      
      // Simular carga
      setTimeout(() => {
        console.log('Loading complete')
        setLoading(false)
      }, 3000)
    }

    initializeGame()
  }, [addPieces])

  const handleStart = () => {
    console.log('Starting game...')
    setFirstTime(false)
    // Navegar al menú principal
    navigate('/menu')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-dark via-accent/20 to-primary/20">
      <div className="text-center z-10">
        <h1 className="font-decorative text-6xl md:text-8xl text-primary mb-4">
          Catrina
        </h1>
        
        <h2 className="font-decorative text-4xl md:text-6xl text-secondary mb-8">
          Runway
        </h2>

        <p className="text-light/80 text-lg md:text-xl mb-12 max-w-md mx-auto">
          Viste a tu catrina y conquista la pasarela del Día de Muertos
        </p>

        {loading ? (
          <div className="flex flex-col items-center">
            <div className="w-64 h-2 bg-dark/50 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-gradient-to-r from-primary to-secondary w-full animate-pulse" />
            </div>
            <p className="text-light/60">Preparando la pasarela...</p>
          </div>
        ) : (
          <button
            className="btn-primary text-xl px-8 py-4"
            onClick={handleStart}
          >
            ¡Comenzar!
          </button>
        )}
      </div>
    </div>
  )
}

export default SplashScreen