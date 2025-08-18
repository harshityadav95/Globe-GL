import { applyCommonControls } from '../lib/featureAdapters'
import { memoizeBy } from '../lib/perf'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'number'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  numPaths: { type: 'range', min: 5, max: 200, step: 1, default: 40 },
  pathLength: { type: 'range', min: 2, max: 20, step: 1, default: 8 },
  stroke: { type: 'range', min: 0.2, max: 2.5, step: 0.1, default: 0.8 },
  dashLength: { type: 'range', min: 0.05, max: 1, step: 0.01, default: 0.5 },
  dashGap: { type: 'range', min: 0.05, max: 2, step: 0.01, default: 0.7 },
  speed: { type: 'range', min: 0.1, max: 3, step: 0.1, default: 1.0 },
  autoRotate: { type: 'checkbox', default: true }
}

function randRange(min: number, max: number) { return Math.random() * (max - min) + min }
function randLat() { return randRange(-70, 70) }
function randLng() { return randRange(-180, 180) }
function randColor() {
  const palette = ['#00e5ff', '#ff6d00', '#ff3d81', '#8bc34a', '#ffc400', '#7c4dff']
  return palette[Math.floor(Math.random() * palette.length)]
}

type Pt = { lat: number; lng: number }
type Path = { color: string; points: Pt[] }

function genPaths(n: number, len: number) {
  const paths: Path[] = []
  for (let i = 0; i < n; i++) {
    let lat = randLat()
    let lng = randLng()
    const c = randColor()
    const pts: Pt[] = []
    for (let j = 0; j < len; j++) {
      lat += randRange(-10, 10)
      lng += randRange(-20, 20)
      if (lat > 85) lat = 85; if (lat < -85) lat = -85
      if (lng > 180) lng -= 360; if (lng < -180) lng += 360
      pts.push({ lat, lng })
    }
    paths.push({ color: c, points: pts })
  }
  return paths
}
const genPathsMemo = memoizeBy(
  (n: number, len: number) => `${n}|${len}`,
  (n: number, len: number) => genPaths(n, len)
)

function apply(globe: any, values: Record<string, any>) {
  const n = Math.max(1, Math.min(500, Math.floor(values.numPaths ?? 40)))
  const len = Math.max(2, Math.min(100, Math.floor(values.pathLength ?? 8)))
  const data = genPathsMemo(n, len)

  globe
    .pathsData(data)
    .pathPoints('points')
    .pathPointLat('lat')
    .pathPointLng('lng')
    .pathColor('color')
    .pathStroke(values.stroke ?? 0.8)
    .pathDashLength(values.dashLength ?? 0.5)
    .pathDashGap(values.dashGap ?? 0.7)
    .pathDashAnimateTime(1000 / Math.max(0.05, values.speed ?? 1.0))

  applyCommonControls(globe, values)
}

const meta = {
  id: 'paths',
  title: 'Paths',
  description: 'Animated multi-point paths with dash',
  category: 'Layers',
  tags: ['paths', 'animation']
}

export default { meta, controls, apply }
