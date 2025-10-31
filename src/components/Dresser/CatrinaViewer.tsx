import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import { Box, Sphere, Cylinder } from '@react-three/drei'
import { Outfit, Piece } from '../../store/gameStore'

interface CatrinaViewerProps {
  outfit: Outfit
  pieces: Piece[]
}

const CatrinaViewer: React.FC<CatrinaViewerProps> = ({ outfit, pieces }) => {
  const groupRef = useRef<Group>(null)

  // Animación suave de flotación
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05
    }
  })

  // Obtener pieza equipada por slot
  const getPieceForSlot = (slot: keyof Outfit) => {
    const pieceId = outfit[slot]
    return pieceId ? pieces.find(p => p.id === pieceId) : null
  }

  // Obtener color basado en rareza
  const getRarityColor = (rarity: number) => {
    switch (rarity) {
      case 1: return '#9CA3AF' // Común
      case 2: return '#10B981' // Raro
      case 3: return '#3B82F6' // Épico
      case 4: return '#A855F7' // Legendario
      case 5: return '#F59E0B' // Mítico
      default: return '#9CA3AF'
    }
  }

  // Obtener intensidad de emisión para piezas raras
  const getEmissiveIntensity = (rarity: number) => {
    return rarity >= 4 ? 0.3 : 0
  }

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Cuerpo base de la catrina */}
      <group>
        {/* Torso */}
        <Box args={[1, 1.5, 0.5]} position={[0, 0.5, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>

        {/* Cabeza */}
        <Sphere args={[0.5]} position={[0, 1.8, 0]}>
          <meshStandardMaterial color="#F5DEB3" />
        </Sphere>

        {/* Brazos */}
        <Cylinder args={[0.1, 0.1, 1]} position={[-0.7, 0.5, 0]} rotation={[0, 0, Math.PI / 6]}>
          <meshStandardMaterial color="#8B4513" />
        </Cylinder>
        <Cylinder args={[0.1, 0.1, 1]} position={[0.7, 0.5, 0]} rotation={[0, 0, -Math.PI / 6]}>
          <meshStandardMaterial color="#8B4513" />
        </Cylinder>

        {/* Piernas */}
        <Cylinder args={[0.15, 0.15, 1.2]} position={[-0.3, -0.8, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Cylinder>
        <Cylinder args={[0.15, 0.15, 1.2]} position={[0.3, -0.8, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Cylinder>
      </group>

      {/* Piezas equipadas */}
      
      {/* Rostro */}
      {getPieceForSlot('rostro') && (
        <Box args={[0.8, 0.6, 0.1]} position={[0, 1.8, 0.3]}>
          <meshStandardMaterial 
            color={getRarityColor(getPieceForSlot('rostro')!.rareza)}
            emissive={getRarityColor(getPieceForSlot('rostro')!.rareza)}
            emissiveIntensity={getEmissiveIntensity(getPieceForSlot('rostro')!.rareza)}
          />
        </Box>
      )}

      {/* Cabello */}
      {getPieceForSlot('cabello') && (
        <Sphere args={[0.6]} position={[0, 2.1, 0]}>
          <meshStandardMaterial 
            color={getRarityColor(getPieceForSlot('cabello')!.rareza)}
            emissive={getRarityColor(getPieceForSlot('cabello')!.rareza)}
            emissiveIntensity={getEmissiveIntensity(getPieceForSlot('cabello')!.rareza)}
          />
        </Sphere>
      )}

      {/* Vestido */}
      {getPieceForSlot('vestido') && (
        <Cylinder args={[0.8, 1.2, 1.5]} position={[0, -0.2, 0]}>
          <meshStandardMaterial 
            color={getRarityColor(getPieceForSlot('vestido')!.rareza)}
            emissive={getRarityColor(getPieceForSlot('vestido')!.rareza)}
            emissiveIntensity={getEmissiveIntensity(getPieceForSlot('vestido')!.rareza)}
          />
        </Cylinder>
      )}

      {/* Calzado */}
      {getPieceForSlot('calzado') && (
        <group>
          <Box args={[0.3, 0.2, 0.6]} position={[-0.3, -1.5, 0.1]}>
            <meshStandardMaterial 
              color={getRarityColor(getPieceForSlot('calzado')!.rareza)}
              emissive={getRarityColor(getPieceForSlot('calzado')!.rareza)}
              emissiveIntensity={getEmissiveIntensity(getPieceForSlot('calzado')!.rareza)}
            />
          </Box>
          <Box args={[0.3, 0.2, 0.6]} position={[0.3, -1.5, 0.1]}>
            <meshStandardMaterial 
              color={getRarityColor(getPieceForSlot('calzado')!.rareza)}
              emissive={getRarityColor(getPieceForSlot('calzado')!.rareza)}
              emissiveIntensity={getEmissiveIntensity(getPieceForSlot('calzado')!.rareza)}
            />
          </Box>
        </group>
      )}

      {/* Joyería */}
      {getPieceForSlot('joyeria') && (
        <Cylinder args={[0.4, 0.4, 0.1]} position={[0, 1.2, 0.3]}>
          <meshStandardMaterial 
            color={getRarityColor(getPieceForSlot('joyeria')!.rareza)}
            emissive={getRarityColor(getPieceForSlot('joyeria')!.rareza)}
            emissiveIntensity={getEmissiveIntensity(getPieceForSlot('joyeria')!.rareza)}
            metalness={0.8}
            roughness={0.2}
          />
        </Cylinder>
      )}

      {/* Sombrero */}
      {getPieceForSlot('sombrero') && (
        <group position={[0, 2.5, 0]}>
          <Cylinder args={[0.8, 0.6, 0.3]} position={[0, 0, 0]}>
            <meshStandardMaterial 
              color={getRarityColor(getPieceForSlot('sombrero')!.rareza)}
              emissive={getRarityColor(getPieceForSlot('sombrero')!.rareza)}
              emissiveIntensity={getEmissiveIntensity(getPieceForSlot('sombrero')!.rareza)}
            />
          </Cylinder>
          <Cylinder args={[0.3, 0.3, 0.4]} position={[0, 0.2, 0]}>
            <meshStandardMaterial 
              color={getRarityColor(getPieceForSlot('sombrero')!.rareza)}
              emissive={getRarityColor(getPieceForSlot('sombrero')!.rareza)}
              emissiveIntensity={getEmissiveIntensity(getPieceForSlot('sombrero')!.rareza)}
            />
          </Cylinder>
        </group>
      )}

      {/* Flores */}
      {getPieceForSlot('flores') && (
        <group position={[0, 2.2, 0.3]}>
          {[...Array(5)].map((_, i) => (
            <Sphere 
              key={i}
              args={[0.1]} 
              position={[
                Math.cos(i * Math.PI * 2 / 5) * 0.4,
                Math.sin(i * Math.PI * 2 / 5) * 0.2,
                0
              ]}
            >
              <meshStandardMaterial 
                color={getRarityColor(getPieceForSlot('flores')!.rareza)}
                emissive={getRarityColor(getPieceForSlot('flores')!.rareza)}
                emissiveIntensity={getEmissiveIntensity(getPieceForSlot('flores')!.rareza)}
              />
            </Sphere>
          ))}
        </group>
      )}

      {/* Mascota */}
      {getPieceForSlot('mascota') && (
        <group position={[1.5, -1, 0]}>
          {/* Cuerpo de la mascota */}
          <Box args={[0.4, 0.3, 0.6]} position={[0, 0, 0]}>
            <meshStandardMaterial 
              color={getRarityColor(getPieceForSlot('mascota')!.rareza)}
              emissive={getRarityColor(getPieceForSlot('mascota')!.rareza)}
              emissiveIntensity={getEmissiveIntensity(getPieceForSlot('mascota')!.rareza)}
            />
          </Box>
          {/* Cabeza de la mascota */}
          <Sphere args={[0.2]} position={[0, 0.3, 0.2]}>
            <meshStandardMaterial 
              color={getRarityColor(getPieceForSlot('mascota')!.rareza)}
              emissive={getRarityColor(getPieceForSlot('mascota')!.rareza)}
              emissiveIntensity={getEmissiveIntensity(getPieceForSlot('mascota')!.rareza)}
            />
          </Sphere>
        </group>
      )}

      {/* Efectos especiales para piezas míticas */}
      {Object.values(outfit).some(pieceId => {
        const piece = pieceId ? pieces.find(p => p.id === pieceId) : null
        return piece && piece.rareza === 5
      }) && (
        <group>
          {[...Array(12)].map((_, i) => (
            <Sphere 
              key={i}
              args={[0.03]} 
              position={[
                Math.cos(i * Math.PI / 6) * 2,
                Math.sin(i * Math.PI / 6) * 2,
                Math.sin(i * Math.PI / 3) * 0.5
              ]}
            >
              <meshStandardMaterial 
                color="#F59E0B"
                emissive="#F59E0B"
                emissiveIntensity={0.8}
              />
            </Sphere>
          ))}
        </group>
      )}

      {/* Iluminación */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 5, 2]} intensity={1} />
      <pointLight position={[0, 3, 2]} intensity={0.5} color="#FF6B9D" />
    </group>
  )
}

export default CatrinaViewer