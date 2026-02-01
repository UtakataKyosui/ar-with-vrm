import { createXRStore } from '@react-three/xr'

// DOM overlay element will be set dynamically when AR starts
export const xrStore = createXRStore({
  hitTest: 'required',
  domOverlay: 'required',
})
