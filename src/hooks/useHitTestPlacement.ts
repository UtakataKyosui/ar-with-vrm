import { useState, useCallback, useRef } from 'react'
import { useXRHitTest } from '@react-three/xr'
import type { Matrix4 } from 'three'
import * as THREE from 'three'

interface PlacementPosition {
  position: [number, number, number]
  quaternion: [number, number, number, number]
}

interface HitTestPlacementResult {
  reticleMatrix: Matrix4 | null
  isHitTestActive: boolean
  placedPositions: PlacementPosition[]
  placeObject: () => void
  clearPlacements: () => void
}

export function useHitTestPlacement(): HitTestPlacementResult {
  const [reticleMatrix, setReticleMatrix] = useState<Matrix4 | null>(null)
  const [isHitTestActive, setIsHitTestActive] = useState(false)
  const [placedPositions, setPlacedPositions] = useState<PlacementPosition[]>([])
  const matrixRef = useRef<Matrix4 | null>(null)

  // Use XR hit test to detect surfaces relative to viewer
  useXRHitTest((results, getWorldMatrix) => {
    if (results.length > 0) {
      const matrix = new THREE.Matrix4()
      getWorldMatrix(matrix, results[0])
      setReticleMatrix(matrix.clone())
      matrixRef.current = matrix.clone()
      if (!isHitTestActive) {
        setIsHitTestActive(true)
      }
    }
  }, 'viewer')

  const placeObject = useCallback(() => {
    if (!matrixRef.current) return

    const position = new THREE.Vector3()
    const quaternion = new THREE.Quaternion()
    const scale = new THREE.Vector3()

    matrixRef.current.decompose(position, quaternion, scale)

    setPlacedPositions((prev) => [
      ...prev,
      {
        position: [position.x, position.y, position.z],
        quaternion: [quaternion.x, quaternion.y, quaternion.z, quaternion.w],
      },
    ])
  }, [])

  const clearPlacements = useCallback(() => {
    setPlacedPositions([])
  }, [])

  return {
    reticleMatrix,
    isHitTestActive,
    placedPositions,
    placeObject,
    clearPlacements,
  }
}
