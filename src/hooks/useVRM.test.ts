import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useVRM } from './useVRM'

// Mock @pixiv/three-vrm
vi.mock('@pixiv/three-vrm', () => ({
  VRMLoaderPlugin: vi.fn().mockImplementation(() => ({
    name: 'VRMLoaderPlugin',
  })),
}))

// Mock three/examples/jsm/loaders/GLTFLoader
const mockLoad = vi.fn()
vi.mock('three/examples/jsm/loaders/GLTFLoader', () => ({
  GLTFLoader: vi.fn().mockImplementation(() => ({
    register: vi.fn(),
    load: mockLoad,
  })),
}))

describe('useVRM', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should return loading state initially', () => {
    const { result } = renderHook(() => useVRM('/models/test.vrm'))

    expect(result.current.isLoading).toBe(true)
    expect(result.current.vrm).toBeNull()
    expect(result.current.error).toBeNull()
  })

  it('should return null when url is null', () => {
    const { result } = renderHook(() => useVRM(null))

    expect(result.current.isLoading).toBe(false)
    expect(result.current.vrm).toBeNull()
    expect(result.current.error).toBeNull()
  })

  it('should load VRM successfully', async () => {
    const mockVRM = { scene: {}, update: vi.fn() }
    const mockGLTF = {
      userData: { vrm: mockVRM },
    }

    mockLoad.mockImplementation((_url, onLoad) => {
      onLoad(mockGLTF)
    })

    const { result } = renderHook(() => useVRM('/models/test.vrm'))

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.vrm).toBe(mockVRM)
    expect(result.current.error).toBeNull()
  })

  it('should handle load error', async () => {
    mockLoad.mockImplementation((_url, _onLoad, _onProgress, onError) => {
      onError(new Error('Failed to load VRM'))
    })

    const { result } = renderHook(() => useVRM('/models/test.vrm'))

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.vrm).toBeNull()
    expect(result.current.error).toBe('Failed to load VRM: Failed to load VRM')
  })

  it('should handle missing VRM data in GLTF', async () => {
    const mockGLTF = {
      userData: {},
    }

    mockLoad.mockImplementation((_url, onLoad) => {
      onLoad(mockGLTF)
    })

    const { result } = renderHook(() => useVRM('/models/test.vrm'))

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.vrm).toBeNull()
    expect(result.current.error).toBe('VRM data not found in loaded file')
  })

  it('should reload when url changes', async () => {
    const mockVRM1 = { scene: {}, update: vi.fn(), name: 'vrm1' }
    const mockVRM2 = { scene: {}, update: vi.fn(), name: 'vrm2' }
    let callCount = 0

    mockLoad.mockImplementation((_url, onLoad) => {
      callCount++
      onLoad({
        userData: { vrm: callCount === 1 ? mockVRM1 : mockVRM2 },
      })
    })

    const { result, rerender } = renderHook(
      ({ url }) => useVRM(url),
      { initialProps: { url: '/models/test1.vrm' } }
    )

    await waitFor(() => {
      expect(result.current.vrm).toBe(mockVRM1)
    })

    rerender({ url: '/models/test2.vrm' })

    await waitFor(() => {
      expect(result.current.vrm).toBe(mockVRM2)
    })
  })
})
