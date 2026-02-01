import { useState, useEffect } from 'react'
import type { VRM } from '@pixiv/three-vrm'
import { VRMLoaderPlugin } from '@pixiv/three-vrm'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

interface VRMState {
  vrm: VRM | null
  isLoading: boolean
  error: string | null
}

export function useVRM(url: string | null): VRMState {
  const [state, setState] = useState<VRMState>({
    vrm: null,
    isLoading: url !== null,
    error: null,
  })

  useEffect(() => {
    if (!url) {
      setState({
        vrm: null,
        isLoading: false,
        error: null,
      })
      return
    }

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }))

    const loader = new GLTFLoader()
    loader.register((parser) => new VRMLoaderPlugin(parser))

    loader.load(
      url,
      (gltf) => {
        const vrm = gltf.userData.vrm as VRM | undefined

        if (!vrm) {
          setState({
            vrm: null,
            isLoading: false,
            error: 'VRM data not found in loaded file',
          })
          return
        }

        setState({
          vrm,
          isLoading: false,
          error: null,
        })
      },
      undefined,
      (error) => {
        const message = error instanceof Error ? error.message : 'Unknown error'
        setState({
          vrm: null,
          isLoading: false,
          error: `Failed to load VRM: ${message}`,
        })
      }
    )
  }, [url])

  return state
}
