import { useVRM } from '../../hooks/useVRM'
import { useHitTestPlacement } from '../../hooks/useHitTestPlacement'
import { HitTestReticle } from './HitTestReticle'
import { VRMModel } from '../vrm/VRMModel'
import { AROverlay } from '../ui/AROverlay'
import { LoadingOverlay } from '../ui/LoadingOverlay'
import * as THREE from 'three'

interface ARSceneProps {
  vrmUrl: string
  onExit: () => void
}

function ARSceneContent({ vrmUrl, onExit }: ARSceneProps) {
  const { vrm, isLoading, error } = useVRM(vrmUrl)
  const {
    reticleMatrix,
    isHitTestActive,
    placedPositions,
    placeObject,
    clearPlacements,
  } = useHitTestPlacement()

  if (error) {
    return (
      <>
        <ambientLight intensity={0.5} />
        <LoadingOverlay isLoading={false} />
        <AROverlay
          onPlace={() => {}}
          onClear={clearPlacements}
          onExit={onExit}
          isHitTestActive={false}
          placementCount={0}
        />
      </>
    )
  }

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      {/* Reticle showing where placement will happen */}
      <HitTestReticle matrix={reticleMatrix} visible={!isLoading} />

      {/* Placed VRM models */}
      {vrm &&
        placedPositions.map((placement, index) => {
          const quaternion = new THREE.Quaternion(
            placement.quaternion[0],
            placement.quaternion[1],
            placement.quaternion[2],
            placement.quaternion[3]
          )
          // Get euler from quaternion for rotation prop
          const euler = new THREE.Euler().setFromQuaternion(quaternion)

          return (
            <VRMModel
              key={index}
              vrm={vrm}
              position={placement.position}
              rotation={[euler.x, euler.y, euler.z]}
              scale={1}
            />
          )
        })}

      {/* Loading overlay */}
      <LoadingOverlay isLoading={isLoading} message="VRMモデルを読み込み中..." />

      {/* AR UI Overlay */}
      <AROverlay
        onPlace={placeObject}
        onClear={clearPlacements}
        onExit={onExit}
        isHitTestActive={isHitTestActive && !isLoading}
        placementCount={placedPositions.length}
      />
    </>
  )
}

export function ARScene(props: ARSceneProps) {
  return <ARSceneContent {...props} />
}
