import { fetchJson } from '../lib/dataCache'
import { applyCommonControls } from '../lib/featureAdapters'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  altitudeScale: { type: 'range', min: 0, max: 0.03, step: 0.001, default: 0.005 },
  capColor: { type: 'color', default: '#1e90ff' },
  sideColor: { type: 'color', default: '#0a5ba7' },
  showBorders: { type: 'checkbox', default: true },
  autoRotate: { type: 'checkbox', default: true }
}

const COUNTRIES_URL = 'https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson'

function hexToRgba(hex: string, alpha = 0.7) {
  const m = hex.replace('#','')
  const bigint = parseInt(m.length === 3 ? m.split('').map(c => c + c).join('') : m, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255
  return `rgba(${r},${g},${b},${alpha})`
}

async function apply(globe: any, values: Record<string, any>) {
  const gj = await fetchJson(COUNTRIES_URL)
  const features = (gj && gj.features) ? gj.features : []

  globe
    .polygonsData(features)
    .polygonAltitude(() => (values.altitudeScale ?? 0.005))
    .polygonCapColor(() => hexToRgba(values.capColor ?? '#1e90ff', 0.75))
    .polygonSideColor(() => hexToRgba(values.sideColor ?? '#0a5ba7', 0.8))

  if (values.showBorders) {
    globe
      .polygonStrokeColor(() => 'rgba(255,255,255,0.25)')
      .polygonLabel((d: any) => d?.properties?.ADMIN || d?.properties?.name)
  } else {
    globe.polygonStrokeColor(() => 'rgba(0,0,0,0)')
  }

  applyCommonControls(globe, values)
}

const meta = {
  id: 'polygons',
  title: 'Polygons',
  description: 'Extruded country polygons from GeoJSON',
  category: 'Layers',
  tags: ['polygons', 'geojson', 'countries']
}

export default { meta, controls, apply }
