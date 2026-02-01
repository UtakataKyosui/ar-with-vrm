import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import type { VRM } from '@pixiv/three-vrm'

interface VRMModelProps {
  vrm: VRM
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

export function VRMModel({
  vrm,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: VRMModelProps) {
  const groupRef = useRef<Group>(null)

  // Update VRM on each frame for physics and expressions
  useFrame((_, delta) => {
    vrm.update(delta)
  })

  useEffect(() => {
    // VRM models are typically exported facing +Z, rotate to face -Z (toward camera)
    if (groupRef.current) {
      groupRef.current.rotation.set(rotation[0], rotation[1], rotation[2])
    }
  }, [rotation])

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <primitive object={vrm.scene} />
    </group>
  )
}
