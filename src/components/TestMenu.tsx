import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'
import { BalanceDebugPanel } from './Debug/BalanceDebugPanel'
import { ScoringTestPanel } from './Debug/ScoringTestPanel'

const TestMenu: React.FC = () => {
  console.log('TestMenu rendering')
  const [showDebugPanel, setShowDebugPanel] = useState(false)
  const [showScoringPanel, setShowScoringPanel] = useState(false)

  try {
    const navigate = useNavigate()
    const { petalos, velas, allPieces, setFirstTime } = useGameStore()

    console.log('TestMenu - Store accessed successfully')
    console.log('TestMenu - petalos:', petalos, 'velas:', velas, 'pieces:', allPieces.length)

    const resetGame = () => {
      try {
        localStorage.removeItem('catrina-runway-game')
        window.location.reload()
      } catch (error) {
        console.error('Error resetting game:', error)
      }
    }

    const goToSplash = () => {
      try {
        setFirstTime(true)
        navigate('/')
      } catch (error) {
        console.error('Error going to splash:', error)
      }
    }

    return (
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: '#7c3aed', 
        color: 'white', 
        padding: '32px'
      }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '32px' }}>
          Test Menu - Catrina Runway
        </h1>
        
        <div style={{ marginBottom: '32px' }}>
          <p>Pétalos: {petalos}</p>
          <p>Velas: {velas}</p>
          <p>Piezas cargadas: {allPieces.length}</p>
          <p>Timestamp: {new Date().toLocaleTimeString()}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button 
            style={{ 
              width: '100%', 
              padding: '16px', 
              backgroundColor: '#dc2626', 
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
            onClick={resetGame}
          >
            🔄 Resetear Juego Completo
          </button>
          
          <button 
            style={{ 
              width: '100%', 
              padding: '16px', 
              backgroundColor: '#16a34a', 
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
            onClick={goToSplash}
          >
            🎬 Ir a Pantalla de Inicio
          </button>
          
          <button 
            style={{ 
              width: '100%', 
              padding: '16px', 
              backgroundColor: '#0ea5e9', 
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
            onClick={() => navigate('/simple')}
          >
            🔧 Ir a Prueba Simple
          </button>
          
          <button 
            style={{ 
              width: '100%', 
              padding: '16px', 
              backgroundColor: showDebugPanel ? '#f59e0b' : '#8b5cf6', 
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
            onClick={() => setShowDebugPanel(!showDebugPanel)}
          >
            {showDebugPanel ? '🔍 Ocultar' : '🎯 Mostrar'} Panel Balance Dinámico
          </button>
          
          <button 
            style={{ 
              width: '100%', 
              padding: '16px', 
              backgroundColor: showScoringPanel ? '#f59e0b' : '#ec4899', 
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
            onClick={() => setShowScoringPanel(!showScoringPanel)}
          >
            {showScoringPanel ? '🧪 Ocultar' : '📊 Mostrar'} Panel Scoring Test
          </button>
        </div>
        
        {/* Panel de Debug de Balance Dinámico */}
        {showDebugPanel && <BalanceDebugPanel />}
        
        {/* Panel de Scoring Test */}
        {showScoringPanel && <ScoringTestPanel />}
      </div>
    )
  } catch (error) {
    console.error('Error in TestMenu:', error)
    return (
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: '#ff0000', 
        color: 'white', 
        padding: '20px'
      }}>
        <h1>ERROR EN TEST MENU</h1>
        <p>Error: {error instanceof Error ? error.message : 'Unknown error'}</p>
        <p>Revisa la consola para más detalles</p>
      </div>
    )
  }
}

export default TestMenu