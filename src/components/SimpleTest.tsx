import React from 'react'

const SimpleTest: React.FC = () => {
  console.log('SimpleTest rendering')

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#ff0000', 
      color: 'white', 
      padding: '20px',
      fontSize: '24px'
    }}>
      <h1>SIMPLE TEST - Si ves esto, React funciona</h1>
      <p>Este es un componente ultra-simple sin dependencias</p>
      <p>Timestamp: {new Date().toLocaleTimeString()}</p>
    </div>
  )
}

export default SimpleTest