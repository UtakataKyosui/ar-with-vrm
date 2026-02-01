interface AROverlayProps {
  onPlace: () => void
  onClear: () => void
  onExit: () => void
  isHitTestActive: boolean
  placementCount: number
}

export function AROverlay({
  onPlace,
  onClear,
  onExit,
  isHitTestActive,
  placementCount,
}: AROverlayProps) {
  return (
    <div className="ar-overlay">
      <div className="ar-overlay-top">
        <button className="ar-button exit-button" onClick={onExit}>
          終了
        </button>
      </div>

      <div className="ar-overlay-bottom">
        <div className="placement-info">
          {isHitTestActive
            ? '平面を検出しました。タップして配置してください。'
            : '平面を探しています...'}
        </div>

        <div className="ar-button-group">
          <button
            className="ar-button place-button"
            onClick={onPlace}
            disabled={!isHitTestActive}
          >
            配置
          </button>

          {placementCount > 0 && (
            <button className="ar-button clear-button" onClick={onClear}>
              クリア ({placementCount})
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
