import { applyCommonControls } from '../lib/featureAdapters'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  color: { type: 'color', default: '#5ec8ff' },
  altitude: { type: 'range', min: 0.05, max: 1.2, step: 0.01, default: 0.25 },
  autoRotate: { type: 'checkbox', default: true }
}

function apply(globe: any, values: Record<string, any>) {
  globe
    .showAtmosphere(true)
    .atmosphereColor(values.color ?? '#5ec8ff')
    .atmosphereAltitude(values.altitude ?? 0.25)

  applyCommonControls(globe, values)
}

const meta = {
  id: 'atmosphere',
  title: 'Atmosphere',
  description: 'Customize atmosphere color and thickness',
  category: 'Rendering',
  tags: ['atmosphere', 'rendering']
}

export default { meta, controls, apply }
