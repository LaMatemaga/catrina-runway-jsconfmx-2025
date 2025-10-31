import { useRef, useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

interface CameraControllerProps {
  cameraPosition: [number, number, number]
}

const CameraController: React.FC<CameraControllerProps> = ({ cameraPosition }) => {
  const { camera } = useThree()
  const controlsRef = useRef<any>(null)

  useEffect(() => {
    if (controlsRef.current) {
      // Animar la cámara a la nueva posición
      const targetPosition = new THREE.Vector3(...cameraPosition)
      
      const startPosition = camera.position.clone()
      const startTime = Date.now()
      const duration = 1000 // 1 segundo de animación

      const animateCamera = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        // Interpolación suave
        const easeProgress = 1 - Math.pow(1 - progress, 3)
        
        camera.position.lerpVectors(startPosition, targetPosition, easeProgress)
        camera.lookAt(0, 0, 0)
        
        if (progress < 1) {
          requestAnimationFrame(animateCamera)
        } else {
          // Actualizar los controles al final de la animación
          if (controlsRef.current) {
            controlsRef.current.update()
          }
        }
      }
      
      animateCamera()
    }
  }, [cameraPosition, camera])

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      minDistance={3}
      maxDistance={8}
      target={[0, 0, 0]}
    />
  )
}

export default CameraController