import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'

const SimpleRunway: React.FC = () => {
  const navigate = useNavigate()
  const { currentChallenge, currentOutfit, allPieces } = useGameStore()

  console.log('SimpleRunway rendering')
  console.log('currentChallenge:', currentChallenge)

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#1e40af', 
      color: 'white', 
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '36px', marginBottom: '20px' }}>
        🎭 PASARELA SIMPLE - FUNCIONA!
      </h1>
      
      <div style={{ marginBottom: '20px' }}>
        <p><strong>Desafío:</strong> {currentChallenge ? currentChallenge.tema : 'No hay desafío'}</p>
        <p><strong>Outfit piezas:</strong> {Object.values(currentOutfit).filter(p => p).length}</p>
        <p><strong>Total piezas:</strong> {allPieces.length}</p>
      </div>

      {currentChallenge ? (
        <div style={{ marginBottom: '20px' }}>
          <h2>Información del Desafío:</h2>
          <p><strong>Tema:</strong> {currentChallenge.tema}</p>
          <p><strong>Descripción:</strong> {currentChallenge.descripcion}</p>
          <p><strong>Oponente:</strong> {currentChallenge.oponenteIA.nombre}</p>
        </div>
      ) : (
        <div style={{ backgroundColor: '#dc2626', padding: '20px', borderRadius: '8px' }}>
          <h2>⚠️ NO HAY DESAFÍO SELECCIONADO</h2>
          <p>El desafío no se estableció correctamente desde el vestidor</p>
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px' }}>
        <button 
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#16a34a', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
          onClick={() => navigate('/dresser')}
        >
          ← Volver al Vestidor
        </button>
        
        <button 
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#dc2626', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
          onClick={() => navigate('/menu')}
        >
          🏠 Volver al Menú
        </button>
      </div>
    </div>
  )
}

export default SimpleRunway