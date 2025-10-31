import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, Group } from 'three'
import { Text, Box, Sphere, Cylinder } from '@react-three/drei'
import { Outfit, Piece } from '../../store/gameStore'

interface RunwaySceneProps {
  phase: string
  outfit: Outfit
  pieces: Piece[]
  showSparkles: boolean
}

const RunwayScene: React.FC<RunwaySceneProps> = ({ phase, outfit, pieces, showSparkles }) => {
  const catrinaRef = useRef<Group>(null)
  const runwayRef = useRef<Mesh>(null)
  const lightsRef = useRef<Group>(null)
  const walkStartTime = useRef<number | null>(null)

  // Animación de caminata
  useFrame((state) => {
    if (catrinaRef.current) {
      if (phase === 'entering') {
        // Posición inicial al extremo izquierdo de la pasarela (eje X)
        catrinaRef.current.position.set(-10, 0.3, 0)
        catrinaRef.current.rotation.y = Math.PI / 2 // Mirando hacia adelante (eje X positivo)
        walkStartTime.current = null // Reset del tiempo de caminata
      } else if (phase === 'walking') {
        // Inicializar tiempo de caminata si es la primera vez
        if (walkStartTime.current === null) {
          walkStartTime.current = state.clock.elapsedTime
        }
        
        // Calcular progreso de caminata (0 a 1) durante 8 segundos
        const walkDuration = 8 // 8 segundos para recorrer toda la pasarela
        const elapsedWalkTime = state.clock.elapsedTime - walkStartTime.current
        const walkProgress = Math.min(elapsedWalkTime / walkDuration, 1) // Clamp entre 0 y 1
        
        // Movimiento de caminata sutil (balanceo en Z)
        catrinaRef.current.position.z = Math.sin(state.clock.elapsedTime * 2) * 0.1
        catrinaRef.current.rotation.y = Math.PI / 2 + Math.sin(state.clock.elapsedTime * 4) * 0.05
        
        // Movimiento hacia adelante por la pasarela (eje X) - una sola vez
        catrinaRef.current.position.x = -10 + walkProgress * 20 // De -10 a +10
        catrinaRef.current.position.y = 0.3 // Mantener sobre la pasarela
      } else if (phase === 'posing') {
        // Posición final en el centro para la pose
        catrinaRef.current.position.set(0, 0.3, 0)
        catrinaRef.current.rotation.y = Math.PI / 2 // Mirando hacia adelante
      }
    }

    // Animación de luces de la pasarela
    if (lightsRef.current) {
      lightsRef.current.children.forEach((light, i) => {
        const lightGroup = light as Group
        lightGroup.children.forEach(child => {
          if (child.type === 'Mesh') {
            const mesh = child as Mesh
            if (mesh.material) {
              const intensity = Math.sin(state.clock.elapsedTime * 3 + i * 0.5) * 0.3 + 0.5
              ;(mesh.material as any).emissiveIntensity = intensity
            }
          }
        })
      })
    }
  })

  // Obtener piezas equipadas
  const equippedPieces = useMemo(() => {
    console.log('RunwayScene - outfit:', outfit)
    console.log('RunwayScene - pieces length:', pieces.length)
    
    const equipped = Object.entries(outfit)
      .filter(([_, pieceId]) => pieceId)
      .map(([slot, pieceId]) => ({
        slot,
        piece: pieces.find(p => p.id === pieceId)
      }))
      .filter(({ piece }) => piece)
    
    console.log('RunwayScene - equipped pieces:', equipped.length)
    return equipped
  }, [outfit, pieces])

  // Obtener color basado en rareza (misma lógica que CatrinaViewer)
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

  // Obtener intensidad de emisión para piezas raras (misma lógica que CatrinaViewer)
  const getEmissiveIntensity = (rarity: number) => {
    return rarity >= 4 ? 0.3 : 0
  }

  return (
    <group>
      {/* Iluminación ambiental suave */}
      <ambientLight intensity={0.4} />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={0.6} 
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      {/* Pasarela */}
      <Box 
        ref={runwayRef}
        args={[20, 0.2, 4]} 
        position={[0, -1, 0]}
      >
        <meshStandardMaterial 
          color="#2D1B3D" 
          metalness={0.8} 
          roughness={0.2}
        />
      </Box>

      {/* Luces laterales de la pasarela */}
      <group ref={lightsRef}>
        {[...Array(11)].map((_, i) => (
          <group key={i}>
            {/* Luz izquierda (lado izquierdo de la pasarela - eje X) */}
            <group position={[-10 + i * 2, -0.8, -2.2]}>
              <Sphere args={[0.1]}>
                <meshStandardMaterial 
                  color="#FDB913" 
                  emissive="#FDB913"
                  emissiveIntensity={0.8}
                />
              </Sphere>
              {/* Luz puntual amarilla */}
              <pointLight
                color="#FDB913"
                intensity={0.4}
                distance={4}
                decay={2}
              />
            </group>
            
            {/* Luz derecha (lado derecho de la pasarela - eje X) */}
            <group position={[-10 + i * 2, -0.8, 2.2]}>
              <Sphere args={[0.1]}>
                <meshStandardMaterial 
                  color="#FF6B9D" 
                  emissive="#FF6B9D"
                  emissiveIntensity={0.8}
                />
              </Sphere>
              {/* Luz puntual rosa */}
              <pointLight
                color="#FF6B9D"
                intensity={0.4}
                distance={4}
                decay={2}
              />
            </group>
          </group>
        ))}
      </group>

      {/* Público difuminado (siluetas) */}
      <group position={[0, 0, 0]}>
        {[...Array(20)].map((_, i) => (
          <Box 
            key={i}
            args={[0.5, 2, 0.3]} 
            position={[
              -10 + Math.random() * 20, // A lo largo de la pasarela
              0,
              (Math.random() > 0.5 ? 1 : -1) * (3 + Math.random() * 2) // A los lados
            ]}
          >
            <meshStandardMaterial 
              color="#1F1B24" 
              transparent 
              opacity={0.3}
            />
          </Box>
        ))}
      </group>

      {/* Catrina (representación simplificada) */}
      <group 
        ref={catrinaRef} 
        position={[-10, 0.3, 0]}
      >
        {/* Cuerpo base */}
        <Box args={[0.8, 2, 0.4]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>

        {/* Cabeza */}
        <Sphere args={[0.4]} position={[0, 1.2, 0]}>
          <meshStandardMaterial color="#F5DEB3" />
        </Sphere>

        {/* Piezas equipadas - usando la misma lógica que CatrinaViewer */}
        
        {/* Rostro */}
        {equippedPieces.find(({ slot }) => slot === 'rostro') && (
          <Box args={[0.8, 0.6, 0.1]} position={[0, 1.2, 0.4]}>
            <meshStandardMaterial 
              color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'rostro')!.piece!.rareza)}
              emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'rostro')!.piece!.rareza)}
              emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'rostro')!.piece!.rareza)}
            />
          </Box>
        )}

        {/* Cabello */}
        {equippedPieces.find(({ slot }) => slot === 'cabello') && (
          <Sphere args={[0.6]} position={[0, 1.6, 0]}>
            <meshStandardMaterial 
              color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'cabello')!.piece!.rareza)}
              emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'cabello')!.piece!.rareza)}
              emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'cabello')!.piece!.rareza)}
            />
          </Sphere>
        )}

        {/* Vestido */}
        {equippedPieces.find(({ slot }) => slot === 'vestido') && (
          <Cylinder args={[0.8, 1.2, 1.5]} position={[0, -0.2, 0]}>
            <meshStandardMaterial 
              color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'vestido')!.piece!.rareza)}
              emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'vestido')!.piece!.rareza)}
              emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'vestido')!.piece!.rareza)}
            />
          </Cylinder>
        )}

        {/* Calzado */}
        {equippedPieces.find(({ slot }) => slot === 'calzado') && (
          <group>
            <Box args={[0.3, 0.2, 0.6]} position={[-0.3, -1.1, 0.1]}>
              <meshStandardMaterial 
                color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'calzado')!.piece!.rareza)}
                emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'calzado')!.piece!.rareza)}
                emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'calzado')!.piece!.rareza)}
              />
            </Box>
            <Box args={[0.3, 0.2, 0.6]} position={[0.3, -1.1, 0.1]}>
              <meshStandardMaterial 
                color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'calzado')!.piece!.rareza)}
                emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'calzado')!.piece!.rareza)}
                emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'calzado')!.piece!.rareza)}
              />
            </Box>
          </group>
        )}

        {/* Joyería */}
        {equippedPieces.find(({ slot }) => slot === 'joyeria') && (
          <Cylinder args={[0.4, 0.4, 0.1]} position={[0, 0.8, 0.3]}>
            <meshStandardMaterial 
              color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'joyeria')!.piece!.rareza)}
              emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'joyeria')!.piece!.rareza)}
              emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'joyeria')!.piece!.rareza)}
              metalness={0.8}
              roughness={0.2}
            />
          </Cylinder>
        )}

        {/* Sombrero */}
        {equippedPieces.find(({ slot }) => slot === 'sombrero') && (
          <group position={[0, 1.9, 0]}>
            <Cylinder args={[0.8, 0.6, 0.3]} position={[0, 0, 0]}>
              <meshStandardMaterial 
                color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'sombrero')!.piece!.rareza)}
                emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'sombrero')!.piece!.rareza)}
                emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'sombrero')!.piece!.rareza)}
              />
            </Cylinder>
            <Cylinder args={[0.3, 0.3, 0.4]} position={[0, 0.2, 0]}>
              <meshStandardMaterial 
                color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'sombrero')!.piece!.rareza)}
                emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'sombrero')!.piece!.rareza)}
                emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'sombrero')!.piece!.rareza)}
              />
            </Cylinder>
          </group>
        )}

        {/* Flores */}
        {equippedPieces.find(({ slot }) => slot === 'flores') && (
          <group position={[0, 1.5, 0.3]}>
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
                  color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'flores')!.piece!.rareza)}
                  emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'flores')!.piece!.rareza)}
                  emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'flores')!.piece!.rareza)}
                />
              </Sphere>
            ))}
          </group>
        )}

        {/* Mascota */}
        {equippedPieces.find(({ slot }) => slot === 'mascota') && (
          <group position={[1.5, -0.7, 0]}>
            {/* Cuerpo de la mascota */}
            <Box args={[0.4, 0.3, 0.6]} position={[0, 0, 0]}>
              <meshStandardMaterial 
                color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'mascota')!.piece!.rareza)}
                emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'mascota')!.piece!.rareza)}
                emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'mascota')!.piece!.rareza)}
              />
            </Box>
            {/* Cabeza de la mascota */}
            <Sphere args={[0.2]} position={[0, 0.3, 0.2]}>
              <meshStandardMaterial 
                color={getRarityColor(equippedPieces.find(({ slot }) => slot === 'mascota')!.piece!.rareza)}
                emissive={getRarityColor(equippedPieces.find(({ slot }) => slot === 'mascota')!.piece!.rareza)}
                emissiveIntensity={getEmissiveIntensity(equippedPieces.find(({ slot }) => slot === 'mascota')!.piece!.rareza)}
              />
            </Sphere>
          </group>
        )}

        {/* Efectos especiales para piezas míticas */}
        {equippedPieces.some(({ piece }) => piece?.rareza === 5) && (
          <group>
            {[...Array(8)].map((_, i) => (
              <Sphere 
                key={i}
                args={[0.05]} 
                position={[
                  Math.cos(i * Math.PI / 4) * 1.5,
                  Math.sin(i * Math.PI / 4) * 1.5,
                  0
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
      </group>

      {/* Efectos de partículas para puntuaciones altas */}
      {showSparkles && (
        <group>
          {[...Array(30)].map((_, i) => (
            <Sphere 
              key={i}
              args={[0.02]} 
              position={[
                (Math.random() - 0.5) * 10,
                Math.random() * 3,
                (Math.random() - 0.5) * 10
              ]}
            >
              <meshStandardMaterial 
                color="#FDB913"
                emissive="#FDB913"
                emissiveIntensity={1}
              />
            </Sphere>
          ))}
        </group>
      )}

      {/* Iluminación */}
      <ambientLight intensity={0.3} />
      <directionalLight 
        position={[0, 10, 5]} 
        intensity={1}
        castShadow
      />
      <spotLight 
        position={[0, 5, 0]} 
        angle={0.3} 
        penumbra={0.5} 
        intensity={2}
        castShadow
      />

      {/* Texto del desafío (solo durante entrada) */}
      {phase === 'entering' && (
        <Text
          position={[0, 3, -5]}
          fontSize={0.5}
          color="#FF6B9D"
          anchorX="center"
          anchorY="middle"
        >
          ¡Que comience el espectáculo!
        </Text>
      )}
    </group>
  )
}

export default RunwayScene