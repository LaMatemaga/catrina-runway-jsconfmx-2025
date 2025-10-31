import React from 'react'

const PetalsBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Pétalos de cempasúchil flotantes */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`petal-${i}`}
          className="absolute animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        >
          {/* Pétalo con forma más realista */}
          <div 
            className="w-4 h-6 bg-gradient-to-br from-secondary via-primary to-accent rounded-full opacity-20 transform rotate-45"
            style={{
              borderRadius: '50% 10% 50% 10%',
              transform: `rotate(${Math.random() * 360}deg) scale(${0.5 + Math.random() * 0.8})`
            }}
          />
        </div>
      ))}
      
      {/* Partículas más pequeñas */}
      {[...Array(25)].map((_, i) => (
        <div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-secondary rounded-full opacity-10 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        />
      ))}
      
      {/* Gradiente sutil de fondo */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
    </div>
  )
}

export default PetalsBackground