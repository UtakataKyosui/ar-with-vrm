import { useState, useEffect } from 'react'

interface DeviceSupportState {
  isARSupported: boolean
  isLoading: boolean
  error: string | null
}

export function useDeviceSupport(): DeviceSupportState {
  const [state, setState] = useState<DeviceSupportState>({
    isARSupported: false,
    isLoading: true,
    error: null,
  })

  useEffect(() => {
    async function checkSupport() {
      // Check if WebXR is available
      if (!navigator.xr) {
        setState({
          isARSupported: false,
          isLoading: false,
          error: 'WebXR is not supported in this browser',
        })
        return
      }

      try {
        const isSupported = await navigator.xr.isSessionSupported('immersive-ar')
        setState({
          isARSupported: isSupported,
          isLoading: false,
          error: isSupported ? null : 'AR is not supported on this device',
        })
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        setState({
          isARSupported: false,
          isLoading: false,
          error: `Failed to check AR support: ${message}`,
        })
      }
    }

    checkSupport()
  }, [])

  return state
}
