import { applyCommonControls } from '../lib/featureAdapters'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'number'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  numArcs: { type: 'range', min: 10, max: 2000, step: 10, default: 300 },
  dashLength: { type: 'range', min: 0.05, max: 1, step: 0.01, default: 0.6 },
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

function genArcs(n: number) {
  const arcs: any[] = []
  for (let i = 0; i < n; i++) {
    const startLat = randLat()
    const startLng = randLng()
    const endLat = randLat()
    const endLng = randLng()
    arcs.push({
      startLat, startLng, endLat, endLng,
      color: [randColor(), randColor()]
    })
  }
  return arcs
}

function apply(globe: any, values: Record<string, any>) {
  const n = Math.max(10, Math.min(5000, Math.floor(values.numArcs ?? 300)))
  const data = genArcs(n)

  globe
    .arcsData(data)
    .arcColor('color')
    .arcAltitude(() => Math.random() * 0.5 + 0.05)
    .arcStroke(0.7)
    .arcDashLength(values.dashLength ?? 0.6)
    .arcDashGap(values.dashGap ?? 0.7)
    .arcDashAnimateTime(1000 / Math.max(0.05, values.speed ?? 1.0))

  applyCommonControls(globe, values)
}

const meta = {
  id: 'arcs',
  title: 'Arcs',
  description: 'Great-circle arcs layer with dash animation',
  category: 'Layers',
  tags: ['arcs', 'animation']
}

export default { meta, controls, apply }
