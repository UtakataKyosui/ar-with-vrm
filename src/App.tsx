import { useState, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { XR } from '@react-three/xr'
import { useDeviceSupport } from './hooks/useDeviceSupport'
import { xrStore } from './stores/xrStore'
import { ARScene } from './components/ar/ARScene'
import { StartARButton } from './components/ui/StartARButton'
import { LoadingOverlay } from './components/ui/LoadingOverlay'
import './App.css'

// Default VRM model URL - users should place their own VRM in public/models/
const DEFAULT_VRM_URL = '/models/model.vrm'

function App() {
  const { isARSupported, isLoading, error } = useDeviceSupport()
  const [isARActive, setIsARActive] = useState(false)
  const [vrmUrl, setVrmUrl] = useState(DEFAULT_VRM_URL)

  const handleStartAR = useCallback(async () => {
    try {
      await xrStore.enterAR()
      setIsARActive(true)
    } catch (err) {
      console.error('Failed to start AR session:', err)
    }
  }, [])

  const handleExitAR = useCallback(async () => {
    const session = xrStore.getState().session
    if (session) {
      await session.end()
    }
    setIsARActive(false)
  }, [])

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setVrmUrl(url)
    }
  }, [])

  if (isLoading) {
    return <LoadingOverlay isLoading={true} message="デバイスを確認中..." />
  }

  return (
    <div className="app-container">
      {/* AR Canvas - always mounted but invisible when not in AR */}
      <Canvas
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: isARActive ? 'block' : 'none',
        }}
      >
        <XR store={xrStore}>
          {isARActive && (
            <ARScene vrmUrl={vrmUrl} onExit={handleExitAR} />
          )}
        </XR>
      </Canvas>

      {/* DOM Overlay container for AR UI */}
      <div id="overlay" style={{ display: isARActive ? 'block' : 'none' }} />

      {/* Main UI when not in AR */}
      {!isARActive && (
        <div className="main-ui">
          <h1>WebAR VRM Viewer</h1>

          <div className="model-selector">
            <h3>VRMモデルを選択</h3>
            <input
              type="file"
              accept=".vrm"
              onChange={handleFileSelect}
              className="file-input"
            />
            <p className="help-text">
              または public/models/model.vrm にファイルを配置してください
            </p>
          </div>

          <StartARButton
            onStart={handleStartAR}
            isARSupported={isARSupported}
            error={error}
          />

          <div className="info-section">
            <h3>使い方</h3>
            <ol>
              <li>VRMモデルを選択またはpublic/models/に配置</li>
              <li>「ARを開始」をタップ</li>
              <li>カメラで平面を検出</li>
              <li>「配置」をタップしてVRMを配置</li>
            </ol>

            <h3>対応デバイス</h3>
            <ul>
              <li>Android Chrome ✅</li>
              <li>Meta Quest Browser ✅</li>
              <li>iOS Safari ❌</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
