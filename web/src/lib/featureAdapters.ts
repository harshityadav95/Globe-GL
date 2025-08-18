/**
 * Common adapters/utilities for applying normalized config to globe.gl
 */

export function applyCommonControls(globe: any, values: Record<string, any>) {
  if (!globe?.controls) return
  try {
    const ctrls = globe.controls()
    if ('autoRotate' in values) ctrls.autoRotate = !!values.autoRotate
    if ('autoRotateSpeed' in values) ctrls.autoRotateSpeed = Number(values.autoRotateSpeed) || ctrls.autoRotateSpeed
  } catch {
    // no-op
  }
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}
