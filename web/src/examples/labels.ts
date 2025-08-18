import { fetchJson } from '../lib/dataCache'
import { applyCommonControls } from '../lib/featureAdapters'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })
  | ({ type: 'text'; default: string })

const controls: Record<string, ControlDef> = {
  maxLabels: { type: 'range', min: 50, max: 2000, step: 50, default: 500 },
  labelSize: { type: 'range', min: 0.1, max: 2.0, step: 0.1, default: 0.8 },
  color: { type: 'color', default: '#ffa500' },
  autoRotate: { type: 'checkbox', default: true }
}

const CITIES_URL = 'https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/cities.json'

function normalizeCity(d: any) {
  // Accept multiple shapes: { lat, lng, city/name, population/pop }
  return {
    lat: Number(d.lat ?? d.latitude),
    lng: Number(d.lng ?? d.longitude),
    name: String(d.city ?? d.name ?? d.label ?? ''),
    pop: Number(d.population ?? d.pop ?? d.value ?? 0)
  }
}

async function apply(globe: any, values: Record<string, any>) {
  const raw = await fetchJson(CITIES_URL)
  const data = (Array.isArray(raw) ? raw : (raw?.features ? raw.features.map((f: any) => f.properties) : []))
    .map(normalizeCity)
    .filter((d: any) => Number.isFinite(d.lat) && Number.isFinite(d.lng) && d.name)

  // Sort by population desc and limit
  const max = Math.max(10, Math.floor(values.maxLabels ?? 500))
  const top = data.sort((a: any, b: any) => (b.pop || 0) - (a.pop || 0)).slice(0, max)

  globe
    .labelsData(top)
    .labelLat('lat')
    .labelLng('lng')
    .labelText('name')
    .labelColor(() => values.color ?? '#ffa500')
    .labelSize(() => (values.labelSize ?? 0.8))
    .labelResolution(2)

  applyCommonControls(globe, values)
}

const meta = {
  id: 'labels',
  title: 'Labels',
  description: 'City name labels sized by population',
  category: 'Layers',
  tags: ['labels', 'cities', 'text']
}

export default { meta, controls, apply }
