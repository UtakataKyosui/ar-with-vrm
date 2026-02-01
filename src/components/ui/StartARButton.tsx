interface StartARButtonProps {
  onStart: () => void
  disabled?: boolean
  isARSupported: boolean
  error?: string | null
}

export function StartARButton({
  onStart,
  disabled = false,
  isARSupported,
  error,
}: StartARButtonProps) {
  if (!isARSupported) {
    return (
      <div className="ar-unsupported">
        <p>AR is not supported on this device</p>
        {error && <p className="error-message">{error}</p>}
      </div>
    )
  }

  return (
    <button
      className="start-ar-button"
      onClick={onStart}
      disabled={disabled}
    >
      ARを開始
    </button>
  )
}
