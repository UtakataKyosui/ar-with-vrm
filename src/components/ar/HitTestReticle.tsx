import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh, Matrix4 } from 'three'

interface HitTestReticleProps {
  matrix: Matrix4 | null
  visible?: boolean
}

export function HitTestReticle({ matrix, visible = true }: HitTestReticleProps) {
  const reticleRef = useRef<Mesh>(null)

  useFrame(() => {
    if (reticleRef.current && matrix) {
      reticleRef.current.matrix.copy(matrix)
      reticleRef.current.matrixAutoUpdate = false
    }
  })

  if (!matrix || !visible) return null

  return (
    <mesh ref={reticleRef} rotation-x={-Math.PI / 2}>
      <ringGeometry args={[0.1, 0.12, 32]} />
      <meshBasicMaterial color="#00ff00" opacity={0.8} transparent />
    </mesh>
  )
}
