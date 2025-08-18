import tinycolor from 'tinycolor2'
import { applyCommonControls } from '../lib/featureAdapters'
import { memoizeBy } from '../lib/perf'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  numPoints: { type: 'range', min: 500, max: 50000, step: 500, default: 12000 },
  radius: { type: 'range', min: 0.1, max: 3, step: 0.1, default: 0.8 },
  intensity: { type: 'range', min: 0.2, max: 5, step: 0.1, default: 1.4 },
  colorA: { type: 'color', default: '#00e5ff' },
  colorB: { type: 'color', default: '#ff3d81' },
  autoRotate: { type: 'checkbox', default: true }
}

type Pt = { lat: number; lng: number; value: number }

function randRange(min: number, max: number) { return Math.random() * (max - min) + min }
function randLat() { return randRange(-80, 80) }
function randLng() { return randRange(-180, 180) }

function genPoints(n: number): Pt[] {
  const pts: Pt[] = []
  for (let i = 0; i < n; i++) {
    pts.push({ lat: randLat(), lng: randLng(), value: Math.random() })
  }
  return pts
}
const genPointsMemo = memoizeBy(([n]: any) => Number(n), (n: number) => genPoints(n))

function lerpColor(a: string, b: string, t: number) {
  const tt = Math.max(0, Math.min(1, t))
  return tinycolor.mix(a, b, tt * 100).toRgbString()
}

function apply(globe: any, values: Record<string, any>) {
  const n = Math.max(200, Math.min(100000, Math.floor(values.numPoints ?? 12000)))
  const data = genPointsMemo(n)
  const radius = values.radius ?? 0.8
  const intensity = values.intensity ?? 1.4
  const cA = values.colorA ?? '#00e5ff'
  const cB = values.colorB ?? '#ff3d81'

  globe
    .heatmapPointsData(data)
    .heatmapPointLat('lat')
    .heatmapPointLng('lng')
    .heatmapPointWeight('value')
    .heatmapRadius(radius)
    .heatmapIntensity(intensity)
    .heatmapColorScale((t: number) => lerpColor(cA, cB, t))

  applyCommonControls(globe, values)
}

const meta = {
  id: 'heatmap',
  title: 'Heatmap',
  description: 'Kernel density heatmap from weighted points',
  category: 'Layers',
  tags: ['heatmap', 'density', 'points']
}

export default { meta, controls, apply }
