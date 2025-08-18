import { applyCommonControls } from '../lib/featureAdapters'
import { memoizeBy } from '../lib/perf'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'number'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  numPoints: { type: 'range', min: 100, max: 20000, step: 100, default: 2000 },
  pointSize: { type: 'range', min: 0.1, max: 2.5, step: 0.1, default: 0.6 },
  autoRotate: { type: 'checkbox', default: true }
}

function randRange(min: number, max: number) { return Math.random() * (max - min) + min }
function randLat() { return randRange(-70, 70) }
function randLng() { return randRange(-180, 180) }
function randColor() {
  const palette = ['#00e5ff', '#ff6d00', '#ff3d81', '#8bc34a', '#ffc400', '#7c4dff']
  return palette[Math.floor(Math.random() * palette.length)]
}

function genPoints(n: number) {
  const pts: any[] = []
  for (let i = 0; i < n; i++) {
    pts.push({
      lat: randLat(),
      lng: randLng(),
      color: randColor(),
      val: Math.random()
    })
  }
  return pts
}
const genPointsMemo = memoizeBy(([n]: any) => Number(n), (n: number) => genPoints(n))

function apply(globe: any, values: Record<string, any>) {
  const n = Math.max(10, Math.min(50000, Math.floor(values.numPoints ?? 2000)))
  const data = genPointsMemo(n)

  globe
    .pointsData(data)
    .pointColor('color')
    .pointAltitude('val')
    .pointRadius((values.pointSize ?? 0.6) / 200)

  applyCommonControls(globe, values)
}

const meta = {
  id: 'points',
  title: 'Points',
  description: 'Scatter points layer with size and color',
  category: 'Layers',
  tags: ['points', 'scatter']
}

export default { meta, controls, apply }
