import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useDeviceSupport } from './useDeviceSupport'

describe('useDeviceSupport', () => {
  const originalNavigator = globalThis.navigator

  beforeEach(() => {
    // Reset navigator mock before each test
    vi.stubGlobal('navigator', { ...originalNavigator })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('should return not supported when WebXR is unavailable', async () => {
    // Mock navigator.xr as undefined
    vi.stubGlobal('navigator', { xr: undefined })

    const { result } = renderHook(() => useDeviceSupport())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.isARSupported).toBe(false)
    expect(result.current.error).toBe('WebXR is not supported in this browser')
  })

  it('should return loading state initially when XR is available', async () => {
    // Mock a slow XR check to capture initial loading state
    const mockXR = {
      isSessionSupported: vi.fn().mockImplementation(
        () => new Promise((resolve) => setTimeout(() => resolve(true), 100))
      ),
    }
    vi.stubGlobal('navigator', { xr: mockXR })

    const { result } = renderHook(() => useDeviceSupport())

    // Initial state should be loading
    expect(result.current.isLoading).toBe(true)
    expect(result.current.isARSupported).toBe(false)
    expect(result.current.error).toBeNull()

    // Wait for completion
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })
  })

  it('should return isARSupported as true when immersive-ar is supported', async () => {
    const mockXR = {
      isSessionSupported: vi.fn().mockResolvedValue(true),
    }
    vi.stubGlobal('navigator', { xr: mockXR })

    const { result } = renderHook(() => useDeviceSupport())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.isARSupported).toBe(true)
    expect(result.current.error).toBeNull()
    expect(mockXR.isSessionSupported).toHaveBeenCalledWith('immersive-ar')
  })

  it('should return isARSupported as false when immersive-ar is not supported', async () => {
    const mockXR = {
      isSessionSupported: vi.fn().mockResolvedValue(false),
    }
    vi.stubGlobal('navigator', { xr: mockXR })

    const { result } = renderHook(() => useDeviceSupport())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.isARSupported).toBe(false)
    expect(result.current.error).toBe('AR is not supported on this device')
  })

  it('should handle errors when checking support', async () => {
    const mockXR = {
      isSessionSupported: vi.fn().mockRejectedValue(new Error('Permission denied')),
    }
    vi.stubGlobal('navigator', { xr: mockXR })

    const { result } = renderHook(() => useDeviceSupport())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.isARSupported).toBe(false)
    expect(result.current.error).toBe('Failed to check AR support: Permission denied')
  })
})
