import { applyCommonControls } from '../lib/featureAdapters'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  numMarkers: { type: 'range', min: 5, max: 500, step: 5, default: 60 },
  color: { type: 'color', default: '#ff3d81' },
  autoRotate: { type: 'checkbox', default: true }
}

type Marker = { lat: number; lng: number; title: string }

function randRange(min: number, max: number) { return Math.random() * (max - min) + min }
function randLat() { return randRange(-70, 70) }
function randLng() { return randRange(-180, 180) }

function gen(n: number): Marker[] {
  const arr: Marker[] = []
  for (let i = 0; i < n; i++) {
    arr.push({ lat: randLat(), lng: randLng(), title: '•' })
  }
  return arr
}

function apply(globe: any, values: Record<string, any>) {
  const n = Math.max(1, Math.min(2000, Math.floor(values.numMarkers ?? 60)))
  const data = gen(n)
  const color = values.color ?? controls.color.default

  globe
    .htmlElementsData(data)
    .htmlLat('lat')
    .htmlLng('lng')
    .htmlAltitude(() => 0.01)
    .htmlElement((d: Marker) => {
      const el = document.createElement('div')
      el.textContent = d.title
      el.style.color = color
      el.style.fontSize = '14px'
      el.style.textShadow = '0 1px 2px rgba(0,0,0,.4)'
      el.style.pointerEvents = 'none'
      return el
    })

  applyCommonControls(globe, values)
}

const meta = {
  id: 'htmlMarkers',
  title: 'HTML Markers',
  description: 'HTML elements anchored by lat/lng',
  category: 'Layers',
  tags: ['html', 'markers', 'overlay']
}

export default { meta, controls, apply }
