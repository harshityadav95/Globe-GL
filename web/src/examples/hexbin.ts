import tinycolor from 'tinycolor2'
import { applyCommonControls } from '../lib/featureAdapters'
import { memoizeBy } from '../lib/perf'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  numPoints: { type: 'range', min: 500, max: 50000, step: 500, default: 8000 },
  resolution: { type: 'range', min: 1, max: 6, step: 1, default: 3 },
  altitudeScale: { type: 'range', min: 0, max: 0.08, step: 0.001, default: 0.02 },
  topColor: { type: 'color', default: '#ff3d81' },
  sideColor: { type: 'color', default: '#7c4dff' },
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

function apply(globe: any, values: Record<string, any>) {
  const n = Math.max(200, Math.min(100000, Math.floor(values.numPoints ?? 8000)))
  const data = genPointsMemo(n)
  const res = Math.max(1, Math.min(10, Math.floor(values.resolution ?? 3)))
  const altScale = values.altitudeScale ?? 0.02
  const top = values.topColor ?? '#ff3d81'
  const side = values.sideColor ?? '#7c4dff'

  const topTC = tinycolor(top)
  const sideTC = tinycolor(side)

  globe
    .hexBinPointsData(data)
    .hexBinPointLat('lat')
    .hexBinPointLng('lng')
    .hexBinPointWeight('value')
    .hexBinResolution(res)
    .hexTopColor(() => topTC.toRgbString())
    .hexSideColor(() => sideTC.toRgbString())
    .hexAltitude((d: any) => (d.sumWeight || 0) * altScale)
    .hexMargin(0.2)

  applyCommonControls(globe, values)
}

const meta = {
  id: 'hexbin',
  title: 'Hexbin',
  description: 'Aggregated hex bins from random weighted points',
  category: 'Layers',
  tags: ['hexbin', 'aggregation']
}

export default { meta, controls, apply }
